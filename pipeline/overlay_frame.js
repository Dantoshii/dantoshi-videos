// ===== Capa 2D (textos) + construcción de escenas a partir del plan =====
const out=document.getElementById('out'),ctx=out.getContext('2d');const FONT="Inter, 'DejaVu Sans', 'Noto Color Emoji', sans-serif";
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function wrap(text,maxW){const words=String(text).split(' ');const lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t}lines.push(cur);return lines}
const pk=(u,a,b,d=.4)=>prog(u,a,a+d)*(1-prog(u,b,b+.25));
function title(text,u,D,y=300,size=96,col='#ffffff',acc='#e63946'){const t1=Math.min(3.4,D-.4);if(u>t1+.3)return;const kin=prog(u,.05,.45),kout=prog(u,t1,t1+.28);const s=eOutBack(kin)*(1-eInBack(kout));if(s<=.001)return;
  ctx.save();ctx.globalAlpha=clamp(kin*4)*(1-kout*kout);ctx.translate(540,y);ctx.scale(s,s);ctx.font=`900 ${size}px ${FONT}`;let lines=wrap(text,940);{const n=lines.length;let lo=200,hi=940;while(hi-lo>4){const m=(lo+hi)/2;if(wrap(text,m).length<=n)hi=m;else lo=m}lines=wrap(text,hi)}
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';const lh=size*1.1,y0=-(lines.length-1)*lh/2;
  lines.forEach((l,i)=>{const yy=y0+i*lh;ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=30;ctx.fillStyle=acc;ctx.strokeStyle=acc;ctx.lineWidth=size*.22;ctx.strokeText(l,6,yy+8);ctx.shadowBlur=0;ctx.strokeStyle='#0a0508';ctx.lineWidth=size*.18;ctx.strokeText(l,0,yy);ctx.fillStyle=col;ctx.fillText(l,0,yy)});ctx.restore()}
function card(y,ref,text,k,w=920){if(k<=0)return;const s=eOutBack(clamp(k));ctx.save();ctx.translate(540,y);ctx.scale(s,s);ctx.globalAlpha=clamp(k*3);ctx.font=`italic 600 46px 'DejaVu Serif', serif`;const lines=wrap(text,w-110);const h=lines.length*60+150;
  ctx.fillStyle='rgba(12,8,6,.8)';rr(-w/2,-h/2,w,h,28);ctx.strokeStyle='rgba(216,164,65,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(-w/2+14,-h/2+14,w-28,h-28,20);ctx.stroke();
  ctx.fillStyle='#d8a441';ctx.font=`900 40px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ref,0,-h/2+62);ctx.fillStyle='#f3ead8';ctx.font=`italic 600 46px 'DejaVu Serif', serif`;lines.forEach((l,i)=>ctx.fillText(l,0,-h/2+128+i*60));ctx.restore()}
function pill(y,text,k,bg='#d8a441',fg='#120a05',size=46){if(k<=0)return;const s=eOutBack(clamp(k));ctx.save();ctx.translate(540,y);ctx.scale(s,s);ctx.font=`900 ${size}px ${FONT}`;let w=ctx.measureText(text).width+90;if(w>1000){size*=1000/w;ctx.font=`900 ${size}px ${FONT}`;w=1000}const h=size*1.8;ctx.fillStyle=bg;rr(-w/2,-h/2,w,h,h/2);ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,0,3);ctx.restore()}
function hook(o,u,D){const k=eOutBack(prog(u,0,.3));if(k<=0)return;ctx.save();ctx.translate(540,420);ctx.scale(k,k);let size=o.size||130;ctx.font=`900 ${size}px ${FONT}`;const mw=Math.max(ctx.measureText(o.l1||'').width,ctx.measureText(o.l2||'').width);if(mw>980){size*=980/mw;ctx.font=`900 ${size}px ${FONT}`}
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';const c=o.color||'#ff3a4a';ctx.shadowColor=c;ctx.shadowBlur=40;ctx.strokeStyle='#05080a';ctx.lineWidth=size*.2;ctx.strokeText(o.l1||'',0,-size*.62);ctx.strokeText(o.l2||'',0,size*.62);ctx.shadowBlur=0;
  ctx.fillStyle='#ffffff';ctx.fillText(o.l1||'',0,-size*.62);ctx.fillStyle=c;ctx.fillText(o.l2||'',0,size*.62);ctx.restore()}
function poll(o,u,D){const k=eOutBack(prog(u,o.at||1,(o.at||1)+.5));if(k<=0)return;[o.a,o.b].forEach((txt,i)=>{ctx.save();ctx.translate(540,1380+i*190);ctx.scale(k,k);ctx.font=`900 52px ${FONT}`;let w=Math.min(960,ctx.measureText(txt).width+120);ctx.fillStyle=i?'#7a1c1c':'#1f6f5c';rr(-w/2,-75,w,150,75);ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,4);ctx.restore()});
  pill(1760,o.footer||'¡Comenta y sígueme!',pk(u,(o.at||1)+1,D+2),'#d8a441','#120a05',40)}
function drawOverlay(o,u,D){if(!o)return;if(o.hook)hook(o.hook,u,D);if(o.title)title(o.title,u,D,300,o.titleSize||96,'#ffffff',o.accent||'#e63946');if(o.card)card(o.card.y||1560,o.card.ref,o.card.text,prog(u,o.card.at||1.2,(o.card.at||1.2)+.5));
  (o.pills||[]).forEach(p=>pill(p.y||1650,p.text,pk(u,p.at||1.5,p.until||D+1),p.bg||'#d8a441',p.fg||'#120a05',p.size||44));
  if(o.big){const k=prog(u,o.big.at||1,(o.big.at||1)+.5);if(k>0){ctx.save();ctx.globalAlpha=k;ctx.font=`900 ${o.big.size||240}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.strokeStyle='#0a0508';ctx.lineWidth=26;ctx.strokeText(o.big.text,540,o.big.y||1350);ctx.fillStyle=o.big.color||'#ffffff';ctx.fillText(o.big.text,540,o.big.y||1350);
    if(o.big.sub){ctx.font=`900 56px ${FONT}`;ctx.lineWidth=14;ctx.strokeText(o.big.sub,540,(o.big.y||1350)+180);ctx.fillStyle='#d8a441';ctx.fillText(o.big.sub,540,(o.big.y||1350)+180)}ctx.restore()}}
  if(o.poll)poll(o.poll,u,D)}
// ===== construir escenas =====
const S=[],OVS=[];
PLAN.scenes.forEach((sc,i)=>{const g=G();const fn=(PRESETS[sc.preset]||PRESETS.bible)(g,sc.params||{});S.push(fn);OVS.push(sc.overlay||{})});if(COMIC)comicSetup();
window.frame=(t)=>{let i=0;while(i<B.length-2&&t>=B[i+1])i++;const u=t-B[i],D=B[i+1]-B[i];
  groups.forEach((g,j)=>g.visible=j===i);scene.fog.color.setHex(0x050307);scene.fog.density=.06;scene.background.setHex(0x050307);S[i](u,D,t);cam.updateMatrixWorld();if(COMIC){comicRender(groups[i]);comicPanel(i,u,D,t,OVS[i]);comicOverlay(OVS[i],u,D,t,i);if(i===0&&u<.12){ctx.fillStyle=`rgba(255,255,255,${1-u/.12})`;ctx.fillRect(0,0,1080,1920)}return out.toDataURL('image/jpeg',.92)}composer.render();
  ctx.drawImage(renderer.domElement,0,0,1080,1920);const vg=ctx.createRadialGradient(540,960,500,540,960,1200);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=vg;ctx.fillRect(0,0,1080,1920);
  drawOverlay(OVS[i],u,D);
  let f=0;if(i>0)f=Math.max(0,1-u/.25)*.9;if(D-u<.2&&i<B.length-2)f=Math.max(f,(1-(D-u)/.2)*.9);if(f>0){ctx.fillStyle=`rgba(0,0,0,${f})`;ctx.fillRect(0,0,1080,1920)}
  if(i===0&&u<.12){ctx.fillStyle=`rgba(255,255,255,${1-u/.12})`;ctx.fillRect(0,0,1080,1920)}
  return out.toDataURL('image/jpeg',.92)};
await document.fonts.load('900 100px Inter');if(COMIC)await document.fonts.load('100px Bangers');window.ready=true;
