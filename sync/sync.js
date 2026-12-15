/* Lucent · encrypted device sync. No network activity before explicit unlock. */
(function () {
  'use strict';
  const FILE = 'lucent-data/v3.json';
  const FORMAT = 'lucent.v3';
  const ENVELOPE = 'lucent.sync.1';
  const ITERATIONS = 600000;
  const MAX_BYTES = 700000;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder('utf-8', {fatal: true});
  const utf8 = text => encoder.encode(text);
  const shaPattern = /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/;
  const repoPattern = /^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?\/(?!\.{1,2}$)[a-z0-9._-]{1,100}$/i;
  const validRepo = repo => typeof repo === 'string' && repoPattern.test(repo) &&
    !/\.git$|github_pat_/i.test(repo);
  const canonical = data => JSON.stringify(data, (_, value) =>
    value && typeof value === 'object' && !Array.isArray(value)
      ? Object.fromEntries(Object.keys(value).sort().map(key => [key, value[key]]))
      : value);
  const hasData = x => x.base.length > 0 || Object.keys(x.changes).length > 0;
  function encode(bytes) {
    let str = '';
    for (let i = 0; i < bytes.length; i += 16384)
      str += String.fromCharCode(...bytes.subarray(i, i + 16384));
    return btoa(str);
  }
  function decode(base64) {
    if (typeof base64 !== 'string' || base64.length > 1500000) throw new Error();
    return Uint8Array.from(atob(base64), char => char.charCodeAt(0));
  }
  class Failure extends Error {
    constructor(message, state = 'error') {
      super(message);
      this.state = state;
    }
  }
  const fail = (message, state) => { throw new Failure(message, state); };
  const changed = () => fail('两端版本有变化。请重新检查后再选择，未按旧选择执行。', 'blocked');
  const invalidRemote = () => fail('云端文件格式或版本不兼容，未改动课表。请先检查云端备份。');
  const storageError = () => fail('无法保存同步记录。请检查本机存储空间和浏览器权限，然后重新连接。');
  const unsupported = '请通过 HTTPS 或本机 localhost 在支持 Web Crypto 的浏览器中打开。';

  function createSync(app, env) {
    const secure = !!(env.secure && globalThis.crypto?.subtle);
    const key = 'lucent.device-sync.v1:' + app.scope;
    const getSaved = () => {
      try {
        const raw = env.storage().getItem(key);
        if (!raw) return null;
        const m = JSON.parse(raw);
        if (!validRepo(m.repo) || !Number.isSafeInteger(m.id) || !m.branch ||
            !shaPattern.test(m.sha) || !/^[a-f0-9]{64}$/.test(m.digest) ||
            !Number.isFinite(m.time)) return null;
        return m;
      } catch { return null; }
    };
    let saved = getSaved();
    let session = null;
    let state;
    let nextTicket = 0;
    const announce = (code, label, message) => {
      const repo = session?.repo || saved?.repo || '';
      state = Object.freeze({
        code, label, message, repo, connected: !!session,
        working: !!session?.running, time: saved?.repo === repo ? saved.time : 0
      });
      env.publish(state);
      return state;
    };
    function idle() {
      if (!secure) return announce('unavailable', '暂不可用', unsupported);
      return saved ? announce('locked', '待解锁', '本机可离线编辑。重新连接后会检查两端的修改。')
                   : announce('idle', '仅本机', '连接后，课表、个人修改和外观会在本机加密，再同步至你的私有仓库。');
    }
    function lock() {
      const old = session;
      session = null;
      if (old) {
        old.controller?.abort();
        old.token = '';
        old.material = old.derived = old.confirm = old.hold = null;
      }
      saved = getSaved();
      return idle();
    }
    function alive(s) {
      if (s !== session) throw new Error();
    }
    function checkReady(s) {
      alive(s);
      if (!env.online()) fail('修改留在本机。保持此页解锁，网络恢复后会自动检查。', 'offline');
      if (app.busy()) fail('请先完成编辑或关闭课表面板，之后会继续检查。', 'busy');
    }
    function normalize(x, remote = false) {
      let value, text;
      try {
        if (x?.format !== FORMAT || !Array.isArray(x.base) || !x.changes || !x.prefs) throw new Error();
        value = app.validate(x);
        text = canonical(value);
        if (value?.format !== FORMAT || (remote && canonical(x) !== text))
          throw new Error();
      } catch {
        if (remote) invalidRemote();
        fail('本机课表未通过校验，请导出备份后检查。');
      }
      if (utf8(text).length > MAX_BYTES)
        fail('课表超过 700,000 字节。请先备份并精简内容，未覆盖任一端。');
      return {value, text};
    }
    function localSnapshot() {
      let data;
      try { data = app.snapshot(); }
      catch { fail('无法读取本机课表。请备份并检查浏览器存储权限。'); }
      return normalize(data);
    }
    function checkLocal(s, local) {
      checkReady(s);
      if (localSnapshot().text !== local.text)
        fail('本机刚有更改，稍后会按最新内容重新检查。', 'pending');
    }
    const hash = async bytes => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
      x => x.toString(16).padStart(2, '0')).join('');
    // Bound to this private repository's stable numeric ID, not its name, page URL or branch.
    const aad = id => utf8([ENVELOPE, id, FILE, FORMAT].join('|'));
    async function derived(s, salt) {
      alive(s);
      const name = encode(salt);
      if (s.derived?.name !== name) {
        const value = await crypto.subtle.deriveKey(
          {name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256'},
          s.material, {name: 'AES-GCM', length: 256}, false, ['encrypt', 'decrypt']);
        alive(s);
        s.derived = {name, value};
      }
      return s.derived.value;
    }
    async function encrypt(s, local, id) {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const aes = await derived(s, salt);
      const bytes = await crypto.subtle.encrypt(
        {name: 'AES-GCM', iv, additionalData: aad(id), tagLength: 128}, aes, utf8(local.text));
      return encode(utf8(JSON.stringify({
        format: ENVELOPE, kdf: 'PBKDF2-SHA256', iterations: ITERATIONS, cipher: 'AES-256-GCM',
        salt: encode(salt), iv: encode(iv), ciphertext: encode(new Uint8Array(bytes))
      })));
    }
    async function decrypt(s, file, id) {
      let salt, iv, bytes;
      try {
        if (file.type !== 'file' || file.path !== FILE || file.encoding !== 'base64' ||
            !shaPattern.test(file.sha) || file.size > 1000000) throw new Error();
        const obj = JSON.parse(decoder.decode(decode(file.content)));
        if (obj.format !== ENVELOPE || obj.kdf !== 'PBKDF2-SHA256' ||
            obj.iterations !== ITERATIONS || obj.cipher !== 'AES-256-GCM') throw new Error();
        salt = decode(obj.salt);
        iv = decode(obj.iv);
        bytes = decode(obj.ciphertext);
        if (salt.length !== 16 || iv.length !== 12 || bytes.length > MAX_BYTES + 16 ||
            bytes.length <= 16) throw new Error();
      } catch { invalidRemote(); }
      const aes = await derived(s, salt);
      let plain, x;
      try {
        plain = await crypto.subtle.decrypt(
          {name: 'AES-GCM', iv, additionalData: aad(id), tagLength: 128}, aes, bytes);
      } catch {
        fail('口令不正确或密文已损坏。请重新连接，未更改本机或云端数据。', 'auth');
      }
      try { x = JSON.parse(decoder.decode(plain)); } catch { invalidRemote(); }
      const normalized = normalize(x, true);
      return {...normalized, sha: file.sha, digest: await hash(utf8(normalized.text))};
    }

    // Fixed origin + no redirects, proxy, cookies or referrer. Never follow a URL from a response.
    async function github(s, suffix, put) {
      checkReady(s);
      const controller = new AbortController();
      s.controller = controller;
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        const options = {
          method: put ? 'PUT' : 'GET', mode: 'cors', credentials: 'omit', redirect: 'error',
          referrerPolicy: 'no-referrer', cache: 'no-store', signal: controller.signal,
          headers: {Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + s.token}
        };
        if (put) {
          options.headers['Content-Type'] = 'application/json';
          options.body = JSON.stringify(put);
        }
        const response = await env.fetch('https://api.github.com/repos/' + s.repo + suffix, options);
        alive(s);
        const status = response.status;
        if (status === 404 && suffix && !put) return null;
        if (status === 401) fail('令牌无效或已到期。请用此仓库专用的细粒度令牌重新连接。', 'auth');
        if (status === 429 || (status === 403 && response.headers?.get('x-ratelimit-remaining') === '0'))
          fail('GitHub 请求过于频繁。自动检查已暂停，请稍后手动重试。', 'blocked');
        if (status === 403 || status === 404)
          fail('无法访问私有仓库。请核对仓库名、令牌授权范围、Contents 读写权限和分支规则。', 'auth');
        if (status === 409 || status === 422)
          fail('GitHub 未接受写入。远端可能已变化，或分支不允许提交。请重新检查。', 'blocked');
        if (status >= 500) fail('GitHub 暂不可用。恢复后会先核对两端版本再同步。', 'retry');
        if (status !== 200 && !(put && status === 201))
          fail('GitHub 请求失败（' + status + '），自动检查已暂停。');
        const text = await response.text();
        alive(s);
        if (text.length > 2000000) invalidRemote();
        let json;
        try { json = JSON.parse(text); } catch { invalidRemote(); }
        if (!json || typeof json !== 'object') invalidRemote();
        return json;
      } catch (e) {
        if (e instanceof Failure) throw e;
        alive(s);
        fail('连接中断，正在保留本机修改。恢复后会先检查云端版本。', env.online() ? 'retry' : 'offline');
      } finally {
        clearTimeout(timeout);
        s.controller = null;
      }
    }
    async function inspect(s) {
      const repo = await github(s, '');
      if (repo.private !== true || repo.visibility !== 'private')
        fail('仅支持私有仓库。已停止连接，未向该仓库发送课表。', 'auth');
      if (repo.full_name?.toLowerCase() !== s.repo || !Number.isSafeInteger(repo.id) ||
          !repo.id || !repo.default_branch || typeof repo.default_branch !== 'string')
        fail('仓库信息不符。请检查名称，并确保仓库已用 README 初始化。', 'auth');
      if (repo.archived || repo.disabled || repo.permissions?.push === false)
        fail('仓库不可写。请检查归档状态、分支或令牌的 Contents 读写权限。', 'auth');
      const previous = s.bound || s.base;
      if (previous && (previous.id !== repo.id || previous.branch !== repo.default_branch))
        fail('仓库身份或默认分支已更改。已中止同步，请先核对仓库。', 'auth');
      s.bound = {id: repo.id, branch: repo.default_branch};
      return s.bound;
    }
    function success(s, sha, digest, message) {
      alive(s);
      const meta = {repo: s.repo, ...s.bound, sha, digest, time: Date.now()};
      s.base = meta;
      s.confirm = null;
      try { env.storage().setItem(key, JSON.stringify(meta)); }
      catch { storageError(); }
      saved = meta;
      return ['synced', '已同步', message];
    }
    async function upload(s, local, sha, explicit = false) {
      if (!hasData(local.value) && !(explicit && sha))
        fail('本机没有课表，未覆盖云端。');
      const content = await encrypt(s, local, s.bound.id);
      // Recheck privacy and repository identity immediately before a conditional write.
      const repo = await inspect(s);
      checkLocal(s, local);
      const result = await github(s, '/contents/' + FILE, {
        branch: repo.branch, message: 'Update encrypted timetable', content, ...(sha ? {sha} : {})
      });
      alive(s);
      if (result.content?.path !== FILE || !shaPattern.test(result.content?.sha))
        fail('无法核实提交结果，请重新检查。', 'blocked');
      const done = success(s, result.content.sha, local.digest, '已加密上传。此页解锁期间会自动同步。');
      if (localSnapshot().text !== local.text) return ['pending', '待同步', '上传时又有修改，将继续同步最新内容。'];
      return done;
    }
    function download(s, local, remote) {
      checkLocal(s, local);
      // The application commits the verified snapshot synchronously and atomically.
      try {
        app.apply(remote.value);
        if (localSnapshot().text !== remote.text) throw new Error();
      } catch {
        fail('本机未能完整保存云端版本。请检查存储空间并重新核对，未向云端写入。');
      }
      return success(s, remote.sha, remote.digest, '已解密并保存到本机，课表已更新。');
    }
    function hold(s, kind, local, remote, message) {
      s.hold = {kind, local, remote, ticket: ++nextTicket};
      return [kind, kind === 'create' ? '首次上传' : '版本冲突', message];
    }
    async function reconcile(s, action) {
      checkReady(s);
      const local = localSnapshot();
      local.digest = await hash(utf8(local.text));
      if (action && action.hold.local.digest !== local.digest) changed();
      const {id, branch} = await inspect(s);
      const file = await github(s, '/contents/' + FILE + '?ref=' + encodeURIComponent(branch));
      checkLocal(s, local);
      if (action && (file?.sha || null) !== (action.hold.remote?.sha || null)) changed();
      if (!file) {
        if (s.base || s.verified)
          fail('先前的云端文件已不在默认分支。请在 GitHub 恢复文件或改用新私有仓库，未自动重建。', 'auth');
        if (!app.hasData()) return ['empty', '没有可同步的课表', '此仓库还没有备份。请先在本机导入完整课表。'];
        if (!action) return hold(s, 'create', local, null, '仓库还没有课表。请再次输入加密口令，确认创建首份密文。');
        if (action.mode !== 'create') changed();
        if (action.confirm !== s.confirm)
          return hold(s, 'create', local, null, '两次口令不一致，未上传。请重新确认，或断开后重新输入。');
        return upload(s, local, null);
      }
      const remote = await decrypt(s, file, id);
      checkLocal(s, local);
      s.verified = true;
      s.confirm = null;
      if (local.digest === remote.digest)
        return success(s, remote.sha, local.digest, '两端内容一致。此页解锁期间会自动同步。');
      if (action) {
        if (action.hold.remote?.digest !== remote.digest) changed();
        if (action.mode === 'remote') return download(s, local, remote);
        if (action.mode === 'local') return upload(s, local, remote.sha, true);
        changed();
      }
      // A truly fresh installation may pull silently. A cleared device or cloud must
      // never silently erase a populated version, or resurrect a deletion.
      if (!app.hasData() && !s.base) {
        const blank = app.validate({format: FORMAT, base: [], catalog: {}, archive: [],
          identity: {}, changes: {}, prefs: {}});
        if (canonical(blank) === local.text) return download(s, local, remote);
      }
      if (!app.hasData() || !hasData(remote.value))
        return hold(s, 'conflict', local, remote, !app.hasData()
          ? '本机没有日程，但与云端不同。为避免丢失修改，请选择要保留的版本。'
          : '云端课表为空。已保留本机版本，请先备份并核对。');
      if (s.base?.digest === local.digest) return download(s, local, remote);
      if (s.base?.digest === remote.digest) return upload(s, local, remote.sha);
      return hold(s, 'conflict', local, remote, s.base
        ? '两端都有修改，自动同步已暂停。先备份，再选择要保留的完整版本。'
        : '本机与云端内容不同。未覆盖任何一端，请先核对再选择。');
    }

    async function run(s, action, raw) {
      if (!s || s !== session || s.running) return state;
      s.running = true;
      s.hold = null;
      announce('working', '同步中', '正在检查私有仓库和两端版本…');
      let result;
      try {
        if (raw) {
          try {
            [s.material, s.confirm] = await Promise.all([
              crypto.subtle.importKey('raw', raw, 'PBKDF2', false, ['deriveKey']), hash(raw)
            ]);
          } finally { raw.fill(0); }
        }
        if (action?.raw) {
          try { action.confirm = await hash(action.raw); }
          finally { action.raw.fill(0); }
        }
        result = await reconcile(s, action);
      } catch (e) {
        if (session !== s) return state;
        const type = e instanceof Failure ? e.state : 'error';
        const label = {
          offline: '已离线', pending: '待同步', busy: '等待编辑完成',
          retry: '等待重连', blocked: '需要检查', auth: '连接已停止'
        }[type] || '同步未完成';
        if (type === 'auth') lock();
        result = [type, label, e instanceof Failure ? e.message : '同步未完成，请检查本机课表与浏览器设置。'];
      }
      s.running = false;
      if (session !== s && result[0] !== 'auth') return state;
      return announce(...result);
    }
    function unlock(repo, token, password) {
      if (session) return state;
      if (!secure) return idle();
      repo = repo.trim().toLowerCase();
      token = token.trim();
      const invalid = message => announce('invalid', '检查输入', message);
      if (!validRepo(repo)) return invalid('请按「用户名/仓库名」填写，不要粘贴网址。');
      if (!/^github_pat_[A-Za-z0-9_]{20,245}$/.test(token))
        return invalid('请使用以 github_pat_ 开头、仅授权给该仓库的细粒度令牌。');
      if (Array.from(password).length < 12 || !password.trim() || password.length > 256 ||
          password.trim() === token || /^github_pat_/i.test(password.trim()))
        return invalid('请设置独立的加密口令，至少 12 个字符，不能与令牌相同。');
      saved = getSaved();
      session = {repo, token, base: saved?.repo === repo ? saved : null};
      return run(session, null, utf8(password));
    }
    function choose(mode, ticket, password = '') {
      const hold = session?.hold;
      if (!hold || hold.ticket !== ticket ||
          !(hold.kind === 'create' ? mode === 'create' : ['local', 'remote'].includes(mode))) return state;
      return run(session, {mode, hold, raw: mode === 'create' ? utf8(password) : null});
    }
    function check(manual = false) {
      if (!session || session.running || (!manual && (session.hold || ['blocked', 'error'].includes(state.code))))
        return state;
      return run(session);
    }
    function offline() {
      if (!session || session.hold || ['blocked', 'error'].includes(state.code)) return;
      if (session.running) { session.controller?.abort(); return; }
      announce('offline', '已离线', '修改留在本机。保持此页解锁，网络恢复后会自动检查。');
    }
    function modified() {
      if (!session || session.running || ['blocked', 'error'].includes(state.code)) return;
      if (session.hold) {
        session.hold = null;
        announce('blocked', '需要检查', '本机内容已变化，先前选择已失效。请手动重新检查。');
      } else if (!env.online()) offline();
      else announce('pending', '待同步', '本机有新修改，正在等待同步。');
    }
    idle();
    return Object.freeze({unlock, lock, choose, check, modified, offline,
      status: () => state, details: () => session?.hold});
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {createSync};
    return;
  }

  function install(app) {
    const panel = document.createElement('dialog');
    panel.id = 'lucent-sync';
    panel.setAttribute('aria-labelledby', 'ls-title');
    panel.innerHTML = `
<div class="ls-header">
  <h2 id="ls-title">设备同步</h2>
  <button type="button" id="ls-close" aria-label="关闭设备同步">
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true"><path d="M5 5L15 15M5 15L15 5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
  </button>
</div>
<div class="ls-scroll">
  <section class="ls-status" role="status" aria-live="polite" aria-atomic="true">
    <div><b id="ls-label"></b><span id="ls-time"></span></div>
    <p id="ls-message"></p>
  </section>
  <div id="ls-setup" class="ls-stack">
    <label>GitHub 私有仓库
      <input id="ls-repo" type="text" placeholder="用户名/仓库名" maxlength="140" autocomplete="off" autocapitalize="none" spellcheck="false">
    </label>
    <label>细粒度访问令牌
      <input id="ls-token" type="password" placeholder="github_pat_…" maxlength="256" autocomplete="off" autocapitalize="none" spellcheck="false">
    </label>
    <label>课表加密口令
      <input id="ls-pass" type="password" placeholder="各设备使用同一口令，至少 12 个字符" maxlength="256" autocomplete="off" autocapitalize="none" spellcheck="false">
    </label>
    <p>令牌只发给 GitHub，口令不离开此页。刷新或关闭页面后需重新输入。</p>
    <button type="button" class="ls-primary" id="ls-connect">连接并同步</button>
    <details>
      <summary>首次使用，如何准备？</summary>
      <ol>
        <li>在 GitHub 新建独立的私有数据仓库，添加 README。不要用网站源码仓库。</li>
        <li>在 GitHub 设置的 Developer settings → Personal access tokens → Fine-grained tokens 中创建有期限的令牌。仅选该仓库，授予 Contents 读写权限。</li>
        <li>请在可信设备上输入令牌和独立的长口令。新建备份需再次确认口令；其他设备填同一仓库和口令，可各用不同的令牌。</li>
      </ol>
      <p>私有仓库保留加密提交历史。请妥善保存口令，丢失后无法解密。此浏览器中的原课表和导出的 JSON 仍是明文。</p>
    </details>
  </div>
  <div id="ls-active" class="ls-stack" hidden>
    <div><b id="ls-name"></b><p id="ls-note"></p></div>
    <div id="ls-first" class="ls-stack" hidden>
      <label>确认首次上传的口令
        <input id="ls-confirm" type="password" maxlength="256" autocomplete="off" placeholder="再次输入刚才的加密口令" autocapitalize="none" spellcheck="false">
      </label>
      <button type="button" class="ls-primary" id="ls-create">加密并首次上传</button>
    </div>
    <div id="ls-conflict" class="ls-stack" hidden>
      <div class="ls-pair">
        <div class="ls-version"><b>本机</b><p id="ls-local-count"></p><button type="button" id="ls-backup-local">备份本机</button></div>
        <div class="ls-version"><b>云端</b><p id="ls-remote-count"></p><button type="button" id="ls-backup-remote">备份云端</button></div>
      </div>
      <details>
        <summary id="ls-diffs"></summary>
        <ul id="ls-list"></ul>
      </details>
      <p>导出的是明文 JSON，包含课表与个人备注，请妥善保存。</p>
      <div class="ls-pair" id="ls-options">
        <button type="button" id="ls-use-local">保留本机版</button>
        <button type="button" id="ls-use-remote">保留云端版</button>
      </div>
      <div class="ls-stack" id="ls-verify" hidden>
        <p id="ls-warning"></p>
        <div class="ls-pair">
          <button type="button" id="ls-cancel">取消</button>
          <button type="button" id="ls-replace" class="ls-primary">确认替换</button>
        </div>
      </div>
    </div>
    <div class="ls-pair">
      <button type="button" id="ls-lock">断开并锁定</button>
      <button type="button" class="ls-primary" id="ls-check">立即同步</button>
    </div>
    <p>关闭此面板后，页面仍会同步。断开或刷新可清除本页的令牌与密钥，不会删除课表。</p>
  </div>
</div>
`;
    document.body.append(panel);
    const el = id => panel.querySelector('#ls-' + id);
    const clearSecrets = () => {
      el('token').value = el('pass').value = el('confirm').value = '';
    };
    let client, timer, mode, ticket, failures = 0, nextAuto = 0;
    const userChoices = ['create', 'conflict'];
    function schedule(state) {
      clearTimeout(timer);
      if (!state.connected || state.working || document.hidden ||
          ['offline', 'create', 'conflict', 'blocked', 'error'].includes(state.code)) return;
      const delay = {
        retry: Math.min(180000, 12000 * (2 ** Math.min(failures, 4))),
        busy: 3000, pending: Math.max(1700, nextAuto - Date.now())
      }[state.code] || 60000;
      timer = setTimeout(() => {
        if (state.code === 'pending') nextAuto = Date.now() + 9000;
        client.check();
      }, delay);
    }
    function publish(state) {
      if (!client) return;
      if (state.code === 'retry') failures++;
      if (state.code === 'synced') failures = 0;
      if (panel.open) draw(state);
      window.dispatchEvent(new CustomEvent('lucent-sync-status', {detail: state}));
      schedule(state);
    }
    client = createSync(app, {
      secure: window.isSecureContext && ['https:', 'http:'].includes(location.protocol),
      storage: () => window.localStorage,
      online: () => navigator.onLine !== false,
      fetch: (url, init) => window.fetch(url, init),
      publish
    });

    function confirmChoice(choice) {
      mode = choice;
      el('options').hidden = !!mode;
      el('verify').hidden = !mode;
      if (!mode) { el('warning').textContent = ''; return; }
      const chosen = client.details()?.[mode]?.value;
      const empty = chosen && !hasData(chosen);
      el('warning').textContent = mode === 'local'
        ? empty ? '本机课表为空，继续将清空云端日程。确定替换？'
          : '使用此设备的整份课表替换云端版本？其他设备下次同步也会收到此版本。'
        : empty ? '云端课表为空，继续将清空本机日程。确定替换？'
          : '使用云端整份课表替换本机版本？本机未同步的修改将被替换。';
    }
    function drawDifferences(hold) {
      const a = hold.local.value, b = hold.remote.value;
      const records = x => new Map(x.base.map(e => [e.id, e]));
      const ids = x => [...x.base.map(e => e.id), ...Object.keys(x.changes)];
      const left = records(a), right = records(b);
      const describe = (x, item, change) => {
        if (change?.removed) return '已移除';
        if (!item && !change) return '无此项';
        const e = {...item, ...change};
        return [e.title || x.catalog[e.k]?.[0] || e.k,
          Number.isInteger(e.d) && '第 ' + (Math.floor(e.d / 7) + 1) + ' 周 · 周' + '一二三四五六日'[e.d % 7],
          e.time || e.s && (e.s + '–' + e.z + ' 节'), e.room, e.teacher,
          e.memo, e.confirmed && '已确认', e.tag, e.note, e.hue != null && '色相 ' + e.hue]
          .filter(Boolean).join(' · ') || '内容变更';
      };
      const lines = [];
      for (const id of new Set([...ids(a), ...ids(b)])) {
        const p = [left.get(id), a.changes[id]], q = [right.get(id), b.changes[id]];
        if (canonical(p) !== canonical(q))
          lines.push('本机：' + describe(a, ...p) + '\n云端：' + describe(b, ...q));
      }
      if (canonical(a.identity) !== canonical(b.identity)) lines.push('两端课表标识不同。');
      if (canonical(a.prefs) !== canonical(b.prefs)) lines.push('两端外观或显示偏好不同。');
      if (canonical(a.catalog) !== canonical(b.catalog) || canonical(a.archive) !== canonical(b.archive))
        lines.push('两端课程目录或校历资料不同。');
      if (!lines.length) lines.push('两端课表的排列顺序或附加资料不同。');
      el('list').replaceChildren();
      for (const text of lines) {
        const li = document.createElement('li');
        li.textContent = text;
        el('list').append(li);
      }
      el('diffs').textContent = '查看差异（' + lines.length + '）';
    }
    const count = x => '原表 ' + x.base.length + ' 条 · 修改 ' + Object.keys(x.changes).length + ' 项';
    function draw(state) {
      const hold = client.details();
      panel.dataset.state = state.code;
      el('label').textContent = state.label;
      el('time').textContent = state.time ? '上次同步 ' + new Date(state.time).toLocaleString('zh-CN', {
        month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false
      }) : '';
      el('message').textContent = state.message;
      el('setup').hidden = state.connected || state.code === 'unavailable';
      el('active').hidden = !state.connected;
      el('first').hidden = state.code !== 'create';
      el('conflict').hidden = state.code !== 'conflict';
      el('name').textContent = state.repo;
      if (!el('repo').value && state.repo) el('repo').value = state.repo;
      if (state.code !== 'working' && el('message').getBoundingClientRect().bottom <
          panel.querySelector('.ls-scroll').getBoundingClientRect().top)
        panel.querySelector('.ls-scroll').scrollTop = 0;
      el('note').textContent = state.code === 'create' ? count(hold.local.value)
        : state.code === 'conflict' ? '选择后将再次核验两端版本，不会自动合并冲突。'
        : '保存后自动同步。回到前台或恢复联网时立即检查，在前台每分钟检查一次。';
      el('check').disabled = state.working;
      el('check').classList.toggle('ls-primary', !userChoices.includes(state.code));
      el('check').textContent = state.working ? '正在同步…' :
        ['blocked', 'conflict', 'error', 'create'].includes(state.code) ? '重新检查' : '立即同步';
      if (ticket !== hold?.ticket) {
        ticket = hold?.ticket;
        el('confirm').value = '';
        confirmChoice(null);
        el('list').replaceChildren();
        if (hold?.kind === 'conflict') {
          el('local-count').textContent = count(hold.local.value);
          el('remote-count').textContent = count(hold.remote.value);
          drawDifferences(hold);
        }
      }
    }
    function open() {
      if (panel.open) return;
      draw(client.status());
      panel.showModal();
      panel.querySelector('.ls-scroll').scrollTop = 0;
    }
    function close() {
      clearSecrets();
      confirmChoice(null);
      ticket = null;
      el('list').replaceChildren();
    }
    function backup(which) {
      const h = client.details();
      if (h?.kind !== 'conflict' || h.ticket !== ticket) return;
      const a = document.createElement('a');
      const blob = new Blob([h[which].text], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      a.href = url;
      a.download = 'Lucent-' + (which === 'local' ? '本机' : '云端') + '-' + Date.now() + '.json';
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    }
    const click = (id, fn) => el(id).addEventListener('click', fn);
    click('close', () => panel.close());
    click('connect', () => {
      client.unlock(el('repo').value, el('token').value, el('pass').value);
      clearSecrets();
    });
    click('lock', () => { clearSecrets(); client.lock(); });
    click('check', () => client.check(true));
    click('create', () => {
      client.choose('create', ticket, el('confirm').value);
      clearSecrets();
    });
    for (const side of ['local', 'remote']) {
      click('backup-' + side, () => backup(side));
      click('use-' + side, () => confirmChoice(side));
    }
    click('cancel', () => confirmChoice(null));
    click('replace', () => client.choose(mode, ticket));
    panel.addEventListener('close', close);
    panel.addEventListener('keydown', event => {
      if (event.key !== 'Enter' || event.isComposing || event.target.tagName !== 'INPUT') return;
      event.preventDefault();
      if (event.target === el('confirm')) el('create').click();
      else if (event.target === el('pass')) el('connect').click();
      else el(event.target === el('repo') ? 'token' : 'pass').focus();
    });
    app.onChange(() => client.modified());
    window.addEventListener('offline', () => client.offline());
    window.addEventListener('online', () => client.check());
    window.addEventListener('pagehide', () => { close(); client.lock(); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearTimeout(timer);
      else if (client.status().connected) client.check();
    });
    window.LucentSync = Object.freeze({open, status: client.status});
    publish(client.status());
  }
  if (window.LucentApp) install(window.LucentApp);
})();

