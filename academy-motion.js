import * as THREE from './three/three.module.min.js';
import {createQGeometry,qMarkSvg} from './q-mark.js';
import {makeStudioEnvironment,buildMark,buildStudyModel,makeProcess,studioMarkSVG,studioStudySVG,buildSignalEngine,signalEngineSVG} from './studio-models.js?v=2';
import {makeKineticType} from './kinetic-type.js?v=2';
import {RoundedBoxGeometry} from './three/RoundedBoxGeometry.js';
const $=s=>document.querySelector(s), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const ink='#101a2d', gold='#e5bc76', citron='#ddf54b', steel='#a7bacb', blue='#86aafb';
const stages=[];
const colors=[gold,'#8bd3c2','#99aff6','#c7a8ef','#85c6f7','#e8af8b','#b8d5a3','#e5bc76'];
const makeSVG=(kind,idx=0,active=false)=>{
 const c=colors[idx%8],uid='svg-'+kind+'-'+idx,gem=`<g transform="translate(0 -7)"><g class="q-float">${qMarkSvg(uid+"m",{scale:51,depth:5})}</g></g>`;
 let content='';
 if(kind==='hero')content=signalEngineSVG(uid+'engine');
 else if(kind==='badge'||kind==='footer')content=studioMarkSVG(uid+'studio',false);
 else if(kind==='method')content=`<g transform="translate(190 84)"><path d="M-115 0H115" stroke="#8293a8"/><path d="M-115 0H115" stroke="#e5bc76" stroke-dasharray="4 9"/>${[-100,0,100].map((x,i)=>`<g transform="translate(${x} 0)"><path d="M0 -27 36 -9 36 23 0 39 -36 23 -36 -9Z" stroke="#9faeae" fill="#263951"/><path d="M0 -27 36 -9 0 10 -36 -9Z" fill="${i===2?gold:'#728da6'}"/><path d="M-36 -9 0 10 0 39 -36 23Z" fill="#1b2b40"/><path d="M36 -9 0 10 0 39 36 23Z" fill="#384e68"/><text x="0" y="1" text-anchor="middle" fill="#101a2d" font-size="12" font-weight="700">${['01','02','03'][i]}</text></g>`).join('')}</g>`;
 else if(kind==='lab')content=`<g transform="translate(190 84)"><path d="M-98 0H98" stroke="#7186a4" stroke-width="2"/><path d="M-98 0h196" stroke="${active?gold:citron}" stroke-dasharray="2 13"/>${[-95,0,95].map((x,i)=>`<g transform="translate(${x} 0)"><path d="M0 -28 40 -7 0 14 -40 -7Z" fill="${active&&i===2?gold:'#7b94ae'}"/><path d="M-40 -7 0 14 0 37 -40 16Z" fill="#22364d"/><path d="M40 -7 0 14 0 37 40 16Z" fill="#354a62"/><text x="0" y="-2" text-anchor="middle" fill="#101a2d" font-size="15" font-weight="700">${i===0?'3':i===1?'×':active?'✓':'?'}</text></g>`).join('')}</g>`;
 else {content=studioStudySVG(uid+'product',idx%8);
 }
 return `<svg class="motion-fallback" viewBox="${kind==='hero'?'0 -64 380 300':'0 0 380 175'}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><linearGradient id="${uid}m" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff3cd"/><stop offset=".35" stop-color="#ad8046"/><stop offset=".65" stop-color="#edc989"/><stop offset="1" stop-color="#f8e6b5"/></linearGradient></defs>${content}</svg>`
}
function mount(parent,kind,position='beforeend',board=false){
 if(!parent)return null;const el=document.createElement('div');el.className='motion-stage stage-'+kind;el.setAttribute('aria-hidden','true');if(!board&&kind!=='headline')el.innerHTML=makeSVG(kind);const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');el.append(canvas);parent.insertAdjacentElement(position,el);const stage={el,canvas,kind,board,idx:0,active:false,visible:false,dirty:true,start:performance.now(),scene:null,view:null};stages.push(stage);return stage;
}
const practice=$('.first-practice');let heroStage,heroStatus,heroTurn,heroTimer;
if(practice){
 const portal=practice.closest('.portal'),wrap=document.createElement('div');wrap.className='hero-lab';practice.before(wrap);wrap.append(practice);heroStage=mount(wrap,'hero','afterbegin');
 heroStage.pointer={x:0,y:0};heroStage.target={x:0,y:0};heroStage.activation=0;
 const rail=document.createElement('div');rail.className='engine-rail';rail.innerHTML='<span class="engine-state"><i></i><b>СИСТЕМА В ОЖИДАНИИ</b></span><button type="button" class="engine-rotate" aria-label="Изменить ракурс 3D-модели">Повернуть <span aria-hidden="true">↻</span></button>';
 heroStage.el.after(rail);heroStatus=rail.querySelector('b');heroTurn=rail.querySelector('button');
 heroStage.el.classList.add('engine-surface');heroStage.el.setAttribute('aria-hidden','true');
 const surface=heroStage.el;
 surface.addEventListener('pointermove',ev=>{if(ev.pointerType==='touch'||reduced.matches)return;const r=surface.getBoundingClientRect();heroStage.target={x:(ev.clientX-r.left)/r.width*2-1,y:(ev.clientY-r.top)/r.height*2-1};});
 surface.addEventListener('pointerleave',()=>{heroStage.target={x:0,y:0}});
 heroTurn.onclick=()=>{heroStage.target.x=heroStage.target.x>.2?-.72:.72;surface.classList.toggle('is-turned');};
 const note=document.createElement('p');note.className='stage-note';note.textContent='FIRST BUILD / SIGNAL CORE';practice.before(note);
 portal.classList.add('engine-hero');
}
function chargeHero(){
 if(!heroStage)return;
 heroStage.activation=performance.now();heroStage.dirty=true;heroStage.el.classList.remove('is-boosting');void heroStage.el.offsetWidth;heroStage.el.classList.add('is-boosting');heroStage.el.classList.add('is-powered');
 heroStage.el.closest('.portal')?.classList.add('engine-powered');
 if(heroStatus)heroStatus.textContent='СИГНАЛ ПРИНЯТ · 4 500 ₽';
 clearTimeout(heroTimer);heroTimer=setTimeout(()=>heroStage.el.classList.remove('is-boosting'),2200);schedule();
}

const headline=mount($('.kinetic-headline'),'headline');
let board=$('#mission-board'),mission;
if(board){const frame=document.createElement('div');frame.className='motion-board-frame';board.before(frame);frame.append(board);mission=mount(frame,'mission','beforeend',true)}
const outcome=mount($('.outcome-info'),'outcome','afterbegin'), lab=mount($('.labcopy'),'lab'), course=mount($('#detail > div:first-child'),'course'), method=mount($('#method .flow'),'method','beforebegin');
// Move the process illustration to the method section rather than into the first card.
if(method)method.el.classList.add('stage-method');
const badge=mount($('#badge'),'badge'),footer=mount($('.footer > div:first-child'),'footer','afterbegin');
function setState(st,index=st?.idx||0,active=st?.active||false){if(!st)return;st.idx=index;st.active=active;if(!st.board){const old=st.el.querySelector('.motion-fallback');if(old)old.outerHTML=makeSVG(st.kind,index,active)}st.el.classList.remove('is-live');requestAnimationFrame(()=>requestAnimationFrame(()=>st.el.classList.add('is-live')));st.dirty=true;st.start=performance.now();schedule()}
const watch=(selector,fn,opts={childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-pressed']})=>{const el=$(selector);if(el)new MutationObserver(fn).observe(el,opts)};
watch('#outcome-tabs',()=>setState(outcome,[...document.querySelectorAll('#outcome-tabs button')].findIndex(x=>x.getAttribute('aria-pressed')==='true')>=0?[...document.querySelectorAll('#outcome-tabs button')].findIndex(x=>x.getAttribute('aria-pressed')==='true'):0),{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
watch('#detailtitle',()=>{const title=$('#detailtitle').textContent;const names=['AI-разработка','Python и автоматизация','JavaScript и веб','AI-агенты и n8n','Telegram Mini Apps','UI/UX и Figma','Excel, SQL и Python','Тестирование и аудит AI-кода'];setState(course,Math.max(0,names.indexOf(title)))},{childList:true,subtree:true});
watch('#lab',()=>setState(lab,0,$('#lab').classList.contains('solved')),{attributes:true,attributeFilter:['class']});
watch('#badge',()=>setState(badge,0,$('#badge').classList.contains('active')),{attributes:true,attributeFilter:['class']});
if(mission)watch('#mission-board',()=>{mission.dirty=true;mission.start=performance.now();mission.el.parentElement.classList.toggle('mission-powered',board.classList.contains('win'));schedule()});
$('#practice-run')?.addEventListener('click',chargeHero);
let renderer,environment,frame=0,lastPaint=0,disposed=false;
const mat=(color,metalness=.35,roughness=.38)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
const metal=mat(0xe5bc76,.55,.24),silver=mat(0xa7bacb,.45,.32),dark=mat(0x263953,.3,.43);
const boxGeo=new RoundedBoxGeometry(1,1,1,2,.045);
function box(w,h,d,x,y,z,m=dark){const o=new THREE.Mesh(boxGeo,m);o.scale.set(w,h,d);o.position.set(x,y,z);return o}
function emblem(){
 const group=new THREE.Group();
 group.add(new THREE.Mesh(createQGeometry(),metal));
 return group;
}
function makeScene(st){
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,.1,100),g=new THREE.Group();scene.add(g);cam.position.set(0,0,9);
 scene.environment=environment?.texture||null;scene.add(new THREE.AmbientLight(0xbfd3fb,1.2));for(const [co,p,x,y,z] of [[0xffdf9a,4,-3,5,7],[0x9bc7ff,3,4,-2,5],[0xffb95d,1.3,-4,-1,1]]){const l=new THREE.DirectionalLight(co,p);l.position.set(x,y,z);scene.add(l)}
 st.scene=scene;st.cam=cam;st.group=g;st.view=null;st.builtIndex=-1;
 if(st.kind==='headline'){const tc=new THREE.OrthographicCamera(-1,1,1,-1,.1,1000);tc.position.set(0,0,500);st.cam=tc;st.kinetic=makeKineticType(g);return;}
 if(st.board){
  st.tiles=[];const mcam=new THREE.OrthographicCamera(-4,4,3.55,-3.55,.1,50);mcam.position.set(0,-3.8,13);mcam.lookAt(0,0,0);st.cam=mcam;
  for(let i=0;i<30;i++){const tile=box(.94,.94,.13,i%6-2.5,2-Math.floor(i/6),0,dark.clone());g.add(tile);const block=box(.8,.8,.42,tile.position.x,tile.position.y,.27,silver);const key=new THREE.Mesh(new THREE.OctahedronGeometry(.22),metal);key.position.set(tile.position.x,tile.position.y,.39);const portal=new THREE.Mesh(new THREE.TorusGeometry(.31,.057,10,40),metal);portal.position.set(tile.position.x,tile.position.y,.2);g.add(block,key,portal);const trace=new THREE.Mesh(new THREE.RingGeometry(.34,.38,24),new THREE.MeshBasicMaterial({color:0xd4ec54,transparent:true,opacity:.8,side:THREE.DoubleSide}));trace.position.set(tile.position.x,tile.position.y,.095);trace.visible=false;g.add(trace);st.tiles.push({tile,block,key,portal,trace})}
  st.bot=new THREE.Group();st.bot.add(box(.6,.52,.24,0,0,0,silver),box(.43,.36,.15,0,0,.17,dark),box(.27,.12,.034,0,.10,.26,mat(0xd4ec54,.2,.26)));for(const x of [-.35,.35]){st.bot.add(box(.12,.48,.12,x,0,-.015,metal),box(.10,.29,.035,x,0,.055,mat(0xd4ec54,.3,.28)))}g.add(st.bot);
  st.botGoal=new THREE.Vector3();return
 }
 const model=new THREE.Group();g.add(model);st.model=model;
 if(st.kind==='hero'){st.engine=buildSignalEngine(model);}
 else if(st.kind==='badge'||st.kind==='footer'){const mark=buildMark(model,false);st.halo=mark.orbit;st.glyph=mark.glyph}
 else if(st.kind==='method'||st.kind==='lab'){st.nodes=makeProcess(model,st.active,st.kind==='lab')}
 else buildCourse(st);
}
function clearGroup(g){const mats=new Set();for(const x of [...g.children]){x.traverse(o=>{if(o.isMesh&&o.material?.userData?.owned)mats.add(o.material)});g.remove(x)}mats.forEach(m=>m.dispose())}
function buildCourse(st){clearGroup(st.model);st.product=buildStudyModel(st.model,st.idx%8);st.builtIndex=st.idx;}

function updateBoard(st,t){
 const cells=[...board.querySelectorAll('.mtile')];let bot=null;
 for(let i=0;i<st.tiles.length;i++){let {tile,block,key,portal,trace}=st.tiles[i],el=cells[i];if(!el)continue;const cl=el.classList;tile.material.color.setHex(cl.contains('trail')?0x597154:cl.contains('start')?0x496477:0x263954);block.visible=cl.contains('block');key.visible=cl.contains('checkpoint')&&!cl.contains('collected');portal.visible=cl.contains('goal');portal.material=board.classList.contains('win')?metal:silver;portal.rotation.z=t*.0009;trace.visible=cl.contains('trail');trace.scale.setScalar(.85+Math.sin(t*.004+i*.6)*.12);key.rotation.y=t*.002;key.rotation.z=.42;if(el.querySelector('.robot'))bot=tile.position}
 if(bot){st.botGoal.set(bot.x,bot.y,.33+(!reduced.matches?Math.sin(t*.004)*.025:0));if(reduced.matches||!st.hadBot)st.bot.position.copy(st.botGoal);else st.bot.position.lerp(st.botGoal,.35);st.hadBot=true}
}
function schedule(){if(!renderer||disposed||frame||document.hidden)return;frame=requestAnimationFrame(draw)}
function draw(t){frame=0;if(!renderer||disposed||document.hidden)return;let again=false;if(t-lastPaint<29){schedule();return}lastPaint=t;
 for(const st of stages){if(!st.visible)continue;const elapsed=t-st.start;const idle=(st.kind==='hero'||st.board||st.kind==='outcome'||st.kind==='course')&&!reduced.matches;if(!idle&&!st.dirty&&elapsed>2100)continue;const r=st.el.getBoundingClientRect();if(r.width<2||r.height<2)continue;
 try{if(!st.scene)makeScene(st);if(st.kind==='headline'){const h=st.el.parentElement;const hr=h.getBoundingClientRect();const words=[...h.querySelectorAll('.hero-word')].map(e=>{const a=e.getBoundingClientRect();return {x:a.left-hr.left,y:a.top-hr.top,width:a.width,height:a.height,fontSize:parseFloat(getComputedStyle(e).fontSize)}});st.kinetic.layout(r.width,r.height,words,reduced.matches?1:window.qisonaDirectorState?.typeDepth??1);}else if(st.board){updateBoard(st,t)}else{
 if((st.kind==='outcome'||st.kind==='course')&&st.builtIndex!==st.idx)buildCourse(st);
 const p=reduced.matches?1:Math.min(1,Math.max(0,elapsed)/900),e=1-(1-p)**3;
 const drift=idle?Math.sin(elapsed*.00105):0;st.model.rotation.set(.16+(1-e)*.40,-.22+(1-e)*.77+drift*.22,-.03);st.model.position.y=(1-e)*-.15+drift*.08;st.model.scale.setScalar(.78+.22*e);
 if(st.rail)st.rail.rotation.z=e*.25;
 if(st.engine){st.model.rotation.set(0,0,0); st.model.scale.setScalar(1);const t0=reduced.matches?0:t/1000;const hit=st.activation?Math.min(1,(t-st.activation)/1750):0;st.pointer.x+=(st.target.x-st.pointer.x)*.09;st.pointer.y+=(st.target.y-st.pointer.y)*.09;st.engine.update(t0,reduced.matches?(st.activation?1:0):hit,reduced.matches?{x:0,y:0}:st.pointer)}
 if(st.halo)st.halo.rotation.z=.6+e*.6+(idle?elapsed*.00024:0);if(st.glyph)st.glyph.rotation.y=idle?drift*.10:0;
 if(st.nodes)st.nodes.forEach((nd,i)=>{nd.rotation.y=(1-e)*.6;nd.position.z=st.active&&i===2?.2:0})
 }
 const dpr=Math.min(devicePixelRatio||1,2.5,Math.sqrt((st.kind==='headline'?2600000:1800000)/(r.width*r.height)));const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(st.canvas.width!==w||st.canvas.height!==h){st.canvas.width=w;st.canvas.height=h}
 if(st.kind==='headline'){st.cam.left=-r.width/2;st.cam.right=r.width/2;st.cam.top=r.height/2;st.cam.bottom=-r.height/2;}else if(st.board){const a=w/h;st.cam.left=-3.65;st.cam.right=3.65;st.cam.top=3.65/a;st.cam.bottom=-3.65/a;}else{st.cam.aspect=w/h;st.cam.position.z=st.kind==='hero'?7.8:st.kind==='badge'?10.5:9.1;if(st.cam.aspect<1.6)st.cam.position.z*=st.kind==='hero'?1.06:1.24}
 st.cam.updateProjectionMatrix();renderer.setSize(w,h,false);renderer.render(st.scene,st.cam);const ctx=st.canvas.getContext('2d');ctx.clearRect(0,0,w,h);ctx.drawImage(renderer.domElement,0,0,w,h);st.el.classList.add('is-rendered');st.dirty=false;if(idle||(!reduced.matches&&elapsed<2100))again=true;}catch(e){st.el.classList.remove('is-rendered');st.dirty=false;console.warn('QISONA: vector fallback',e)}
 }if(again)schedule()
}
function start(){try{
 renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;try{environment=makeStudioEnvironment(renderer)}catch{}
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();disposed=true;for(const st of stages)st.el.classList.remove('is-rendered')});
 renderer.domElement.addEventListener('webglcontextrestored',()=>{disposed=false;stages.forEach(st=>st.dirty=true);schedule()});
 }catch{renderer=null}
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){const st=stages.find(x=>x.el===entry.target);if(!st)continue;st.visible=entry.isIntersecting;if(st.visible){st.start=performance.now();st.dirty=true;st.el.classList.add('is-live')}else st.el.classList.remove('is-live')}schedule()},{rootMargin:'30px'});
 for(const st of stages)observer.observe(st.el);
 if(renderer){const ro=new ResizeObserver(entries=>{for(const en of entries){const st=stages.find(x=>x.el===en.target);if(st)st.dirty=true}schedule()});stages.forEach(st=>ro.observe(st.el));document.addEventListener('visibilitychange',()=>{if(!document.hidden){stages.forEach(st=>st.dirty=true);schedule()}})}
}
start();
