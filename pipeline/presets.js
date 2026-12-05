// ===== Biblioteca de escenas 3D reutilizables =====
// Cada preset: PRESETS.nombre = (g, p) => (u, D, t) => {...anima y coloca la cámara...}
// g = grupo de la escena, p = parámetros del plan, u = segundos desde que empezó la escena, D = duración, t = tiempo global.
function skyDome(g,top,bot){const tex=canvasTex(16,512,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,top);gr.addColorStop(1,bot);c.fillStyle=gr;c.fillRect(0,0,w,h)});
  const m=new THREE.Mesh(new THREE.SphereGeometry(80,32,16),new THREE.MeshBasicMaterial({map:tex,side:THREE.BackSide,fog:false}));g.add(m);return m}
const wood=new THREE.MeshStandardMaterial({map:noiseTex('#4a2e1a',.2,256,256,7),roughness:.85});
function cloudPuff(g,x,y,z,s,col=0xffffff,op=.9){const c=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:col,roughness:1,transparent:true,opacity:op});for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.6+R()*.5,16,12),m);b.position.set((R()-.5)*2.2,(R()-.5)*.4,(R()-.5)*1);c.add(b)}c.position.set(x,y,z);c.scale.setScalar(s);g.add(c);return c}
function crossMesh(h=3){const c=new THREE.Group();const v=new THREE.Mesh(new THREE.BoxGeometry(.22,h,.22),wood);c.add(v);const hz=new THREE.Mesh(new THREE.BoxGeometry(1.4,.2,.2),wood);hz.position.y=h*.25;c.add(hz);c.traverse(o=>{if(o.isMesh)o.castShadow=true});return c}
function tomb(g){const rock=new THREE.Mesh(new THREE.BoxGeometry(6,4,3),stone);rock.position.set(0,.4,-1.4);rock.castShadow=rock.receiveShadow=true;g.add(rock);
  const hole=new THREE.Mesh(new THREE.CircleGeometry(.95,40),new THREE.MeshBasicMaterial({color:0x020202}));hole.position.set(0,-.55,.11);g.add(hole);
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.15,.35,40),stone);disc.rotation.x=Math.PI/2;disc.position.set(0,-.45,.35);disc.castShadow=true;g.add(disc);return disc}
function tabletText(title,lines){return canvasTex(600,900,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(20,14,10,.85)';g.textAlign='center';g.font='bold 52px DejaVu Serif';g.fillText(title||'',w/2,170);g.font='italic 40px DejaVu Serif';(lines||[]).slice(0,8).forEach((l,i)=>g.fillText(l,w/2,280+i*78))})}
function tabletMesh(title,lines){const sh=new THREE.Shape();sh.moveTo(-1,-1.6);sh.lineTo(1,-1.6);sh.lineTo(1,.8);sh.absarc(0,.8,1,0,Math.PI,false);sh.lineTo(-1,-1.6);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3,curveSegments:40});geo.translate(0,0,-.15);const t=new THREE.Mesh(geo,stone);t.castShadow=t.receiveShadow=true;
  const face=new THREE.Mesh(new THREE.PlaneGeometry(2,3),new THREE.MeshStandardMaterial({map:tabletText(title,lines),transparent:true,roughness:1}));face.position.set(0,-.25,.215);t.add(face);return t}
const grassTex=noiseTex('#3d6b2a',.25,512,512,13);
function treeOfLife(g){const t=new THREE.Group();const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18,.32,2.2,16),new THREE.MeshStandardMaterial({map:noiseTex('#4a3020',.2,256,256,14),roughness:.9}));trunk.position.y=1.1;t.add(trunk);
  const leafM=new THREE.MeshStandardMaterial({color:0x3f8f3a,roughness:.8});for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.6+R()*.4,20,16),leafM);b.position.set((R()-.5)*1.8,2.3+R()*.9,(R()-.5)*1.4);b.castShadow=true;t.add(b)}
  const fruits=[];const fm=new THREE.MeshBasicMaterial({color:0xffd860});for(let i=0;i<14;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.07,12,12),fm);f.position.set((R()-.5)*2,2+R()*1.4,(R()-.5)*1.6+.4);t.add(f);fruits.push(f)}
  const L=new THREE.PointLight(0xffe0a0,12,8,1.5);L.position.y=2.6;t.add(L);t.userData={fruits,L};trunk.castShadow=true;g.add(t);return t}
function island(g,r=4){const i=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.1,.6,48),new THREE.MeshStandardMaterial({map:grassTex,roughness:.9}));i.position.y=-.3;i.receiveShadow=true;g.add(i);return i}
function angelFigure(g,x,z,o={}){const a=new THREE.Group();const wm=new THREE.MeshStandardMaterial({color:o.dark?0x3a3048:0xf4f0ff,roughness:.6,emissive:o.dark?0x200010:0x1a1a2a});
  const body=new THREE.Mesh(new THREE.ConeGeometry(.55,2,24),wm);body.position.y=1;a.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.28,24,24),new THREE.MeshStandardMaterial({color:o.dark?0x2a2030:0xe8d0b0,roughness:.6}));head.position.y=2.25;a.add(head);
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),wm);w.scale.set(.18,.8,.4);w.position.set(s*.6,1.9,-.25);w.rotation.z=-s*.35;a.add(w)}
  if(!o.dark){const halo=new THREE.Mesh(new THREE.TorusGeometry(.25,.03,8,40),new THREE.MeshBasicMaterial({color:0xffd860}));halo.rotation.x=Math.PI/2;halo.position.y=2.65;a.add(halo)}
  if(o.sword){const blade=new THREE.Mesh(new THREE.BoxGeometry(.08,1.8,.04),new THREE.MeshBasicMaterial({color:0xffb040}));blade.position.set(o.sword*.6,2.2,.4);blade.rotation.z=-o.sword*.25;a.add(blade);a.userData.blade=blade;const L=new THREE.PointLight(0xff8a30,10,6,1.5);L.position.set(o.sword*.6,2.2,.6);a.add(L)}
  a.position.set(x,0,z);a.traverse(m=>{if(m.isMesh)m.castShadow=true});g.add(a);return a}
const PRESETS={};
// --- ganchos / objetos ---
PRESETS.ecg=(g,p)=>{const grid=new THREE.GridHelper(14,28,0x0a3a2a,0x06261b);grid.rotation.x=Math.PI/2;grid.position.z=-.5;g.add(grid);const line=particles(1400,0xffffff,.11);g.add(line);const head=particles(1,0xffffff,.5);g.add(head);
  const pulse=x=>{const q=((x%2)+2)%2;if(q<.7)return 0;if(q<.8)return (q-.7)*3;if(q<.88)return .3-(q-.8)*30;if(q<.98)return -2.1+(q-.88)*28;if(q<1.08)return .7-(q-.98)*7;return 0};const flat=p.flatAt||3.2;const Y=x=>((x+3)/1.6<flat?pulse(x+3)*.9:0);
  return(u,D,t)=>{const sw=-3+u*1.6;setP(line,(s,i)=>{const x=-3.2+i/1400*6.4;const age=sw-x;const a=(age>=0&&age<5)?Math.max(0,1-age/5):0;return[x,Y(x),0,.2*a,1*a,.55*a]});setP(head,()=>[Math.min(sw,3.2),Y(Math.min(sw,3.2)),0,1,1,1]);cam.position.set(0,0,lerp(7,5.6,prog(u,0,D)));cam.lookAt(0,0,0)}};
PRESETS.tattoo=(g,p)=>{const m=tattooMachine();m.rotation.z=.25;g.add(m);floor(g,0x140c0c,-3.2);spot(g,0xff3030,120,[3,4,3],[0,0,0],.6);spot(g,0x6080ff,60,[-4,2,2],[0,0,0],.5);const ink=particles(90,0xffffff,.09,false);g.add(ink);
  return(u,D,t)=>{m.position.set(Math.sin(t*95)*.012,Math.sin(t*1.2)*.05,0);m.rotation.y=-.5+u*.08;cam.position.set(Math.sin(u*.15)*.8,lerp(.4,-.6,eInOut(prog(u,0,D))),lerp(7.5,4.6,eOut(prog(u,0,D))));cam.lookAt(0,-.6,0);setP(ink,(s)=>{const l=(t*.6+s[0])%1;return[(s[1]-.5)*1.6*l,-2.5-l*1.2,(s[3]-.5)*1.2*l,.05,0,0]})}};
PRESETS.bible=(g,p)=>{const bk=bookOpen(pageTex(p.left||'GÉNESIS',[],61),pageTex(p.right||'',p.lines||[],62),p.cover?parseInt(p.cover.replace('#',''),16):0x3a1f14);g.add(bk);const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.5,1.6,6),stone);ped.position.y=-.9;ped.castShadow=ped.receiveShadow=true;g.add(ped);floor(g,0x16110e,-1.7);
  spot(g,0xffd59a,22,[0,6,1.5],[0,0,0],.45);const dust=particles(160,0xfff2d0,.05);g.add(dust);
  return(u,D,t)=>{bk.position.y=.15+Math.sin(t*1.3)*.04;bk.rotation.y=Math.sin(u*.3)*.2;cam.position.set(lerp(-2,1,prog(u,0,D)),2.8,3.2);cam.lookAt(0,0,0);setP(dust,(s)=>{const l=(t*.05+s[0])%1;return[(s[1]-.5)*4,l*4-1,(s[2]-.5)*4,.9,.8,.6]})}};
PRESETS.bible_flip=(g,p)=>{const bk=bookOpen(pageTex(p.left||'MATEO',[],31),pageTex(p.right||'APOCALIPSIS',[],32),0x1a2a4a);g.add(bk);floor(g,0x0e0c14,-.9);spot(g,0xbfd4ff,16,[0,5,1.5],[0,0,0],.5);
  const names=p.pages||['MARCOS','LUCAS','JUAN','HECHOS','ROMANOS','CORINTIOS','GÁLATAS','HEBREOS','SANTIAGO','PEDRO'];const flips=names.map((nm,i)=>{const pg=new THREE.Mesh(new THREE.PlaneGeometry(1.42,1.96),new THREE.MeshStandardMaterial({map:pageTex(nm,[],40+i),side:THREE.DoubleSide,roughness:.9}));pg.geometry.translate(.71,0,0);const piv=new THREE.Group();piv.add(pg);pg.rotation.x=-Math.PI/2;piv.position.set(0,.1+i*.002,0);g.add(piv);return piv});
  return(u,D,t)=>{flips.forEach((f,i)=>{f.rotation.z=eInOut(prog(u,.4+i*.38,.95+i*.38))*Math.PI});cam.position.set(0,3.2,2.4);cam.lookAt(0,0,0)}};
PRESETS.tablet=(g,p)=>{const tb=tabletMesh(p.title,p.lines);tb.position.y=.4;g.add(tb);floor(g,0x16110e,-1.6,30,stoneTex);const cs=[];for(const [x,z] of [[-1.7,.8],[1.7,.8],[-1.2,1.6],[1.3,1.7]]){const c=candle();c.position.set(x,-1.2,z);g.add(c);cs.push(c)}
  spot(g,0xffc890,70,[0,4,5],[0,0,0],.4);const red=spot(g,0xff2a2a,0,[3,3,4],[0,0,0],.5);
  return(u,D,t)=>{cs.forEach((c,i)=>{const f=.85+.15*Math.sin(t*13+i*2);c.userData.L.intensity=3*f;c.userData.fl.scale.set(1,2.2*f,1)});if(p.red)red.intensity=lerp(0,45,prog(u,.8,2));const k=eInOut(prog(u,0,D));cam.position.set(lerp(-1.2,.3,k),lerp(-.2,.4,k),lerp(7.5,5.2,k));cam.lookAt(0,.2,0)}};
PRESETS.altar_fire=(g,p)=>{floor(g,0x140a08,-1.6,30,stoneTex);[[2.4,.5,1.6,-1.35],[2,.5,1.3,-.85],[1.6,.3,1.0,-.45]].forEach(([w,h,d,y])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),stone);b.position.y=y;b.castShadow=b.receiveShadow=true;g.add(b)});
  const idolM=new THREE.MeshStandardMaterial({color:0x2a2520,roughness:.8,metalness:.2});for(const x of[-2.6,2.6]){const id=new THREE.Group();const body=new THREE.Mesh(new THREE.CylinderGeometry(.35,.55,2.4,8),idolM);body.position.y=-.4;id.add(body);const hd=new THREE.Mesh(new THREE.SphereGeometry(.38,16,16),idolM);hd.position.y=1.05;id.add(hd);id.position.x=x;g.add(id)}
  const fire=particles(260,0xffffff,.32);g.add(fire);const fl=new THREE.PointLight(0xff5a1a,40,12,1.6);fl.position.set(0,.4,0);g.add(fl);spot(g,0x7a2020,60,[0,5,4],[0,-.5,0],.6);
  return(u,D,t)=>{fl.intensity=40*(.8+.2*Math.sin(t*17));setP(fire,(s)=>{const l=(t*1.1+s[0])%1;const r=(1-l)*.55;const a=s[1]*TAU;return[Math.cos(a)*r*s[2],-.25+l*2.2,Math.sin(a)*r*s[2],1,lerp(.75,.15,l),lerp(.3,0,l)]});const k=eInOut(prog(u,0,D));cam.position.set(lerp(-3,2,k),lerp(1.5,.6,k),lerp(8,6.5,k));cam.lookAt(0,0,0)}};
PRESETS.law_grace=(g,p)=>{floor(g,0x0f0d12,-1.6);const scroll=new THREE.Group();scroll.position.set(-1.6,-.2,0);g.add(scroll);scroll.add(new THREE.Mesh(new THREE.PlaneGeometry(1.6,2.2),new THREE.MeshStandardMaterial({map:pageTex(p.scroll||'LEY DE MOISÉS',[],21),side:THREE.DoubleSide,roughness:.9})));
  for(const y of[1.15,-1.15]){const rl=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1.9,20),new THREE.MeshStandardMaterial({color:0x5a3a22,roughness:.6}));rl.rotation.z=Math.PI/2;rl.position.y=y;scroll.add(rl)}
  const cross=new THREE.Group();cross.position.set(1.6,0,0);g.add(cross);const cm=new THREE.MeshStandardMaterial({color:0xfff1c0,emissive:0xffc860,emissiveIntensity:1.6,metalness:.3,roughness:.3});const v=new THREE.Mesh(new THREE.BoxGeometry(.28,2.6,.28),cm);cross.add(v);const h=new THREE.Mesh(new THREE.BoxGeometry(1.5,.28,.28),cm);h.position.y=.5;cross.add(h);
  cross.add(new THREE.PointLight(0xffd080,30,10,1.5));spot(g,0x8080a0,9,[-2,4,4],[-1.6,0,0],.4);
  return(u,D,t)=>{scroll.rotation.y=.35;cross.rotation.y=Math.sin(t*.6)*.25;const k=eInOut(prog(u,0,D));cam.position.set(lerp(-2.4,1.4,k),.3,lerp(5.5,5.3,k));cam.lookAt(lerp(-1.6,1.6,k),0,0)}};
PRESETS.temple=(g,p)=>{floor(g,0xffffff,-2,40,noiseTex('#8a857c',.12,512,512,9));for(let i=0;i<10;i++){const a=i/10*TAU;const c=column(4.2);c.position.set(Math.cos(a)*3.2,0,Math.sin(a)*3.2);g.add(c)}
  const roof=new THREE.Mesh(new THREE.CylinderGeometry(3.8,3.8,.35,40),new THREE.MeshStandardMaterial({color:0xe8e2d6,roughness:.5}));roof.position.y=2.4;g.add(roof);const core=new THREE.Mesh(new THREE.SphereGeometry(.45,32,32),new THREE.MeshBasicMaterial({color:0xfff4d0}));g.add(core);const cl=new THREE.PointLight(0xffe0a0,18,14,1.4);g.add(cl);
  return(u,D,t)=>{core.scale.setScalar(1+.08*Math.sin(t*3));const k=eInOut(prog(u,0,D));const a=lerp(.55,1.15,k),r=lerp(13,9,k);cam.position.set(Math.cos(a)*r,lerp(3.2,1.2,k),Math.sin(a)*r);cam.lookAt(0,.3,0)}};
PRESETS.drop=(g,p)=>{const goldDrop=p.color==='gold';const water=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({color:0x101828,metalness:.6,roughness:.12}));water.rotation.x=-Math.PI/2;water.position.y=-1;g.add(water);
  const drop=new THREE.Mesh(new THREE.SphereGeometry(.16,32,32),goldDrop?new THREE.MeshBasicMaterial({color:0xfff0c0}):new THREE.MeshPhysicalMaterial({color:0x050505,roughness:.05,clearcoat:1}));drop.scale.set(1,1.3,1);g.add(drop);
  const rings=[];for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,.015,8,90),new THREE.MeshBasicMaterial({color:goldDrop?0xffe0a0:0xc8dcff,transparent:true}));r.rotation.x=Math.PI/2;r.position.y=-.98;g.add(r);rings.push(r)}
  const L=new THREE.PointLight(goldDrop?0xffd080:0xdde6ff,25,12,1.5);L.position.set(0,3,2);g.add(L);
  return(u,D,t)=>{const cyc=(u%2.6)/2.6;const fall=prog(cyc,0,.35);drop.visible=fall<1;drop.position.y=lerp(3,-.95,eIn(fall));rings.forEach((r,i)=>{const k=prog(cyc,.35+i*.07,1);const s=.1+k*3.2;r.scale.set(s,s,s);r.material.opacity=(1-k)*.9*(k>0?1:0)});cam.position.set(Math.sin(u*.2)*1.5,1.2,5.5);cam.lookAt(0,-.6,0)}};
PRESETS.dark_vs_light=(g,p)=>{floor(g,0x0b0a0f,-2);const dark=new THREE.Group();dark.position.x=-1.5;g.add(dark);const st=new THREE.Shape();for(let i=0;i<=16;i++){const a=i/16*TAU,r=i%2?.45:1.1;i?st.lineTo(Math.cos(a)*r,Math.sin(a)*r):st.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
  dark.add(new THREE.Mesh(new THREE.ExtrudeGeometry(st,{depth:.2,bevelEnabled:true,bevelSize:.04,bevelThickness:.04}),new THREE.MeshStandardMaterial({color:0x151515,metalness:.9,roughness:.3,emissive:0x400000})));const dl=new THREE.PointLight(0xff2020,15,6,1.5);dl.position.z=1;dark.add(dl);
  const fe=new THREE.Group();fe.position.x=1.5;g.add(fe);const hm=new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape(.8),{depth:.25,bevelEnabled:true,bevelSize:.05,bevelThickness:.05}),new THREE.MeshStandardMaterial({color:0xd8a441,metalness:1,roughness:.2,emissive:0x3a2400}));hm.geometry.center();fe.add(hm);const fl2=new THREE.PointLight(0xffd080,18,6,1.5);fl2.position.z=1;fe.add(fl2);
  return(u,D,t)=>{dark.rotation.z=t*.2;dark.rotation.y=Math.sin(t*.7)*.5;fe.rotation.y=Math.sin(t*.7+1)*.5;cam.position.set(Math.sin(u*.3)*.8,.2,10.5-u*.15);cam.lookAt(0,0,0)}};
PRESETS.heart=(g,p)=>{floor(g,0x0d0709,-2.2);const h=new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape(1),{depth:.5,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:6,curveSegments:40}),new THREE.MeshPhysicalMaterial({color:0xb3121f,roughness:.25,clearcoat:1,emissive:0x300004}));h.geometry.center();g.add(h);
  const hl=new THREE.PointLight(0xffd090,60,12,1.5);hl.position.set(0,2,3);g.add(hl);
  return(u,D,t)=>{h.scale.setScalar(1+.08*Math.max(0,Math.sin(t*6))**8);h.rotation.y=Math.sin(t*.5)*.4;cam.position.set(0,.3,lerp(11,8.2,eOut(prog(u,0,D))));cam.lookAt(0,0,0)}};
PRESETS.hourglass=(g,p)=>{floor(g,0x140d08,-1.9);const hg=new THREE.Group();g.add(hg);const glass=new THREE.MeshStandardMaterial({color:0xcfe6ff,transparent:true,opacity:.22,roughness:.05});
  for(const s of[1,-1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(s>0?.9:.05,s>0?.05:.9,1.5,40,1,true),glass);c.position.y=s*.75;hg.add(c);const d=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.15,.15,40),wood);d.position.y=s*1.6;hg.add(d)}
  for(let i=0;i<3;i++){const a=i/3*TAU;const q=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,3.2,12),wood);q.position.set(Math.cos(a)*1.02,0,Math.sin(a)*1.02);hg.add(q)}
  const sm=new THREE.MeshStandardMaterial({color:0xd9b46a,roughness:.9});const top=new THREE.Mesh(new THREE.ConeGeometry(.8,1,40),sm);top.rotation.x=Math.PI;hg.add(top);const bot=new THREE.Mesh(new THREE.ConeGeometry(.85,1,40),sm);hg.add(bot);spot(g,0xffd59a,26,[2,5,3],[0,0,0],.5);
  return(u,D,t)=>{const k=prog(u,0,D);top.scale.setScalar(1-k*.7);top.position.y=.25+(1-k*.7)*.45;bot.scale.setScalar(.3+k*.7);bot.position.y=-1.52+(.3+k*.7)*.5;hg.rotation.y=t*.15;cam.position.set(0,.4,lerp(7.5,6,k));cam.lookAt(0,0,0)}};
PRESETS.dust_spirit=(g,p)=>{floor(g,0x1a1410,-1.6,30,stoneTex);const pile=new THREE.Mesh(new THREE.ConeGeometry(1.4,.6,40),new THREE.MeshStandardMaterial({color:0x7a6a55,roughness:1}));pile.position.y=-1.3;g.add(pile);const dust=particles(220,0xc9b89a,.07,false);g.add(dust);
  const orb=new THREE.Mesh(new THREE.SphereGeometry(.22,32,32),new THREE.MeshBasicMaterial({color:0xfff6d8}));g.add(orb);orb.add(new THREE.PointLight(0xfff0c0,14,8,1.5));spot(g,0xb0a090,12,[2,4,3],[0,-1,0],.5);
  return(u,D,t)=>{setP(dust,(s)=>{const l=(t*.35+s[0])%1;return[(s[1]-.5)*2.4*(1-l*.6),1.4-l*2.8,(s[2]-.5)*1.4,.7,.62,.5]});const ko=eInOut(prog(u,2,D));orb.position.set(0,lerp(-.4,5.5,ko),0);cam.position.set(0,lerp(.2,2.4,ko),6.5);cam.lookAt(0,lerp(-.2,2.6,ko),0)}};
PRESETS.crosses=(g,p)=>{skyDome(g,p.top||'#2a1638',p.bottom||'#e0703a');const hill=new THREE.Mesh(new THREE.SphereGeometry(6,48,24),new THREE.MeshStandardMaterial({color:0x2a1a12,roughness:1}));hill.scale.set(1.4,.35,1);hill.position.y=-2.6;g.add(hill);
  [-1.8,0,1.8].forEach((x,i)=>{const c=crossMesh(i===1?3.2:2.7);c.position.set(x,i===1?0:-.2,i===1?0:-.4);g.add(c)});const sun=new THREE.Mesh(new THREE.SphereGeometry(1.4,32,32),new THREE.MeshBasicMaterial({color:0xffc070,fog:false}));sun.position.set(0,-.4,-14);g.add(sun);
  const back=new THREE.PointLight(0xff9050,30,30,1.2);back.position.set(0,1,-6);g.add(back);spot(g,0xffc890,10,[2,4,6],[0,0,0],.5);
  return(u,D,t)=>{cam.position.set(Math.sin(u*.15)*1.2,.2,lerp(9,7.2,prog(u,0,D)));cam.lookAt(0,.4,0)}};
PRESETS.clouds_orb=(g,p)=>{skyDome(g,'#1a2a5a','#a8c8ff');for(let i=0;i<14;i++)cloudPuff(g,(R()-.5)*8,(i%7)*1.6-2,(R()-.5)*4-1,1+R()*.8,0xb8c4dc,.8);const orb=new THREE.Mesh(new THREE.SphereGeometry(.25,32,32),new THREE.MeshBasicMaterial({color:0xfff8e0}));g.add(orb);orb.add(new THREE.PointLight(0xfff0c0,6,8,1.5));
  const s=new THREE.PointLight(0xffffff,4,40,1);s.position.set(0,14,2);g.add(s);
  return(u,D,t)=>{const y=lerp(-2,9,eInOut(prog(u,0,D)));orb.position.set(Math.sin(t*1.5)*.3,y,0);cam.position.set(0,y-.5,6);cam.lookAt(0,y+.8,0)}};
PRESETS.abyss=(g,p)=>{for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(4,8,5),stone);c.position.set(s*3.3,-4.5,0);g.add(c)}const gl=new THREE.PointLight(0xffd080,30,10,1.3);gl.position.set(-3,1.5,1);g.add(gl);const rl=new THREE.PointLight(0xff3020,30,10,1.3);rl.position.set(3,1.5,1);g.add(rl);
  const emb=particles(80,0xff6030,.06);g.add(emb);const lg=particles(80,0xffe8a0,.06);g.add(lg);
  return(u,D,t)=>{setP(emb,(s)=>{const l=(t*.2+s[0])%1;return[3+(s[1]-.5)*3,-.5+l*3,(s[2]-.5)*3,1,.4,.1]});setP(lg,(s)=>{const l=(t*.1+s[0])%1;return[-3+(s[1]-.5)*3,-.5+l*3,(s[2]-.5)*3,1,.9,.6]});const k=eInOut(prog(u,0,D));cam.position.set(0,lerp(5,2,k),lerp(13,10.5,k));cam.lookAt(0,lerp(-2,-.5,k),0)}};
PRESETS.tomb_night=(g,p)=>{skyDome(g,'#02030a','#0e1838');floor(g,0x0c0f16,-1.6,40,stoneTex);tomb(g);const moon=new THREE.Mesh(new THREE.SphereGeometry(.8,32,32),new THREE.MeshBasicMaterial({color:0xdfe8ff,fog:false}));moon.position.set(3,6,-15);g.add(moon);spot(g,0x8fa8ff,18,[4,7,6],[0,0,0],.6);
  return(u,D,t)=>{cam.position.set(lerp(-1.5,1,prog(u,0,D)),.6,12);cam.lookAt(0,-.2,0)}};
PRESETS.tomb_open=(g,p)=>{skyDome(g,'#1a1430','#e8a070');floor(g,0x1a140f,-1.6,40,stoneTex);const disc=tomb(g);const lb=new THREE.PointLight(0xfff0c0,0,12,1.3);lb.position.set(0,-.5,.6);g.add(lb);spot(g,0xffc890,10,[3,5,6],[0,0,0],.5);
  return(u,D,t)=>{const k=eInOut(prog(u,.4,2.6));disc.position.x=k*2.3;disc.rotation.y=k*2.2;lb.intensity=k*45;cam.position.set(0,.4,lerp(12.5,10,prog(u,0,D)));cam.lookAt(0,-.3,0)}};
PRESETS.two_doors=(g,p)=>{floor(g,0x0d0b12,-1.6);const mk=(x,col,lcol)=>{const d=new THREE.Group();const fr=new THREE.MeshStandardMaterial({color:0x2a2630,metalness:.6,roughness:.4});const a=new THREE.Mesh(new THREE.BoxGeometry(.2,3.2,.3),fr);a.position.x=-.8;d.add(a);const b=a.clone();b.position.x=.8;d.add(b);const c=new THREE.Mesh(new THREE.BoxGeometry(1.8,.2,.3),fr);c.position.y=1.6;d.add(c);
    d.add(new THREE.Mesh(new THREE.PlaneGeometry(1.4,3),new THREE.MeshBasicMaterial({color:col})));const L=new THREE.PointLight(lcol,20,8,1.5);L.position.z=1;d.add(L);d.position.x=x;g.add(d);return d};
  const d1=mk(-1.6,0xfff0c8,0xffd080),d2=mk(1.6,p.right==='red'?0xff7060:0x9fb6ff,p.right==='red'?0xff3020:0x7090ff);d1.rotation.y=.25;d2.rotation.y=-.25;
  return(u,D,t)=>{cam.position.set(0,.2,lerp(10,8.4,prog(u,0,D)));cam.lookAt(0,0,0)}};
PRESETS.sprout=(g,p)=>{floor(g,0x140f0a,-1.6);const soil=new THREE.Mesh(new THREE.SphereGeometry(1.6,40,20),new THREE.MeshStandardMaterial({color:0x3a2616,roughness:1}));soil.scale.y=.35;soil.position.y=-1.5;g.add(soil);const plant=new THREE.Group();g.add(plant);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.04,.06,1.6,12),new THREE.MeshStandardMaterial({color:0x4caf50}));stem.position.y=.8;plant.add(stem);const lm=new THREE.MeshStandardMaterial({color:0x66d36e,side:THREE.DoubleSide});for(let i=0;i<4;i++){const lf=new THREE.Mesh(new THREE.SphereGeometry(.3,20,12),lm);lf.scale.set(1,.15,.5);lf.position.set((i%2?1:-1)*.3,.6+i*.3,0);lf.rotation.z=(i%2?-1:1)*.5;plant.add(lf)}
  plant.position.y=-1.4;spot(g,0xfff0c8,24,[0,6,3],[0,-1,0],.45);
  return(u,D,t)=>{const k=eOut(prog(u,.2,D-.5));plant.scale.setScalar(Math.max(.01,k));plant.rotation.y=t*.3;cam.position.set(0,.3,5.5);cam.lookAt(0,-.4,0)}};
PRESETS.trumpet=(g,p)=>{skyDome(g,'#140c2a','#4a2a6a');const tp=new THREE.Group();g.add(tp);const bell=new THREE.Mesh(new THREE.CylinderGeometry(.75,.08,1.2,40,1,true),gold.clone());bell.material.side=THREE.DoubleSide;bell.rotation.z=Math.PI/2;bell.position.x=1.6;tp.add(bell);
  const tube=new THREE.Mesh(new THREE.CylinderGeometry(.07,.08,3.2,20),gold);tube.rotation.z=Math.PI/2;tube.position.x=-.6;tp.add(tube);const rings=[];for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,.03,8,80),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true}));r.rotation.y=Math.PI/2;g.add(r);rings.push(r)}
  const L=new THREE.PointLight(0xffe0a0,30,12,1.3);L.position.set(2.5,0,1);g.add(L);spot(g,0xffffff,10,[0,4,5],[0,0,0],.5);
  return(u,D,t)=>{tp.rotation.z=.15+Math.sin(t*.8)*.05;rings.forEach((r,i)=>{const k=((u*.7+i*.2)%1);r.position.x=2.2+k*5;r.scale.setScalar(.6+k*3);r.material.opacity=(1-k)*.8});cam.position.set(-.5,.6,lerp(9,7.5,prog(u,0,D)));cam.lookAt(.6,0,0)}};
PRESETS.holy_city=(g,p)=>{skyDome(g,'#2a3a7a','#ffe0b0');const city=new THREE.Group();g.add(city);const cm=new THREE.MeshStandardMaterial({color:0xf2d38a,metalness:.7,roughness:.3,emissive:0x6a4a10,emissiveIntensity:.6});
  for(let i=0;i<26;i++){const h=.6+R()*2.4;const b=new THREE.Mesh(new THREE.BoxGeometry(.4+R()*.4,h,.4+R()*.4),cm);b.position.set((R()-.5)*4,h/2,(R()-.5)*2.5);city.add(b)}const base=new THREE.Mesh(new THREE.CylinderGeometry(2.6,1.8,.6,8),cm);base.position.y=-.3;city.add(base);
  for(let i=0;i<8;i++)cloudPuff(g,(R()-.5)*10,-3.5+R(),(R()-.5)*4,1.4,0xffffff,.8);const L=new THREE.PointLight(0xfff0c0,30,20,1.2);L.position.set(0,6,4);g.add(L);
  return(u,D,t)=>{city.position.y=lerp(4,-.6,eOut(prog(u,0,D)));city.rotation.y=t*.1;cam.position.set(0,.8,14);cam.lookAt(0,.6,0)}};
PRESETS.light_tunnel=(g,p)=>{const rings=[];for(let i=0;i<24;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(2.2,.05,8,80),new THREE.MeshBasicMaterial({color:p.color==='red'?0xff7050:0xffe8c0,transparent:true,opacity:.6}));r.position.z=-i*2;g.add(r);rings.push(r)}
  const end=new THREE.Mesh(new THREE.SphereGeometry(1.5,32,32),new THREE.MeshBasicMaterial({color:0xffffff,fog:false}));end.position.z=-52;g.add(end);
  return(u,D,t)=>{const z=-u*2.2;cam.position.set(Math.sin(t*.5)*.2,Math.cos(t*.4)*.2,z+4);cam.lookAt(0,0,z-10);rings.forEach((r,i)=>{r.rotation.z=t*.2+i*.3})}};
PRESETS.garden_tree=(g,p)=>{skyDome(g,'#1a2a5a','#ffb070');island(g,3.2);const tr=treeOfLife(g);const water=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x2a5a8a,metalness:.4,roughness:.15,transparent:true,opacity:.92}));water.rotation.x=-Math.PI/2;water.position.y=-1;g.add(water);spot(g,0xffd8a0,30,[4,8,6],[0,1,0],.5);
  return(u,D,t)=>{if(p.flood)water.position.y=lerp(-1,1.4,eInOut(prog(u,1,D)));tr.rotation.y=t*.1;tr.userData.fruits.forEach((f,i)=>f.scale.setScalar(1+.3*Math.sin(t*3+i)));cam.position.set(Math.sin(u*.12)*2,lerp(2.4,3.6,prog(u,0,D)),lerp(11,14,prog(u,0,D)));cam.lookAt(0,1.2,0)}};
PRESETS.angels=(g,p)=>{skyDome(g,p.dark?'#140a20':'#2a3a7a',p.dark?'#6a2a3a':'#ffe0b0');island(g,6);const a1=angelFigure(g,-1.6,.8,{sword:1,dark:p.dark}),a2=angelFigure(g,1.6,.8,{sword:-1,dark:p.dark});a1.rotation.y=-.35;a2.rotation.y=.35;const fire=particles(220,0xffffff,.12);g.add(fire);spot(g,0xffb080,14,[0,6,6],[0,1,0],.6);
  return(u,D,t)=>{const bl=[a1,a2].map(a=>{const v=new THREE.Vector3();a.userData.blade.getWorldPosition(v);return v});setP(fire,(s,i)=>{const b=bl[i%2];const l=(t*1.4+s[0])%1;return[b.x+(s[1]-.5)*.18,b.y-.9+s[2]*1.8+l*.4,b.z+(s[3]-.5)*.18,1,lerp(.7,.2,l),lerp(.3,0,l)]});cam.position.set(Math.sin(u*.15)*1.5,2,lerp(13,11,prog(u,0,D)));cam.lookAt(0,1.4,0)}};
// --- escenas nuevas ---
PRESETS.goblet=(g,p)=>{floor(g,0x120a0a,-1.6);const pts=[];[[0,0],[.5,0],[.5,.05],[.08,.15],[.06,1.1],[.15,1.25],[.55,1.6],[.65,2.3],[.62,2.32]].forEach(([x,y])=>pts.push(new THREE.Vector2(x,y)));
  const glass=new THREE.Mesh(new THREE.LatheGeometry(pts,48),new THREE.MeshPhysicalMaterial({color:0xbfd8ff,roughness:.02,metalness:.1,transparent:true,opacity:.12,clearcoat:1,side:THREE.DoubleSide,depthWrite:false}));glass.position.y=-1.6;g.add(glass);
  const liq=new THREE.Mesh(new THREE.CylinderGeometry(.6,.52,.55,48),new THREE.MeshStandardMaterial({color:0x6ab0ff,roughness:.15,emissive:0x101010}));liq.position.y=.25;g.add(liq);
  spot(g,0xffd0a0,12,[2,5,4],[0,0,0],.5);const back=new THREE.PointLight(0xff5030,20,10,1.5);back.position.set(-2,1,-2);g.add(back);
  const cA=new THREE.Color(0x6ab0ff),cB=new THREE.Color(0x7a0a1a);
  return(u,D,t)=>{const k=p.toWine?eInOut(prog(u,1,3.2)):1;liq.material.color.copy(cA).lerp(cB,k);glass.rotation.y=t*.3;cam.position.set(Math.sin(u*.3)*1.2,.6,lerp(6,4.6,prog(u,0,D)));cam.lookAt(0,.1,0)}};
PRESETS.giant=(g,p)=>{floor(g,0x1a1712,-1.6,40,stoneTex);skyDome(g,'#1a1a24','#5a5048');const gm=new THREE.MeshStandardMaterial({color:0x2a2622,roughness:.9});const giant=new THREE.Group();g.add(giant);
  const body=new THREE.Mesh(new THREE.CapsuleGeometry(1.1,3.2,8,16),gm);body.position.y=2.6;giant.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.75,24,24),gm);head.position.y=5.4;giant.add(head);
  for(const s of[-1,1]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.35,2.8,6,12),gm);arm.position.set(s*1.5,2.6,0);arm.rotation.z=s*.12;giant.add(arm);const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.45,2.2,6,12),gm);leg.position.set(s*.55,-.2,0);giant.add(leg)}
  giant.position.z=-4;const man=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.5,4,8),new THREE.MeshStandardMaterial({color:0x8a6a4a}));man.position.set(.8,-1.2,1.5);g.add(man);
  const eyes=[-1,1].map(s=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.08,12,12),new THREE.MeshBasicMaterial({color:0xffb040}));e.position.set(s*.28,5.5,-3.3);g.add(e);return e});spot(g,0xc0b0a0,30,[3,8,6],[0,2,-4],.6);
  return(u,D,t)=>{scene.fog.density=.09;giant.position.y=Math.sin(t*.8)*.05;cam.position.set(Math.sin(u*.15)*1,lerp(-.8,.5,prog(u,0,D)),lerp(6,7.5,prog(u,0,D)));cam.lookAt(0,lerp(3,2,prog(u,0,D)),-3)}};
PRESETS.chains=(g,p)=>{floor(g,0x08070b,-2.5);const cm=new THREE.MeshStandardMaterial({color:0x8a8f99,metalness:1,roughness:.3,emissive:0x101018});const chains=[];
  for(let c=0;c<5;c++){const ch=new THREE.Group();for(let i=0;i<14;i++){const l=new THREE.Mesh(new THREE.TorusGeometry(.18,.05,8,24),cm);l.scale.y=1.5;l.position.y=-i*.42;l.rotation.y=i%2?Math.PI/2:0;ch.add(l)}ch.position.set((c-2)*1.3,3.5,-c%2);g.add(ch);chains.push(ch)}
  const glow=new THREE.PointLight(p.color==='gold'?0xffd080:0xff3020,25,12,1.4);glow.position.set(0,0,2);g.add(glow);spot(g,0x9090b0,20,[0,6,5],[0,0,0],.6);
  return(u,D,t)=>{chains.forEach((c,i)=>{c.rotation.z=Math.sin(t*.8+i)*.06;c.position.y=3.5+Math.sin(t+i)*.1});glow.intensity=25*(.8+.2*Math.sin(t*3));cam.position.set(Math.sin(u*.2)*1.5,.3,lerp(9,7,prog(u,0,D)));cam.lookAt(0,.5,0)}};
PRESETS.cave_candle=(g,p)=>{const cave=new THREE.Mesh(new THREE.SphereGeometry(8,32,24,0,TAU,0,Math.PI/1.6),new THREE.MeshStandardMaterial({map:stoneTex,side:THREE.BackSide,roughness:1}));cave.position.y=-1.6;g.add(cave);floor(g,0x16110e,-1.6,30,stoneTex);
  const c=candle();c.position.set(-.8,-1.2,1);g.add(c);const fig=new THREE.Mesh(new THREE.CapsuleGeometry(.5,1.6,8,16),new THREE.MeshStandardMaterial({color:0xcfd8e8,transparent:true,opacity:0,emissive:0x8090b0,emissiveIntensity:.6}));fig.position.set(.6,-.2,-.5);g.add(fig);
  const smoke=particles(120,0x9aa0b0,.6,false);smoke.material.opacity=.25;g.add(smoke);
  return(u,D,t)=>{const f=.85+.15*Math.sin(t*13);c.userData.L.intensity=4*f;c.userData.fl.scale.set(1,2.2*f,1);fig.material.opacity=.55*eInOut(prog(u,p.appearAt||2,(p.appearAt||2)+2));fig.position.y=-.2+Math.sin(t*1.2)*.08;
    setP(smoke,(s)=>{const l=(t*.12+s[0])%1;return[.6+(s[1]-.5)*1.6,-1.4+l*3.5,-.5+(s[2]-.5),.5,.52,.6]});cam.position.set(Math.sin(u*.2)*1,.2,lerp(6,4.8,prog(u,0,D)));cam.lookAt(0,-.3,0)}};
PRESETS.carved_text=(g,p)=>{floor(g,0x0c0808,-2);const slab=new THREE.Mesh(new THREE.BoxGeometry(4,2.2,.5),stone);slab.castShadow=true;g.add(slab);
  const tex=canvasTex(1024,560,(c,w,h)=>{c.clearRect(0,0,w,h);let fs=p.size||300;c.font=`900 ${fs}px Inter, DejaVu Sans`;const tw=c.measureText(p.text||'666').width;if(tw>w*.88){fs=fs*w*.88/tw;c.font=`900 ${fs}px Inter, DejaVu Sans`};c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ff3020';c.shadowColor='#ff2000';c.shadowBlur=40;c.fillText(p.text||'666',w/2,h/2+10)});
  const face=new THREE.Mesh(new THREE.PlaneGeometry(4,2.2),new THREE.MeshBasicMaterial({map:tex,transparent:true}));face.position.z=.26;g.add(face);const L=new THREE.PointLight(0xff3020,20,8,1.5);L.position.z=1.5;g.add(L);const emb=particles(80,0xff6030,.06);g.add(emb);
  return(u,D,t)=>{face.material.opacity=eInOut(prog(u,.3,1.5))*(.85+.15*Math.sin(t*5));L.intensity=20*face.material.opacity;setP(emb,(s)=>{const l=(t*.15+s[0])%1;return[(s[1]-.5)*6,-2+l*5,(s[2]-.5)*2+1,1,.4,.1]});cam.position.set(Math.sin(u*.2)*.8,.2,lerp(13.5,11.8,prog(u,0,D)));cam.lookAt(0,0,0)}};
PRESETS.scroll_fire=(g,p)=>{floor(g,0x0d0806,-1.8);const scroll=new THREE.Mesh(new THREE.PlaneGeometry(2.2,3),new THREE.MeshStandardMaterial({map:pageTex(p.title||'',p.lines||[],71),side:THREE.DoubleSide,roughness:.9}));g.add(scroll);
  const fire=particles(200,0xffffff,.16);g.add(fire);const L=new THREE.PointLight(0xff7030,25,8,1.5);L.position.set(0,-1,1);g.add(L);spot(g,0xffc890,14,[0,4,5],[0,0,0],.5);
  return(u,D,t)=>{scroll.rotation.y=Math.sin(t*.5)*.15;setP(fire,(s)=>{const l=(t*1.2+s[0])%1;const edge=s[1]<.5;const x=edge?(s[2]-.5)*2.2:(s[2]>.5?1.1:-1.1);const y=edge?-1.5:(s[3]-.5)*3;return[x+(s[3]-.5)*.1,y+l*.5,.05,1,lerp(.7,.15,l),lerp(.3,0,l)]});cam.position.set(0,0,lerp(6,4.6,prog(u,0,D)));cam.lookAt(0,0,0)}};

// ===== PERSONAJES 3D =====
// person(o): o = {robe:'#hex', skin:'#hex', hair:'#hex', beard:true, head:'turban'|'hood'|'crown'|'none', halo, staff, ghost, scale}
function hexC(h,d){return new THREE.Color(h||d)}
function person(o={}){const P=new THREE.Group();const ghost=!!o.ghost;
  const mat=(c,extra={})=>new THREE.MeshStandardMaterial(Object.assign({color:hexC(c),roughness:.75},ghost?{transparent:true,opacity:.55,emissive:new THREE.Color(0x6080c0),emissiveIntensity:.5,depthWrite:false}:{},extra));
  const robeM=mat(o.robe||'#8a6a4a'),skinM=mat(o.skin||'#c99a74'),hairM=mat(o.hair||'#2a1a10'),darkM=mat('#1a1010');
  const robe=new THREE.Mesh(new THREE.CylinderGeometry(.3,.56,1.6,20),robeM);robe.position.y=.8;P.add(robe);
  const torso=new THREE.Mesh(new THREE.CylinderGeometry(.28,.32,.62,20),robeM);torso.position.y=1.9;P.add(torso);
  const belt=new THREE.Mesh(new THREE.TorusGeometry(.31,.04,8,24),mat(o.belt||'#3a2a1a'));belt.rotation.x=Math.PI/2;belt.position.y=1.6;P.add(belt);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.09,.1,.15,12),skinM);neck.position.y=2.26;P.add(neck);
  const head=new THREE.Group();head.position.y=2.52;P.add(head);
  head.add(new THREE.Mesh(new THREE.SphereGeometry(.24,24,20),skinM));
  if(COMIC){const wm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:ghost,opacity:ghost?.6:1});for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.SphereGeometry(.058,14,12),wm);w.scale.set(.8,1.15,.4);w.position.set(s*.088,.03,.203);head.add(w);const pu=new THREE.Mesh(new THREE.SphereGeometry(.034,12,10),darkM);pu.scale.set(.8,1.2,.4);pu.position.set(s*.088,.022,.222);head.add(pu);const hl=new THREE.Mesh(new THREE.SphereGeometry(.012,8,8),wm);hl.position.set(s*.088+.013,.045,.236);head.add(hl);const br=new THREE.Mesh(new THREE.BoxGeometry(.085,.016,.02),darkM);br.position.set(s*.088,.115,.215);br.rotation.z=-s*.18;head.add(br)}}
  else for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.03,10,10),darkM);e.position.set(s*.085,.03,.215);head.add(e)}
  const nose=new THREE.Mesh(new THREE.ConeGeometry(.035,.09,8),skinM);nose.rotation.x=Math.PI/2;nose.position.set(0,-.02,.24);head.add(nose);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(.255,24,16,0,TAU,0,Math.PI*.55),hairM);hair.rotation.x=-.25;head.add(hair);
  if(o.beard!==false){const b=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),hairM);b.scale.set(.95,.9,.7);b.position.set(0,-.17,.09);head.add(b)}
  if(o.head==='turban'){const t=new THREE.Mesh(new THREE.TorusGeometry(.2,.09,12,24),mat(o.turban||'#e8dcc0'));t.rotation.x=Math.PI/2;t.position.y=.13;head.add(t);const tt=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),mat(o.turban||'#e8dcc0'));tt.position.y=.2;tt.scale.y=.7;head.add(tt)}
  if(o.head==='hood'){const h=new THREE.Mesh(new THREE.SphereGeometry(.3,20,16,0,TAU,0,Math.PI*.62),robeM);h.position.set(0,.02,-.03);head.add(h)}
  if(o.head==='crown'){const cm=new THREE.MeshStandardMaterial({color:0xd8a441,metalness:1,roughness:.25,emissive:0x3a2400});const c=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.1,24,1,true),cm);c.material.side=THREE.DoubleSide;c.position.y=.2;head.add(c);
    for(let i=0;i<6;i++){const sp=new THREE.Mesh(new THREE.ConeGeometry(.04,.12,8),cm);const a=i/6*TAU;sp.position.set(Math.cos(a)*.22,.3,Math.sin(a)*.22);head.add(sp)}}
  if(o.halo){const h=new THREE.Mesh(new THREE.TorusGeometry(.22,.025,8,40),new THREE.MeshBasicMaterial({color:0xffe08a}));h.rotation.x=Math.PI/2;h.position.y=.42;head.add(h);const L=new THREE.PointLight(0xffe0a0,4,4,1.5);L.position.y=.5;head.add(L)}
  const arms=[];for(const s of[-1,1]){const piv=new THREE.Group();piv.position.set(s*.36,2.12,0);P.add(piv);const a=new THREE.Mesh(new THREE.CapsuleGeometry(.085,.6,6,12),robeM);a.position.y=-.36;piv.add(a);
    const hand=new THREE.Mesh(new THREE.SphereGeometry(.08,12,12),skinM);hand.position.y=-.76;piv.add(hand);piv.rotation.z=s*.12;arms.push({piv,hand})}
  if(o.staff){const st=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,2.6,8),mat('#5a3a20'));st.position.set(0,-.5,.05);arms[1].piv.add(st)}
  const glowL=new THREE.PointLight(0xfff0c0,0,3,1.5);arms[1].hand.add(glowL);
  if(o.scale)P.scale.setScalar(o.scale);P.traverse(m=>{if(m.isMesh)m.castShadow=!ghost});P.userData={arms,head,robe,glowL,ghost,mats:[robeM,skinM,hairM,darkM]};return P}
// anima a una persona según la acción
function act(P,a,u,t,seed=0){const A=P.userData.arms,H=P.userData.head;const br=Math.sin(t*2+seed)*.02;H.rotation.set(0,0,0);P.userData.glowL.intensity=0;
  const L=A[0].piv,Rr=A[1].piv;L.rotation.set(0,0,-.12);Rr.rotation.set(0,0,.12);P.position.y=P.userData.baseY||0;
  switch(a){
    case 'talk':Rr.rotation.x=-.9-.35*Math.sin(t*3.2+seed);Rr.rotation.z=.35;L.rotation.x=-.3-.15*Math.sin(t*2.4+seed);H.rotation.y=Math.sin(t*1.3+seed)*.15;break;
    case 'point':Rr.rotation.x=-1.5;Rr.rotation.z=.15;H.rotation.x=-.05;break;
    case 'raise':L.rotation.z=-2.5-.15*Math.sin(t*2);Rr.rotation.z=2.5+.15*Math.sin(t*2);H.rotation.x=-.35;break;
    case 'pray':L.rotation.x=-1.2;Rr.rotation.x=-1.2;L.rotation.z=.35;Rr.rotation.z=-.35;H.rotation.x=.3;break;
    case 'kneel':P.position.y=(P.userData.baseY||0)-.55;L.rotation.x=-1.1;Rr.rotation.x=-1.1;L.rotation.z=.3;Rr.rotation.z=-.3;H.rotation.x=.35;break;
    case 'shock':L.rotation.z=-1.2;Rr.rotation.z=1.2;L.rotation.x=-.6;Rr.rotation.x=-.6;H.rotation.x=-.25;P.position.x+=Math.sin(t*40)*.004;break;
    case 'heal':Rr.rotation.x=-1.35;Rr.rotation.z=.1;P.userData.glowL.intensity=6+2*Math.sin(t*5);break;
    case 'sad':H.rotation.x=.45;L.rotation.x=-.2;Rr.rotation.x=-.2;break;
    case 'angry':Rr.rotation.x=-1.6+.2*Math.sin(t*6);Rr.rotation.z=.3;L.rotation.z=-.5;H.rotation.x=-.1;break;
    default:Rr.rotation.x=br*3;L.rotation.x=-br*3;}
  P.scale.y=(P.userData.sy||P.scale.x)*(1+br*.3)}
function stage(g,bg){
  if(bg==='night'){skyDome(g,'#02030a','#14204a');floor(g,0x141a24,-0.0,40,stoneTex);const m=new THREE.Mesh(new THREE.SphereGeometry(.8,32,32),new THREE.MeshBasicMaterial({color:0xdfe8ff,fog:false}));m.position.set(4,8,-18);g.add(m);spot(g,0x8fa8ff,22,[4,8,7],[0,1,0],.6)}
  else if(bg==='temple'){floor(g,0xffffff,0,40,noiseTex('#8a857c',.12,512,512,9));for(let i=0;i<8;i++){const c=column(4.2);c.position.set(-6+i*1.7,2.1,-3.5);g.add(c)}spot(g,0xffe0b0,40,[0,8,6],[0,1,0],.6)}
  else if(bg==='cave'){const cave=new THREE.Mesh(new THREE.SphereGeometry(9,32,24,0,TAU,0,Math.PI/1.6),new THREE.MeshStandardMaterial({map:stoneTex,side:THREE.BackSide,roughness:1}));g.add(cave);floor(g,0x16110e,0,30,stoneTex);
    const c=candle();c.position.set(-.2,.4,1.2);g.add(c);g.userData.candle=c}
  else if(bg==='sky'){skyDome(g,'#2a3a7a','#ffe0b0');for(let i=0;i<8;i++)cloudPuff(g,(R()-.5)*12,-.6+R()*.4,(R()-.5)*6,1.6,0xffffff,.85);const L=new THREE.PointLight(0xfff0c0,25,30,1.2);L.position.set(0,8,4);g.add(L)}
  else if(bg==='fire'){skyDome(g,'#1a0505','#6a1a0a');floor(g,0x1a0a06,0,40,stoneTex);const L=new THREE.PointLight(0xff4a1a,35,20,1.3);L.position.set(0,3,-2);g.add(L);g.userData.fireL=L}
  else {skyDome(g,'#3a2a5a','#f0a060');floor(g,0x8a6a40,0,40,noiseTex('#a8804a',.15,512,512,17));spot(g,0xffd8a0,40,[4,8,6],[0,1,0],.6);
    for(const [x,z] of[[-5,-6],[6,-7]]){const pm=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,3,8),wood);tr.position.y=1.5;pm.add(tr);for(let i=0;i<6;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshStandardMaterial({color:0x2f6a2a}));l.scale.set(.15,.12,.9);l.position.y=3;l.rotation.y=i/6*TAU;l.rotation.x=.5;pm.add(l)}pm.position.set(x,0,z);g.add(pm)}}
  const amb=new THREE.HemisphereLight(0xfff0e0,0x302018,.6);g.add(amb)}
// PRESETS.characters: {bg, cast:[{x,z,ry,look:{...person opts}, action, walkTo:[x,z]}], cam:'wide'|'close'|'pan'|'orbit', focus:indice}
PRESETS.characters=(g,p)=>{stage(g,p.bg||'desert');const cast=(p.cast||[]).map((c,i)=>{const P=person(c.look||{});P.position.set(c.x||0,0,c.z||0);P.rotation.y=c.ry||0;P.userData.sy=P.scale.x;P.userData.baseY=0;g.add(P);return {P,c,i}});
  const fx=p.fx?particles(160,0xffffff,.1):null;if(fx)g.add(fx);
  return(u,D,t)=>{const k=prog(u,0,D);
    if(g.userData.candle){const f=.85+.15*Math.sin(t*13);g.userData.candle.userData.L.intensity=5*f;g.userData.candle.userData.fl.scale.set(1,2.2*f,1)}
    if(g.userData.fireL)g.userData.fireL.intensity=35*(.8+.2*Math.sin(t*9));
    cast.forEach(({P,c,i})=>{if(c.walkTo){const w=eInOut(prog(u,c.walkAt||0,(c.walkAt||0)+(c.walkDur||2.5)));P.position.x=lerp(c.x||0,c.walkTo[0],w);P.position.z=lerp(c.z||0,c.walkTo[1],w);P.userData.baseY=(w>0&&w<1)?Math.abs(Math.sin(t*7))*.05:0}
      if(c.look&&c.look.ghost){const op=.55*eInOut(prog(u,c.appearAt||.5,(c.appearAt||.5)+2));P.userData.mats.forEach(m=>m.opacity=op);P.userData.baseY=.15+Math.sin(t*1.4)*.08}
      act(P,(c.actionAt&&u<c.actionAt)?(c.before||'idle'):(c.action||'idle'),u,t,i*1.7)});
    if(fx){const kind=p.fx;setP(fx,(s)=>{const l=(t*(kind==='fire'?1:.12)+s[0])%1;if(kind==='fire')return[(s[1]-.5)*8,l*4,(s[2]-.5)*3-1,1,lerp(.7,.15,l),lerp(.3,0,l)];if(kind==='smoke')return[(s[1]-.5)*3,l*3.5,(s[2]-.5)*2,.55,.55,.62];return[(s[1]-.5)*8,l*5,(s[2]-.5)*6,1,.95,.75]})}
    const ctr=cast.length?cast.reduce((a,{P})=>a+P.position.x,0)/cast.length:0;const f=cast[p.focus||0];
    const mode=p.cam||'wide';
    if(mode==='close'&&f){const fp=f.P.position;cam.position.set(fp.x+Math.sin(u*.2)*.3,2.45,fp.z+lerp(3.2,2.4,k));cam.lookAt(fp.x,2.25,fp.z)}
    else if(mode==='pan'){cam.position.set(lerp(-3,3,eInOut(k)),1.9,7.5);cam.lookAt(lerp(-1.5,1.5,eInOut(k)),1.4,0)}
    else if(mode==='orbit'){const a=lerp(-.6,.6,k);cam.position.set(ctr+Math.sin(a)*8,2.4,Math.cos(a)*8);cam.lookAt(ctr,1.4,0)}
    else if(mode==='low'){cam.position.set(ctr+Math.sin(u*.2)*.6,.5,lerp(7,6,k));cam.lookAt(ctr,2,0)}
    else {cam.position.set(ctr+Math.sin(u*.15)*.8,2.1,lerp(10,8.5,k));cam.lookAt(ctr,1.4,0)}}};

// ===== MANUSCRITO MISTERIOSO (Voynich) =====
function glyphLine(g,x,y,w,r){let cx=x;g.strokeStyle='rgba(60,40,25,.85)';g.lineWidth=2.2;g.lineCap='round';
  while(cx<x+w-20){const n=2+Math.floor(r()*5);for(let k=0;k<n;k++){const t=r();g.beginPath();
      if(t<.3){g.arc(cx+5,y,5,Math.PI*.2,Math.PI*1.9)}else if(t<.5){g.moveTo(cx,y+5);g.lineTo(cx+3,y-9);g.quadraticCurveTo(cx+9,y-12,cx+8,y-2)}
      else if(t<.7){g.moveTo(cx,y);g.quadraticCurveTo(cx+5,y-10,cx+10,y);g.moveTo(cx+5,y-5);g.lineTo(cx+5,y+6)}else if(t<.85){g.arc(cx+4,y-2,4,0,TAU);g.moveTo(cx+8,y-2);g.lineTo(cx+12,y+6)}
      else{g.moveTo(cx,y+4);g.bezierCurveTo(cx+3,y-12,cx+10,y+12,cx+12,y-4)}g.stroke();cx+=12}cx+=14}}
function voynichPage(kind,seed){const r=mulberry(seed);return canvasTex(512,700,(g,w,h)=>{g.fillStyle='#d8c49a';g.fillRect(0,0,w,h);const gr=g.createRadialGradient(w/2,h/2,120,w/2,h/2,470);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(110,70,30,.45)');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<40;i++){g.fillStyle=`rgba(120,80,40,${r()*.08})`;g.beginPath();g.arc(r()*w,r()*h,10+r()*40,0,TAU);g.fill()}
  if(kind==='plant'){g.strokeStyle='#5a4020';g.lineWidth=3;g.beginPath();g.moveTo(256,640);g.bezierCurveTo(240,520,280,420,256,300);g.stroke();
    for(let i=0;i<7;i++){const y=600-i*45,s=i%2?1:-1;g.fillStyle=`rgba(${70+r()*40},${120+r()*40},60,.85)`;g.beginPath();g.ellipse(256+s*60,y,60,18,s*.5,0,TAU);g.fill();g.stroke()}
    for(let i=0;i<5;i++){g.fillStyle=['#b04040','#4060a0','#c09030'][i%3];g.beginPath();g.arc(200+i*28,250-Math.sin(i)*20,22,0,TAU);g.fill();g.stroke()}
    g.fillStyle='#8a5a30';g.beginPath();g.ellipse(256,655,90,25,0,0,TAU);g.fill();for(let l=0;l<5;l++)glyphLine(g,30,60+l*30,450,r)}
  else if(kind==='stars'){g.strokeStyle='#4a3020';g.lineWidth=2.5;for(const rr of[200,150,95,45]){g.beginPath();g.arc(256,360,rr,0,TAU);g.stroke()}
    for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(256+Math.cos(a)*45,360+Math.sin(a)*45);g.lineTo(256+Math.cos(a)*200,360+Math.sin(a)*200);g.stroke();
      g.fillStyle='#c09030';g.beginPath();const sx=256+Math.cos(a+.26)*175,sy=360+Math.sin(a+.26)*175;for(let k=0;k<10;k++){const aa=k/10*TAU,rad=k%2?5:12;g.lineTo(sx+Math.cos(aa)*rad,sy+Math.sin(aa)*rad)}g.fill()}
    g.fillStyle='#d8a040';g.beginPath();g.arc(256,360,32,0,TAU);g.fill();g.stroke();for(let l=0;l<3;l++)glyphLine(g,30,600+l*30,450,r)}
  else if(kind==='pools'){g.strokeStyle='#3a5a8a';g.lineWidth=8;for(let i=0;i<3;i++){g.beginPath();g.moveTo(40,200+i*170);g.bezierCurveTo(160,160+i*170,350,260+i*170,470,200+i*170);g.stroke()}
    g.fillStyle='rgba(80,130,190,.55)';for(let i=0;i<3;i++){g.beginPath();g.ellipse(256,250+i*170,190,40,0,0,TAU);g.fill()}
    for(let i=0;i<10;i++){g.fillStyle='#d9b090';const x=90+(i%5)*85,y=225+Math.floor(i/5)*170;g.beginPath();g.arc(x,y-28,12,0,TAU);g.fill();g.fillRect(x-9,y-16,18,22)}for(let l=0;l<3;l++)glyphLine(g,30,60+l*30,450,r)}
  else{for(let l=0;l<19;l++)glyphLine(g,30+(l%4===0?30:0),50+l*33,450,r)}})}
PRESETS.voynich=(g,p)=>{const L=voynichPage(p.left||'text',81+(p.seed||0)),Rt=voynichPage(p.right||'plant',82+(p.seed||0));const bk=bookOpen(L,Rt,0x6a4a2a);g.add(bk);
  const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.5,1.6,6),wood);ped.position.y=-.9;g.add(ped);floor(g,0x16110e,-1.7);spot(g,0xffd59a,20,[0,6,1.8],[0,0,0],.45);
  const gl=[];for(let i=0;i<14;i++){const t=canvasTex(64,64,(c,w,h)=>{c.clearRect(0,0,w,h);glyphLine(c,6,36,60,mulberry(200+i))});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,color:0xffe0a0,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.setScalar(.35);g.add(s);gl.push(s)}
  return(u,D,t)=>{bk.position.y=.15+Math.sin(t*1.3)*.04;bk.rotation.y=Math.sin(u*.3)*.2;gl.forEach((s,i)=>{const a=t*.3+i/14*TAU;s.position.set(Math.cos(a)*(1.6+.3*Math.sin(t+i)),.6+((t*.15+i*.07)%1)*2.2,Math.sin(a)*1.2);s.material.opacity=.5+.5*Math.sin(t*2+i)});
    const k=prog(u,0,D);if(p.cam==='close'){cam.position.set(lerp(.6,.2,k),2,1.6);cam.lookAt(.5,0,0)}else{cam.position.set(lerp(-2,1,k),2.8,3.4);cam.lookAt(0,.1,0)}}};
