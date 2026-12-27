(()=>{
const get=s=>document.querySelector(s),menu=get('#links'),toggle=get('#hamb'),box=get('.model'),pic=box.querySelector('img'),canvas=box.querySelector('canvas:not(#gpu)'),mode=get('#mode'),ctx=canvas.getContext('2d');
function expand(on){toggle.setAttribute('aria-expanded',on);menu.classList.toggle('open',on);toggle.textContent=on?'×':'☰'}
toggle.onclick=()=>expand(!menu.classList.contains('open'));menu.onclick=()=>expand(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const clamp=v=>Math.max(0,Math.min(1,v)),smooth=v=>clamp(v)**2*(3-2*clamp(v));
const progress=document.createElement('div');progress.className='reading';document.body.append(progress);
const motion=document.createElement('button');motion.id='motion';motion.type='button';get('.qcode').before(motion);
let paused=reduce.matches,active=false,manual=false,raf=0,t=0,last=0,px=0,py=0,mx=0,my=0,phase=0;
canvas.hidden=false;canvas.setAttribute('aria-hidden','true');
const ring=(r,i,z)=>[r*Math.cos(i),r*Math.sin(i),z];
const layers=[[-88,33,337,218,0],[-45,17,326,216,1],[-12,35,355,232,0],[33,12,339,209,1],[72,45,358,230,2]];
const mesh=[];
for(const [z,d,R,r,type] of layers){
 const back=z-d/2,front=z+d/2;
 function face(points,mat,a){mesh.push({points,mat,a,z})}
 const n=80;
 for(let j=0;j<n;j++){
 let a=Math.PI*2*j/n,b=a+Math.PI*2/n;
 let lime=type===1||type===2&&j>=42&&j<55;
 for(let depth of [front,back])face([ring(R,a,depth),ring(R,b,depth),ring(r,b,depth),ring(r,a,depth)],lime?'lime':type===2?'metal':'dark',a);
 for(let radius of [R,r])face([ring(radius,a,back),ring(radius,b,back),ring(radius,b,front),ring(radius,a,front)],lime?'edge':'wall',a+(radius===r?Math.PI:0));
 }
 if(type===2){
 const tail=(u,v,h)=>[39+160*u+211*v,106+244*v,h];
 for(let i=0;i<16;i++)for(let j=0;j<8;j++){
 let a=i/16,b=a+1/16,c=j/8,e=c+1/8;
 for(let h of [front+16,back])face([tail(c,a,h),tail(e,a,h),tail(e,b,h),tail(c,b,h)],j===0||j===7?'metal':'lime',1);
 if(j===0)for(let u of [0,1])face([tail(u,a,back),tail(u,b,back),tail(u,b,front+16),tail(u,a,front+16)],'wall',u);
 if(i===0)for(let v of [0,1])face([tail(c,v,back),tail(e,v,back),tail(e,v,front+16),tail(c,v,front+16)],'wall',v);
 }
 }
}
function render(yaw,pitch,spread,spin){
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch),cr=Math.cos(spin),sr=Math.sin(spin);
 const faces=[];
 for(const f of mesh){
 let depth=0;
 let pts=f.points.map(([x,y,z])=>{
 z+=f.z*spread*2.35;
 let X=x*cr-y*sr,Y=y*cr+x*sr,u=X*cy+z*sy,w=z*cy-X*sy,v=Y*cx-w*sx,D=w*cx+Y*sx;
 depth+=D;
 let k=(1-.19*spread)*1500/(1500-D);
 return [427+u*k,427+v*k]});
 faces.push({depth:depth/4,pts,f})
 }
 ctx.clearRect(0,0,900,900);faces.sort((a,b)=>a.depth-b.depth);
 for(let {pts,f} of faces){
 let light=.5+.5*Math.cos(f.a*2+yaw*2+1.6);
 let l=f.mat==='metal'?39+light*50:f.mat==='lime'?45+light*14:f.mat==='edge'?18+light*25:f.mat==='dark'?10+light*18:8+light*28;
 ctx.fillStyle=f.mat==='lime'||f.mat==='edge'?'hsl(76,98%,'+l+'%)':'hsl(205,7%,'+l+'%)';
 ctx.strokeStyle=f.mat==='wall'?'#abbac155':ctx.fillStyle;ctx.lineWidth=1.5;
 ctx.beginPath();for(let [x,y] of pts)ctx.lineTo(x,y);ctx.closePath();ctx.fill();ctx.stroke()
 }
}
const gpu=get('#gpu'),runway=get('.runway'),stage=get('.stage');
let scene,travel=0;
try{scene=createRotor(gpu)}catch(e){console.warn(e)}
gpu.addEventListener('webglcontextlost',()=>{scene=null;gpu.hidden=true});
box.dataset.engine=scene?'webgl':'canvas';
function tick(now){
 raf=0;if(!active)return;
 if(!paused&&now-last<24){wake();return}
 let dt=paused?0:Math.min(50,now-last);last=now;t+=dt*.001;
 let b=runway.getBoundingClientRect(),mobile=innerWidth<=700;
 let raw=mobile?smooth(scrollY/165)*(innerHeight*.63-box.getBoundingClientRect().top)/Math.max(300,innerHeight*.7):(-b.top)/(Math.max(1,b.height-get(".studio").offsetHeight));
 travel=paused?0:travel+(clamp(raw)-travel)*Math.min(1,dt*.014);
 let s=manual?0:travel;
 const target=manual?1:smooth(s/.18)*(1-smooth((s-.89)/.11));
 phase=paused?target:phase+(target-phase)*Math.min(1,dt*.025);
 mx+=(px-mx)*.1;my+=(py-my)*.1;
 let p=pic.naturalWidth?phase:1,zoom=smooth((s-.65)/.25),spread=manual?.55+.4*Math.sin(t*1.1):smooth((s-.1)/.32)*(1-smooth((s-.48)/.25));
 let yaw=manual?-.58+.56*Math.sin(t*.92)+mx*2.35:(-.37-1.08*Math.sin(smooth(s/.71)*Math.PI))* (1-zoom)+mx*.32;
 let pitch=manual?.24-my*1.4:(.18+.32*Math.sin(s*6.28)-my*.18)*(1-zoom);
 let spin=manual?.08*Math.sin(t):s*1.7;
 pic.style.opacity=1-p;pic.style.transform='translateY('+(-8*Math.sin(t*1.4))+'px) rotateY('+mx*19+'deg) rotateX('+(-my*16)+'deg) rotateZ('+Math.sin(t)*2+'deg) scale('+(1-.12*spread)+')';
 canvas.style.opacity=scene?0:p;gpu.style.opacity=scene?p:0;
 if(p>.001){
 if(scene)scene(yaw,pitch,spin,spread,zoom);
 else{render(yaw,pitch,spread,spin);canvas.style.transform='scale('+(1+zoom*2)+')'}
 }
 stage.style.setProperty('--travel',s);
 box.style.setProperty('--flash',Math.sin(zoom*Math.PI));
 if(!paused)raf=requestAnimationFrame(tick);
}
function wake(){if(active&&!raf)raf=requestAnimationFrame(tick)}
new IntersectionObserver(([e])=>{active=e.isIntersecting;wake()}).observe(box);
mode.onclick=()=>{manual=!manual;mode.setAttribute('aria-pressed',manual);mode.setAttribute('aria-label',manual?'Вернуть изображение':'Разобрать 3D-модель');mode.querySelector('span').textContent=manual?'Собрать':'3D';wake()};
box.onpointermove=e=>{if(paused)return;let b=box.getBoundingClientRect();px=(e.clientX-b.left)/b.width-.5;py=(e.clientY-b.top)/b.height-.5};
box.onpointerleave=()=>{px=py=0};
const reveals=[...document.querySelectorAll('.mission-heading,.arena,.mission-console,.compass-heading,.compass-side,.compass-form,.gallery-header,.outcome-stage,.labcopy,.workbench,.shead,.courses,.detail,.method h2,.flow article,.member>div,.footer')];
const observer=new IntersectionObserver(entries=>{for(let e of entries)if(e.isIntersecting){e.target.classList.add('arrived');observer.unobserve(e.target)}},{rootMargin:'0px 0px -3% 0px'});
reveals.forEach(el=>{el.classList.add('appearing');observer.observe(el)});
function sync(){
 document.documentElement.classList.toggle('still',paused);
 motion.innerHTML=paused?'&#9654;':'<i></i><i></i>';
 motion.title=paused?'Включить анимацию':'Остановить анимацию';motion.setAttribute('aria-label',motion.title);
 if(paused){mx=my=px=py=t=0;document.querySelectorAll('.paths a,.pass').forEach(el=>el.style.transform='');}
 wake();update()
}
motion.onclick=()=>{paused=!paused;sync()};reduce.onchange=()=>{paused=reduce.matches;sync()};
for(let card of document.querySelectorAll('.paths a,.pass')){
 card.onpointermove=e=>{if(paused||!fine.matches)return;let r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 card.style.transform='perspective(780px) rotateY('+((x-.5)*17)+'deg) rotateX('+((.5-y)*19)+'deg) translateZ(12px)';
 card.style.setProperty('--x',100*x+'%');card.style.setProperty('--y',100*y+'%')};
 card.onpointerleave=()=>card.style.transform=''
}
const paths=get('.paths'),word=get('.pitch h1 span');
function update(){
 progress.style.transform='scaleX('+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
 let k=paused?0:smooth(scrollY/720);
 word.style.transform='translateX('+(22*k)+'px) rotate('+(-2*k)+'deg)';
 let h=paths.getBoundingClientRect();
 let r=paused?0:smooth((innerHeight-h.top)/Math.min(300,innerHeight*.38));
 paths.style.setProperty('--enter',1-r);
}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);sync();
})();
