// GSAP directs composition; Anime.js performs response beats. Lenis only smooths wheel input.
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const gsap=window.gsap, anim=window.anime, ScrollTrigger=window.ScrollTrigger, Lenis=window.Lenis;
const quiet=matchMedia('(prefers-reduced-motion: reduce)'), desk=matchMedia('(pointer:fine) and (hover:hover)');
const state=window.qisonaDirectorState={typeDepth:1,velocity:0};
const hero=$('.engine-hero'), heading=$('.kinetic-headline');
let lenis, tick, running=false;
function scrollEngine(){
 if(lenis){lenis.destroy();if(tick&&gsap)gsap.ticker.remove(tick);lenis=null;tick=null}
 if(!gsap||!Lenis||quiet.matches||!desk.matches)return;
 lenis=new Lenis({duration:.8,lerp:.09,smoothWheel:true,syncTouch:false,anchors:false,prevent:node=>node instanceof Element&&!!node.closest('input,textarea,select,.compass-form,.personal-build')});
 lenis.on('scroll',({velocity})=>{state.velocity=velocity;ScrollTrigger?.update()});tick=t=>lenis?.raf(t*1000);gsap.ticker.add(tick);
}
quiet.addEventListener('change',scrollEngine);desk.addEventListener('change',scrollEngine);
const meter=document.createElement('span');meter.className='director-meter';meter.setAttribute('aria-hidden','true');meter.innerHTML='<i></i>';const header=$('header');if(header){if(getComputedStyle(header).position==='static')header.style.position='relative';header.append(meter)}
let meterRaf=0;function updateMeter(){if(meterRaf)return;meterRaf=requestAnimationFrame(()=>{meterRaf=0;const max=document.documentElement.scrollHeight-innerHeight;meter.firstChild.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`})}addEventListener('scroll',updateMeter,{passive:true});addEventListener('resize',updateMeter);updateMeter();
const rail=$('.engine-rail');let leds=[];if(rail){const ledger=document.createElement('span');ledger.className='signal-pulse-ledger';ledger.setAttribute('aria-hidden','true');ledger.innerHTML='<span></span>'.repeat(6);rail.append(ledger);leds=[...ledger.children]}
if(gsap){
 if(ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
 scrollEngine();
 if(!quiet.matches){
  state.typeDepth=0;const t=gsap.timeline({defaults:{ease:'power3.out'},onComplete:()=>{state.typeDepth=1}});
  if(hero&&heading){t.from(heading,{clipPath:'inset(0 100% -12% 0)',duration:.85,clearProps:'clipPath'},.12).to(state,{typeDepth:1,duration:1.1},.05).from('.portal-copy .portal-kicker',{opacity:0,y:9,duration:.5,clearProps:'opacity,transform'},0).from('.portal-copy .lead',{opacity:0,y:14,duration:.6,clearProps:'opacity,transform'},.35).from('.portal-copy .hero-actions',{opacity:0,y:13,duration:.65,clearProps:'opacity,transform'},.45).from('.engine-surface',{opacity:0,scale:.92,transformOrigin:'50% 55%',duration:.9,clearProps:'opacity,transform'},.02).from('.engine-rail,.first-practice',{opacity:0,y:12,duration:.7,stagger:.07,clearProps:'opacity,transform'},.35)}
  if(ScrollTrigger){
   if(hero&&matchMedia('(min-width:681px)').matches)gsap.to(hero.querySelector('.engine-surface'),{y:32,scale:.98,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.6}});
   // Only noninteractive section headlines move; the test and its viewport stay still.
   const headers=$$('.mission-heading,.compass-heading,.outcomes-heading,.labcopy h2,.shead,.method .section-title,.member h2,.footer h2');
   headers.forEach(el=>{gsap.from(el,{opacity:.32,y:25,duration:.85,ease:'power3.out',clearProps:'opacity,transform',scrollTrigger:{trigger:el,start:'top 92%',once:true}})});
   const panels=$$('.method .flow article');if(panels.length)gsap.from(panels,{opacity:.4,y:18,stagger:.13,duration:.65,clearProps:'opacity,transform',scrollTrigger:{trigger:panels[0],start:'top 95%',once:true}});
  }
 }
}
if(anim){
 const action=$('#practice-run');action?.addEventListener('click',()=>{if(quiet.matches)return;
  anim.remove(leds);anim({targets:leds,scaleY:[.65,2.1,1.05],opacity:[.5,1,.85],delay:anim.stagger(62),duration:800,easing:'easeOutExpo'});
  const val=$('#practice-total');if(val){anim.remove(val);anim({targets:val,scale:[.85,1.10,1],duration:780,easing:'easeOutElastic(1,.65)'})}
  if(gsap){gsap.to(document.documentElement,{ '--signal-charge':1,duration:.3,overwrite:true});gsap.to(document.documentElement,{'--signal-charge':0,duration:1.3,delay:.35,overwrite:false})}
 });
 let prev=window.QisonaMotionProfile?.contrib?.length||0;let last='';const meters=new WeakMap();
 addEventListener('qisona:profile',e=>{const p=e.detail;if(!p)return;const sig=p.contrib.map(a=>a.text).join('|');if(sig===last)return;last=sig;const step=p.contrib.length;if(quiet.matches||!step){prev=step;return;}
  const values=$$('.module-weight'),status=$('#build-feedback-step');const current=p.percent;
  values.forEach((v,i)=>{const a={n:parseInt(v.dataset.directorValue||'0',10)||0};meters.get(v)?.pause();meters.set(v,anim({targets:a,n:current[i],round:1,duration:560+i*30,easing:'easeOutQuart',update:()=>{v.textContent=a.n+'%';v.dataset.directorValue=a.n}}));});
  if(status){anim.remove(status);anim({targets:status,scale:[.88,1.18,1],duration:600,easing:'easeOutCubic'});}
  const selected=$('#compass-options [aria-pressed="true"]');if(selected){anim.remove(selected);anim({targets:selected,filter:['brightness(1)','brightness(1.13)','brightness(1)'],duration:600,easing:'easeOutQuad'})}
  prev=step;
 });
 const shutter=$('#project-shutter');if(shutter){const beam=document.createElement('div');beam.className='director-reveal-layer';beam.setAttribute('aria-hidden','true');shutter.append(beam);const result=$('.reveal-type');const strip=document.createElement('span');strip.className='director-result-strip';strip.setAttribute('aria-hidden','true');strip.innerHTML='<b></b>'.repeat(6);result?.append(strip);
  let sealed=false;new MutationObserver(()=>{const active=shutter.classList.contains('is-sealed');if(active&&!sealed&&!quiet.matches){beam.classList.add('is-active');beam.style.opacity='1';anim({targets:strip.children,scaleX:[0,1],opacity:[.25,1],delay:anim.stagger(95,{start:360}),duration:450,easing:'easeOutExpo'});if(gsap)gsap.fromTo(strip,{y:10,opacity:0},{y:0,opacity:1,duration:.65,delay:.55,ease:'power2.out',overwrite:true});}if(!active){beam.style.opacity='0';beam.classList.remove('is-active')}sealed=active;}).observe(shutter,{attributes:true,attributeFilter:['class']});
 }
}
// Give the stage a slightly different lighting angle while keeping pointer controls native.
if(hero&&!quiet.matches){let pending=0;hero.addEventListener('pointermove',ev=>{if(ev.pointerType==='touch'||quiet.matches)return;const r=hero.getBoundingClientRect();const x=(ev.clientX-r.left)/r.width*2-1,y=(ev.clientY-r.top)/r.height*2-1;if(!pending)pending=requestAnimationFrame(()=>{pending=0;document.documentElement.style.setProperty('--signal-x',x);document.documentElement.style.setProperty('--signal-y',y)})});hero.addEventListener('pointerleave',()=>{document.documentElement.style.setProperty('--signal-x',0);document.documentElement.style.setProperty('--signal-y',0)})}
