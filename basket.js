(()=>{
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const panel=one('#basket'),list=one('#bag-items'),floating=one('.floatbag'),status=one('#added'),key='qisona:programs:v1';
const still=()=>document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
const palette=['#c5fc41','#ffbe75','#ffe86e','#ab99ff','#76d1ff','#ffa1d7','#71ead9','#c6bdff'];
let bag=new Set(),timer,topVisible=true;
function read(){
 try{const items=JSON.parse(memory12.local.getItem(key)||'[]');if(Array.isArray(items))bag=new Set(items.filter(i=>Number.isInteger(i)&&i>=0&&i<courses.length))}catch{}
}
function animate(el,frames,duration=340){if(!still())el.animate(frames,{duration,easing:'cubic-bezier(.15,.72,.26,1)'})}
function icon(i){return '<span class="symbol5" style="--tile:'+palette[i]+'">'+courses[i].sym+'</span>'}
let overExercise=false;
function updateFloating(){floating.hidden=topVisible||!bag.size||panel.open||overExercise}
let scheduled=false;
const interactive=all('#motion-canvas-zone,#mission,#lab,#outcomes');
function safeArea(){
 scheduled=false;
 overExercise=innerWidth<960&&interactive.some(el=>{const rect=el.getBoundingClientRect();return rect.top<innerHeight-8&&rect.bottom>innerHeight-84});
 updateFloating()
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(safeArea)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);safeArea();
function sync(){
 all('[data-add]').forEach(b=>{
 const i=Number(b.dataset.add),yes=bag.has(i);
 b.textContent=yes?'В корзине ↗':'+ В корзину';
 b.classList.toggle('picked',yes);b.setAttribute('aria-label',(yes?'Открыть корзину · ':'Добавить в корзину · ')+courses[i].title)
 });
 all('.basket-open').forEach(b=>{b.querySelector('b').textContent=bag.size;b.setAttribute('aria-label','Корзина, программ: '+bag.size)});
 updateFloating()
}
window.basketSync=sync;
function persist(){try{memory12.local.setItem(key,JSON.stringify([...bag]))}catch{}sync()}
function renderBag(){
 list.replaceChildren();let msg='Здравствуйте! Меня интересуют программы QISONA Academy:\n';
 for(let i of bag){
 const row=document.createElement('article'),c=courses[i];
 row.innerHTML=icon(i)+'<div><strong>'+c.title+'</strong><p>'+c.out+'</p></div><button aria-label="Убрать из корзины · '+c.title+'">×</button>';
 row.querySelector('button').onclick=()=>{
 const index=[...bag].indexOf(i);
 bag.delete(i);persist();renderBag();
 const buttons=all('#bag-items button');(buttons[index]||buttons[index-1]||one('.more')).focus({preventScroll:true})
 };
 row.querySelector('p').textContent+=' · '+ratesUI.amount([i]);list.append(row);msg+='• '+c.title+'\n'
 }
 if(!bag.size)list.innerHTML='<div class="empty"><div>＋</div><h3>Корзина пока пуста</h3><p>Добавь программы из каталога или выбери одно из направлений после теста Compass.</p><a href="#compass">Пройти Compass →</a></div>';
 one('.bag-bottom').hidden=!bag.size;
 one('.more').textContent=bag.size?'+ Добавить программу':'Открыть каталог →';
 msg+='Подскажите, пожалуйста, когда откроется запись и как узнать условия обучения?';
 msg+='\n'+market.settings();
 if(bag.size){const total=document.createElement('button');total.className='total9';total.textContent=ratesUI.summary([...bag]);total.onclick=()=>window.regionDialog(true);list.append(total);ratesUI.picker(list,renderBag);msg+='\n'+total.textContent}
 one('#send-tg').href='https://t.me/QisonaRRL';
 one('#send-mail').href='mailto:qisonaletodiani@gmail.com';
 panel.querySelector('textarea').value=msg;one('#copy-list').textContent='Скопировать текст';
}
addEventListener('ratesExpired',()=>{if(panel.open)renderBag()});
function open(){
 one('#links').classList.contains('open')&&one('#hamb').click();
 renderBag();panel.showModal();document.documentElement.classList.add('baglock');updateFloating();
 one('.bag-mid').scrollTop=0;one('.bag-bottom').scrollTop=0;
 animate(panel,[{opacity:.15,clipPath:'inset(0 0 0 15%)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],280);
 all('#bag-items article').forEach((el,i)=>animate(el,[{opacity:.35},{opacity:1}],340+i*45))
}
panel.onclose=()=>{document.documentElement.classList.remove('baglock');updateFloating()};
panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close();if(e.target.closest('a[href^="#"]'))panel.close()};
one('#bag-close').onclick=()=>panel.close();
one('#copy-list').onclick=async e=>{const area=panel.querySelector('textarea');try{await navigator.clipboard.writeText(area.value);e.target.textContent='Скопировано'}catch{area.focus();area.select();e.target.textContent='Выделенный текст можно скопировать'}};
all('.basket-open').forEach(b=>b.onclick=open);
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-add]');if(!button)return;
 const i=Number(button.dataset.add);if(bag.has(i))return open();
 bag.add(i);persist();
 animate(button,[{scale:1},{scale:.95},{scale:1}]);
 all('.basket-open b').forEach(el=>animate(el,[{scale:.65},{scale:1.26},{scale:1}]));
 status.textContent='В корзине · '+courses[i].title;
 status.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>status.classList.remove('visible'),1900)
});
window.offerPrograms=ids=>{
 one('#shortlist').innerHTML=ids.map(i=>'<article>'+icon(i)+'<strong>'+courses[i].title+'</strong><button class="add" data-add="'+i+'"></button></article>').join('');
 sync()
};
window.addEventListener('storage',e=>{if(e.key===key){read();sync();if(panel.open)renderBag()}});
new IntersectionObserver(([e])=>{topVisible=e.isIntersecting;updateFloating()}).observe(one('.headbag'));
read();sync();
})();
