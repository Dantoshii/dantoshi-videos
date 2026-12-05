
// ===== Modo cómic/manga (PLAN.style === "comic") =====
// 3D: materiales toon + pasada de tinta (bordes por profundidad y luz), posterizado, trama de puntos y papel.
// 2D: viñeta con borde, cartelas amarillas, globos de diálogo, onomatopeyas y líneas de acción.
const INK='#111014',PAPER='#f3ead6',CFONT="Bangers, Inter, 'Noto Color Emoji', sans-serif";
let comicRT=null,comicMat=null,comicQ=null,comicCam=null,toonGrad=null;
function comicSetup(){
  toonGrad=new THREE.DataTexture(new Uint8Array([60,60,60,255,150,150,150,255,255,255,255,255]),3,1);toonGrad.minFilter=toonGrad.magFilter=THREE.NearestFilter;toonGrad.needsUpdate=true;
  comicRT=new THREE.WebGLRenderTarget(RW,RH);comicRT.depthTexture=new THREE.DepthTexture(RW,RH);
  comicMat=new THREE.ShaderMaterial({uniforms:{tC:{value:comicRT.texture},tD:{value:comicRT.depthTexture},res:{value:new THREE.Vector2(RW,RH)},near:{value:cam.near},far:{value:cam.far},paper:{value:new THREE.Color(0xf3ead6)}},
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`uniform sampler2D tC,tD;uniform vec2 res;uniform float near,far;uniform vec3 paper;varying vec2 vUv;
      float ld(vec2 uv){float z=texture2D(tD,uv).x*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
      vec3 tone(vec3 c){c*=1.9;c=c/(1.+c*.35);return pow(max(c,0.),vec3(1./2.2));}
      float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
      void main(){vec2 px=1./res;vec3 c=tone(texture2D(tC,vUv).rgb);float d0=ld(vUv),L0=lum(c),dd=0.,cl=0.;
        for(int k=0;k<4;k++){vec2 o=k==0?vec2(1.3,0.):k==1?vec2(-1.3,0.):k==2?vec2(0.,1.3):vec2(0.,-1.3);vec2 q=vUv+o*px;
          dd=max(dd,abs(ld(q)-d0)/min(d0,ld(q)));cl=max(cl,abs(lum(tone(texture2D(tC,q).rgb))-L0));}
        float ink=max(smoothstep(.035,.08,dd),smoothstep(.2,.34,cl));
        float q=floor(L0*4.+.5)/4.;vec3 col=c*(q+.06)/(L0+.06);col=mix(vec3(lum(col)),col,1.5);col=col*.88+.07;
        vec2 g=mat2(.707,-.707,.707,.707)*gl_FragCoord.xy/6.;vec2 f=fract(g)-.5;float rad=sqrt(clamp(1.-L0*2.6,0.,1.))*.55;
        float dt=1.-smoothstep(rad-.07,rad+.07,length(f));col*=1.-dt*.45;
        col=mix(col,col*paper,.12);col=mix(col,vec3(.05,.04,.06),ink);gl_FragColor=vec4(clamp(col,0.,1.),1.);}`,depthTest:false,depthWrite:false});
  comicQ=new THREE.Mesh(new THREE.PlaneGeometry(2,2),comicMat);comicQ.frustumCulled=false;comicCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1)}
const toonPairs=[];
function toonify(root){root.traverse(o=>{if(!o.isMesh||!o.material||!o.material.isMeshStandardMaterial)return;const m=o.material;let t=m.userData.toon;
  if(!t){t=new THREE.MeshToonMaterial({color:m.color.clone(),map:m.map,emissive:m.emissive.clone(),emissiveMap:m.emissiveMap,emissiveIntensity:m.emissiveIntensity,transparent:m.transparent,opacity:m.opacity,side:m.side,depthWrite:m.depthWrite,alphaMap:m.alphaMap,gradientMap:toonGrad});
    m.userData.toon=t;toonPairs.push({m,t,last:{}})}o.material=t})}
function syncToon(){for(const p of toonPairs){const{m,t,last}=p;
  for(const k of['opacity','emissiveIntensity','transparent','side','visible']){if(m[k]!==last[k]){t[k]=m[k];last[k]=m[k]}}
  const ch=m.color.getHex(),eh=m.emissive.getHex();if(ch!==last.c){t.color.setHex(ch);last.c=ch}if(eh!==last.e){t.emissive.setHex(eh);last.e=eh}if(m.map!==last.map){t.map=m.map;last.map=m.map;t.needsUpdate=true}}}
function comicRender(g){toonify(g);syncToon();renderer.setRenderTarget(comicRT);renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(comicQ,comicCam)}

// ----- 2D -----
function cPath(P){ctx.beginPath();P.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath()}
function panelPoly(i){const r=mulberry(1000+i*17),m=34,j=()=>(r()-.5)*34;return[[m+j(),m+j()],[1080-m+j(),m+j()],[1080-m+j(),1920-m+j()],[m+j(),1920-m+j()]]}
function speedLines(t,cx,cy,a=1,n=110){const r=mulberry(9+Math.floor(t*12));ctx.save();ctx.globalAlpha=a;ctx.fillStyle=INK;
  for(let k=0;k<n;k++){const an=r()*TAU,rin=420+r()*300,w=(.004+r()*.01);ctx.beginPath();ctx.moveTo(cx+Math.cos(an)*rin,cy+Math.sin(an)*rin);
    ctx.lineTo(cx+Math.cos(an-w)*1500,cy+Math.sin(an-w)*1500);ctx.lineTo(cx+Math.cos(an+w)*1500,cy+Math.sin(an+w)*1500);ctx.fill()}ctx.restore()}
function comicPanel(i,u,D,t,o){ctx.fillStyle=PAPER;ctx.fillRect(0,0,1080,1920);const P=panelPoly(i);const k=eOutBack(prog(u,0,.32));const s=lerp(.84,1,k),rot=(1-k)*(i%2?.05:-.05);
  ctx.save();ctx.translate(540,960);ctx.rotate(rot);ctx.scale(s,s);ctx.translate(-540,-960);cPath(P);ctx.save();ctx.clip();ctx.drawImage(renderer.domElement,0,0,1080,1920);
  let sp=0;if(i===0)sp=1-prog(u,1.6,2.4);if(o.speed)sp=1;for(const f of(o.sfx||[]))sp=Math.max(sp,pk(u,f.at||1,(f.at||1)+1.1,.1)*.85);
  if(sp>0)speedLines(t,540,(o.speedY||900),sp);ctx.restore();ctx.lineWidth=13;ctx.strokeStyle=INK;ctx.lineJoin='miter';cPath(P);ctx.stroke();ctx.restore()}
function cText(text,x,y,size,fill,stroke=INK,sw=.16,shadow=null,align='center'){ctx.font=`${size}px ${CFONT}`;ctx.textAlign=align;ctx.textBaseline='middle';ctx.lineJoin='round';
  if(shadow){ctx.fillStyle=shadow;ctx.strokeStyle=shadow;ctx.lineWidth=size*sw;ctx.strokeText(text,x+size*.06,y+size*.07);ctx.fillText(text,x+size*.06,y+size*.07)}
  ctx.strokeStyle=stroke;ctx.lineWidth=size*sw;ctx.strokeText(text,x,y);ctx.fillStyle=fill;ctx.fillText(text,x,y)}
function fitSize(lines,size,maxW){ctx.font=`${size}px ${CFONT}`;const w=Math.max(...lines.map(l=>ctx.measureText(l).width));return w>maxW?size*maxW/w:size}
function cHook(h,u){const k=eOutBack(prog(u,0,.3));if(k<=0)return;let size=fitSize([h.l1||'',h.l2||''],h.size||170,960);ctx.save();ctx.translate(540,360);ctx.rotate(-.05);ctx.scale(k,k);
  cText((h.l1||'').toUpperCase(),0,-size*.55,size,'#ffffff',INK,.2,INK);cText((h.l2||'').toUpperCase(),0,size*.5,size,h.color||'#ffd23a',INK,.2,INK);ctx.restore()}
function caption(text,u,y=190,size=78,i=0){const k=eOutBack(prog(u,.05,.4));if(k<=0)return;ctx.save();ctx.font=`${size}px ${CFONT}`;let lines=wrap(text.toUpperCase(),820);size=fitSize(lines,size,820);ctx.font=`${size}px ${CFONT}`;lines=wrap(text.toUpperCase(),820);
  const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+70,h=lines.length*size*1.05+44;ctx.translate(i%2?1040-w/2-40:w/2+60,y+h/2);ctx.rotate(i%2?.025:-.025);ctx.scale(k,k);
  ctx.fillStyle=INK;ctx.fillRect(-w/2+10,-h/2+12,w,h);ctx.fillStyle='#ffe14d';ctx.fillRect(-w/2,-h/2,w,h);ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.strokeRect(-w/2,-h/2,w,h);
  lines.forEach((l,j)=>{ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(l,0,-h/2+22+size*.55+j*size*1.05)});ctx.restore()}
function isDark(hex){const c=parseInt((hex||'#fff').slice(1),16);return((c>>16)*.3+((c>>8)&255)*.59+(c&255)*.11)<110}
function bubble(y,text,k,bg,i,size=58){if(k<=0)return;const shout=isDark(bg);ctx.save();ctx.font=`${size}px ${CFONT}`;let lines=wrap(text,760);size=fitSize(lines,size,760);ctx.font=`${size}px ${CFONT}`;lines=wrap(text,760);
  const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+110,h=lines.length*size*1.1+70;const x=540+(i%2?60:-60);ctx.translate(x,y);ctx.scale(eOutBack(clamp(k)),eOutBack(clamp(k)));
  if(shout){const r=mulberry(77+i);ctx.beginPath();const n=26;for(let j=0;j<n*2;j++){const a=j/(n*2)*TAU,rr2=j%2?1:1.16+r()*.1;ctx.lineTo(Math.cos(a)*w/2*rr2,Math.sin(a)*h/2*rr2)}ctx.closePath();
    ctx.fillStyle=bg;ctx.fill();ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.stroke()}
  else{ctx.beginPath();ctx.moveTo(-30,h/2-6);ctx.lineTo((i%2?-90:90),h/2+70);ctx.lineTo(40,h/2-6);ctx.closePath();ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.stroke();
    ctx.beginPath();ctx.ellipse(0,0,w/2,h/2,0,0,TAU);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-26,h/2-2);ctx.lineTo(36,h/2-2);ctx.lineWidth=9;ctx.strokeStyle='#fff';ctx.stroke()}
  ctx.fillStyle=shout?'#fff':INK;ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((l,j)=>ctx.fillText(l,0,(j-(lines.length-1)/2)*size*1.1+3));ctx.restore()}
function sfxWord(f,u,t){const a=f.at||1;const k=prog(u,a,a+.18);if(k<=0)return;const fade=1-prog(u,a+(f.dur||1.6),a+(f.dur||1.6)+.3);if(fade<=0)return;const s=eOutBack(k)*(1+.04*Math.sin(t*40)*(1-prog(u,a,a+.6)));
  const x=f.x||540,y=f.y||1100,size=f.size||200;ctx.save();ctx.globalAlpha=fade;ctx.translate(x,y);ctx.rotate(f.rot!==undefined?f.rot:-.12);ctx.scale(s,s);
  const r=mulberry(5);ctx.font=`${size}px ${CFONT}`;const w=ctx.measureText(f.text).width;ctx.beginPath();const n=18;for(let j=0;j<n*2;j++){const an=j/(n*2)*TAU,rr2=j%2?.62:1+r()*.25;ctx.lineTo(Math.cos(an)*(w*.62)*rr2,Math.sin(an)*size*.85*rr2)}ctx.closePath();
  ctx.fillStyle=f.burst||'#ffffff';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle=INK;ctx.stroke();cText(f.text,0,8,size,f.color||'#ff3a3a',INK,.14,INK);ctx.restore()}
function cBig(b,u){const k=eOutBack(prog(u,b.at||1,(b.at||1)+.4));if(k<=0)return;const y=b.y||1350;ctx.save();ctx.translate(540,y);ctx.rotate(-.04);ctx.scale(k,k);const size=fitSize([b.text],(b.size||240)*1.15,960);
  cText(b.text,0,0,size,b.color||'#ffd23a',INK,.16,INK);if(b.sub){ctx.font=`60px ${CFONT}`;const w=ctx.measureText(b.sub.toUpperCase()).width+60;ctx.fillStyle='#fff';ctx.fillRect(-w/2,size*.62,w,84);ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.strokeRect(-w/2,size*.62,w,84);
    ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(b.sub.toUpperCase(),0,size*.62+45)}ctx.restore()}
function cPoll(o,u,D){const k=eOutBack(prog(u,o.at||1,(o.at||1)+.5));if(k<=0)return;[o.a,o.b].forEach((txt,i)=>{ctx.save();ctx.translate(540+(i?40:-40),1380+i*200);ctx.rotate(i?.03:-.03);ctx.scale(k,k);ctx.font=`68px ${CFONT}`;
  const w=Math.min(960,ctx.measureText(txt).width+130);ctx.fillStyle=INK;ctx.fillRect(-w/2+12,-70+14,w,140);ctx.fillStyle=i?'#e8343c':'#22a06b';ctx.fillRect(-w/2,-70,w,140);ctx.lineWidth=8;ctx.strokeStyle=INK;ctx.strokeRect(-w/2,-70,w,140);
  cText(txt,0,4,68,'#fff',INK,.12);ctx.restore()});const f=pk(u,(o.at||1)+1,D+2);if(f>0)bubble(1790,o.footer||'¡Comenta y sígueme!',f,'#ffffff',0,48)}
function cCard(c,u){const k=prog(u,c.at||1.2,(c.at||1.2)+.5);if(k<=0)return;const y=c.y||1560;ctx.save();ctx.translate(540,y);ctx.scale(eOutBack(k),eOutBack(k));ctx.font=`italic 600 46px 'DejaVu Serif', serif`;const lines=wrap(c.text,800);const h=lines.length*60+140,w=920;
  ctx.fillStyle=INK;ctx.fillRect(-w/2+12,-h/2+14,w,h);ctx.fillStyle='#fff7dc';ctx.fillRect(-w/2,-h/2,w,h);ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.strokeRect(-w/2,-h/2,w,h);ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='#b3261e';ctx.font=`56px ${CFONT}`;ctx.fillText(c.ref.toUpperCase(),0,-h/2+56);ctx.fillStyle=INK;ctx.font=`italic 600 46px 'DejaVu Serif', serif`;lines.forEach((l,i)=>ctx.fillText(l,0,-h/2+122+i*60));ctx.restore()}
function comicOverlay(o,u,D,t,i){if(!o)return;if(o.hook)cHook(o.hook,u);if(o.title)caption(o.title,u,90,o.titleSize?Math.min(96,o.titleSize):80,i);if(o.card)cCard(o.card,u);
  (o.pills||[]).forEach((p,j)=>bubble(p.y||1650,p.text,pk(u,p.at||1.5,p.until||D+1,.3),p.bg||'#ffffff',i+j,p.size||54));if(o.big)cBig(o.big,u);for(const f of(o.sfx||[]))sfxWord(f,u,t);if(o.poll)cPoll(o.poll,u,D)}
