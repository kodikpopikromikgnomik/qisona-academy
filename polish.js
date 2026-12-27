(()=>{
 const $=s=>document.querySelector(s),reduce=()=>document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const scroll=el=>el.scrollIntoView({block:'start',behavior:reduce()?'instant':'smooth'});
 function fade(el,dy=8,delay=0){
 if(reduce())return;
 el.getAnimations().filter(x=>x.id==='soft').forEach(x=>x.cancel());
 el.animate([{opacity:.18,transform:'translateY('+dy+'px)'},{opacity:1,transform:'translateY(0)'}],{id:'soft',duration:390,delay,easing:'cubic-bezier(.2,.72,.24,1)',fill:'backwards'})
 }
 window.easeNote=el=>fade(el,3);
 const q=$('#compass-q'),opts=$('#compass-options'),form=$('.compass-form');
 let width=0;
 function reserve(){
 if(!q.offsetWidth||!opts.firstElementChild||!window.quizData)return;
 width=q.offsetWidth;
 const sample=document.createElement('div');
 sample.style.cssText='position:absolute;top:0;left:0;visibility:hidden;pointer-events:none;contain:layout;width:'+width+'px';
 sample.className='measure-quiz';sample.inert=true;form.append(sample);
 for(const item of window.quizData){
 const h=document.createElement('h3');h.textContent=item.q;sample.append(h);
 const choices=document.createElement('div');choices.className='compass-options';
 item.a.forEach(([label])=>{let b=opts.firstElementChild.cloneNode(true);b.removeAttribute('aria-pressed');b.lastElementChild.textContent=label;choices.append(b)});
 sample.append(choices)
 }
 function max(sel){return Math.max(...Array.from(sample.querySelectorAll(sel),x=>Math.ceil(x.getBoundingClientRect().height)+1))}
 q.style.minHeight=max('h3')+'px';
 for(let i=1;i<=4;i++)opts.style.setProperty('--row'+i,max('button:nth-child('+i+')')+'px');
 sample.remove()
 }
 document.fonts.ready.then(reserve);
 new ResizeObserver(()=>{if(q.offsetWidth&&q.offsetWidth!==width)reserve()}).observe(q);
 window.quizTransition=(dir,force)=>{
 if(!width||q.offsetWidth!==width)reserve();
 fade(q,dir*5);[...opts.children].forEach((el,i)=>fade(el,0,i*20));
 const y=q.getBoundingClientRect().top;
 if(force||y<-10||y>innerHeight*.45)q.scrollIntoView({block:'start',behavior:'instant'})
 };
 window.openDemo=()=>{
 let panel=$('#compass-result'),app=$('#demo-app');
 scroll(panel);fade(panel,12);fade(app,14,100)
 };
})();
