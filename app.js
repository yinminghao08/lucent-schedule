(function(){
'use strict';
if(window.top!==window.self){
  try { if(window.top.location.origin!==location.origin) throw Error('origin'); }
  catch { document.body.textContent='请直接打开课程表页面。';return; }
}


/* A small vector landscape. Every contour and colour is computed once on theme change. */
function makeWallpaper(style,night){
 const W=2048,H=1360;
 let seed=2798;const rnd=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const grad=(id,colors,atts='x1="0" x2="0" y1="0" y2="1"')=>`<linearGradient id="${id}" ${atts}>${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
 const radial=(id,color,op=1)=>`<radialGradient id="${id}"><stop stop-color="${color}" stop-opacity="${op}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
 const p=(d,fill,attr='')=>`<path d="${d}" fill="${fill}" ${attr}/>`;
 const ellipse=(x,y,w,h,fill,a=1)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill}" opacity="${a}"/>`;
 const wrap=v=>`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg width="2048" height="1360" viewBox="0 0 2048 1360" xmlns="http://www.w3.org/2000/svg">${v}</svg>`)}`;
 if(style===2){
   let stops=night?['#221953','#3159c9','#61d3dd','#4754e9','#20133f']:['#bedcf8','#7288ef','#b9d2ff','#68c0f9','#ddf6ee'];
   let str=grad('a',stops,'x1="0" x2="1" y1="0" y2="1"')+grad('b',night?['#a0fcff','#4385d9','#333d7d','#501085']:['#f2fdff','#8fe4fb','#3657ce','#ad74f0'],'x1=".4" x2=".5" y1="0" y2="1"')+grad('c',night?['#f094af','#ab5c9d','#3d2487','#153ba2']:['#fff6db','#ffbda7','#f08fc8','#7663f5'])+radial('w','#fff4ea',.7)+radial('t','#87faff',.8);
   str+='<rect width="2048" height="1360" fill="url(#a)"/>'+ellipse(1500,660,960,980,'url(#w)')+ellipse(340,140,700,640,'url(#t)');
   str+=p('M-100 470C580 -380 580 827 1410 452 Q1830 265 2150 -120 V1480H-100Z','url(#c)')+ellipse(600,790,670,530,'url(#w)');
   str+=p('M-60 760 C650 1800 1130 -140 2110 330V1480H-60Z','url(#b)')+p('M-80 256Q80 880 656 936C1100 969 1154 311 2120 980V1500H-80Z','url(#a)','opacity=".85"');
   str+=p('M-30 866 C870 1730 1200 241 2120 1200V1460H-30Z','url(#b)')+ellipse(1320,1320,650,230,'url(#t)');
   if(night)str+='<rect width="2048" height="1360" fill="#05142e" opacity=".36"/>';
   return wrap(str);
 }
 const warm=style===1;
 const sky=night&&warm?['#291838','#492659','#743f67','#bb6b79']:night?['#07182f','#182959','#4a5183','#af81a0']:warm?['#b5abe9','#f3cccc','#ffdac2','#ffedd2']:['#70b6f6','#b8dcff','#e4eaff','#ffdbbd'];
 const water=night&&warm?['#8a5b7e','#563565','#351c4d','#231836']:night?['#54497c','#272e6a','#152253','#071732']:warm?['#ffc6bb','#da96ac','#8660a4','#523e84']:['#b8c6f1','#71a7e0','#417dcc','#20549f'];
 const mountain=night&&warm?['#875788','#744877','#592e58','#3d204c','#25133a']:night?['#696098','#434576','#2a335e','#19284b','#101a37']:warm?['#dfa2aa','#c285a7','#9c6b93','#75487c','#422863']:['#a9b8e6','#8ea5df','#657fc3','#436ab2','#204388'];
 const sun=night?'#cadcff':'#fff6d8';
 let v=grad('sky',sky)+grad('lake',water)+grad('snow',night?['#a5c2ff','#6577b2']:['#fffcfc','#bcd2fb'])+radial('flare',sun)+radial('gold',night?'#ac8eff':'#ffe7c3',.85)+radial('haze','#f5f8ff',.56);
 v+='<rect width="2048" height="852" fill="url(#sky)"/>'+ellipse(472,529,960,501,'url(#gold)')+ellipse(415,441,425,410,'url(#flare)')+ellipse(415,441,66,66,sun);
 if(night)v+=seq(210,()=>ellipse(~~(rnd()*2048),~~(rnd()*500),1,1,'white',rnd().toFixed(1)));
 else v+=seq(80,()=>ellipse(~~(rnd()*2360-170),~~(rnd()*386+127),~~(rnd()*350+85),~~(rnd()*24+3),'url(#haze)',.68));
 function ridge(nodes,amp){
    let arr=[];
    function extend(x,y,u,v,a){
      if(u-x<5){arr.push([Math.round(x),Math.round(y)]);return}
      let m=(x+u)/2,b=(y+v)/2+a*(rnd()-.5);
      extend(x,y,m,b,a*.61);extend(m,b,u,v,a*.61)
    }
    for(let i=1;i<nodes.length;i++)extend(...nodes[i-1],...nodes[i],amp*Math.min(1,(nodes[i][0]-nodes[i-1][0])/130));
    arr.push(nodes[nodes.length-1]);return arr;
 }
 const line=pts=>'M'+pts.map(x=>x.join(' ')).join('L');
 const r1=ridge([[-10,400],[105,488],[340,640],[681,502],[843,610],[1240,345],[1370,510],[1632,430],[1873,517],[2050,275]],150);
 const r2=ridge([[-10,360],[158,483],[412,662],[920,502],[1110,587],[1310,411],[1504,310],[1784,506],[2050,397]],120);
 const r3=ridge([[-10,580],[187,522],[492,725],[921,716],[1230,594],[1340,628],[1720,416],[1880,520],[2050,452]],110);
 const r4=ridge([[-10,580],[190,675],[320,752],[820,792],[1136,798],[1582,689],[1710,606],[2050,520]],54);
 [r1,r2,r3,r4].forEach((r,i)=>{
   v+=p(line(r)+'V856H-10Z',mountain[i]);
   if(i<2){
    const snow=r.map(([x,y])=>[x,Math.round(y+Math.max(0,552-y)*(.2+rnd()*.6))]);
    v+=p(line(r)+'L'+snow.reverse().map(([x,y])=>x+' '+y).join('L')+'Z','url(#snow)','opacity=".73"');
   }
   v+=ellipse(475,735+i*42,1490,250,'url(#gold)',.58);
 });
 v+='<rect y="833" width="2048" height="527" fill="url(#lake)"/>';
 [r4,r3].forEach((r,i)=>{v+=p(line(r.map(([x,y])=>[x,Math.round(833+(842-y)*.83)]))+'V832H-10Z',mountain[3-i],'opacity=".34"')});
 v+=ellipse(416,860,660,240,'url(#gold)',.9);
 for(let i=0;i<370;i++){
   const t=rnd(),x=~~(rnd()*2090),y=~~(833+530*t);
   v+=ellipse(x,y,~~(rnd()*95+4),+(rnd()*(2*t+.4)).toFixed(1),rnd()<.45?'white':mountain[3],+.16);
 }
 for(let i=0;i<100;i++){
   const t=rnd();v+=ellipse(Math.round(414+(rnd()-.5)*(127+220*t)),Math.round(833+t**2*470),Math.round(rnd()*27+2),.7+t,sun,.5*(1-t)+.2);
 }
 function shore(nodes,fill){
   const r=ridge(nodes,47);v+=p(line(r)+'H'+nodes[0][0]+'Z',fill);
   for(let [x,y] of r){
     let a=~~(Math.min(70,Math.abs(y-nodes.at(-1)[1])*.57)*(.32+rnd()*.96)),w=~~(a*.18);
     if(a>6)v+=p('M'+x+' '+(y-a)+'l'+w+' '+(a+8)+'h-'+(2*w)+'Z',fill);
   }
 }
 shore([[0,613],[122,739],[226,846],[427,893]],mountain[4]);
 shore([[0,772],[237,964],[411,1003],[481,1005]],night?'#10172c':warm?'#462d62':'#143571');
 v+=p('M2048 712L1844 793L1680 903L1413 954L2048 956Z',mountain[4]);
 v+=p('M2048 892Q1766 1132 1413 1189T962 1360H2048Z',night?'#0b1534':warm?'#432059':'#142e66');
 for(let [x,y,size] of [[485,919,1],[704,995,1.7],[1515,867,.61]]){
   v+=`<g transform="translate(${x},${y}) scale(${size})">${p('M-18 -3L17 -3L10 1H-10Z','#254370')}${p('M0 -5V-43L-14 -5ZM2 -6V-34L12 -6Z',sun)}${p('M0 5V39L-9 5ZM2 6V30L10 6Z',sun,'opacity=".28"')}</g>`
 }
 for(let [x,y,size] of [[278,233,1],[313,207,.8],[226,180,.68],[245,228,.47],[482,322,.6]]){
   v+=`<path d="M-18 0Q-7 -1 0 6Q7 -5 18 -6Q4 -2 1 9Z" fill="${night?'#dbeaff':'#355279'}" transform="translate(${x},${y}) scale(${size})"/>`
 }
 return wrap(v)
}


/* One WebGL2 context draws a few glass surfaces directly from the known wallpaper.
   No DOM capture. A retained frame and geometry cache keep idle work at zero. */
const Optics=(()=>{
 const cv=document.getElementById('lens'), paper=document.getElementById('paper'), root=document.documentElement;
 let gl=null,program=null,texture=null,img=null,mode='',ready=false,failed=false,els=[],attrs={},raf=0,pr=0,hover=null,evt=null,pref={},active=false,motion=false;
 const vtx=`#version 300 es
 uniform vec4 rect;
 uniform vec2 screenSize;
 out vec2 p;
 void main(){
   vec2 corner=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));
   p=(corner-.5)*rect.zw;
   vec2 q=(rect.xy+corner*rect.zw)/screenSize;
   gl_Position=vec4(q*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
 }`;
 const frag=`#version 300 es
 precision highp float;
 in vec2 p;
 uniform sampler2D picture;
 uniform vec4 rect, framing, tune;
 uniform vec2 screenSize, surface, tableMid;
 uniform vec3 light;
 out vec4 color;
 vec3 readwall(vec2 uv,float lod){
   return textureLod(picture,clamp(uv,vec2(.001),vec2(.999)),lod).rgb;
 }
 void main(){
   vec2 halfsize=rect.zw*.5;
   float radius=min(min(halfsize.x,halfsize.y),surface.x);
   vec2 delta=abs(p)-halfsize+radius;
   vec2 outside=max(delta,0.);
   float dist=radius-length(outside)-min(max(delta.x,delta.y),0.);
   if(dist<0.)discard;
   vec2 normal=sign(p)*(length(outside)>.001?normalize(outside):(delta.x>delta.y?vec2(1.,0.):vec2(0.,1.)));
   float hero=surface.y;
   // Half-elliptic bevel: a continuous normal, with a flat, clear center.
   float strength=tune.x;
   bool tile=hero<0.;
   hero=max(0.,hero);
   float width=min(radius*.82,min(halfsize.x,halfsize.y)*.54);
   width=tile?min(5.5,width):min(width,18.+hero*1.);
   if(tile&&dist>=width)discard;
   float lip=clamp(1.-dist/width,0.,1.);
   float slope=lip*lip*(2.55-1.55*lip);
   float theta=asin(min(.997,slope));
   float refracted=asin(sin(theta)/1.49);
   float bend=tan(theta-refracted);
   vec2 uvScale=framing.zw/screenSize;
   vec2 ray=p+rect.xy+halfsize;
   // Slight magnification through the slab, pronounced reverse image at the lip.
   vec2 slab=tile?ray-tableMid:p;
   vec2 warp=slab*(.019+.025*hero)+normal*bend*(tile?12.:(44.+hero*7.));
   vec2 uv=framing.xy+(ray-warp*tune.y*strength)*uvScale;
   float frost=tune.z*(1.-.4*hero)*(1.-.94*lip);
   float lod=log2(max(1.,uvScale.x*2048.*(.69+frost*.84)));
   vec3 col=readwall(uv,lod);
   if(!tile && lip>0. && light.x>0.){
     vec2 split=normal*uvScale*bend*light.x*(2.9+1.1*hero)*tune.y*strength;
     col.r=readwall(uv+split,lod).r;
     col.b=readwall(uv-split,lod).b;
   }
   // High blur is opt-in. A clear surface costs only one sample in its center.
   if(frost>1.){
     vec2 sh=uvScale*.4*frost;
     vec3 soft=.25*(readwall(uv+sh,lod)+readwall(uv-sh,lod)+readwall(uv+vec2(sh.x,-sh.y),lod)+readwall(uv+vec2(-sh.x,sh.y),lod));
     col=mix(col,soft,.54*smoothstep(1.,4.,frost));
   }
   float lum=dot(col,vec3(.2126,.7152,.0722));
   col=clamp(mix(vec3(lum),col,tune.w),0.,1.);
   // Keep ink legible over dark shores without washing out the sky or the rim.
   float night=light.z;
   float exposure=mix(1.-smoothstep(.08,.83,lum),smoothstep(.18,.80,lum),night);
   float veil=mix(.16+.37*exposure,.08+.54*exposure,night);
   veil*=1.-(tile?.4:.92)*smoothstep(.02,.68,lip);
   col=mix(col,mix(vec3(.947,.978,1.),vec3(.034,.081,.167),night),veil);
   if(!tile && lip>0.){
     // Directional soft-box reflection, internal shadow, and a hairline caustic.
     float alignment=dot(normal,vec2(-.6,-.8));
     float spec=pow(abs(alignment),3.);
     float flare=light.y*strength;
     vec3 bands=(vec3(dist)-vec3(4.4,1.6,8.6))*vec3(.38,1.42,.57);
     vec3 radiance=exp(-bands*bands);
     float valley=radiance.x,caustic=radiance.y,bounce=radiance.z;
     col*=1.-strength*(.17-.065*alignment)*valley;
     vec2 mirror=framing.xy+(ray-normal*(48.+125.*slope))*uvScale;
     col=mix(col,readwall(mirror,2.2),slope*.22*min(flare,1.));
     float rim=caustic*(.19+.71*spec)+bounce*(.024+.11*spec)+slope*(.015+.06*spec);
     col+=vec3(.9,.973,1.)*rim*flare;
   }
   color=vec4(col,1.);
 }`;
 function status(kind){
   root.dataset.fx=kind;
   let label=document.getElementById('fxStatus');
   if(label)label.textContent=({off:'已关闭',gpu:'WebGL 2 · 实时折射',soft:'轻量磨砂',flat:'实色模式'})[kind]
 }
 function compile(type,src){
   const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s
 }
 function boot(){
   gl=cv.getContext('webgl2',{alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power',preserveDrawingBuffer:true});
   if(!gl)throw Error('WebGL2 unavailable');
   program=gl.createProgram();
   for(const [t,src] of [[gl.VERTEX_SHADER,vtx],[gl.FRAGMENT_SHADER,frag]])gl.attachShader(program,compile(t,src));
   gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   gl.useProgram(program);for(let k of ['rect','screenSize','framing','tune','surface','light','picture','tableMid'])attrs[k]=gl.getUniformLocation(program,k);
   gl.uniform1i(attrs.picture,0);
   texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   for(let edge of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,edge,gl.CLAMP_TO_EDGE);
 }
 function fallback(){
   status(CSS.supports('backdrop-filter','blur(1px)')||CSS.supports('-webkit-backdrop-filter','blur(1px)')?'soft':'flat')
 }
 function paint(){
   raf=0;if(!active||!ready||document.hidden||failed||pref.simple||!img?.naturalWidth)return;
   try{
    if(!gl)boot();
    const w=cv.clientWidth,h=cv.clientHeight;
    if(!w||!h)return;
    let d=Math.min(1.8,window.devicePixelRatio||1,Math.sqrt(3200000/(w*h)),gl.getParameter(gl.MAX_TEXTURE_SIZE)/Math.max(w,h));
    let W=Math.round(w*d),H=Math.round(h*d);
    if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
    if(img!==paint.loaded){
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);paint.loaded=img
    }
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    const aspect=(w/h)/(img.naturalWidth/img.naturalHeight),u=Math.min(1,aspect),v=Math.min(1,1/aspect);
    gl.uniform2f(attrs.screenSize,w,h);
    gl.uniform4f(attrs.framing,(1-u)*(w<=760?.19:.5),(1-v)*.5,u,v);
    gl.uniform4f(attrs.tune,pref.intensity/70,pref.refract/75,Math.pow(pref.blur/100,2.3)*(15+.07*pref.intensity),.78+pref.sat/125);
    gl.uniform3f(attrs.light,pref.chroma/55,pref.shine/80,root.dataset.tone==='dark'?1:0);
    const grid=document.querySelector('#panel .gridwrap');
    const dy=grid?parseFloat(getComputedStyle(grid).translate.split(' ')[1])||0:0;
    for(const el of els){
      let rect=el.getBoundingClientRect();
      if(el.id==='panel')gl.uniform2f(attrs.tableMid,rect.x+rect.width/2,rect.y+rect.height/2);
      if(rect.bottom<0||rect.right<0||rect.y>h||rect.width<1||rect.height<1)continue;
      const r=parseFloat(getComputedStyle(el).borderTopLeftRadius);
      gl.uniform4f(attrs.rect,rect.x,rect.y-(el.classList.contains('card')?dy:0),rect.width,rect.height);
      gl.uniform2f(attrs.surface,r,el.dataset.material==='hero'?1:el.classList.contains('card')?-1:0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
    }
    if(root.dataset.fx!=='gpu')status('gpu')
   }catch(err){failed=true;fallback()}
 }
 function schedule(){if(!raf&&active&&!failed&&!pref.simple&&!document.hidden)raf=requestAnimationFrame(paint)}
 const ro=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
 function scan(){ro?.disconnect();els=[...document.querySelectorAll('[data-material]'),...document.querySelectorAll('#panel .grid .card')];els.forEach(el=>ro?.observe(el));schedule()}
 function movelight(){
   pr=0;if(!motion||!evt)return;
   const node=evt.target.closest?.('[data-material]');
   if(node!==hover){hover?.classList.remove('beam');hover=node}
   if(hover){
    const r=hover.getBoundingClientRect();
    hover.style.setProperty('--x',Math.round(evt.clientX-r.x)+'px');
    hover.style.setProperty('--y',Math.round(evt.clientY-r.y)+'px');hover.classList.add('beam')
   }
 }
 function pointer(e){if(e.pointerType==='touch'||!motion)return;evt=e;if(!pr)pr=requestAnimationFrame(movelight)}
 function reset(){hover?.classList.remove('beam');hover=null;evt=null}
 function configure(o,dark,reduce,opaque){
   active=!!o.glass&&!opaque;pref=o;
   motion=active&&!reduce&&o.motion>0;
   if(!motion){document.removeEventListener('pointermove',pointer);reset();cancelAnimationFrame(pr);pr=0}
   else document.addEventListener('pointermove',pointer,{passive:true});
   root.style.setProperty('--blur',Math.pow(o.blur/100,2.3)*20+'px');root.style.setProperty('--sat',(.78+o.sat/125)+'');
   root.style.setProperty('--shine',active?o.shine/95:0);root.style.setProperty('--glass',active?o.intensity/100:0);
   root.style.setProperty('--spring',motion?o.motion/100:0);
   root.dataset.still=(!motion?'yes':'no');
   let id=o.wall+':'+dark;
   if(mode!==id){
      mode=id;ready=false;const src=makeWallpaper(o.wall,dark);
      img=new Image();img.onload=()=>{if(mode===id){ready=true;schedule()}};img.src=src;paper.style.backgroundImage='url("'+src+'")'
   }
   if(!active){cancelAnimationFrame(raf);raf=0;status('off')}
   else if(failed||!ready||o.simple){fallback();schedule()}
   else schedule()
 }
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;if(active)fallback()});
 cv.addEventListener('webglcontextrestored',()=>{gl=null;failed=false;paint.loaded=null;schedule()});
 window.addEventListener('resize',schedule,{passive:true});window.addEventListener('scroll',schedule,{passive:true});
 window.visualViewport?.addEventListener('resize',schedule,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();else schedule()});document.documentElement.addEventListener('pointerleave',reset);
 return {configure,scan,schedule}
})();



const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=(s='')=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p2=n=>String(n).padStart(2,'0'), num=(n,min,max)=>Math.max(min,Math.min(max,n)), seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const SVG={
 grid:'M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 9h18M9 9v12m6-12v12M3 15h18',
 list:'M9 5H21M9 12H21M9 19H21M3 5h1M3 12h1M3 19h1',
 month:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M7 3v4M17 3v4M3 10h18M8 14h.4M12 14h.4M16 14h.4M8 18h.4M12 18h.4',
 book:'M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1ZM12 6v14',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 export:'M12 15V2m-4 4 4-4 4 4M6 9H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-1',
 tune:'M3 6h3m5 0h10M3 12h11m5 0h2M3 18h4m5 0h9M11 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M19 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M12 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 plus:'M12 4v16M4 12h16',prev:'M14.5 5l-7 7 7 7',next:'M9.5 5l7 7-7 7',down:'M6 9l6 6 6-6',close:'M6 6l12 12M6 18 18 6',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2',
 pin:'M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5m0-9v.5',
 alert:'M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3ZM12 9v4.5M12 17v.2',
 update:'M3 12a9 9 0 1 0 2-5M5 3v5H1M12 7v5l3 2',
 check:'M4 12l5 5L20 6',arrow:'M5 18 18 5M7 5h11v11',back:'M20 12H4m7-7-7 7 7 7',
 print:'M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14h12v7H6ZM18 12h.3',
 download:'M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4',edit:'M4 16 16 4a2.8 2.8 0 0 1 4 4L8 20l-5 1ZM14 6l4 4',note:'M5 3h14a1 1 0 0 1 1 1v10l-7 7H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM13 21v-7h7M8 8h8M8 12h3',
 days:'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M15 4v16M3 9h18M8 9v11',
 bell:'M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3ZM9 20q3 3 6 0',restore:'M4 8h11a6 6 0 0 1 0 12h-5M9 3 4 8l5 5'
};
const ic=(name,extra='')=>`<svg class="ic ${extra}" viewBox="0 0 24 24" aria-hidden="true"><path d="${SVG[name]||SVG.info}"/></svg>`;
function icon(name,title,action,cls='',disabled=false){return `<button type="button" class="icon ${cls}" title="${esc(title)}" aria-label="${esc(title)}" data-act="${action}" ${disabled?'disabled':''}>${ic(name)}</button>`}
function btn(label,action,icon='',cls=''){return `<button type="button" class="btn ${cls}" data-act="${action}">${icon?ic(icon):''}${esc(label)}</button>`}
const kind=e=>catalog[e.k]||['个人日程','个人日程','日程',211,'flower'];
const full=e=>e.title||kind(e)[0], short=e=>e.title||kind(e)[1]||full(e), tiny=e=>e.title||kind(e)[2]||full(e);
const hue=e=>e.hue??kind(e)[3]??207;
const exam=e=>!!e.time && e.k.endsWith('EX');
const inClass=e=>e.s>0&&!exam(e)&&e.k!=='ACT'&&e.k!=='CUSTOM';
const modulePattern=/^[A-Z]\d{2}[A-Z]{2}$/;
const hwCode=e=>modulePattern.test(e.k)?e.k:exam(e)?(kind(e)[0].match(/^([A-Z]\d{2}[A-Z]{2})\s/)||[])[1]||'':'';
const shortLatin=e=>kind(e)[4]==='globe'&&/^[A-Z]{3,6}$/.test(e.k);
const code=e=>hwCode(e)||(shortLatin(e)?e.k:kind(e)[5]||'');


function art(e){
 let x=kind(e)[4]||'sun',pic='';
 if(x==='atom')pic=seq(3,i=>`<ellipse cx="50" cy="50" rx="45" ry="17" transform="rotate(${i*60+12} 50 50)"/>`)+'<circle cx="50" cy="50" r="6" fill="currentColor"/><circle cx="87" cy="67" r="3.5" fill="currentColor"/><circle cx="37" cy="8" r="3.5" fill="currentColor"/>';
 if(x==='math')pic=seq(10,i=>`<path d="M5 ${38+i*2} C30 ${-34+12*i} 65 ${134-11*i} 95 ${62-i*2}"/>`);
 if(x==='globe')pic='<circle cx="49" cy="47" r="38"/><ellipse cx="49" cy="47" rx="17" ry="38"/><path d="M11 47H87M17 26Q49 35 81 26M17 68Q49 59 81 68M16 10Q-5 36 8 67T71 92"/>';
 if(x==='book')pic='<path d="M7 23Q26 14 50 29Q74 14 93 23V78Q74 69 50 84Q26 69 7 78ZM50 29V84"/>'+seq(4,i=>`<path d="M17 ${32+i*10}q10-3 23 4M60 ${36+i*10}q13-7 23-4"/>`);
 if(x==='flower')pic=seq(7,i=>`<ellipse cx="50" cy="28" rx="10" ry="21" transform="rotate(${i*360/7} 50 50)"/>`);
 if(x==='ball')pic='<circle cx="50" cy="50" r="42"/><path d="M8 50H92M50 8V92M20 20Q56 50 20 80M80 20Q44 50 80 80"/>';
 if(x==='sun')pic='<circle cx="50" cy="50" r="29"/>'+seq(20,i=>`<path d="M50 3v10" transform="rotate(${18*i} 50 50)"/>`);
 if(x==='circuit')pic='<rect x="25" y="25" width="50" height="50" rx="8"/><rect x="34" y="34" width="32" height="32" rx="6"/>'+seq(4,i=>`<path d="M35 25V11M45 25V11M55 25V11M65 25V11" transform="rotate(${90*i} 50 50)"/>`);
 return `<svg viewBox="0 0 100 100" class="art" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="${x==='math'?1.6:2.1}"><g transform="rotate(${['ball','globe','book'].includes(x)?-15:0} 50 50)">${pic}</g></svg>`
}
const swatch=e=>`<span class="swatch" style="--hue:${hue(e)}">${art(e)}</span>`;
const DAY=86400000,Z=8*3600000,BEGIN=Date.UTC(2026,8,7),MAX=132,wdays='一二三四五六日';
const day=i=>new Date(BEGIN+i*DAY),iso=i=>day(i).toISOString().slice(0,10),daynum=s=>Math.round((Date.parse(s+'T00:00:00Z')-BEGIN)/DAY);
const md=(i,full=false)=>full?`${day(i).getUTCMonth()+1}月${day(i).getUTCDate()}日`:iso(i).slice(5).replace('-','/'),weekday=i=>'周'+wdays[(i%7+7)%7],week=i=>Math.floor(i/7)+1,mon=w=>(w-1)*7;
const weekRange=w=>md(mon(w))+' – '+md(mon(w)+6),valid=d=>Number.isInteger(d)&&d>=0&&d<=MAX;
const season=d=>d>=31?'冬春':'夏秋',mins=t=>Number(t.slice(0,2))*60+Number(t.slice(-2));
const startTime=(d,n)=>['','08:30','09:20','10:25','11:15',...(season(d)==='冬春'?['14:00','14:50','15:55','16:45','19:00','19:50']:['14:30','15:20','16:25','17:15','19:30','20:20'])][n];
const endTime=(d,n)=>{let m=mins(startTime(d,n))+45;return p2(Math.floor(m/60))+':'+p2(m%60)};
const range=e=>e.s?(e.time||startTime(e.d,e.s)+'–'+endTime(e.d,e.z)):'全天',slot=e=>!e.s?'全天':e.time?e.time:`${e.s}–${e.z} 节`;
const stamp=(e,end=false)=>BEGIN+e.d*DAY-Z+(e.s?mins(range(e).split('–')[end?1:0])*60000:end?DAY:0);
const today=()=>Math.floor((Date.now()+Z-BEGIN)/DAY),nowday=()=>num(today(),0,MAX);
const clock=()=>new Date(Date.now()+Z).toISOString().slice(11,16);
const when=d=>d===today()?'今天':d===today()+1?'明天':md(d)+' '+weekday(d);
const defaults={glass:true,intensity:71,refract:76,blur:12,sat:52,chroma:38,shine:79,motion:68,wall:0,tone:'auto',simple:false,weekend:false,compact:false};
// Older v2 snapshots have no optical profile version. The old stock
// slider combination can be migrated without touching schedule or appearance choices.
const opticsVersion=2;
const legacyOptics={intensity:71,refract:76,blur:62,sat:52,chroma:38,shine:79,motion:68};
const prefDark=matchMedia('(prefers-color-scheme:dark)'),prefMotion=matchMedia('(prefers-reduced-motion:reduce)'),prefOpaque=matchMedia('(prefers-reduced-transparency:reduce)'),mobile=matchMedia('(max-width:760px)');
// Full snapshots are read as data. Never evaluate a supplied file or merge foreign keys into app globals.
const FORMAT = 'lucent.v3';
const SNAPSHOT_LIMIT = 700000;
const MAX_IMPORT_BYTES = 2000000;
const lucentScope = new URL('./', location.href).pathname;
const KEY = 'lucent:data:v3:' + lucentScope;
const sheet = $('#sheet');
const changeListeners = new Set();
let BASE = [], BASEMAP = new Map(), catalog = {}, ARCHIVE = [], identity = {};
let prefs = {...defaults}, changes = {}, storageOK = true, storageStale = false;
let savedRaw = null, readingBackup = false, bootError = '';
const cloneData = v => JSON.parse(JSON.stringify(v));
const byteLength = s => new TextEncoder().encode(s).length;
function ok(test, desc='备份内容不完整或格式不符。') {
  if (!test) throw Error(desc);
}
function assertObject(t) {
  ok(t && typeof t === 'object' && !Array.isArray(t) &&
     (Object.getPrototypeOf(t) === Object.prototype || Object.getPrototypeOf(t) === null));
}
function scalar(t, limit, required=false) {
  ok(typeof t === 'string' && t.length <= limit && !/[\u0000\u000b\u000c]/u.test(t) && (!required || t.trim()));
  return t;
}
function allowedKeys(t, keys) {
  assertObject(t);
  for (const name of Object.keys(t)) ok(keys.includes(name));
}
function checkSlot(e, allDay) {
  ok(valid(e.d), '日期不在本学期内。');
  if (allDay && e.s === 0 && e.z === 0) return;
  ok([1,3,5,7,9].includes(e.s) && [2,4,6,7,8,10].includes(e.z) && e.z >= e.s &&
      e.z <= e.s+3 && (e.z !== 7 || e.s === 5), '上课节次有误。');
}
function checkRecord(r, subjects, ids) {
  allowedKeys(r, ['d','s','z','k','id','refs','teacher','room','note','tag','time','lab','verified','tentative','url']);
  checkSlot(r,true);
  ok(/^[A-Za-z0-9][A-Za-z0-9_-]{0,55}$/.test(scalar(r.id,56,true)) && !ids.has(r.id)
     && !Object.hasOwn(Object.prototype,r.id) && !r.id.startsWith('user-'), '记录编号无效或重复。');
  ids.add(r.id);
  ok(Object.hasOwn(subjects,scalar(r.k,32,true)), '缺少课程目录。');
  if (r.refs !== undefined) {
    ok(Array.isArray(r.refs) && r.refs.length<=48);
    for (const ref of r.refs) scalar(ref,768);
  }
  for (const k of ['teacher','room','note','tag','url']) if (k in r) scalar(r[k],k==='note'?1200:k==='tag'?16:100);
  if ('url' in r) ok(/^[a-z0-9_]{1,24}$/i.test(r.url));
  if ('time' in r) {
    ok(r.s && /^(?:[01]\d|2[0-3]):[0-5]\d–(?:[01]\d|2[0-3]):[0-5]\d$/.test(scalar(r.time,11)));
    ok(r.time.slice(0,5)<r.time.slice(-5));
  }
  for (const k of ['lab','verified','tentative']) if (k in r) ok(typeof r[k]==='boolean');
}
function checkChanges(changes, ids) {
  assertObject(changes);
  ok(Object.keys(changes).length<=1800, '个人修改数量过多。');
  for (const [id,v] of Object.entries(changes)) {
    ok(ids.has(id)||/^user-[a-z0-9-]{1,40}$/.test(id), '这份修改记录与当前课表不匹配。请先导入对应的完整课表。');
    allowedKeys(v,['title','teacher','room','memo','d','s','z','hue','confirmed','removed']);
    if ('removed' in v) {
      ok(ids.has(id) && v.removed===true && Object.keys(v).length===1);
      continue;
    }
    if ('d' in v || 's' in v || 'z' in v) checkSlot(v,false);
    for (const k of ['title','room','teacher','memo']) if (k in v) scalar(v[k],k==='memo'?1200:80,k==='title');
    if ('hue' in v) ok(Number.isInteger(v.hue)&&v.hue>=0&&v.hue<360);
    if ('confirmed' in v) ok(typeof v.confirmed==='boolean');
    if (!ids.has(id)) ok(v.title && v.d!==undefined, '个人日程缺少标题或日期。');
  }
}
function validateSnapshot(x) {
  allowedKeys(x,['format','base','catalog','archive','identity','prefs','changes']);
  ok(x.format===FORMAT,'请选择完整课表 JSON 备份。');
  ok(Array.isArray(x.base)&&x.base.length<=1800 && Array.isArray(x.archive)&&x.archive.length<=250);
  ok(byteLength(JSON.stringify(x))<=SNAPSHOT_LIMIT, '快照超过 700 KB。请减少长备注后再试。');
  const identity = x.identity || {};
  allowedKeys(identity,['subtitle','footer','legacy']);
  for (const [k,v] of Object.entries(identity)) scalar(v,k==='footer'?100:40,true);
  assertObject(x.catalog);
  ok(Object.keys(x.catalog).length<=256);
  for (const [k,v] of Object.entries(x.catalog)) {
    ok(/^[A-Z][A-Z0-9_-]{0,31}$/.test(k) && k!=='CUSTOM' && Array.isArray(v) && [1,5,6].includes(v.length));
    scalar(v[0],128,true);
    if(v.length>1) {
      scalar(v[1],80,true); scalar(v[2],48,true);
      ok(Number.isInteger(v[3]) && v[3]>=0 && v[3]<360);
      ok(/^[a-z]{1,30}$/.test(scalar(v[4],30,true)));
    }
    if(v.length===6) scalar(v[5],32,true);
  }
  const ids = new Set();
  for (const e of x.base) checkRecord(e,x.catalog,ids);
  for (const pair of x.archive) {
    ok(Array.isArray(pair) && pair.length===2 && valid(pair[0]));
    scalar(pair[1],768,true);
  }
  checkChanges(x.changes,ids);
  const settings = {...defaults};
  assertObject(x.prefs);
  for (const [k,v] of Object.entries(x.prefs)) {
    ok(Object.hasOwn(defaults,k) && typeof v===typeof defaults[k]);
    if (typeof v==='number') ok(Number.isInteger(v)&&v>=0&&v<=(k==='wall'?2:100));
    if (k==='tone') ok(['auto','light','dark'].includes(v));
    settings[k]=v;
  }
  const normalized = {format:FORMAT,base:x.base,catalog:x.catalog,archive:x.archive,identity,prefs:settings,changes:x.changes};
  ok(byteLength(JSON.stringify(normalized))<=SNAPSHOT_LIMIT, '快照超过 700 KB。');
  return cloneData(normalized);
}
function assignSnapshot(x) {
  ({base:BASE,catalog,archive:ARCHIVE,identity,prefs,changes}=x);
  BASEMAP = new Map(BASE.map(e=>[e.id,e]));
}
const state = () => ({format:FORMAT,base:BASE,catalog,archive:ARCHIVE,identity,prefs,changes});
const hasData = () => BASE.length>0 || Object.keys(changes).length>0;
function notifyStorageIssue(message) {
  const node = $('#storageAlert');
  node.hidden=false;
  node.querySelector('span').textContent=message;
  node.querySelector('[data-act="backup"]').hidden=!hasData();
}
function markStale() {
  storageStale=true;
  storageOK=false;
  notifyStorageIssue('另一标签页修改了课表。此页不会覆盖新版本。请先导出未保存的修改，然后重新载入。');
}
function checkLocalVersion() {
  if (storageStale || localStorage.getItem(KEY)!==savedRaw) {
    markStale();
    throw Error('另一标签页已修改课表，请先导出副本并重新载入。');
  }
}
function persist(checked) {
  const raw = JSON.stringify(checked);
  checkLocalVersion();
  localStorage.setItem(KEY,raw);
  savedRaw=raw;
  storageOK=true;
  $('#storageAlert').hidden=true;
}
function emitLocalChange() {
  for (const handler of changeListeners) {
    try {handler(cloneData(state()))} catch {toast('课表已保存，但同步状态未更新。')}
  }
}
function save() {
  try {
    const checked=validateSnapshot(state());
    persist(checked);
    emitLocalChange();
    return true;
  } catch(err) {
    storageOK=false;
    if(!storageStale)notifyStorageIssue('当前修改未保存，关闭前请导出副本。请检查浏览器的本地存储权限和可用空间。完整备份应小于 700 KB。');
    else markStale();
    return false;
  }
}
function replaceSnapshot(input,fromImport=false) {
  if (!fromImport && isBusy()) throw Error('请先完成正在编辑的操作再同步。');
  const checked=validateSnapshot(input);
  try {persist(checked)} catch(err) {
    if (storageStale) throw err;
    throw Error('浏览器未能保存新课表，已保留当前内容。请检查存储权限和空间。');
  }
  assignSnapshot(checked);
  if(fromImport) closeSheet();
  apply(); refresh(); render();
  if(fromImport) emitLocalChange();
}
function isBusy() {
  return sheet.open || readingBackup || storageStale || !storageOK;
}
function initializeData() {
  const defaultSchedule = {"format":"lucent.v3","base":[{"d":7,"s":1,"z":2,"k":"F17XA","refs":["教学B D6 · F17XA(X404)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-404"],"room":"西404","teacher":"孙永军","verified":true,"id":"7-1-F17XA"},{"d":7,"s":5,"z":8,"k":"B27MW","refs":["教学B D8 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404","教学B D9 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"7-5-B27MW"},{"d":8,"s":1,"z":2,"k":"EN","refs":["行政1 D11 · 大学英语306 319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"8-1-EN"},{"d":8,"s":3,"z":4,"k":"PSY","refs":["行政1 D12 · 大学生心理320","超星 · 大学生心理健康教育 · 3–4 节 · 张美珍 西-320"],"room":"西320","teacher":"张美珍","verified":true,"id":"8-3-PSY"},{"d":9,"s":1,"z":2,"k":"F17XA","refs":["教学B D16 · F17XA(X305)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-305"],"room":"西305","teacher":"孙永军","verified":true,"id":"9-1-F17XA"},{"d":9,"s":3,"z":4,"k":"B27MW","refs":["教学B D17 · B27MW(西404）","超星 · 力学与波 · 3–4 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"9-3-B27MW"},{"d":10,"s":3,"z":4,"k":"PE","refs":["行政1 D22 · 体育","教学B D22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"10-3-PE"},{"d":10,"s":5,"z":8,"k":"F17XA","refs":["教学B D23 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 5–8 节 · 孙永军 西-319","教学B D24 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 5–8 节 · 孙永军 西-319"],"room":"西319","teacher":"孙永军","verified":true,"id":"10-5-F17XA"},{"d":11,"s":5,"z":8,"k":"B27MW","refs":["教学B D28 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404","教学B D29 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"11-5-B27MW"},{"d":13,"s":1,"z":2,"k":"EN","refs":["行政1 D36 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","note":"按国庆调课安排，补 10 月 6 日周二的课。","tag":"调课","teacher":"郑沛","verified":true,"id":"13-1-EN"},{"d":13,"s":3,"z":4,"k":"PSY","refs":["行政1 D37 · 大学生心理320","教学B D37 · 大学生心理（西320）","超星 · 大学生心理健康教育 · 3–4 节 · 张美珍 西-320"],"room":"西320","note":"按国庆调课安排，补 10 月 6 日周二的课。","tag":"调课","teacher":"张美珍","verified":true,"id":"13-3-PSY"},{"d":14,"s":1,"z":2,"k":"F17XA","refs":["教学B E6 · F17XA(X404)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-404"],"room":"西404","teacher":"孙永军","verified":true,"id":"14-1-F17XA"},{"d":14,"s":5,"z":8,"k":"B27MW","refs":["教学B E8 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404","教学B E9 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"14-5-B27MW"},{"d":15,"s":1,"z":2,"k":"EN","refs":["行政1 E11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"15-1-EN"},{"d":15,"s":3,"z":4,"k":"PSY","refs":["行政1 E12 · 大学生心理320","超星 · 大学生心理健康教育 · 3–4 节 · 张美珍 西-320"],"room":"西320","teacher":"张美珍","verified":true,"id":"15-3-PSY"},{"d":16,"s":1,"z":2,"k":"F17XA","refs":["教学B E16 · F17XA(X305)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-305"],"room":"西305","teacher":"孙永军","verified":true,"id":"16-1-F17XA"},{"d":16,"s":3,"z":4,"k":"B27MW","refs":["教学B E17 · B27MW(西404）","超星 · 力学与波 · 3–4 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"16-3-B27MW"},{"d":16,"s":5,"z":6,"k":"SEM","refs":["行政1 E18 · 新生研讨","教学B E18 · 新生研讨","超星 · 新生研讨与学科导论（Ⅰ） · 5–6 节 · 承楠 西-215"],"room":"西215","teacher":"承楠","verified":true,"id":"16-5-SEM"},{"d":16,"s":9,"z":10,"k":"CT","refs":["超星 · 计算思维：解决问题的新视角 · 9–10 节 · 王琨 西-320"],"tag":"补录","room":"西320","teacher":"王琨","verified":true,"id":"16-9-CT"},{"d":17,"s":3,"z":4,"k":"PE","refs":["行政1 E22 · 体育","教学B E22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"17-3-PE"},{"d":17,"s":5,"z":8,"k":"F17XA","refs":["教学B E23 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 5–8 节 · 孙永军 西-319","教学B E24 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 5–8 节 · 孙永军 西-319"],"room":"西319","teacher":"孙永军","verified":true,"id":"17-5-F17XA"},{"d":18,"s":0,"z":0,"k":"MOON","refs":["行政1 E26 · Mid- Autumn Festival","教学B E26 · Mid- Autumn Festival"],"id":"18-0-MOON"},{"d":19,"s":0,"z":0,"k":"MOON","refs":["行政1 E31 · Mid- Autumn Festival","教学B E31 · Mid- Autumn Festival"],"id":"19-0-MOON"},{"d":20,"s":0,"z":0,"k":"MOON","refs":["行政1 E36 · Mid- Autumn Festival","教学B E36 · Mid- Autumn Festival"],"id":"20-0-MOON"},{"d":21,"s":1,"z":4,"k":"F17XA","refs":["教学B F6 · F17XA(X404)","超星 · 工程与科学数学（Ⅰ） · 1–4 节 · 孙永军 西-404","教学B F7 · F17XA(X404)","超星 · 工程与科学数学（Ⅰ） · 1–4 节 · 孙永军 西-404"],"room":"西404","teacher":"孙永军","verified":true,"id":"21-1-F17XA"},{"d":21,"s":5,"z":8,"k":"B27MW","refs":["教学B F8 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404","教学B F9 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"21-5-B27MW"},{"d":22,"s":1,"z":2,"k":"EN","refs":["行政1 F11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"22-1-EN"},{"d":22,"s":3,"z":4,"k":"PSY","refs":["行政1 F12 · 大学生心理320","超星 · 大学生心理健康教育 · 3–4 节 · 张美珍 西-320"],"room":"西320","teacher":"张美珍","verified":true,"id":"22-3-PSY"},{"d":23,"s":1,"z":2,"k":"F17XA","refs":["教学B F16 · F17XA(X305)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-305"],"room":"西305","teacher":"孙永军","verified":true,"id":"23-1-F17XA"},{"d":23,"s":5,"z":6,"k":"SEM","refs":["行政1 F18 · 新生研讨","教学B F18 · 新生研讨","超星 · 新生研讨与学科导论（Ⅰ） · 5–6 节 · 承楠 西-215"],"room":"西215","teacher":"承楠","verified":true,"id":"23-5-SEM"},{"d":23,"s":9,"z":10,"k":"CT","refs":["超星 · 计算思维：解决问题的新视角 · 9–10 节 · 王琨 西-320"],"tag":"补录","room":"西320","teacher":"王琨","verified":true,"id":"23-9-CT"},{"d":24,"s":0,"z":0,"k":"OCT","refs":["行政1 F21 · National Day","教学B F21 · National Day"],"id":"24-0-OCT"},{"d":25,"s":0,"z":0,"k":"OCT","refs":["行政1 F26 · National Day","教学B F26 · National Day"],"id":"25-0-OCT"},{"d":26,"s":0,"z":0,"k":"OCT","refs":["行政1 F31 · National Day","教学B F31 · National Day"],"id":"26-0-OCT"},{"d":27,"s":0,"z":0,"k":"OCT","refs":["行政1 F36 · National Day","教学B F36 · National Day"],"id":"27-0-OCT"},{"d":28,"s":0,"z":0,"k":"OCT","refs":["行政1 G6 · National Day","教学B G6 · National Day"],"id":"28-0-OCT"},{"d":29,"s":0,"z":0,"k":"BREAK","refs":["行政1 G11 · National Day调休","教学B G11 · National Day调休"],"id":"29-0-BREAK"},{"d":30,"s":0,"z":0,"k":"BREAK","refs":["行政1 G16 · National Day调休","教学B G19 · National Day调休","教学B G20 · National Day调休"],"id":"30-0-BREAK"},{"d":31,"s":3,"z":4,"k":"PE","refs":["行政1 G22 · 体育","教学B G22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"31-3-PE"},{"d":31,"s":5,"z":8,"k":"F17XA","refs":["教学B G23 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 5–8 节 · 孙永军 西-319","教学B G24 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 5–8 节 · 孙永军 西-319"],"room":"西319","teacher":"孙永军","verified":true,"id":"31-5-F17XA"},{"d":32,"s":5,"z":8,"k":"B27MW","refs":["教学B G28 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404","教学B G29 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"32-5-B27MW"},{"d":33,"s":0,"z":0,"k":"MOVE","refs":["行政1 G31 · 上10月7日课","教学B G31 · 上10月7日课"],"id":"33-0-MOVE"},{"d":33,"s":1,"z":2,"k":"F17XA","refs":["教学B G16 · F17XA(X305)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-305"],"room":"西305","note":"原表写在 10 月 7 日，按双表的 10 月 10 日补课标记移至周六。","tag":"调课","teacher":"孙永军","verified":true,"id":"33-1-F17XA"},{"d":33,"s":3,"z":4,"k":"B27MW","refs":["教学B G17 · B27MW(西404）","超星 · 力学与波 · 3–4 节 · 汪加洁 西-404"],"room":"西404","note":"原表写在 10 月 7 日，按双表的 10 月 10 日补课标记移至周六。","tag":"调课","teacher":"汪加洁","verified":true,"id":"33-3-B27MW"},{"d":33,"s":5,"z":6,"k":"SEM","refs":["行政1 G18 · 新生研讨","教学B G18 · 新生研讨","超星 · 新生研讨与学科导论（Ⅰ） · 5–6 节 · 承楠 西-215"],"note":"原表写在 10 月 7 日，按双表的 10 月 10 日补课标记移至周六。","tag":"调课","room":"西215","teacher":"承楠","verified":true,"id":"33-5-SEM"},{"d":33,"s":9,"z":10,"k":"CT","refs":["超星 · 计算思维：解决问题的新视角 · 9–10 节 · 王琨 西-320"],"tag":"补录","note":"按 10 月 7 日的课表补课。","room":"西320","teacher":"王琨","verified":true,"id":"33-9-CT"},{"d":35,"s":3,"z":4,"k":"B37EE","refs":["行政1 H7 · B37EE (X404）","超星 · 电气与电子工程引论 · 3–4 节 · 许卫东 西-404"],"room":"西404","teacher":"许卫东","verified":true,"id":"35-3-B37EE"},{"d":35,"s":5,"z":6,"k":"B37VA","refs":["行政1 H8 · B37VA （实验中心）","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"room":"实验中心","teacher":"杨龙","verified":true,"id":"35-5-B37VA"},{"d":35,"s":7,"z":8,"k":"B37VA","refs":["行政1 H9 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"35-7-B37VA"},{"d":36,"s":1,"z":2,"k":"EN","refs":["行政1 H11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"36-1-EN"},{"d":36,"s":3,"z":4,"k":"PSY","refs":["行政1 H12 · 大学生心理320","超星 · 大学生心理健康教育 · 3–4 节 · 张美珍 西-320"],"room":"西320","teacher":"张美珍","verified":true,"id":"36-3-PSY"},{"d":36,"s":5,"z":6,"k":"B37EE","refs":["行政1 H13 · B37EE (X404）","超星 · 电气与电子工程引论 · 5–6 节 · 许卫东 西-404"],"room":"西404","teacher":"许卫东","verified":true,"id":"36-5-B37EE"},{"d":36,"s":7,"z":8,"k":"B37VA","refs":["行政1 H14 · B37VA Lab","超星 · 电子设计实践 · 7–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"36-7-B37VA"},{"d":37,"s":1,"z":2,"k":"B37EE","refs":["行政1 H16 · B37EE (X319）","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 西-319"],"room":"西319","teacher":"许卫东","verified":true,"id":"37-1-B37EE"},{"d":37,"s":3,"z":4,"k":"B37EE","refs":["行政1 H17 · B37EE Lab(X319）","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 西-319"],"room":"西319","lab":true,"teacher":"许卫东","verified":true,"id":"37-3-B37EE"},{"d":37,"s":5,"z":8,"k":"B37VA","refs":["行政1 H18 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 ","行政1 H19 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"37-5-B37VA"},{"d":37,"s":9,"z":10,"k":"CT","refs":["超星 · 计算思维：解决问题的新视角 · 9–10 节 · 王琨 西-320"],"tag":"补录","room":"西320","teacher":"王琨","verified":true,"id":"37-9-CT"},{"d":38,"s":1,"z":2,"k":"B37EE","refs":["行政1 H21 · B37EE(X320)","超星 · 电气与电子工程引论 · 1–2 节 · 许卫东 西-320"],"room":"西320","teacher":"许卫东","verified":true,"id":"38-1-B37EE"},{"d":38,"s":3,"z":4,"k":"PE","refs":["行政1 H22 · 体育","教学B H22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"38-3-PE"},{"d":38,"s":7,"z":10,"k":"B37VA","refs":["行政1 H23 · B37VA （只上567）","行政1 H24 · B37VA （只上567）","超星 · 电子设计实践 · 7–10 节 · 杨龙 "],"tag":"调整","note":"超星列第 7–10 节；原表注明只上第 5、6、7 节。按超星显示，保留两份原始记录。","teacher":"杨龙","verified":true,"id":"38-7-B37VA"},{"d":39,"s":3,"z":4,"k":"B37EE","refs":["行政1 H27 · B37EE Lab(实验中心）","超星 · 电气与电子工程引论 · 3–4 节 · 许卫东 "],"room":"实验中心","lab":true,"teacher":"许卫东","verified":true,"id":"39-3-B37EE"},{"d":39,"s":5,"z":8,"k":"B37VA","refs":["行政1 H28 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 ","行政1 H29 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"39-5-B37VA"},{"d":42,"s":3,"z":4,"k":"B37EE","refs":["行政1 I7 · B37EE (X404）","超星 · 电气与电子工程引论 · 3–4 节 · 许卫东 西-404"],"room":"西404","teacher":"许卫东","verified":true,"id":"42-3-B37EE"},{"d":42,"s":5,"z":6,"k":"B37VA","refs":["行政1 I8 · B37VA","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"teacher":"杨龙","verified":true,"id":"42-5-B37VA"},{"d":42,"s":7,"z":8,"k":"B37VA","refs":["行政1 I9 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"42-7-B37VA"},{"d":43,"s":1,"z":2,"k":"EN","refs":["行政1 I11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"43-1-EN"},{"d":43,"s":3,"z":4,"k":"PSY","refs":["行政1 I12 · 大学生心理320","超星 · 大学生心理健康教育 · 3–4 节 · 张美珍 西-320"],"room":"西320","teacher":"张美珍","verified":true,"id":"43-3-PSY"},{"d":43,"s":5,"z":6,"k":"B37EE","refs":["行政1 I13 · B37EE (X404）","超星 · 电气与电子工程引论 · 5–6 节 · 许卫东 西-404"],"room":"西404","teacher":"许卫东","verified":true,"id":"43-5-B37EE"},{"d":43,"s":7,"z":8,"k":"B37VA","refs":["行政1 I14 · B37VA Lab","超星 · 电子设计实践 · 7–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"43-7-B37VA"},{"d":44,"s":1,"z":4,"k":"B37EE","refs":["行政1 I16 · B37EE (X319）","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 西-319","行政1 I17 · B37EE(X319）","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 西-319"],"room":"西319","teacher":"许卫东","verified":true,"id":"44-1-B37EE"},{"d":44,"s":5,"z":8,"k":"B37VA","refs":["行政1 I18 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 ","行政1 I19 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"44-5-B37VA"},{"d":44,"s":9,"z":10,"k":"CT","refs":["超星 · 计算思维：解决问题的新视角 · 9–10 节 · 王琨 西-320"],"tag":"补录","room":"西320","teacher":"王琨","verified":true,"id":"44-9-CT"},{"d":45,"s":1,"z":2,"k":"B37EE","refs":["行政1 I21 · B37EE(X320)","超星 · 电气与电子工程引论 · 1–2 节 · 许卫东 西-320"],"room":"西320","teacher":"许卫东","verified":true,"id":"45-1-B37EE"},{"d":45,"s":3,"z":4,"k":"PE","refs":["行政1 I22 · 体育","教学B I22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"45-3-PE"},{"d":45,"s":7,"z":10,"k":"B37VA","refs":["行政1 I23 · B37VA （只上567）","行政1 I24 · B37VA （只上567）","超星 · 电子设计实践 · 7–10 节 · 杨龙 "],"tag":"调整","note":"超星列第 7–10 节；原表注明只上第 5、6、7 节。按超星显示，保留两份原始记录。","teacher":"杨龙","verified":true,"id":"45-7-B37VA"},{"d":46,"s":5,"z":8,"k":"B37VA","refs":["行政1 I28 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 ","行政1 I29 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"46-5-B37VA"},{"d":49,"s":1,"z":2,"k":"F17XA","refs":["教学B J6 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-319"],"room":"西319","teacher":"孙永军","verified":true,"id":"49-1-F17XA"},{"d":49,"s":3,"z":4,"k":"F17XA","refs":["教学B J7 · F17XA(X305)","超星 · 工程与科学数学（Ⅰ） · 3–4 节 · 孙永军 西-305"],"room":"西305","teacher":"孙永军","verified":true,"id":"49-3-F17XA"},{"d":49,"s":5,"z":8,"k":"B27MW","refs":["教学B J8 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404","教学B J9 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"49-5-B27MW"},{"d":50,"s":0,"z":0,"k":"MID","refs":["行政1 J11 · Midterm exam","教学B J11 · Midterm exam"],"id":"50-0-MID"},{"d":51,"s":0,"z":0,"k":"MID","refs":["行政1 J16 · Midterm exam","教学B J16 · Midterm exam"],"id":"51-0-MID"},{"d":52,"s":3,"z":4,"k":"PE","refs":["行政1 J22 · 体育","教学B J22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"52-3-PE"},{"d":52,"s":5,"z":8,"k":"F17XA","refs":["教学B J23 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 5–8 节 · 孙永军 西-319","教学B J24 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 5–8 节 · 孙永军 西-319"],"room":"西319","teacher":"孙永军","verified":true,"id":"52-5-F17XA"},{"d":53,"s":5,"z":8,"k":"B27MW","refs":["教学B J28 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404","教学B J29 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"53-5-B27MW"},{"d":56,"s":1,"z":2,"k":"F17XA","refs":["教学B K6 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-319"],"room":"西319","teacher":"孙永军","verified":true,"id":"56-1-F17XA"},{"d":56,"s":5,"z":8,"k":"B27MW","refs":["教学B K8 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404","教学B K9 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"56-5-B27MW"},{"d":57,"s":1,"z":2,"k":"EN","refs":["行政1 K11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"57-1-EN"},{"d":57,"s":3,"z":4,"k":"PSY","refs":["行政1 K12 · 大学生心理320","超星 · 大学生心理健康教育 · 3–4 节 · 张美珍 西-320"],"room":"西320","teacher":"张美珍","verified":true,"id":"57-3-PSY"},{"d":58,"s":1,"z":2,"k":"F17XA","refs":["教学B K16 · F17XA(X305)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-305"],"room":"西305","teacher":"孙永军","verified":true,"id":"58-1-F17XA"},{"d":58,"s":3,"z":4,"k":"B27MW","refs":["教学B K17 · B27MW(西404）","超星 · 力学与波 · 3–4 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"58-3-B27MW"},{"d":58,"s":5,"z":6,"k":"SEM","refs":["行政1 K18 · 新生研讨","教学B K18 · 新生研讨","超星 · 新生研讨与学科导论（Ⅰ） · 5–6 节 · 承楠 西-215"],"room":"西215","teacher":"承楠","verified":true,"id":"58-5-SEM"},{"d":58,"s":9,"z":10,"k":"CT","refs":["超星 · 计算思维：解决问题的新视角 · 9–10 节 · 王琨 西-320"],"tag":"补录","room":"西320","teacher":"王琨","verified":true,"id":"58-9-CT"},{"d":59,"s":3,"z":4,"k":"PE","refs":["行政1 K22 · 体育","教学B K22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"59-3-PE"},{"d":59,"s":5,"z":8,"k":"F17XA","refs":["教学B K23 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 5–8 节 · 孙永军 西-319","教学B K24 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 5–8 节 · 孙永军 西-319"],"room":"西319","teacher":"孙永军","verified":true,"id":"59-5-F17XA"},{"d":60,"s":3,"z":4,"k":"B27MW","refs":["教学B K27 · B27MW(西404）","超星 · 力学与波 · 3–4 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"60-3-B27MW"},{"d":63,"s":1,"z":4,"k":"B37EE","refs":["行政1 L6 · B37EE(X320)","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 ","行政1 L7 · B37EE(X320)","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 "],"room":"X320","teacher":"许卫东","verified":true,"id":"63-1-B37EE"},{"d":63,"s":5,"z":6,"k":"B37VA","refs":["行政1 L8 · B37VA","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"teacher":"杨龙","verified":true,"id":"63-5-B37VA"},{"d":63,"s":7,"z":8,"k":"B37VA","refs":["行政1 L9 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"63-7-B37VA"},{"d":64,"s":1,"z":2,"k":"EN","refs":["行政1 L11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"64-1-EN"},{"d":64,"s":3,"z":4,"k":"PSY","refs":["行政1 L12 · 大学生心理320","超星 · 大学生心理健康教育 · 3–4 节 · 张美珍 西-320"],"room":"西320","teacher":"张美珍","verified":true,"id":"64-3-PSY"},{"d":64,"s":7,"z":8,"k":"B37VA","refs":["行政1 L14 · B37VA Lab","超星 · 电子设计实践 · 7–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"64-7-B37VA"},{"d":65,"s":1,"z":4,"k":"B37EE","refs":["行政1 L16 · B37EE (X319）","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 西-319","行政1 L17 · B37EE(X319）","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 西-319"],"room":"西319","teacher":"许卫东","verified":true,"id":"65-1-B37EE"},{"d":65,"s":5,"z":8,"k":"B37VA","refs":["行政1 L18 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 ","行政1 L19 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"65-5-B37VA"},{"d":65,"s":9,"z":10,"k":"CT","refs":["超星 · 计算思维：解决问题的新视角 · 9–10 节 · 王琨 西-320"],"tag":"补录","room":"西320","teacher":"王琨","verified":true,"id":"65-9-CT"},{"d":66,"s":1,"z":2,"k":"B37EE","refs":["行政1 L21 · B37EE(X320)","超星 · 电气与电子工程引论 · 1–2 节 · 许卫东 西-320"],"room":"西320","teacher":"许卫东","verified":true,"id":"66-1-B37EE"},{"d":66,"s":3,"z":4,"k":"PE","refs":["行政1 L22 · 体育","教学B L22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"66-3-PE"},{"d":66,"s":7,"z":8,"k":"B37VA","refs":["行政1 L24 · B37VA","超星 · 电子设计实践 · 7–10 节 · 杨龙 "],"teacher":"杨龙","verified":true,"id":"66-7-B37VA"},{"d":66,"s":9,"z":10,"k":"B37VA","refs":["行政1 L25 · B37VA Lab","超星 · 电子设计实践 · 7–10 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"66-9-B37VA"},{"d":67,"s":1,"z":4,"k":"B37EE","refs":["行政1 L26 · B37EE (X319）","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 西-319","行政1 L27 · B37EE (X319）","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 西-319"],"room":"西319","teacher":"许卫东","verified":true,"id":"67-1-B37EE"},{"d":67,"s":5,"z":8,"k":"B37VA","refs":["行政1 L28 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 ","行政1 L29 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"67-5-B37VA"},{"d":70,"s":1,"z":2,"k":"B37EE","refs":["行政1 M6 · B37EE(X320)","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 "],"room":"X320","teacher":"许卫东","verified":true,"id":"70-1-B37EE"},{"d":70,"s":3,"z":4,"k":"B37EE","refs":["行政1 M7 · B37EE(X319)","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 "],"room":"X319","teacher":"许卫东","verified":true,"id":"70-3-B37EE"},{"d":70,"s":5,"z":6,"k":"B37VA","refs":["行政1 M8 · B37VA","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"teacher":"杨龙","verified":true,"id":"70-5-B37VA"},{"d":70,"s":7,"z":8,"k":"B37VA","refs":["行政1 M9 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"70-7-B37VA"},{"d":71,"s":1,"z":2,"k":"EN","refs":["行政1 M11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"71-1-EN"},{"d":71,"s":3,"z":4,"k":"PSY","refs":["行政1 M12 · 大学生心理320","超星 · 大学生心理健康教育 · 3–4 节 · 张美珍 西-320"],"room":"西320","teacher":"张美珍","verified":true,"id":"71-3-PSY"},{"d":71,"s":7,"z":8,"k":"B37VA","refs":["行政1 M14 · B37VA Lab","超星 · 电子设计实践 · 7–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"71-7-B37VA"},{"d":72,"s":1,"z":4,"k":"B37EE","refs":["行政1 M16 · B37EE (X319）","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 西-319","行政1 M17 · B37EE(X319）","超星 · 电气与电子工程引论 · 1–4 节 · 许卫东 西-319"],"room":"西319","teacher":"许卫东","verified":true,"id":"72-1-B37EE"},{"d":72,"s":5,"z":8,"k":"B37VA","refs":["行政1 M18 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 ","行政1 M19 · B37VA Lab","超星 · 电子设计实践 · 5–8 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"72-5-B37VA"},{"d":72,"s":9,"z":10,"k":"CT","refs":["超星 · 计算思维：解决问题的新视角 · 9–10 节 · 王琨 西-320"],"tag":"补录","room":"西320","teacher":"王琨","verified":true,"id":"72-9-CT"},{"d":73,"s":1,"z":2,"k":"B37EE","refs":["行政1 M21 · B37EE(X320)","超星 · 电气与电子工程引论 · 1–2 节 · 许卫东 西-320"],"room":"西320","teacher":"许卫东","verified":true,"id":"73-1-B37EE"},{"d":73,"s":3,"z":4,"k":"PE","refs":["行政1 M22 · 体育","教学B M22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"73-3-PE"},{"d":73,"s":7,"z":8,"k":"B37VA","refs":["行政1 M24 · B37VA","超星 · 电子设计实践 · 7–10 节 · 杨龙 "],"teacher":"杨龙","verified":true,"id":"73-7-B37VA"},{"d":73,"s":9,"z":10,"k":"B37VA","refs":["行政1 M25 · B37VA Lab","超星 · 电子设计实践 · 7–10 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"73-9-B37VA"},{"d":74,"s":1,"z":2,"k":"POL","refs":["行政1 M26 · 形势与政策（J601)","教学B M26 · 形势与政策","超星 · 形势与政策（Ⅰ） · 1–2 节 · 李赞 J-601"],"room":"J601","teacher":"李赞","verified":true,"id":"74-1-POL"},{"d":74,"s":3,"z":4,"k":"B37EE","refs":["行政1 M27 · B37EE (X319）","超星 · 电气与电子工程引论 · 3–6 节 · 许卫东 计算中心-206"],"room":"计算中心-206","note":"超星地点为 计算中心-206，原表为 X319。按超星显示，保留原表记录。","tag":"换教室","teacher":"许卫东","verified":true,"id":"74-3-B37EE"},{"d":74,"s":5,"z":6,"k":"B37EE","refs":["行政1 M28 · B37EE (X319）","超星 · 电气与电子工程引论 · 3–6 节 · 许卫东 计算中心-206"],"room":"计算中心-206","note":"超星地点为 计算中心-206，原表为 X319。按超星显示，保留原表记录。","tag":"换教室","teacher":"许卫东","verified":true,"id":"74-5-B37EE"},{"d":74,"s":7,"z":8,"k":"B37VA","refs":["行政1 M29 · B37VA Lab","超星 · 电子设计实践 · 7–10 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"74-7-B37VA"},{"d":74,"s":9,"z":10,"k":"B37VA","refs":["行政1 M30 · B37VA Lab","超星 · 电子设计实践 · 7–10 节 · 杨龙 "],"lab":true,"teacher":"杨龙","verified":true,"id":"74-9-B37VA"},{"d":77,"s":1,"z":2,"k":"F17XA","refs":["教学B N6 · F17XA(X319)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-319"],"room":"西319","teacher":"孙永军","verified":true,"id":"77-1-F17XA"},{"d":77,"s":5,"z":8,"k":"B27MW","refs":["教学B N8 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404","教学B N9 · B27MW(西404）","超星 · 力学与波 · 5–8 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"77-5-B27MW"},{"d":78,"s":1,"z":2,"k":"EN","refs":["行政1 N11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"78-1-EN"},{"d":78,"s":3,"z":4,"k":"PSY","refs":["行政1 N12 · 大学生心理320","超星 · 大学生心理健康教育 · 3–4 节 · 张美珍 西-320"],"room":"西320","teacher":"张美珍","verified":true,"id":"78-3-PSY"},{"d":79,"s":1,"z":2,"k":"F17XA","refs":["教学B N16 · F17XA(X305)","超星 · 工程与科学数学（Ⅰ） · 1–2 节 · 孙永军 西-305"],"room":"西305","teacher":"孙永军","verified":true,"id":"79-1-F17XA"},{"d":79,"s":3,"z":4,"k":"B27MW","refs":["教学B N17 · B27MW(西404）","超星 · 力学与波 · 3–4 节 · 汪加洁 西-404"],"room":"西404","teacher":"汪加洁","verified":true,"id":"79-3-B27MW"},{"d":79,"s":5,"z":6,"k":"SEM","refs":["行政1 N18 · 新生研讨","教学B N18 · 新生研讨","超星 · 新生研讨与学科导论（Ⅰ） · 5–6 节 · 承楠 西-215"],"room":"西215","teacher":"承楠","verified":true,"id":"79-5-SEM"},{"d":80,"s":3,"z":4,"k":"PE","refs":["行政1 N22 · 体育","教学B N22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"80-3-PE"},{"d":81,"s":1,"z":2,"k":"POL","refs":["行政1 N26 · 形势与政策（J601)","教学B N26 · 形势与政策","超星 · 形势与政策（Ⅰ） · 1–2 节 · 李赞 J-601"],"room":"J601","teacher":"李赞","verified":true,"id":"81-1-POL"},{"d":85,"s":1,"z":2,"k":"EN","refs":["行政1 O11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"85-1-EN"},{"d":85,"s":5,"z":6,"k":"HIS","refs":["行政1 O13 · 改革开放史（J601)","教学B O13 · 改革开放史","超星 · 改革开放史 · 5–6 节 · 徐雪强 J-601"],"room":"J601","teacher":"徐雪强","verified":true,"id":"85-5-HIS"},{"d":86,"s":5,"z":6,"k":"SEM","refs":["行政1 O18 · 新生研讨","教学B O18 · 新生研讨","超星 · 新生研讨与学科导论（Ⅰ） · 5–6 节 · 承楠 西-215"],"room":"西215","teacher":"承楠","verified":true,"id":"86-5-SEM"},{"d":87,"s":3,"z":4,"k":"PE","refs":["行政1 O22 · 体育","教学B O22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"87-3-PE"},{"d":88,"s":1,"z":2,"k":"POL","refs":["行政1 O26 · 形势与政策（J601)","教学B O26 · 形势与政策","超星 · 形势与政策（Ⅰ） · 1–2 节 · 李赞 J-601"],"room":"J601","teacher":"李赞","verified":true,"id":"88-1-POL"},{"d":88,"s":5,"z":6,"k":"HIS","refs":["超星 · 改革开放史 · 5–6 节 · 徐雪强 J-601"],"tag":"调整","note":"超星列为周五上课。原表的周五为 12/18、12/25、1/1，超星为 12/4、12/11、12/18。","room":"J601","teacher":"徐雪强","verified":true,"id":"88-5-HIS"},{"d":92,"s":1,"z":2,"k":"EN","refs":["行政1 P11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"92-1-EN"},{"d":92,"s":5,"z":6,"k":"HIS","refs":["行政1 P13 · 改革开放史（J601)","教学B P13 · 改革开放史","超星 · 改革开放史 · 5–6 节 · 徐雪强 J-601"],"room":"J601","teacher":"徐雪强","verified":true,"id":"92-5-HIS"},{"d":94,"s":3,"z":4,"k":"PE","refs":["行政1 P22 · 体育","教学B P22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"94-3-PE"},{"d":95,"s":1,"z":2,"k":"POL","refs":["行政1 P26 · 形势与政策（J601)","教学B P26 · 形势与政策","超星 · 形势与政策（Ⅰ） · 1–2 节 · 李赞 J-601"],"room":"J601","teacher":"李赞","verified":true,"id":"95-1-POL"},{"d":95,"s":5,"z":6,"k":"HIS","refs":["超星 · 改革开放史 · 5–6 节 · 徐雪强 J-601"],"tag":"调整","note":"超星列为周五上课。原表的周五为 12/18、12/25、1/1，超星为 12/4、12/11、12/18。","room":"J601","teacher":"徐雪强","verified":true,"id":"95-5-HIS"},{"d":98,"s":5,"z":8,"k":"B27FF","refs":["教学B Q8 · B27FF（X304)","教学B Q9 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"98-5-B27FF"},{"d":99,"s":1,"z":2,"k":"EN","refs":["行政1 Q11 · 大学英语319 413","教学B Q11 · 大学英语中级","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"99-1-EN"},{"d":99,"s":5,"z":6,"k":"HIS","refs":["行政1 Q13 · 改革开放史（J601)","教学B Q13 · 改革开放史","超星 · 改革开放史 · 5–6 节 · 徐雪强 J-601"],"room":"J601","teacher":"徐雪强","verified":true,"id":"99-5-HIS"},{"d":99,"s":7,"z":8,"k":"IELTS","refs":["教学B Q14 · IELTS(X319)"],"room":"X319","tag":"新增","id":"99-7-IELTS"},{"d":100,"s":1,"z":2,"k":"F17XB","refs":["教学B Q16 · F17XB(X319)"],"room":"X319","teacher":"王涛","id":"100-1-F17XB"},{"d":100,"s":3,"z":4,"k":"B27FF","refs":["教学B Q17 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"100-3-B27FF"},{"d":101,"s":3,"z":4,"k":"PE","refs":["行政1 Q22 · 体育","教学B Q22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"101-3-PE"},{"d":101,"s":5,"z":6,"k":"ACT","refs":["教学B Q23 · 活动"],"id":"101-5-ACT"},{"d":102,"s":5,"z":6,"k":"HIS","refs":["行政1 Q28 · 改革开放史（J601)","教学B Q28 · 改革开放史","超星 · 改革开放史 · 5–6 节 · 徐雪强 J-601"],"room":"J601","teacher":"徐雪强","verified":true,"id":"102-5-HIS"},{"d":105,"s":3,"z":4,"k":"F17XB","refs":["教学B R7 · F17XB(X305)"],"room":"X305","teacher":"王涛","id":"105-3-F17XB"},{"d":105,"s":5,"z":8,"k":"B27FF","refs":["教学B R8 · B27FF（X304)","教学B R9 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"105-5-B27FF"},{"d":106,"s":1,"z":2,"k":"EN","refs":["行政1 R11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"106-1-EN"},{"d":106,"s":5,"z":6,"k":"HIS","refs":["行政1 R13 · 改革开放史（J601)","教学B R13 · 改革开放史","超星 · 改革开放史 · 5–6 节 · 徐雪强 J-601"],"room":"J601","teacher":"徐雪强","verified":true,"id":"106-5-HIS"},{"d":106,"s":7,"z":8,"k":"IELTS","refs":["教学B R14 · IELTS(X319)"],"room":"X319","tag":"新增","id":"106-7-IELTS"},{"d":107,"s":1,"z":2,"k":"F17XB","refs":["教学B R16 · F17XB(X319)"],"room":"X319","teacher":"王涛","id":"107-1-F17XB"},{"d":107,"s":3,"z":4,"k":"B27FF","refs":["教学B R17 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"107-3-B27FF"},{"d":107,"s":5,"z":6,"k":"SEM","refs":["行政1 R18 · 新生研讨","教学B R18 · 新生研讨","超星 · 新生研讨与学科导论（Ⅰ） · 5–6 节 · 承楠 西-215"],"room":"西215","teacher":"承楠","verified":true,"id":"107-5-SEM"},{"d":108,"s":1,"z":2,"k":"F17XB","refs":["教学B R21 · F17XB"],"teacher":"王涛","id":"108-1-F17XB"},{"d":108,"s":3,"z":4,"k":"PE","refs":["行政1 R22 · 体育","教学B R22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"108-3-PE"},{"d":109,"s":1,"z":2,"k":"F17XB","refs":["教学B R26 · F17XB(X319)"],"room":"X319","teacher":"王涛","id":"109-1-F17XB"},{"d":109,"s":5,"z":6,"k":"HIS","refs":["行政1 R28 · 改革开放史（J601)"],"room":"J601","note":"超星周五只列 12/4、12/11、12/18。保留原表排课以便核对，不当作已确认课程。","tentative":true,"tag":"待核实","id":"109-5-HIS"},{"d":109,"s":7,"z":8,"k":"B27FF","refs":["教学B R29 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"109-7-B27FF"},{"d":112,"s":3,"z":4,"k":"F17XB","refs":["教学B S7 · F17XB"],"teacher":"王涛","id":"112-3-F17XB"},{"d":112,"s":5,"z":8,"k":"B27FF","refs":["教学B S8 · B27FF（X304)","教学B S9 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"112-5-B27FF"},{"d":113,"s":1,"z":2,"k":"EN","refs":["行政1 S11 · 大学英语319 413","超星 · 大学英语中级（Ⅰ） · 1–2 节 · 郑沛 西-413"],"room":"西413","teacher":"郑沛","verified":true,"id":"113-1-EN"},{"d":113,"s":5,"z":6,"k":"HIS","refs":["行政1 S13 · 改革开放史（J601)","教学B S13 · 改革开放史","超星 · 改革开放史 · 5–6 节 · 徐雪强 J-601"],"room":"J601","teacher":"徐雪强","verified":true,"id":"113-5-HIS"},{"d":113,"s":7,"z":8,"k":"IELTS","refs":["教学B S14 · IELTS(X319)"],"room":"X319","tag":"新增","id":"113-7-IELTS"},{"d":114,"s":1,"z":2,"k":"F17XB","refs":["教学B S16 · F17XB(X319)"],"room":"X319","teacher":"王涛","id":"114-1-F17XB"},{"d":114,"s":3,"z":4,"k":"B27FF","refs":["教学B S17 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"114-3-B27FF"},{"d":114,"s":5,"z":6,"k":"SEM","refs":["行政1 S18 · 新生研讨","教学B S18 · 新生研讨","超星 · 新生研讨与学科导论（Ⅰ） · 5–6 节 · 承楠 西-215"],"room":"西215","teacher":"承楠","verified":true,"id":"114-5-SEM"},{"d":115,"s":1,"z":2,"k":"F17XB","refs":["教学B S21 · F17XB"],"teacher":"王涛","id":"115-1-F17XB"},{"d":115,"s":3,"z":4,"k":"PE","refs":["行政1 S22 · 体育","教学B S22 · 体育","超星 · 大学体育（Ⅰ） · 3–4 节 · 陈乐 "],"teacher":"陈乐","verified":true,"id":"115-3-PE"},{"d":116,"s":0,"z":0,"k":"NY","refs":["行政1 S26 · 元旦","教学B S26 · 元旦"],"id":"116-0-NY"},{"d":116,"s":5,"z":6,"k":"HIS","refs":["行政1 S28 · 改革开放史（J601)"],"room":"J601","note":"超星周五只列 12/4、12/11、12/18。这天教学 B 班表还标为元旦。保留原表排课以便核对，不当作已确认课程。","tentative":true,"tag":"待核实","id":"116-5-HIS"},{"d":119,"s":3,"z":4,"k":"B27FF","refs":["教学B T7 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"119-3-B27FF"},{"d":119,"s":5,"z":6,"k":"F17XB","refs":["教学B T8 · F17XB(X304)"],"room":"X304","teacher":"王涛","id":"119-5-F17XB"},{"d":120,"s":5,"z":8,"k":"IELTS","refs":["教学B T13 · IELTS(X319)","教学B T14 · IELTS(X319)"],"room":"X319","tag":"新增","id":"120-5-IELTS"},{"d":121,"s":1,"z":2,"k":"F17XB","refs":["教学B T16 · F17XB(X319)"],"room":"X319","teacher":"王涛","id":"121-1-F17XB"},{"d":121,"s":3,"z":4,"k":"B27FF","refs":["教学B T17 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"121-3-B27FF"},{"d":122,"s":1,"z":2,"k":"F17XB","refs":["教学B T21 · F17XB(X305)"],"room":"X305","teacher":"王涛","id":"122-1-F17XB"},{"d":123,"s":7,"z":8,"k":"B27FF","refs":["教学B T29 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"123-7-B27FF"},{"d":126,"s":3,"z":4,"k":"B27FF","refs":["教学B U7 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"126-3-B27FF"},{"d":126,"s":5,"z":6,"k":"F17XB","refs":["教学B U8 · F17XB(X304)"],"room":"X304","teacher":"王涛","id":"126-5-F17XB"},{"d":127,"s":5,"z":8,"k":"IELTS","refs":["教学B U13 · IELTS(X319)","教学B U14 · IELTS(X319)"],"room":"X319","tag":"新增","id":"127-5-IELTS"},{"d":128,"s":1,"z":2,"k":"F17XB","refs":["教学B U16 · F17XB(X319)"],"room":"X319","teacher":"王涛","id":"128-1-F17XB"},{"d":128,"s":3,"z":4,"k":"B27FF","refs":["教学B U17 · B27FF（X304)"],"room":"X304","teacher":"汪加洁","id":"128-3-B27FF"},{"d":129,"s":1,"z":2,"k":"F17XB","refs":["教学B U21 · F17XB"],"teacher":"王涛","id":"129-1-F17XB"},{"d":130,"s":1,"z":2,"k":"F17XB","refs":["教学B U26 · F17XB(X319)"],"room":"X319","teacher":"王涛","id":"130-1-F17XB"},{"d":91,"k":"PHYEX","s":7,"z":8,"time":"17:00–19:00","room":"计算机房","note":"Canvas 在线考试。","url":"hw","refs":["Heriot-Watt · Xidian University 考试表 v5"],"id":"91-7-PHYEX"},{"d":95,"k":"MATEX","s":7,"z":8,"time":"17:00–19:00","room":"计算机房","note":"Canvas 在线考试（STACK）。","url":"hw","refs":["Heriot-Watt · Xidian University 考试表 v5"],"id":"95-7-MATEX"},{"d":123,"k":"ENEX","s":1,"z":4,"time":"09:00–11:00","room":"","note":"面向 2026 级中级班。个人考场以学院发布为准，教务处要求 12 月 30 日前安排并通知。","url":"jwc","refs":["教学B T26 · 大学英语中级期末考试","西电教务处 · 12 月 7 日通知附件 1"],"id":"123-1-ENEX"}],"catalog":{"F17XA":["工程与科学数学（Ⅰ）","工程数学 Ⅰ","数学Ⅰ",218,"math"],"F17XB":["工程与科学数学（Ⅱ）","工程数学 Ⅱ","数学Ⅱ",219,"math"],"B27MW":["力学与波","力学与波","力学与波",166,"atom"],"B27FF":["波与物质","波与物质","波与物质",168,"atom"],"B37EE":["电气与电子工程引论","电气与电子工程","电气引论",259,"circuit"],"B37VA":["电子设计实践","电子设计实践","设计实践",188,"circuit"],"EN":["大学英语中级（Ⅰ）","大学英语中级","大学英语",267,"book","24FL0003"],"PE":["大学体育（Ⅰ）","大学体育","大学体育",102,"ball","24HE0001"],"CT":["计算思维：解决问题的新视角","计算思维","计算思维",195,"circuit","24TS3232"],"HIS":["改革开放史","改革开放史","改革开放史",31,"sun","24MC0017"],"POL":["形势与政策（Ⅰ）","形势与政策","形势政策",44,"sun","24MC0006"],"SEM":["新生研讨与学科导论（Ⅰ）","新生研讨","新生研讨",333,"book","24TS0005-01"],"PSY":["大学生心理健康教育","心理健康教育","心理健康",293,"flower","24MC0019"],"IELTS":["雅思 · IELTS","雅思","雅思",349,"globe"],"ACT":["活动","活动","活动",192,"flower"],"ENEX":["大学英语中级（Ⅰ）期末考试","大学英语期末","英语期末",350,"book"],"PHYEX":["B27MW 期末考试","物理期末","物理期末",350,"atom"],"MATEX":["F17XA 期末考试","数学期末","数学期末",350,"math"],"MOON":["中秋节"],"NY":["元旦"],"OCT":["国庆节"],"BREAK":["国庆调休"],"MOVE":["补 10 月 7 日的课"],"MID":["期中考试"]},"archive":[[119,"行政1 T6 · Final exam"],[126,"行政1 U6 · Final exam"],[120,"行政1 T11 · Final exam"],[127,"行政1 U11 · Final exam"],[121,"行政1 T16 · Final exam"],[128,"行政1 U16 · Final exam"],[122,"行政1 T21 · Final exam"],[129,"行政1 U21 · Final exam"],[123,"行政1 T26 · Final exam"],[130,"行政1 U26 · Final exam"],[119,"教学B T6 · Final exam"],[126,"教学B U6 · Final exam"],[120,"教学B T11 · Final exam"],[127,"教学B U11 · Final exam"]],"identity":{"subtitle":"行政 1 班 · 教学 B 班","footer":"西安电子科技大学 · 2026–2027 学年第一学期","legacy":"xd26b1"},"prefs":{"glass":true,"intensity":71,"refract":76,"blur":12,"sat":52,"chroma":38,"shine":79,"motion":68,"wall":0,"tone":"auto","simple":false,"weekend":false,"compact":false},"changes":{}};
  assignSnapshot(validateSnapshot(defaultSchedule));
  try {
    savedRaw=localStorage.getItem(KEY);
    const REV_KEY = KEY + ':rev';
    const REV = 'e463b5e92fd6';
    if (savedRaw !== null) {
      const local = validateSnapshot(JSON.parse(savedRaw));
      if (local.base.length || Object.keys(local.changes).length) {
        if (localStorage.getItem(REV_KEY) !== REV) {
          const fresh = validateSnapshot(defaultSchedule);
          const merged = validateSnapshot({ ...local, base: fresh.base, catalog: fresh.catalog, archive: fresh.archive });
          assignSnapshot(merged);
          persist(merged);
          localStorage.setItem(REV_KEY, REV);
          return;
        }
        assignSnapshot(local);
        return;
      }
    }
    persist(validateSnapshot(defaultSchedule));
    localStorage.setItem(REV_KEY, REV);
  } catch {
    storageOK=false;
    if (savedRaw!==null) {
      storageStale=true;
      bootError='原有课表无法读取。为保护原数据，已暂停覆盖。请在原浏览器中恢复完整备份。';
    } else bootError='浏览器未允许本地存储。请允许本站保存数据，否则关闭页面后会丢失修改。';
  }
}
initializeData();
window.addEventListener('storage',event=>{
  if(event.key!==KEY && event.key!==null)return;
  try {if(localStorage.getItem(KEY)!==savedRaw)markStale()} catch {markStale()}
});

let dark=false;
function apply(){
 dark=prefs.tone==='dark'||(prefs.tone==='auto'&&prefDark.matches);
 document.documentElement.dataset.tone=dark?'dark':'light';document.querySelector('meta[name=theme-color]').content=dark?'#172849':'#a2c9fa';
 Optics.configure(prefs,dark,prefMotion.matches,prefOpaque.matches)
}
let events=[],byDay=[],byId=new Map(),selected=nowday(),cur=week(selected),month=day(selected).getUTCMonth(),year=day(selected).getUTCFullYear(),view=0;
let now=today(),last='',frame='',agendaFilter='all',markTimer=0,savedModal='',padDate=selected;
function refresh(){
 let keys=new Set([...BASEMAP.keys(),...Object.keys(changes)]);
 events=[];byId=new Map();byDay=Array.from({length:133},()=>[]);
 for(let id of keys){
  let b=BASEMAP.get(id)||{id,k:'CUSTOM',refs:['个人日程']},o=changes[id]||{};
  if(o.removed)continue;
  let e={...b,...o};
  if(o.confirmed){e.tentative=false;e.tag='已确认'}
  if(!valid(e.d))continue;
  events.push(e);byId.set(id,e)
 }
 events.sort((a,b)=>stamp(a)-stamp(b)||a.id.localeCompare(b.id));
 for(let e of events)byDay[e.d].push(e);
 for(let es of byDay)for(let e of es)e.conflicts=es.filter(x=>x!==e&&x.s&&e.s&&stamp(x)<stamp(e,true)&&stamp(e)<stamp(x,true)).map(x=>x.id)
}
const inWeek=w=>events.filter(e=>week(e.d)===w),isLive=e=>e.s&&stamp(e)<=Date.now()&&Date.now()<stamp(e,true);
function setWeek(w,idx=0){cur=num(w,1,19);selected=mon(cur)+idx;if(valid(today())&&week(today())===cur&&idx===0)selected=today();syncMonth();if(view>1)view=0;render()}
function syncMonth(){month=day(selected).getUTCMonth();year=day(selected).getUTCFullYear()}
function gotoDate(d,open=false){if(!valid(d))return;selected=d;cur=week(d);syncMonth();if(view>1)view=0;render();if(open)daySheet(d)}
function toast(msg){if(!storageOK&&msg.includes('已保存'))msg='仅本次有效，请从导出菜单备份。';let t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(markTimer);markTimer=setTimeout(()=>t.hidden=true,3300)}
function nav(){
 $('#tabs').innerHTML='<span class="selection"></span>'+['周课表','日程','学期','课程'].map((t,i)=>`<button type="button" class="tab" data-act="view:${i}" aria-pressed="false">${ic(['grid','list','month','book'][i])}${t}</button>`).join('');
 $('#tools').innerHTML=icon('search','搜索（/）','search')+icon('export','导出与备份','export')+icon('tune','外观与偏好','settings');
 $('#add').innerHTML=ic('plus');
 $('#mobTools').innerHTML=btn('课表提醒','updates','update')+btn('日期跳转','month','month');
 $('#footer').innerHTML=`<span id="profileFooter"></span><span class="lucent-status">
 <button type="button" data-act="sync" class="lucent-sync-short">${ic('update')}<span data-lucent-status>设备同步</span></button>
 <button type="button" data-act="about">${ic('info')}关于课表</button></span>`;
}
function nextCard(){
 let t=Date.now(), e=events.find(e=>e.s&&!e.tentative&&stamp(e,true)>t),el=$('#nextCard');
 el.classList.toggle('lucent-empty',!hasData());
 if(!hasData()){
   el.dataset.act='month';
   el.innerHTML=`<div class="next-top flex">${ic('month')}北京时间 · 第 ${cur} 周</div><div><h2>${md(selected,true)} · ${weekday(selected)}</h2><div class="next-sub">选择日期</div></div>`; return
 }
 if(!e){el.dataset.act='view:2';el.innerHTML=`<div class="next-top flex">${ic('check')}学期安排</div><div><h2>已无后续日程</h2><div class="next-sub">查看本学期的课程记录</div></div>`;return}
 const live=isLive(e),diff=Math.max(1,Math.ceil((stamp(e,!!live)-t)/60000));
 const left=diff<60?diff+' 分钟':diff<1440?Math.floor(diff/60)+' 小时'+(diff%60?' '+diff%60+' 分':''):Math.floor(diff/1440)+' 天';
 let txt=(live?'还剩 ':'距开始 ')+left;
 const nextMeta=e.teacher||(!hwCode(e)&&code(e))||(exam(e)&&e.time?'':slot(e));
 el.dataset.act='item:'+e.id;
 el.innerHTML=`<div class="badgeart" style="color:hsl(${hue(e)},66%,${dark?75:49}%)">${art(e)}</div>
 <div class="next-top spaced"><span class="row"><i class="pulse ${live?'live':''}"></i>${live?'正在进行':exam(e)?'下一场考试':'下一节'}${hwCode(e)?' · '+esc(hwCode(e)):''}</span><span class="value">${esc(txt)}</span></div>
 <div><h2>${esc(short(e))}</h2><div class="next-sub">${esc(when(e.d))} · ${esc(range(e))}</div></div>
 ${e.room||nextMeta?`<div class="next-bottom">${e.room?`<span class="info">${ic('pin')}${esc(e.room)}</span>`:''}${nextMeta?`<span class="info">${esc(nextMeta)}</span>`:''}</div>`:''}`
}
function calendar(){
 const first=Math.round((Date.UTC(year,month,1)-BEGIN)/DAY),off=(first%7+7)%7,
 len=new Date(Date.UTC(year,month+1,0)).getUTCDate(),n=Math.ceil((off+len)/7)*7;
 return `<div class="spaced"><h3>${year} 年 ${month+1} 月</h3><div class="cluster">${icon('prev','上个月','cal:-1','sm',first<=0)}${icon('next','下个月','cal:1','sm',first+len>MAX)}</div></div><div class="cal">${seq(7,i=>'<span>'+wdays[i]+'</span>')}${seq(n,i=>{
  let d=first+i-off,es=byDay[d]||[],alerts=es.some(e=>e.tentative||e.conflicts.length||exam(e)),dot=es.some(e=>e.s);
  return `<button data-act="day:${d}" class="cdate ${i<off||i>=len+off?'out':''} ${week(d)===cur?'sel':''} ${d===today()?'now':''} ${alerts?'flagged':''} ${d===selected?'chosen':''}" ${!valid(d)?'disabled':''} ${dot?'data-dot':''} aria-label="${md(d,true)}，${es.length} 项安排">${day(d).getUTCDate()}</button>`
 })}</div>`
}
function reminder(iconName,title,text,act,warn=false){
 return `<button type="button" class="reminder flex" data-act="${act}"><span class="r-ic ${warn?'red':''}">${ic(iconName)}</span><span class="reminder-content grow"><b>${esc(title)}</b><small>${esc(text)}</small></span>${ic('next','arrow')}</button>`
}
let syncLabel='设备同步',hasOffline=false,waitingForUpdate=false;
function updateSyncLabel(){
  document.querySelectorAll('[data-lucent-status]').forEach(span=>{span.textContent=syncLabel==='设备同步'?syncLabel:'设备同步 · '+syncLabel});
}
function updateOfflineLabel(){
  const n=$('#lucentOffline');
  if(n) n.textContent=waitingForUpdate?'新版本已下载。关闭所有课表标签页并重新打开即可更新。':
    hasOffline?'已缓存网页。下次可离线打开，设备同步需要联网。':
    navigator.onLine?'尚未完成离线缓存。请保持联网后重新打开。':'当前离线，网页缓存尚未确认。';
}
function openSync() {
  closeSheet();
  if (typeof window.LucentSync?.open==='function') window.LucentSync.open();
  else toast('同步模块暂不可用。可使用 JSON 备份迁移。');
}
function welcome(){
  return `<section class="surface lucent-welcome" aria-labelledby="startTitle">
    <div><h3 id="startTitle">导入你的课表</h3>
    <p>选择完整的 JSON 备份，或从其他设备同步。<br>也可以直接点空白时段添加日程。</p>
    <p id="welcomeIssue" role="alert" class="red lucent-restore"></p></div>
    <div class="btnbar">${btn('选择文件','load','restore','blue')}${btn('设备同步','sync','update')}</div>
  </section>`;
}
function profile(){
  $('.brand p').textContent=identity.subtitle||'2026 秋 · 19 周';
  $('#profileFooter').textContent=identity.footer||'2026.09.07 – 2027.01.17 · 北京时间';
}
function reminderIssues(){
  return events.filter(e=>e.tentative||e.conflicts.length)
   .sort((a,b)=>Number(a.d<today())-Number(b.d<today())||a.d-b.d);
}
function reminders(){
  const es=reminderIssues();
  const first=es[0];
  $('#rem').innerHTML=`<div class="spaced"><h3>课表提醒</h3><button class="link" data-act="updates">查看全部</button></div>`+
    (first?reminder('alert',short(first)+' · '+tagFor(first),md(first.d)+' · '+slot(first),'day:'+first.d,true):
      reminder('clock','作息时间','查看上课和下课时间','clock'))+
    reminder('update','设备同步',syncLabel==='设备同步'?'设置加密同步':'当前状态：'+syncLabel,'sync');
}
function updates(){
  const es=reminderIssues(), other=events.filter(e=>e.tag&&!es.includes(e));
  modal('课表提醒',`<div class="lucent-data">
    <section class="section"><h3>待确认与时间冲突 · ${es.length}</h3>
     <div class="list">${es.map(e=>rec(e,true)).join('')||'<p class="dim">没有需要核实的日程。</p>'}</div>
    </section>
    ${other.length?`<section class="section"><h3>其他标记 · ${other.length}</h3><div class="list">${other.map(e=>rec(e,true)).join('')}</div></section>`:''}
    <div class="btnbar">${btn('我的修改','changes','edit')}${btn('导出与备份','export','download')}</div>
  </div>`,true);
}
function about(){
  modal('关于课表',`<div class="lucent-data">
    <section class="surface"><h3>课程表 · 2026 秋</h3><p>2026/09/07 至 2027/01/17，共 19 周。日期和上下课时间使用北京时间。</p>
    <p>本机有 ${BASE.length} 条原始记录和 ${Object.keys(changes).length} 项个人修改。</p></section>
    <section class="section"><h3>本机与其他设备</h3>
    <p>默认保存在当前浏览器的本地存储中。清除网站数据、切换浏览器或卸载应用可能丢失记录。请提前备份。</p>
    <p>完整 JSON 含原始课表、教师、地点、备注和外观设置，文件未经加密，请勿公开分享。迁移旧版修改时，请先导入对应的完整课表。</p>
    <p>设备同步需要手动配置。开启后，只有加密的课表副本会传至你指定的 GitHub 私有仓库。浏览器中的本机副本不加密，请在自己的设备上使用。</p>
    <div class="btnbar">${btn('导出与备份','export','download')}${btn('设备同步','sync','update')}</div>
    </section>
    <section class="section"><h3>离线与安装</h3><p id="lucentOffline" role="status"></p>
    <p>iPhone 或 iPad：用 Safari 打开，选择“分享 → 添加到主屏幕”。Android 和电脑：在支持安装的浏览器菜单中选择“安装应用”或“添加到主屏幕”。首次打开安装版时，可能需要重新导入备份。</p></section>
    <section class="section"><h3>操作</h3><p>点空白时段新增日程，点课程查看原始记录。在周课表或日程页左右滑动可切周。键盘支持方向键切周、T 回本周、N 新增和 / 搜索。</p></section>
    ${ARCHIVE.length?`<details><summary>校历原始标记 · ${ARCHIVE.length} 条</summary><ul class="refs">${ARCHIVE.map(([d,v])=>`<li>${md(d)} · ${esc(v)}</li>`).join('')}</ul></details>`:''}
    <div class="btnbar">${btn('作息时间','clock','clock')}${btn('我的修改','changes','edit')}${btn('课表提醒','updates','update')}</div>
  </div>`,true);
  updateOfflineLabel();
}
function exportSheet(){
  modal('导出与备份',`<div class="lucent-data">
    <section class="surface">
      <h3>完整课表 · JSON</h3>
      <p>包含原始课程、修改、个人备注和外观设置。备份文件未加密，请妥善保管。</p>
      <div class="btnbar">${btn('导出 JSON','backup','download','blue')}${btn('导入备份','load','restore')}</div>
      <input hidden id="upload" type="file" accept=".json,application/json,text/json">
      <p id="restoremsg" class="small" role="alert"></p>
    </section>
    <section class="section"><h3>设备同步</h3>
      <p data-lucent-status>${esc(syncLabel==='设备同步'?'可选的端到端加密同步':syncLabel)}</p>
      <div class="btnbar">${btn('管理设备同步','sync','update')}</div>
    </section>
    <section class="section vstack"><h3>日历文件 · ICS</h3>
    <label class="field">范围<select id="scope"><option value="term">本学期全部</option><option value="week">第 ${cur} 周</option><option value="future">从今天起</option></select></label>
    <label class="field">提醒<select id="alarm"><option value="0">无提醒</option><option value="10">提前 10 分钟</option><option value="20">提前 20 分钟</option><option value="30">提前 30 分钟</option><option value="60">提前 1 小时</option></select></label>
    <label class="flex"><input type="checkbox" id="pending">包含待核实或待协调的安排</label>
    <label class="flex"><input type="checkbox" id="holidays">包含全天校历标记</label>
    <p>使用北京时间。包含课程、考试和个人日程，不包含个人备注。重复导入日历可能产生重复项。</p>${btn('下载日历','ics','download','blue')}<p class="small" id="count" role="status"></p></section>
    <section class="section"><h3>打印第 ${cur} 周</h3>${btn('打印 / 存为 PDF','print','print')}</section></div>`);
  exportCount();
}


function toolbar(){
 return `<div class="toolbar spaced"><div class="when"><button data-act="weeks" class="weekbtn flex">第 ${cur} 周 ${ic('down')}</button><span class="range">${weekRange(cur)}</span></div><div class="toolrow row">
 ${view===0?`<button class="weekend flex" aria-label="始终显示周末" aria-pressed="${prefs.weekend}" title="有安排的周末会自动显示" data-act="weekend">${ic(prefs.weekend?'check':'days')}周末</button>`:''}
 <div class="stepper flex">${icon('prev','上一周','step:-1','',cur===1)}<button class="today" data-act="today">本周</button>${icon('next','下一周','step:1','',cur===19)}</div></div></div>`
}
function tagFor(e){return e.tentative?e.tag:e.conflicts.length?'冲突':exam(e)?'考试':e.tag||''}
function card(e,isTall,narrow){
 const sch=hwCode(e),tag=tagFor(e),sname=short(e),label=(narrow||mobile.matches)?tiny(e):sname;
 let mainName=e.title?label:shortLatin(e)&&!mobile.matches&&!narrow?full(e):label;
 const second=e.lab?'实验':e.time?e.time:e.conflicts.length?'原排第 '+slot(e):'';
 const head=(sch?`<span class="code">${esc(sch)}</span>`:'')+(tag?`<span class="notechip">${esc(tag)}</span>`:e.memo?ic('note'):'');
 let room=e.room||e.teacher||'';
 let foot=[room,e.teacher&&e.room&&!narrow&&e.room.length<5&&!e.lab?e.teacher:''].filter(Boolean);
 let zone='';if(e.time&&mobile.matches)zone=e.time.slice(0,5);else if(e.conflicts.length&&mobile.matches)zone=slot(e);
 return `<button type="button" class="card ${isTall?'tall':''} ${e.tentative?'tentative':''} ${isLive(e)?'islive':''}" data-act="item:${e.id}" style="--hue:${hue(e)}" title="${esc([!exam(e)&&sch,full(e),e.lab?'实验':'',slot(e),range(e),e.room,e.teacher,e.note].filter(Boolean).join(' · '))}" aria-label="${esc([weekday(e.d),!exam(e)&&sch,full(e),slot(e),range(e),e.room,e.teacher,tag].filter(Boolean).join(' '))}">
 ${art(e)}${head?`<span class="card-line tag">${head}</span>`:''}
 <span class="desc"><b>${esc(mainName)}</b>${second?`<span class="subline">${esc(second)}</span>`:''}</span>
 <span class="card-line room ${e.room?.length>5?'longaddr':''} ${e.title?'custom':''}">${zone?esc(zone):foot.length?(e.room?ic('pin'):'')+esc(foot[0])+(foot[1]?`<span class="teacher"> · ${esc(foot[1])}</span>`:''):esc(e.k==='ACT'?'地点未注':slot(e))}</span></button>`
}
function weeklyAlert(es){
 let conflicts=es.filter(e=>e.conflicts.length),pending=es.filter(e=>e.tentative);
 if(!conflicts.length&&!pending.length)return '';
 const e=conflicts[0]||pending[0],txt=conflicts.length?[...new Set(conflicts.filter(x=>x.d===e.d).map(short))].join('、')+' 时间冲突':short(e)+' · '+(e.tag||'待核实');
 return `<button class="alert flex" data-act="day:${e.d}">${ic('alert')}<span class="grow">${md(e.d)} · ${esc(txt)}</span>${ic('next','arrow')}</button>`
}
function renderGrid(es){
 let start=mon(cur),wknd=es.some(e=>e.d%7>=5),cols=prefs.weekend||wknd?7:5,
 rows=es.some(e=>e.z>=9)?5:4,all=es.some(e=>!e.s);
 let narrow=($('#panel').clientWidth-100)/cols<133;
 let html=`<div class="gridwrap"><div class="grid ${rows===5?'busy':''} ${cols===7?'seven':''} ${prefs.compact?'tight':''} ${narrow?'narrow':''}" style="--cols:${cols};--rows:${rows};--allday:${all?'41px':'0px'}">`;
 const cf=day(start).getUTCMonth()===8&&cur!==4?start:start+3;
 html+=`<button class="icon sm" style="grid-column:1;grid-row:1;align-self:center" data-act="clock" title="查看作息时间" aria-label="查看作息时间">${ic('clock')}</button>`;
 for(let j=0;j<rows;j++){
   let s=j*2+1,tm=startTime(cf,s),te=endTime(cf,s+1);
   html+=`<div class="axis" style="grid-column:1;grid-row:${j+3}"><b>${s}–${s+1}</b><small>${tm}<br>${te}</small></div>`
 }
 for(let i=0;i<cols;i++){
  let d=start+i,c=i+2,t=d===today()?'here':'',dd=byDay[d]||[];
  html+=`<button class="colhead ${t}" style="grid-column:${c};grid-row:1" data-act="day:${d}" aria-label="${md(d,true)}，${weekday(d)}"><span>${weekday(d)}</span><b>${day(d).getUTCDate()}</b></button><div class="guide ${t}" style="grid-column:${c}"></div>`;
  html+=seq(rows,j=>`<button class="slot" aria-label="${weekday(d)}，第 ${2*j+1} 至 ${2*j+2} 节，新增日程" style="grid-column:${c};grid-row:${j+3}" data-act="add:${d}:${2*j+1}">${ic('plus')}</button>`);
  let allday=dd.find(e=>!e.s);
  if(allday)html+=`<button data-act="item:${allday.id}" class="holiday" style="grid-column:${c};grid-row:2">${esc(allday.k==='MOVE'?'补课':full(allday))}</button>`;
  const groups=[];
  for(const e of dd.filter(e=>e.s).sort((a,b)=>a.s-b.s||Number(exam(b))-Number(exam(a)))){
    const a=Math.floor((e.s-1)/2),b=Math.ceil(e.z/2),g=groups.at(-1);
    if(g&&g.b>a){g.items.push(e);g.b=Math.max(g.b,b)}else groups.push({a,b,items:[e]})
  }
  for(let g of groups){
    let crowded=g.items.length>(g.b-g.a);
    html+=`<div class="slots" style="grid-column:${c};grid-row:${3+g.a}/span ${g.b-g.a}">${crowded?`<button class="card" data-act="day:${d}" style="--hue:354"><span class="card-line tag">重叠</span><b>${g.items.length} 项安排</b><span class="card-line room">查看详情</span></button>`:g.items.map(e=>card(e,g.b-g.a>g.items.length,narrow)).join('')}</div>`
  }
  if(t){
    let m=mins(clock());
    for(let j=0;j<rows;j++){let from=mins(startTime(d,2*j+1)),until=mins(endTime(d,2*j+2));if(m>=from&&m<until)html+=`<div class="nowmark" title="${clock()}" style="grid-row:${j+3};grid-column:${c};top:${(m-from)/(until-from)*100}%"></div>`}
  }
 }
 const lessons=es.filter(e=>inClass(e)&&!e.tentative),other=es.filter(e=>e.s&&!inClass(e)&&!e.tentative);
 const pending=es.filter(e=>e.tentative);
 let summary=`${lessons.length} 次课 · ${lessons.reduce((n,e)=>n+e.z-e.s+1,0)} 节`+(other.length?' · '+other.length+' 项其他安排':'')+(pending.length?' · '+pending.length+' 项待定':'');
 html+=`</div></div><div class="gridfoot spaced"><span>${summary}</span><button class="link" data-act="clock">${season(cf)}作息 · 北京时间 ${ic('next','arrow')}</button></div>`;
 return html
}

function rec(e,asDate=false){
 let label=tagFor(e),low=[asDate?slot(e):'',code(e)&&code(e).length<=6?code(e):'',e.room,e.teacher,e.lab?'实验':''].filter(Boolean);
 let time=range(e).split('–');
 return `<button class="record interactive" data-act="item:${e.id}"><span class="stamp">${asDate?md(e.d):time[0]}<small>${asDate?weekday(e.d):time[1]||''}</small></span>${swatch(e)}
 <span class="grow"><b>${esc(e.title||full(e))}</b><small>${esc(low.join(' · '))}</small>${e.memo?`<small>${ic('note')} ${esc(e.memo.slice(0,50))}</small>`:''}</span>${label?`<span class="flag ${!e.tentative&&!e.conflicts.length?'muted':''}">${esc(label)}</span>`:''}${ic('next','arrow')}</button>`
}
function agenda(){
 return `<div class="agenda-content">${seq(7,i=>{
 let d=mon(cur)+i,events=byDay[d]||[];
 return `<section class="daygroup"><h3 class="spaced"><button class="row" data-act="day:${d}">${md(d,true)} ${weekday(d)} ${d===today()?'<span class="keytag">今天</span>':''}</button>${icon('plus','添加日程','add:'+d,'sm')}</h3><div class="list">${events.map(e=>rec(e)).join('')||'<p class="small">无安排</p>'}</div></section>`
 })}</div>`
}
function semester(){
 return `<div class="toolbar spaced"><div class="when"><h2 class="sectiontitle">学期一览</h2><span class="range">2026.09.07 – 2027.01.17</span></div><button class="btn small" data-act="today">本周</button></div>
 <p class="small" style="margin:4px 0 16px">每行从周一到周日。颜色越深，课程越多；橙色为节假日或待定安排，红色为考试。</p><div class="semester">${seq(19,i=>{
  let w=i+1,es=inWeek(w),cl=es.filter(e=>inClass(e)&&!e.tentative),alerts=es.some(e=>e.tentative||e.conflicts.length),n=cl.reduce((a,e)=>a+e.z-e.s+1,0);
  let status=alerts?'待核实':es.some(exam)?'有考试':es.some(e=>e.tag==='调课')?'有调课':w===week(today())?'本周':'';
  return `<button class="week-summary interactive ${cur===w?'current':''}" data-act="week:${w}"><div class="spaced"><b>第 ${w} 周</b><small>${weekRange(w)}</small></div><div class="heat">${seq(7,j=>{
   const d=mon(w)+j,ev=byDay[d],ct=ev.filter(e=>e.s).length;
   return `<span class="${ev.some(exam)?'test':ev.some(e=>e.tentative||!e.s)?'exception':ct?'has':''}" style="--level:${Math.min(.54,.05+.1*ct)}">${day(d).getUTCDate()}</span>`
  })}</div><div class="spaced"><small>${cl.length} 次课 · ${n} 节</small>${status?`<span class="flag ${alerts?'':'muted'}">${status}</span>`:''}</div></button>`
 })}</div>`
}
function courseIndex(){
 const groups=Array.from(new Set(events.filter(inClass).map(e=>e.k)));
 groups.sort((a,b)=>Number(!events.some(e=>e.k===a&&stamp(e,true)>Date.now()))-Number(!events.some(e=>e.k===b&&stamp(e,true)>Date.now()))||a.localeCompare(b));
 return `<div class="toolbar spaced"><div class="when"><h2 class="sectiontitle">课程清单</h2><span class="range">${groups.length} 门课</span></div>${btn('搜索','search','search','small')}</div><div class="cards">${groups.map(k=>{
  let all=events.filter(e=>e.k===k),es=all.filter(e=>!e.tentative),first=all[0],n=es.filter(e=>stamp(e,true)<=Date.now()).length,ct=all.length-es.length;
  return `<button class="course interactive" data-act="group:${k}">${swatch(first)}<span class="grow"><b>${esc(catalog[k][0])}</b><small>${esc([code(first),all.find(e=>e.teacher)?.teacher].filter(Boolean).join(' · '))}</small><div class="progress"><i style="width:${100*n/Math.max(1,es.length)}%"></i></div><small>已过 ${n} / ${es.length} 次课${ct?' · '+ct+' 次待定':''}</small></span>${ic('next','arrow')}</button>`
 }).join('')}</div><div class="section"><h3>课程考试</h3><div class="list" style="margin-top:10px">${events.filter(exam).map(e=>rec(e,true)).join('')}</div></div>`
}
function render(){
 const es=inWeek(cur);
 $('#tabs').style.setProperty('--index',view);
 $$('.tab').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===view)));
 profile();nextCard();$('#cal').innerHTML=calendar();reminders();
 let content='';
 if(view===0||view===1){
  let empty=!hasData()?welcome():es.length?'':'<p class="empty">本周没有排课。</p>';
  content=toolbar()+weeklyAlert(es)+empty+(view===0?renderGrid(es):agenda())
 }else content=view===2?semester():courseIndex();
 const prior=document.activeElement;
 const focusAction=$('#panel').contains(prior)?prior.dataset.act:null;
 $('#panel').innerHTML=content;
 if (focusAction) {
    const next=$$('#panel button').find(x=>x.dataset.act===focusAction&&!x.disabled)||$('#panel .weekbtn')||$('#panel');
    next.focus({preventScroll:true});
 }

 $('#announce').textContent=view>1?['学期一览','课程清单'][view-2]:`第 ${cur} 周，${weekRange(cur)}`;
 Optics.scan()
}
const head=$('#dhead'),body=$('#dbody');
let stack=[],currentModal=null;
function modal(title,html,wide=false){
 if(sheet.open&&currentModal)stack.push({html:body.innerHTML,head:head.innerHTML,wide:sheet.classList.contains('wide'),scroll:body.scrollTop,mode:currentModal,query:$('#query')?.value||''});
 if(!sheet.open)stack=[];
 currentModal=title;
 sheet.classList.toggle('wide',wide);
 head.innerHTML=`<div class="row">${stack.length?icon('back','返回','back','sm'):''}<h2 id="sheetTitle">${esc(title)}</h2></div>${icon('close','关闭','close')}`;
 body.innerHTML=html;body.scrollTop=0;
 if(!sheet.open)sheet.showModal();
 $('#sheetTitle').tabIndex=-1;
 if(!$('#query'))$('#sheetTitle').focus({preventScroll:true});
 $('#query')?.focus({preventScroll:true})
}
function closeSheet(){if(sheet.open)sheet.close();stack=[];currentModal=null;Optics.schedule()}
function previous(){
 let s=stack.pop();if(!s){closeSheet();return}
 currentModal=s.mode;body.innerHTML=s.html;head.innerHTML=s.head;body.scrollTop=s.scroll;sheet.classList.toggle('wide',s.wide);
 if($('#query')){$('#query').value=s.query;$('#query').focus()}
 else {$('#sheetTitle').tabIndex=-1;$('#sheetTitle').focus({preventScroll:true})}
}
function weekSheet(){
 modal('选择教学周',`<div class="weeks">${seq(19,i=>`<button class="weekbox interactive ${cur===i+1?'current':''}" data-act="week:${i+1}"><b>第 ${i+1} 周</b><small>${weekRange(i+1)}</small></button>`)}</div>`)
}
function daySheet(d){
 if(!valid(d))return;
 const es=byDay[d],alert=es.find(e=>e.tentative||e.conflicts.length);
 modal(`${md(d,true)} · ${weekday(d)}`,`${alert?`<div class="alert">${esc(alert.note||'本日有重叠安排，请检查时间。')}</div>`:''}<div class="list">${es.map(e=>rec(e)).join('')||'<p class="empty">这天还没有日程。</p>'}</div><div class="btnbar">${btn('查看第 '+week(d)+' 周','locate:'+d,'grid')}${btn('新增日程','add:'+d,'plus','blue')}</div>`)
}
function groupSheet(k){
 let es=events.filter(e=>e.k===k);if(!es.length){toast('当前没有这门课的记录');return}
 const active=es.filter(e=>!e.tentative),pending=es.length-active.length,next=active.find(e=>stamp(e,true)>Date.now());
 const patterns=new Map();
 for(let e of active){
  const id=weekday(e.d)+' '+slot(e)+(e.room?' · '+e.room:'')+(e.lab?' · 实验':'');
  if(!patterns.has(id))patterns.set(id,[]);patterns.get(id).push(week(e.d))
 }
 const info=[code(es[0]),[...new Set(es.map(e=>e.teacher).filter(Boolean))].join('、')].filter(Boolean).join(' · ');
 modal('课程详情',`<div class="detail">${swatch(es[0])}<div><h2>${esc(catalog[k]?.[0]||full(es[0]))}</h2><p>${esc(info)}</p></div></div>
 <div class="surface"><p><b>${active.length} 次课 · ${active.reduce((a,e)=>a+e.z-e.s+1,0)} 节</b> ${pending?`<span class="flag">另 ${pending} 次待核实</span>`:''}</p><p class="small">${next?'下一次：'+md(next.d,true)+' '+range(next):'本学期已无后续已确认课程'}</p>
 <details><summary>上课规律</summary><ul class="refs">${Array.from(patterns.entries()).map(([a,weeks])=>`<li>${esc(a)} · 第 ${weeks.join('、')} 周</li>`).join('')}</ul></details></div>
 <section class="section"><h3>全部日期</h3><div class="list">${es.map(e=>rec(e,true)).join('')}</div></section>`,true)
}
function itemSheet(id){
 const e=byId.get(id);if(!e)return;
 const conflicts=e.conflicts.map(k=>byId.get(k));
 let caution=e.note||'',flags=[e.k==='CUSTOM'?'自定义':exam(e)?'考试':e.verified?'已核对':'班级表',e.lab?'实验':'',e.confirmed?'个人确认':'',e.tag].filter(Boolean);
 const label=hwCode(e)||code(e);
 const b=BASEMAP.get(id),past=changes[id]&&b;
 const kv=[['日期',iso(e.d)+' · '+weekday(e.d)+' · 第 '+week(e.d)+' 周'],['时间',range(e)+(e.s&&!e.time?'  /  第 '+slot(e):'')],['地点',e.room||(!e.s?'':exam(e)?'考场待通知':'未注明')],['教师',e.teacher],['课程号',label]].filter(x=>x[1]);
 const editable=!!e.s&&!e.time;
 modal(e.s?'日程详情':'校历事项',`<div class="detail">${swatch(e)}<div><h2>${esc(full(e))}</h2><p>${esc([...new Set(flags)].join(' · '))}</p></div></div>
 <div class="surface"><dl class="kv">${kv.map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div>
 ${conflicts.length?`<button class="alert" style="margin-top:12px" data-act="day:${e.d}">${ic('alert')}同时段：${esc(conflicts.map(short).join('、'))} ${ic('next','arrow')}</button>`:''}
 ${caution?`<p class="dim" style="font-size:13px;margin-top:12px">${esc(caution)}</p>`:''}
 ${e.memo?`<section class="section"><h3>个人备注</h3><p class="notearea">${esc(e.memo)}</p></section>`:''}
 <div class="btnbar">${btn('定位课表','locate:'+e.d,'grid')}${inClass(e)?btn('全部日期','group:'+e.k,'list'):''}${btn(editable?'编辑':'添加备注','edit:'+id,'edit','blue')}</div>
 <details><summary>原始记录与来源</summary>
 <ul class="refs">${(e.refs||[]).map(r=>`<li>${esc(r)}</li>`).join('')}</ul>
 ${b&&past?`<p class="small">原排：${md(b.d)} · ${esc(full(b))} · ${range(b)} ${esc(b.room)}</p>`:''}
 </details>`)
}
function searchSheet(){
 modal('搜索',`<div class="search">${ic('search')}<input id="query" type="search" placeholder="课名、课号、教师、地点、备注或日期" autocomplete="off" aria-label="搜索课名、课号、教师、地点、备注或日期"></div>
 <div id="hits" class="search-results" aria-live="polite"></div>`,true);
 searchResults('')
}
function searchResults(q){
 const norm=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[·\s\-./年月日（）()]/g,'').replace(/西(?=\d)/g,'x');
 const dates=[];
 const takeDate=(_,prefix,y,m,d)=>(dates.push([+y||0,+m,+d]),prefix+' ');
 const query=q.normalize('NFKC')
  .replace(/(^|[^\d])(?:(\d{4})\s*年\s*)?(\d{1,2})\s*月\s*(\d{1,2})\s*(?:日|号)?(?!\d)/g,takeDate)
  .replace(/(^|[^a-z\d])(?:(\d{4})[-./])?(\d{1,2})[-./](\d{1,2})(?![a-z\d])/gi,takeDate);
 const keys=query.trim().split(/\s+/).map(norm).filter(Boolean), active=keys.length||dates.length;
 let hits=active?events.filter(e=>{
  if(dates.length){
   const date=day(e.d);
   if(!dates.every(([y,m,d])=>(!y||date.getUTCFullYear()===y)&&date.getUTCMonth()+1===m&&date.getUTCDate()===d))return false;
  }
  const text=[full(e),short(e),tiny(e),e.room,e.teacher,e.memo,code(e),e.k,md(e.d),md(e.d,true),iso(e.d),weekday(e.d),'第'+week(e.d)+'周',e.lab?'实验':'',e.tag].map(norm).join(' ');
  return keys.every(k=>text.includes(k))
 }):inWeek(cur);
 $('#hits').innerHTML=`<h3 class="group-title">${active?'找到 '+hits.length+' 项':'第 '+cur+' 周'}</h3><div class="list">${hits.map(e=>rec(e,true)).join('')||'<p class="empty">没有匹配的日程。</p>'}</div>`
}

function timeSheet(){
 modal('作息时间',`<p class="dim">均为北京时间。第 5 周从国庆假期后开始的课使用冬春作息。</p><div class="section vstack"><div class="spaced"><b>节次</b><b>夏秋</b><b>冬春</b></div>${seq(10,i=>`<div class="spaced"><span>第 ${p2(i+1)} 节</span><span>${startTime(0,i+1)}–${endTime(0,i+1)}</span><span>${startTime(106,i+1)}–${endTime(106,i+1)}</span></div>`)}</div><section class="section"><p class="small">班级表中的 Evening 按第 9–10 节显示。考试使用考试通知给出的时间。</p></section>`)
}

function editSheet(id='',d=selected,s=1){
 const existing=byId.get(id),e=existing||{d,s,z:s+1,k:'CUSTOM'},editable=e.s&&!e.time;
 const intervals=[[1,2],[3,4],[5,6],[7,8],[9,10],[1,4],[5,8],[7,10],[5,7]];
 const value=(k,v,n)=>`<input name="${k}" value="${esc(v)}" maxlength="${n}" ${k==='title'?'required':''}>`;
 modal(existing?'编辑此日程':'新增日程',`<form id="editor" data-id="${id}" class="vstack">
 ${editable?`<label class="field">名称${value('title',existing?full(e):'',42)}</label>
 <div class="pair"><label class="field">日期<input type="date" name="d" required min="2026-09-07" max="2027-01-17" value="${iso(e.d)}"></label>
 <label class="field">节次<select name="span">${intervals.map(([a,b])=>`<option value="${a}-${b}" ${a===e.s&&b===e.z?'selected':''}>第 ${a}–${b} 节</option>`).join('')}</select></label></div>
 <div class="pair"><label class="field">地点${value('room',e.room,40)}</label><label class="field">教师${value('teacher',e.teacher,32)}</label></div>
 <div class="pair"><label class="field">颜色<select name="hue">${[...new Set([hue(e),217,168,268,342,30,90,192])].map((n,i)=>`<option value="${n}">${i===0?'当前颜色':({217:'湖蓝',168:'松石',268:'紫藤',342:'玫瑰',30:'杏橙',90:'青柠',192:'晴川'})[n]}</option>`).join('')}</select></label>${!existing?`<label class="field">重复<select name="repeat"><option value="0">仅这一次</option><option value="1">每周到期末</option><option value="2">隔周到期末</option></select></label>`:''}</div>
 ${BASEMAP.get(id)?.tentative?`<label class="row"><input name="confirmed" type="checkbox" ${e.confirmed?'checked':''}>我已核实此次上课安排</label>`:''}`:`<p class="dim">${esc(full(e))} · ${md(e.d)} · ${range(e)}</p>${exam(e)?`<label class="field">个人考场${value('room',e.room,60)}</label>`:''}`}
 <label class="field">个人备注<textarea name="memo" maxlength="1200" rows="3" placeholder="例如：带计算器、交作业…">${esc(e.memo)}</textarea></label>
 <p class="small" id="preview"></p>
 <div class="btnbar" style="margin-top:0">${existing&&editable?btn('移除','remove:'+id,'','red'):''}${existing&&changes[id]&&BASEMAP.has(id)?btn('恢复原表','restore:'+id,'restore'):''}<button class="btn blue" type="submit">保存</button></div></form>`);
 preview()
}
function candidate(){
 const form=$('#editor'),id=form.dataset.id,e=byId.get(id),f=new FormData(form),patch={memo:String(f.get('memo')||'').trim()};
 const list=[];
 if(f.has('room'))patch.room=String(f.get('room')).trim();
 if(f.has('title')){
  patch.title=String(f.get('title')).trim();patch.d=daynum(f.get('d'));[patch.s,patch.z]=String(f.get('span')).split('-').map(Number);
  patch.hue=Number(f.get('hue'));patch.teacher=String(f.get('teacher')).trim();patch.confirmed=f.has('confirmed');
  if(!valid(patch.d))return null;
  const interval=Number(f.get('repeat'))*7;
  for(let i=patch.d;i<=MAX;i+=interval||200)list.push({...patch,d:i})
 }else list.push(patch);
 let overlap=[];
 for(let x of list)if(x.s){
  let conflicts=byDay[x.d].filter(a=>a.s&&a.id!==id&&stamp(a)<stamp(x,true)&&stamp(x)<stamp(a,true));
  overlap.push(...conflicts)
 }
 return {id,e,list,overlap}
}
function preview(){
 const a=candidate(),p=$('#preview');if(!p)return;
 if(!a){p.textContent='日期需在本学期内。';return}
 const {list,overlap}=a;
 p.textContent=list[0].s?`${range(list[0])} · 共 ${list.length} 次`+(overlap.length?' · 与 '+[...new Set(overlap.map(short))].join('、')+' 重叠，保存后将标记冲突。':''):'只修改个人信息，保留原始时间。';
 p.classList.toggle('red',!!overlap.length)
}
function commitEdit(){
 const a=candidate();if(!a)return;
 if(a.list[0].s&&!a.list[0].title){$('#preview').textContent='请输入名称。';return}
 const random=Date.now().toString(36);
 a.list.forEach((x,i)=>changes[a.id||'user-'+random+'-'+i]=x);
 save();refresh();closeSheet();
 if(valid(a.list[0].d))gotoDate(a.list[0].d);else render();
 toast(a.overlap.length?'已保存，冲突时段已标出。':'已保存到本机')
}
function changed(){
 const list=Object.keys(changes);
 modal('我的修改',`<div class="list">${list.map(id=>{
  const e=byId.get(id)||BASEMAP.get(id);
  if(!e)return '';
  return `<div class="record"><div class="grow"><b>${esc(full(e))}</b><small>${md(e.d)} · ${slot(e)} · ${changes[id].removed?'已移除':BASEMAP.has(id)?'已修改':'个人新增'}</small></div>${BASEMAP.has(id)?btn('还原','restore:'+id,'','small'):btn('编辑','edit:'+id,'edit','small')}</div>`
 }).join('')||'<p class="empty">暂无个人修改。</p>'}</div><div class="btnbar">${btn('导出备份','backup','download')}${btn('新增日程','add','plus','blue')}</div>`)
}
const labels={intensity:'强度',refract:'边缘折射',blur:'模糊',sat:'饱和度',chroma:'色散',shine:'高光',motion:'动效'};
function toggle(key,title,sub=''){
 return `<label class="setting spaced"><span>${esc(title)}${sub?`<small>${esc(sub)}</small>`:''}</span><input class="switch" type="checkbox" data-pref="${key}" ${prefs[key]?'checked':''}></label>`
}
function settings(){
 modal('外观与偏好',`<div class="seg">${[['auto','跟随系统'],['light','浅色'],['dark','深色']].map(([v,t])=>`<button data-act="tone:${v}" class="choice ${prefs.tone===v?'on':''}">${t}</button>`).join('')}</div>
 <div class="swatches" style="margin:13px 0 15px">${['山岚','晚霞','流光'].map((label,i)=>`<button class="scene" data-act="wall:${i}" aria-pressed="${prefs.wall===i}"><i></i><small>${label}</small></button>`).join('')}</div>
 <div class="section">${toggle('glass','Liquid Glass')}<p class="small" id="fxStatus"></p>
 <details id="glassDetail" ${prefs.glass?'open':''}><summary>调节玻璃效果</summary><div style="margin-top:7px">
 ${Object.entries(labels).map(([key,t])=>`<label class="slider"><span>${t}</span><input type="range" min="0" max="100" step="1" data-pref="${key}" value="${prefs[key]}"><output>${prefs[key]}</output></label>`).join('')}</div>
 ${toggle('simple','轻量模式','关闭折射和色散。设备支持时保留磨砂与高光。')}</details></div>
 <div class="section">${toggle('weekend','始终显示周末','有周末日程时会自动展开。')}${toggle('compact','紧凑行高','为电脑屏幕保留更多空间。')}</div>
 <div class="btnbar">${btn('恢复默认外观','reset','restore')}${btn('完成','close','','blue')}</div>`);
 paintSettings()
}
function paintSettings(){
 $$('.scene').forEach((b,i)=>{b.setAttribute('aria-pressed',String(prefs.wall===i));if(b.dataset.dark!==String(dark)){b.querySelector('i').style.backgroundImage='url("'+makeWallpaper(i,dark)+'")';b.dataset.dark=dark}});
 $$('.dbody .seg .choice').forEach(b=>{const selected=b.dataset.act==='tone:'+prefs.tone;b.classList.toggle('on',selected);b.setAttribute('aria-pressed',String(selected))});
 $('#fxStatus').textContent=prefOpaque.matches?'已跟随系统降低透明度':!prefs.glass?'已关闭':document.documentElement.dataset.fx==='flat'?'实色模式':document.documentElement.dataset.fx==='gpu'?'WebGL 2 · 实时折射':'轻量磨砂';
 $('#glassDetail').hidden=!prefs.glass||prefOpaque.matches
}
function download(data,mime,name){
 const blob=new Blob([data],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.download=name;a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}

function selection(){
 const scope=$('#scope').value;
 return events.filter(e=>($('#pending').checked||!e.tentative)&&($('#holidays').checked||e.s)&&(scope==='week'?week(e.d)===cur:scope==='future'?stamp(e,true)>Date.now():true))
}
function exportCount(){let n=selection().length;$('#count').textContent=`将导出 ${n} 项安排。`;$('[data-act=ics]').disabled=!n}
function exportCal(){
 const list=selection(),alarm=Number($('#alarm').value);
 function utc(t){return new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}
 function escapeICS(s){return String(s).replaceAll('\\','\\\\').replace(/\r\n?|\n/g,'\\n').replace(/[,;]/g,m=>'\\'+m)}
 const encoder=new TextEncoder();
 function fold(s){let out='',n=0;for(let c of s){let l=encoder.encode(c).length;if(n+l>74){out+='\r\n ';n=1}out+=c;n+=l}return out}
 let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Lucent//Calendar//ZH','CALSCALE:GREGORIAN','X-WR-CALNAME:课程表 · 2026 秋','X-WR-TIMEZONE:Asia/Shanghai'];
 for(let e of list){
  let summary=(e.tentative?'[待核实] ':'')+(code(e)&&code(e).length<6&&!shortLatin(e)&&!exam(e)?code(e)+' ':'')+full(e)+(e.lab?' · 实验':'');
  lines.push('BEGIN:VEVENT','UID:lucent-'+e.id+'@timetable.local','DTSTAMP:'+utc(Date.now()));
  if(e.s)lines.push('DTSTART:'+utc(stamp(e)),'DTEND:'+utc(stamp(e,true)));
  else lines.push('DTSTART;VALUE=DATE:'+iso(e.d).replaceAll('-',''),'DTEND;VALUE=DATE:'+iso(e.d+1).replaceAll('-',''));
  lines.push('SUMMARY:'+escapeICS(summary),'DESCRIPTION:'+escapeICS(['第 '+week(e.d)+' 周',slot(e),e.teacher,e.note].filter(Boolean).join(' · ')));
  if(e.room)lines.push('LOCATION:'+escapeICS(e.room));
  if(e.tentative)lines.push('STATUS:TENTATIVE');
  if(e.s&&alarm&&!e.tentative)lines.push('BEGIN:VALARM','TRIGGER:-PT'+alarm+'M','ACTION:DISPLAY','DESCRIPTION:'+escapeICS(summary),'END:VALARM');
  lines.push('END:VEVENT')
 }
 lines.push('END:VCALENDAR');
 download(lines.map(fold).join('\r\n')+'\r\n','text/calendar;charset=utf-8','课程表-2026秋-'+($('#scope').value==='week'?'第'+cur+'周':$('#scope').value==='future'?'后续':'全学期')+'.ics')
}
function preparePrint(){
 let es=inWeek(cur),cols=es.some(e=>e.d%7>=5)||prefs.weekend?7:5,rows=es.some(e=>e.z>=9)?5:4,start=mon(cur);
 function cell(d,s){
  let ls=byDay[d].filter(e=>e.s===s);
  return `<td>${ls.map((e,i)=>`<div class="${i?'second':''}"><b>${e.tentative?'[待核实] ':''}${esc(full(e))}${e.lab?'（实验）':''}</b><p>${esc([code(e),e.room,e.teacher].filter(Boolean).join(' · '))}</p><p>${s?range(e):''}</p></div>`).join('')||((byDay[d]||[]).some(e=>e.s<s&&e.z>=s)?'<small>同上（连排）</small>':'')}</td>`
 }
 const warnings=es.filter(e=>e.tentative||e.conflicts.length).map(e=>md(e.d)+' · '+full(e)+'：'+(e.note||'时间重叠'));
 $('#printout').innerHTML=`<h2>第 ${cur} 周 · ${weekRange(cur)}　｜　${esc(identity.subtitle||"课程表")}</h2><p>${esc(identity.footer||"2026 秋")}　北京时间</p><table><thead><tr><th style="width:72px">节次</th>${seq(cols,i=>`<th>${weekday(start+i)} · ${md(start+i)}</th>`)}</tr></thead><tbody>
 ${es.some(e=>!e.s)?'<tr><th>全天</th>'+seq(cols,i=>cell(start+i,0))+'</tr>':''}${seq(rows,i=>`<tr><th>${2*i+1}–${2*i+2} 节</th>${seq(cols,j=>cell(start+j,2*i+1))}</tr>`)}</tbody></table>
 ${warnings.map(w=>'<p>'+esc(w)+'</p>').join('')}<p>考试以通知中的钟点为准；连排课程显示在起始行。</p>`
}
let restoreBuffer=null;
function parseBackup(text) {
  const x=JSON.parse(text.replace(/^\uFEFF/,''));
  if (x?.format===FORMAT) return {legacy:false,data:validateSnapshot(x)};
  if (typeof x?.format==='string' && x.prefs && x.changes) {
    if(!BASE.length)throw Error('这是仅含个人修改的旧备份。请先导入对应的完整课表 JSON，再导入这份文件。');
    ok(identity.legacy && x.format===identity.legacy,'旧备份与当前课表不匹配。');
    allowedKeys(x,['format','prefs','changes','opticsVersion']);
    if(x.opticsVersion==null && x.prefs.blur===legacyOptics.blur &&
       Object.entries(legacyOptics).every(([k,v])=>!Object.hasOwn(x.prefs,k)||x.prefs[k]===v)) {
      x.prefs.blur=defaults.blur;
    }
    return {legacy:true,data:validateSnapshot({...state(),changes:x.changes,prefs:x.prefs})};
  }
  throw Error('请选择完整课表 JSON 或对应的旧版备份文件。');
}
function importStatus(msg) {
  const target=sheet.open?$('#restoremsg'):$('#welcomeIssue');
  if (target) target.textContent=msg; else toast(msg);
}
async function handleImport(file) {
  if(!file||readingBackup)return;
  const startModal=currentModal;
  restoreBuffer=null;
  readingBackup=true;
  try {
    ok(file.size<=MAX_IMPORT_BYTES,'文件过大，请选择课表导出的 JSON 备份。');
    const text=await file.text();
    if(currentModal!==startModal)return;
    const {legacy,data}=parseBackup(text);
    restoreBuffer=data;
    const n=Object.keys(data.changes).length;
    const detail=legacy?'保留本机的原始课程，替换个人修改和外观偏好。':'包含 '+data.base.length+' 条原始记录、'+n+' 项个人修改和外观偏好。';
    modal(legacy?'导入个人修改':'导入完整课表',
      `<div class="lucent-data"><p>${detail}</p><p>${hasData()?'继续会替换当前课表。可先导出副本，避免丢失更改。':'课表保存在此浏览器中。'}</p>
       <div class="btnbar">${hasData()?btn('先导出副本','backup','download'):''}${btn('取消','back')}${btn('确认导入','restoreall','','blue')}</div>
       <p id="restoremsg" class="small" role="alert"></p></div>`);
  } catch(err) {
    importStatus(err instanceof SyntaxError?'文件格式有误，请选择课表 JSON 备份。':err.message);
  } finally {
    readingBackup=false;
  }
}
function confirmRestore() {
  if (!restoreBuffer) return;
  try {
    replaceSnapshot(restoreBuffer,true);
    restoreBuffer=null;
    toast('已导入课表');
  } catch(err) {importStatus(err.message)}
}
function exportJSON() {
  download(JSON.stringify(state(),null,2),'application/json;charset=utf-8','课程表备份-'+new Date(Date.now()+Z).toISOString().slice(0,10)+'.json');
}

document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.target.closest('dialog:not(#sheet)'))return;
 let b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 let [a,v,x]=b.dataset.act.split(':'),n=Number(v);
 switch(a){
 case 'view':closeSheet();view=n;render();if(mobile.matches)scrollTo(0,0);break;
 case 'step':setWeek(cur+n);break;
 case 'today':closeSheet();gotoDate(nowday());if(!valid(today()))toast('今天不在本学期内，已定位到最近的教学周。');break;
 case 'week':closeSheet();view=0;setWeek(n);scrollTo(0,0);break;
 case 'locate':closeSheet();view=0;gotoDate(n);scrollTo(0,0);break;
 case 'day':if(!sheet.open)gotoDate(n);daySheet(n);break;
 case 'item':itemSheet(v);break;
 case 'weekend':prefs.weekend=!prefs.weekend;save();render();if(!prefs.weekend&&inWeek(cur).some(e=>e.d%7>=5))toast('本周末有安排，已自动保留。');break;
 case 'cal':{
   let f=new Date(Date.UTC(year,month+n,1));year=f.getUTCFullYear();month=f.getUTCMonth();$('#cal').innerHTML=calendar();if(currentModal==='选择日期')body.innerHTML=calendar();Optics.schedule();break
 }
 case 'month':modal('选择日期',calendar());break;
 case 'weeks':weekSheet();break;case 'clock':timeSheet();break;case 'updates':updates();break;case 'group':groupSheet(v);break;case 'about':about();break;
 case 'search':searchSheet();break;case 'changes':changed();break;
 case 'add':editSheet('',valid(n)?n:selected,Number(x)||1);break;case 'edit':editSheet(v);break;
 case 'remove':{
  let item=byId.get(v);if(!item)break;
  modal('移除此日程？',`<p>${md(item.d,true)} · ${esc(full(item))}。${BASEMAP.has(v)?'可在“我的修改”中还原。':'这是个人新增的日程，移除后无法还原。'}</p><div class="btnbar">${btn('取消','back')}${btn('移除','delete:'+v,'','red')}</div>`);break
 }
 case 'delete':case 'restore':{
   if(a==='delete'&&BASEMAP.has(v))changes[v]={removed:true};else delete changes[v];save();refresh();closeSheet();render();toast(a==='delete'?'已移除':'已还原为原始安排');break
 }
 case 'tone':case 'wall':prefs[a]=a==='wall'?n:v;save();apply();paintSettings();break;
 case 'reset':prefs={...defaults,weekend:prefs.weekend,compact:prefs.compact};save();apply();closeSheet();settings();break;
 case 'settings':settings();break;case 'export':exportSheet();break;case 'ics':exportCal();break;
 case 'print':closeSheet();preparePrint();window.print();break;
 case 'backup':exportJSON();break;
 case 'load':{const el=$('#upload')||$('#lucent-upload');el.value='';el.click();break}
 case 'sync':openSync();break;
 case 'refreshpage':{
   modal('重新载入课表？',`<p>此页未保存的内容将丢失。请先导出副本。</p><div class="btnbar">${btn('取消','back')}${btn('重新载入','reloadnow','','blue')}</div>`); break
 }
 case 'reloadnow':location.reload();break;
 case 'restoreall':confirmRestore();break;
 case 'close':closeSheet();break;case 'back':previous();break
 }
});
document.addEventListener('input',e=>{
 const el=e.target,key=el.dataset.pref;
 if(key){
  prefs[key]=el.type==='checkbox'?el.checked:Number(el.value);
  if(el.type==='range')el.nextElementSibling.value=el.value;
  apply();paintSettings();
  if(['weekend','compact'].includes(key))render()
 }
 if(el.id==='query')searchResults(el.value);
 if(el.closest('#editor')&&el.name!=='memo')preview();
 if(['scope','alarm','pending','holidays'].includes(el.id))exportCount()
});
document.addEventListener('change',e=>{
 const el=e.target;if(el.dataset.pref)save();
 if(el.id==='upload'||el.id==='lucent-upload')handleImport(el.files[0])
});
document.addEventListener('submit',e=>{if(e.target.id==='editor'){e.preventDefault();commitEdit()}});
sheet.addEventListener('click',e=>{if(e.target!==sheet)return;const r=sheet.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)closeSheet()});
sheet.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||$('dialog[open]')||e.target.matches('input,textarea,select'))return;
 let k=e.key.toLowerCase();
 if(k==='/'||k==='n'||k==='t'){e.preventDefault();if(k==='/')searchSheet();else if(k==='n')editSheet();else gotoDate(nowday())}
 else if(view<=1&&(k==='arrowleft'||k==='arrowright')){e.preventDefault();setWeek(cur+(k==='arrowleft'?-1:1))}
});
let finger=null;
$('#panel').addEventListener('touchstart',e=>{finger=e.touches.length===1?e.touches[0]:null},{passive:true});
$('#panel').addEventListener('touchend',e=>{
 if(!finger||view>1||$('dialog[open]'))return;
 let dx=e.changedTouches[0].clientX-finger.clientX,dy=e.changedTouches[0].clientY-finger.clientY;finger=null;
 if(Math.abs(dx)>66&&Math.abs(dx)>Math.abs(dy)*1.75)setWeek(cur+(dx<0?1:-1))
},{passive:true});
let width=innerWidth,resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(width!==innerWidth){width=innerWidth;render()}},110)});
window.addEventListener('beforeprint',preparePrint);
for(let mq of [prefDark,prefMotion,prefOpaque])mq.addEventListener?.('change',()=>{apply();if(currentModal==='外观与偏好')paintSettings()});
function tick(){
 if(document.hidden)return;
 let dayChanged=today()!==now;
 if(dayChanged){if(cur===week(now)&&valid(today())){cur=week(today());selected=today();syncMonth()}now=today()}
 const current=clock();
 if(current===last&&!dayChanged)return;
 last=current;
 if(dayChanged){render();return}
 nextCard();reminders();
 const oldmark=$('.nowmark');if(oldmark)oldmark.remove();
 if(view===0){
  const grid=$('.grid'),t=today();
  if(grid&&valid(t)&&cur===week(t)){
   for(const b of $$('.card[data-act^="item:"]')){let e=byId.get(b.dataset.act.slice(5));if(e)b.classList.toggle('islive',!!isLive(e))}
   const pos=t%7+2,r=mins(current);
   if(pos<=Number(grid.style.getPropertyValue('--cols'))+1)for(let j=0;j<Number(grid.style.getPropertyValue('--rows'));j++){
    let a=mins(startTime(t,j*2+1)),z=mins(endTime(t,j*2+2));if(r>=a&&r<z)grid.insertAdjacentHTML('beforeend',`<div class="nowmark" style="grid-row:${j+3};grid-column:${pos};top:${(r-a)/(z-a)*100}%"></div>`)
   }
  }
 }
}
document.addEventListener('visibilitychange',tick);
apply();refresh();nav();render();last=clock();setInterval(tick,12000);
window.LucentApp=Object.freeze({
  scope: lucentScope,
  hasData,
  snapshot:()=>cloneData(state()),
  validate:validateSnapshot,
  apply:x=>replaceSnapshot(x),
  busy:isBusy, toast,
  onChange(handler) {
    if(typeof handler!=='function')throw TypeError('请提供回调函数');
    changeListeners.add(handler);
    return ()=>changeListeners.delete(handler);
  }
});
if (bootError) notifyStorageIssue(bootError);
window.addEventListener('lucent-sync-status',event=>{
  syncLabel=String(event.detail?.label||'设备同步');
  updateSyncLabel();reminders();
});
window.addEventListener('online',updateOfflineLabel);
window.addEventListener('offline',updateOfflineLabel);
window.addEventListener('pageshow',event=>{
  if(event.persisted){try {checkLocalVersion()} catch {markStale()}}
});
if (window.isSecureContext && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
    const check=()=>{
      hasOffline=!!reg.active;
      waitingForUpdate=!!reg.waiting;
      updateOfflineLabel();
    };
    check();
    reg.addEventListener('updatefound',()=>reg.installing?.addEventListener('statechange',check));
    navigator.serviceWorker.ready.then(check);
    navigator.serviceWorker.addEventListener('controllerchange',check);
  }).catch(()=>{hasOffline=false;updateOfflineLabel()});
}
window.addEventListener('load',()=>{updateOfflineLabel();updateSyncLabel()},{once:true});

})();
