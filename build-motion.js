import * as THREE from './three/three.module.min.js';
import {makeStudioEnvironment} from './studio-models.js';
import {createQGeometry} from './q-mark.js';
import {RoundedBoxGeometry} from './three/RoundedBoxGeometry.js';
const root=document.querySelector('#build-motion'), assembly=document.querySelector('#build-assembly');
if(root&&assembly){
 const cards=[...assembly.querySelectorAll('.build-module')],host=assembly.querySelector('.build-3d'),mobile=matchMedia('(max-width:850px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)'), desktopMount=document.querySelector('#build-motion-quiz'),mobileMount=document.querySelector('#live-mobile-mount');
 let finaleRunning=false;let renderer,scene,camera,items=[],frame=0,last='',start=0,visible=true,enabled=false,profile=null,progress=0,values=Array(6).fill(0),from=Array(6).fill(0),current=Array(6).fill(0),rects=[],energy=0;
 const palette=[0x384239,0x343f43,0x35433e,0x3e4337,0x354246,0x3c423d], bright=Array(6).fill(0xddf54b);
 const compactNames=['Дизайн','Код','Автоматизация','Интерфейс','Данные','Проверка'];
 cards.forEach((card,i)=>{const label=card.querySelector('.module-top small');label.textContent=compactNames[i];const weight=document.createElement('span');weight.className='module-weight';weight.textContent='0%';card.querySelector('.module-top').after(weight)});
 const signalRail=document.createElement('span');signalRail.className='signal-traverse';signalRail.setAttribute('aria-hidden','true');assembly.append(signalRail);
 const set=(sel,t)=>{const e=root.querySelector(sel);if(e)e.textContent=t};
 function place(){if(!finaleRunning)(mobile.matches?mobileMount:desktopMount).append(root);resize()}
 mobile.addEventListener('change',place);place();
 function init(){
  renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power',premultipliedAlpha:true});renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;host.append(renderer.domElement);
  scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,100);camera.position.set(0,0,35);
  scene.add(new THREE.HemisphereLight(0xfaf8ed,0x657480,2.4));const light=new THREE.DirectionalLight(0xf8f5e8,2.2);light.position.set(-5,8,14);scene.add(light);
  const geom=new RoundedBoxGeometry(1,1,1,4,.034), geomFill=new THREE.BoxGeometry(1,1,1);
  cards.forEach((card,i)=>{
   const group=new THREE.Group(),slab=new THREE.Mesh(geom,new THREE.MeshStandardMaterial({color:0x101a2d,roughness:.48,metalness:.1}));
   const face=new THREE.Mesh(geomFill,new THREE.MeshBasicMaterial({color:0x101a2d})),filler=new THREE.Mesh(geomFill,new THREE.MeshBasicMaterial({color:palette[i]})),edge=new THREE.Mesh(geomFill,new THREE.MeshBasicMaterial({color:bright[i]}));
   const dock=new THREE.Mesh(geom,new THREE.MeshStandardMaterial({color:0x8c98a7,metalness:.65,roughness:.35}));
   const impulse=new THREE.Mesh(geomFill,new THREE.MeshBasicMaterial({color:0xe9ff8c,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));group.add(dock,slab,face,filler,edge,impulse);scene.add(group);items.push({group,slab,face,filler,edge,dock,impulse});
  });
  enabled=true;assembly.classList.add('is-webgl');resize();new ResizeObserver(resize).observe(assembly);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();enabled=false;assembly.classList.remove('is-webgl');if(frame)cancelAnimationFrame(frame);frame=0});
  renderer.domElement.addEventListener('webglcontextrestored',()=>{enabled=true;assembly.classList.add('is-webgl');resize();schedule()});
 }
 function resize(){if(!enabled)return;const r=host.getBoundingClientRect();if(r.width<2||r.height<2)return;const scale=Math.min(window.devicePixelRatio||1,3,Math.sqrt(6500000/(r.width*r.height)));renderer.setPixelRatio(scale);renderer.setSize(r.width,r.height,false);let w=r.width/80,h=r.height/80;camera.left=-w/2;camera.right=w/2;camera.top=h/2;camera.bottom=-h/2;camera.updateProjectionMatrix();measure(r);schedule()}
 function measure(r=host.getBoundingClientRect()){rects=cards.map(c=>{const a=c.getBoundingClientRect();return {x:(a.left-r.left+a.width/2-r.width/2)/80,y:-(a.top-r.top+a.height/2-r.height/2)/80,w:a.width/80,h:a.height/80}})}
 function schedule(){if(!enabled||!visible||frame)return;frame=requestAnimationFrame(draw)}
 function draw(t){frame=0;if(!enabled||!visible||rects.length!==6)return;let ongoing=finaleRunning;if(finaleRunning)measure();
  items.forEach((item,i)=>{const r=rects[i],delay=45*i,u=reduce.matches?1:Math.max(0,Math.min(1,(t-start-delay)/800)),ease=1-(1-u)**3;ongoing||=u<1;
   current[i]=from[i]+(values[i]-from[i])*ease;let p=finaleRunning?Math.max(current[i],.92):current[i],sweep=0, w=r.w,h=r.h;const pulse=energy&&!reduce.matches?Math.max(0,Math.min(1,(t-energy-i*78)/940)):1;ongoing||=pulse<1;
   item.group.position.set(r.x,r.y+sweep,0);item.group.rotation.set(sweep*.08,sweep*.12,0);
   item.dock.scale.set(w+.015,h+.03,.12);item.dock.position.set(0,-.078,-.15);
   item.slab.scale.set(w,h,.10);item.slab.position.z=-.03;
   item.face.scale.set(w-.038,h-.044,.025);item.face.position.z=.036;
   item.filler.scale.set(Math.max(.001,(w-.044)*p),h-.05,.028);item.filler.position.set(-w/2+.022+(w-.044)*p/2,0,.061);item.filler.visible=p>.003;
   item.edge.scale.set(.020,h-.065,.035);item.edge.position.set(-w/2+.022+(w-.044)*p,0,.08);item.edge.visible=p>.003&&p<.995;item.impulse.scale.set(Math.max(.02,w*.20),h-.05,.018);item.impulse.position.set(-w*.5+pulse*w,0,.088);item.impulse.material.opacity=pulse>0&&pulse<1?Math.sin(pulse*Math.PI)*.24:0;
  });try{renderer.render(scene,camera)}catch{enabled=false;assembly.classList.remove('is-webgl');return}if(ongoing)schedule();
 }
 const notes={'Визуал':'Меняется цветовая система и подача интерфейса.','Код':'В проекте усиливается блок логики и программирования.','Автоматизация':'Появляется сценарий автоматической обработки заявок.','Удобство':'Поля и действия выстраиваются в удобный сценарий.','Данные':'Аналитические блоки и диаграммы получают больший вес.','Проверка':'Выделяются проверка полей, расчётов и статусов.'};
 function apply(p){
  if(!p)return;profile=p;progress=p.contrib.length;let signature=p.percent.join(',')+':'+progress+':'+p.contrib.map(x=>x.text).join('|');if(last===signature)return;last=signature;
  from=current.slice();values=p.percent.map(v=>v/100);start=performance.now();if(progress){energy=start;assembly.classList.remove('signal-update');void assembly.offsetWidth;assembly.classList.add('signal-update');}else{energy=0;assembly.classList.remove('signal-update')}
  cards.forEach((card,i)=>{card.querySelector('.module-weight').textContent=p.percent[i]+'%';card.style.setProperty('--weight',String(values[i]));card.style.setProperty('--index',String(i));card.classList.toggle('is-docked',i<progress);card.classList.remove('is-changed');if(progress)requestAnimationFrame(()=>card.classList.add('is-changed'));});
  const bars=assembly.querySelectorAll('.module-bars i');bars.forEach((x,i)=>x.style.setProperty('--bar',(20+((p.data||0)+i*17)%75)+'%'));
  assembly.querySelector('.module-swatches i:nth-child(2)').style.background=p.light;assembly.querySelector('.module-swatches i:nth-child(3)').style.background=p.accent;
  set('#module-flow-note',p.auto?'Заявка → В работе':'Заявка → решение');
  set('#live-count',String(progress).padStart(2,'0')+' / 06');set('#build-feedback-step',String(progress).padStart(2,'0'));
  set('#live-title',progress===0?'Твой проект в разборе.':progress===6?'Все решения приняты.':'Проект приобретает форму.');
  set('#live-description',progress===6?'Всё готово. Нажми «Собрать мой прототип», чтобы попробовать систему.':'Каждый ответ меняет сочетание компонентов будущего проекта.');
  const latest=p.contrib[p.contrib.length-1];set('#live-feedback',latest?notes[latest.primary]||'Профиль проекта обновлён.':'Начни с первого ответа: модули будут заполняться вместе.');
  if(!enabled)current=values.slice();schedule()
 }
 // The original quiz canvas stays in place. An opaque, single graphic
 // shutter hides the DOM swap; no card translation and no camera moves.
 const zone=document.querySelector('#motion-canvas-zone'), shutter=document.querySelector('#project-shutter'), dossier=document.querySelector('#result-context'), actual=document.querySelector('#personal-build');
 let timers=[],runId=0;
 function later(fn,ms){timers.push(setTimeout(fn,ms))}
 function stopTimers(){timers.forEach(clearTimeout);timers=[];runId++}
 function reset(){
  stopTimers();stopForge();finaleRunning=false;shutter.hidden=true;shutter.className='';zone.style.removeProperty('min-height');zone.classList.remove('in-transition');dossier.hidden=true;dossier.replaceChildren();dossier.style.removeProperty('min-height');actual.inert=false;
  place();
 }
 let forgeRenderer,forgeScene,forgeCam,forgeGroup,forgeFrame=0,forgeStart=0;
 let atmosphereFrame=0;
 function stopForge(){if(forgeFrame)cancelAnimationFrame(forgeFrame);if(atmosphereFrame)cancelAnimationFrame(atmosphereFrame);forgeFrame=atmosphereFrame=0}
 function atmosphere(){
  const canvas=shutter.querySelector('.reveal-atmosphere'),ctx=canvas.getContext('2d');if(!ctx)return;
  const r=canvas.getBoundingClientRect(),w=r.width,h=r.height,dpr=Math.min(devicePixelRatio||1,2.5,Math.sqrt(6000000/(w*h)));if(!w||!h)return;
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  const x=w/2,y=parseFloat(shutter.style.getPropertyValue('--plate-y'))-Math.min(w*.06,30),clock=performance.now(),size=Math.min(w,600),rand=(i)=>{const a=Math.sin(i*67.7+17.1)*43857.66;return a-Math.floor(a)};
  const particles=Array.from({length:218},(_,i)=>({a:rand(i*7)*Math.PI*2,v:.22+rand(i*7+1)*1.48,l:8+rand(i*7+2)*32,sz:.8+rand(i*7+3)*2.8,c:i%5===0?'120,173,255':i%3===0?'252,235,180':'252,179,73',spin:(rand(i*7+4)-.5)*3,delay:rand(i*7+5)*.22}));
  function render(now){
   const t=(now-clock)/1000;ctx.clearRect(0,0,w,h);
   const p=Math.max(0,t-.65),burst=Math.max(0,1-p/1.7),charge=Math.min(1,t/.65),strength=p>0?Math.exp(-p*2.7):charge*.52;
   ctx.globalCompositeOperation='screen';
   const g=ctx.createRadialGradient(x,y,0,x,y,size*.8);g.addColorStop(0,'rgba(255,230,161,'+(.72*strength)+')');g.addColorStop(.21,'rgba(220,147,51,'+(.48*strength)+')');g.addColorStop(.53,'rgba(61,101,176,'+(.37*strength)+')');g.addColorStop(1,'rgba(10,18,40,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
   // Slow optical beams gather, then an expanding shockwave disperses.
   for(let i=0;i<18;i++){const a=i*Math.PI/9+.08*t+rand(i)*.2,alpha=(.12+rand(i+9)*.22)*strength,rad=size*(.6+rand(i+2)*.7);ctx.save();ctx.translate(x,y);ctx.rotate(a);const beam=ctx.createLinearGradient(0,0,rad,0);beam.addColorStop(0,'rgba(255,232,174,'+alpha+')');beam.addColorStop(1,'rgba(255,232,174,0)');ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(rad,-rad*.032);ctx.lineTo(rad,rad*.032);ctx.closePath();ctx.fill();ctx.restore()}
   for(let i=0;i<3;i++){const q=Math.max(0,p-i*.17),r0=size*(.025+1.05*(1-Math.exp(-q*2.3)));if(q<=0)continue;ctx.strokeStyle='rgba(255,220,139,'+(Math.exp(-q*3.1)*.66)+')';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,y,r0,r0*.87,0,0,Math.PI*2);ctx.stroke()}
   for(const a of particles){const q=p-a.delay;if(q<=0){const r0=size*(.85-charge*.76)*a.v;const xx=x+Math.cos(a.a)*r0,yy=y+Math.sin(a.a)*r0*.84;ctx.strokeStyle='rgba('+a.c+','+(.32*charge)+')';ctx.lineWidth=a.sz*.55;ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+Math.cos(a.a)*a.l,yy+Math.sin(a.a)*a.l);ctx.stroke();continue}
    const vel=size*a.v*.83,rr=vel*(1-Math.exp(-q*1.65)),ang=a.a+a.spin*q*.13,xx=x+Math.cos(ang)*rr,yy=y+Math.sin(ang)*rr*.87+q*q*18;const alpha=Math.max(0,1-q/1.75)*(.5+a.sz*.15);ctx.strokeStyle='rgba('+a.c+','+alpha+')';ctx.lineWidth=a.sz*.75;ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx-Math.cos(ang)*a.l*(1-q*.26),yy-Math.sin(ang)*a.l*(1-q*.26));ctx.stroke();if(a.sz>2.6){ctx.save();ctx.translate(xx,yy);ctx.rotate(ang+q*2);ctx.fillStyle='rgba('+a.c+','+alpha+')';ctx.beginPath();ctx.moveTo(-2,-5);ctx.lineTo(3,-1);ctx.lineTo(1,5);ctx.lineTo(-2,1);ctx.closePath();ctx.fill();ctx.restore()}}
   ctx.globalCompositeOperation='source-over';if(t<2.8)atmosphereFrame=requestAnimationFrame(render)
  }atmosphereFrame=requestAnimationFrame(render)
 }
 function forge(){
  const target=shutter.querySelector('.fusion-webgl');
  try{
   if(!forgeRenderer){
    forgeRenderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});forgeRenderer.setClearColor(0,0);forgeRenderer.outputColorSpace=THREE.SRGBColorSpace;forgeRenderer.toneMapping=THREE.ACESFilmicToneMapping;forgeRenderer.toneMappingExposure=1.18;target.append(forgeRenderer.domElement);
    forgeScene=new THREE.Scene();try{forgeScene.environment=makeStudioEnvironment(forgeRenderer).texture}catch{}forgeCam=new THREE.OrthographicCamera(-1.6,1.6,2.1,-2.1,.1,100);forgeCam.position.set(0,0,8);
    forgeScene.add(new THREE.AmbientLight(0xffdfae,2.2));
    for(const [color,power,x,y,z] of [[0xffe6a3,5,-3,4,7],[0x9ac4ff,3.8,4,-2,4],[0xffb95c,3,-2,-3,3]]){const l=new THREE.DirectionalLight(color,power);l.position.set(x,y,z);forgeScene.add(l)}
    const mat=new THREE.MeshStandardMaterial({color:0xd9aa64,metalness:.74,roughness:.20,envMapIntensity:1.6,flatShading:false});
    forgeGroup=new THREE.Group();forgeScene.add(forgeGroup);
    const mark=new THREE.Mesh(createQGeometry(),mat);forgeGroup.add(mark);
    forgeRenderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(forgeFrame)cancelAnimationFrame(forgeFrame);shutter.classList.remove('has-forge')});
   }
   shutter.classList.add('forge-preparing');const size=target.getBoundingClientRect();const w=size.width,h=size.height;if(!w||!h)throw Error('empty forge');
   forgeRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2.5));forgeRenderer.setSize(w,h,false);const aspect=w/h;forgeCam.left=-1.55*aspect;forgeCam.right=1.55*aspect;forgeCam.top=1.55;forgeCam.bottom=-1.55;forgeCam.updateProjectionMatrix();forgeStart=performance.now();
   function render(t){const u=Math.max(0,Math.min(1,(t-forgeStart-130)/850)),ease=1-(1-u)**3;forgeGroup.rotation.set((1-ease)*.48,(1-ease)*-2.7,(1-ease)*-.29);forgeGroup.scale.setScalar(Math.max(.001,.08+.92*ease));try{if(forgeRenderer.getContext().isContextLost())throw Error('context lost');forgeRenderer.render(forgeScene,forgeCam);if(u>=.50)shutter.classList.add('has-forge');if(u<1)forgeFrame=requestAnimationFrame(render)}catch{shutter.classList.remove('has-forge','forge-preparing')}}
   forgeFrame=requestAnimationFrame(render)
  }catch(e){shutter.classList.remove('has-forge','forge-preparing')}
 }
 function play(commit){
  if(finaleRunning)return;
  stopTimers();finaleRunning=true;const y=window.scrollY, old=zone.getBoundingClientRect(), offset=Math.max(0,-old.top), viewH=Math.max(160,innerHeight-Math.max(0,old.top));
  zone.style.minHeight=old.height+'px';zone.classList.add('in-transition');
  shutter.style.setProperty('--plate-y',Math.max(104,offset+viewH*.46)+'px');
  shutter.style.height=Math.max(old.height,offset+viewH+20)+'px';shutter.hidden=false;shutter.className='is-closing';
  const keep=()=>{if(Math.abs(window.scrollY-y)>1)window.scrollTo({top:y,behavior:'instant'})};
  let swapped=false;
  function swap(){
   if(swapped)return;
   swapped=true;
   // This is the only structural change and happens behind the closed plate.
   commit();actual.inert=true;
   const result=document.querySelector('#compass-result'), step=document.querySelector('#compass-steps');
   const delta=Math.max(0,offset-(result.getBoundingClientRect().top-zone.getBoundingClientRect().top));
   if(delta>100){
    dossier.hidden=false;dossier.style.minHeight=Math.max(100,delta-5)+'px';
    const title=document.createElement('header');title.innerHTML='<span>QISONA / ПАСПОРТ ПРОЕКТА</span><strong>Шесть решений. Одна система.</strong>';
    const list=document.createElement('div');list.className='dossier-list';
    ['Дизайн','Код','Автоматизация','Интерфейс','Данные','Проверка'].forEach((name,i)=>{const row=document.createElement('div');const val=profile?.percent[i]??0;row.innerHTML='<span>'+name+'</span><i><em style="width:'+val+'%"></em></i><b>'+val+'%</b>';list.append(row)});
    dossier.replaceChildren(title,list);
   }
   keep();requestAnimationFrame(keep);
  }
  function finish(){stopForge();shutter.hidden=true;shutter.className='';zone.classList.remove('in-transition');zone.style.removeProperty('min-height');actual.inert=false;finaleRunning=false;keep()}
  if(reduce.matches){try{swap()}finally{finish()}return}
  try{atmosphere()}catch(e){console.warn('QISONA: CSS reveal active',e)}
  later(()=>{shutter.classList.remove('is-closing');shutter.classList.add('is-sealed');try{swap()}catch(e){console.error('QISONA: result',e)}finally{forge()}},520);
  later(()=>{shutter.classList.remove('is-sealed');shutter.classList.add('is-opening')},2380);
  later(()=>{try{swap()}finally{finish()}},3160);
 }
 window.QisonaFinale={play,reset};
 window.addEventListener('qisona:profile',e=>apply(e.detail));window.addEventListener('qisona:view',e=>{if(!e.detail.assembled){resize();schedule()}});
 try{init()}catch(e){assembly.classList.remove('is-webgl');console.info('QISONA: crisp vector assembly active')}
 if(window.QisonaMotionProfile)apply(window.QisonaMotionProfile);
 if('IntersectionObserver' in window)new IntersectionObserver(items=>{visible=items.some(i=>i.isIntersecting);if(visible){resize();schedule()}},{rootMargin:'80px'}).observe(assembly)
}
