(()=>{
const Q=s=>document.querySelector(s),t=L12,d=D12,docs=P12,lang=document.documentElement.lang;
const add=(el,pos,html)=>el.insertAdjacentHTML(pos,html);
const ask=(topic='trial',i='',label=t[2])=>`<button class="ask12" data-topic="${topic}" ${i!==''?'data-course="'+i+'"':''}>${label} ↗</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('.ask12');if(b)window.launchInquiry({currentTarget:b})});
const start=Q('.launch a');
add(Q('#winter'),'afterend','<div class="trialLine">'+t[0]+' '+ask()+'</div>');
Q('.trialLine button').onclick=e=>{e.currentTarget.dataset.course=String(selected)};
add(Q('.bag-bottom p'),'afterend',ask());
Q('.bag-bottom .ask12').onclick=e=>{const btn=Q('#bag-items article button');const idx=btn?courses.findIndex(c=>btn.ariaLabel?.includes(c.title)):-1;if(idx>=0)e.currentTarget.dataset.course=String(idx);else delete e.currentTarget.dataset.course};

start.href='#trial';start.innerHTML=t[2]+' <span>↗</span>';start.dataset.topic='trial';
start.addEventListener('click',e=>{e.preventDefault();window.launchInquiry({currentTarget:start})});
Q('.noaccount').textContent=t[3];
add(Q('.launch'),'beforebegin','<strong class="first12">'+t[0]+'</strong>');
Q('.paths a[href="#mission"] p').textContent=t[50]+' · '+t[4];
Q('.model img').addEventListener('error',function(){this.onerror=null;if(!this.src.endsWith('/social.webp'))this.src='social.webp'});
const nav=Q('#links');
for(const [id,title] of [['trial',t[36]],['winter',t[37]],['parents',t[25]],['faq',t[38]],['documents',d[0]]]){
 add(nav,'beforeend','<a class="mobile12" href="#'+id+'">'+title+'</a>');
 nav.lastElementChild.onclick=()=>{if(nav.classList.contains('open'))Q('#hamb').click()}
}
const jump=Q('#links a[href="#method"]');if(jump)jump.href='#trial';
add(Q('#mission'),'beforebegin',`<section class="block12" id="trial"><div class="wrap"><small>01 / QISONA · ${t[28]}</small><h2>${t[0]}</h2><p>${t[1]}</p><p>${t[51]} · ${t[3]}</p>${ask()}<div class="demo12"><div><h3>${t[5]}</h3><div class="steps12">${t.slice(6,10).map((v,i)=>`<button data-step="${i}"><em>0${i+1}</em> ${v}</button>`).join('')}</div></div><div class="terminal12"><small>${t[52]} / PYTHON</small><h3 id="stageTitle"></h3><p id="guide12" aria-live="polite"></p><pre>hours = 3
rate = ${market.demo[0]}
total = hours <mark>+</mark> rate</pre><div class="operators12"><button>+</button><button>×</button><output></output></div><div class="contrast12"><span>${t[16]}</span><button>${t[14]}</button><button>${t[15]}</button></div><div class="sample12"><span>${t[35]} ↗</span></div></div></div></div></section>`);
const steps=[...document.querySelectorAll('.steps12 button')],operators=[...document.querySelectorAll('.operators12 button')];
let manual=false;
function stage(i){
 steps.forEach((v,j)=>v.setAttribute('aria-pressed',j===i));
 Q('#stageTitle').textContent=t[i+6];Q('#guide12').textContent=[t[11],t[11],t[12],t[13]][i];
 Q('.terminal12 mark').textContent=i===3?'*':'+';
 Q('.operators12 output').textContent=i===3?market.money(3*market.demo[0]):i===2?market.money(market.demo[0]+3):'';
 Q('.sample12').classList.toggle('improved',i===3)
}
stage(0);
steps.forEach((b,i)=>b.onclick=()=>{manual=true;stage(i)});
operators.forEach((b,i)=>b.onclick=()=>{manual=true;stage(i+2)});
document.querySelectorAll('.contrast12 button').forEach((b,i)=>b.onclick=()=>Q('.sample12').classList.toggle('improved',!!i));
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const ob=new IntersectionObserver(es=>{for(const e of es)if(!manual&&e.isIntersecting)stage(steps.indexOf(e.target))},{rootMargin:'-40% 0px -45% 0px'});steps.forEach(b=>ob.observe(b))
}
const link=i=>`<a class="go12" href="#course-${i+1}">${t[17]} ↗</a>`;
add(Q('#detaildesc'),'afterend','<div id="actions12"></div>');
function update(){Q('#actions12').innerHTML=link(selected)+ask('trial',selected)}
new MutationObserver(update).observe(Q('#detailtitle'),{childList:true});update();
add(Q('#programs'),'beforeend','<article class="syllabus12" id="syllabus" hidden tabindex="-1"></article>');
const box=Q('#syllabus');
Q('#courses').addEventListener('click',()=>{box.hidden=true;if(location.hash.startsWith('#course-'))history.replaceState(null,'','#programs')});

const palette=['#b6a2ff','#ffbf62','#80d7fb','#7ae7c0','#66baff','#ffa2c8','#dded73','#ff9476'];
const tools=['AI · HTML','Python','HTML · CSS · JS','n8n','Telegram · JS','Figma','Excel · SQL · Python','Python · JS'];
function outline(i){
 const c=courses[i],titles=M12[i],sample=['<main>','print(total)','button.onclick','input → IF → output','09:00  10:00  11:00','▰   ▱   ◈','SUM · GROUP BY','assert 3 * 2 == 6'][i];
 box.hidden=false;box.style.setProperty('--tone',palette[i]);
 box.innerHTML=`<small>${t[49]} / 0${i+1}</small><h2>${c.title}</h2><p>${t[29]} · ${t[30]} · ${tools[i]} · ${Q('#detailmeta').textContent}</p><div class="mock12"><div><small>${t[24]}</small><h3>${c.out}</h3></div><code></code></div><h3>${t[18]}</h3><p>${t[1]}</p><div class="two12">${titles.slice(0,2).map((v,j)=>`<div id="intro-${i+1}-${j+1}"><small>${t[33]} 0${j+1}</small><b>${v}</b></div>`).join('')}</div>${ask('trial',i)}<p>${t[3]}</p><h3>${t[19]}</h3>${titles.slice(2).map((v,j)=>`<details id="unit-${i+1}-${j+1}"><summary>0${j+1}　${v}</summary><dl>${[v,practice12[i][j],t[31],t[32]].map((s,k)=>'<dt>'+t[20+k]+'</dt><dd>'+s+'</dd>').join('')}</dl></details>`).join('')}<p>${t[57]}</p><a class="go12" href="#winter">${t[37]} · ${ratesUI.amount([i])} ↗</a> <a class="go12" href="#programs">${t[39]} ↑</a>`;
 box.querySelector('code').textContent=sample;
 box.scrollIntoView({block:'start'});box.focus({preventScroll:true})
}
function shortlist(){for(const b of document.querySelectorAll('#shortlist [data-add]'))if(!b.parentNode.querySelector('.go12'))add(b.parentNode,'beforeend',link(+b.dataset.add)+ask('trial',+b.dataset.add))}
new MutationObserver(shortlist).observe(Q('#shortlist'),{childList:true});shortlist();
add(Q('#finale-product'),'beforebegin','<h3 class="sampleTitle">'+t[24]+'</h3>');
add(Q('#faq'),'beforebegin',`<section id="parents" class="block12"><div class="wrap"><small>12+ / ${t[28]}</small><h2>${t[25]}</h2><p>${t[27]}</p><p>${t[57]}</p>${ask('parent','',t[26])}</div></section>`);
const faq12={
ru:['Как отправить решение?','Можно ли начать с нуля?','Можно ли отказаться после второго урока?','Да. Продолжение по желанию. Оплата автоматически не списывается.','Как сменить направление?','Снова откройте каталог и выберите другую программу. Условия повторного пробного участия пока обсуждаются.'],
en:['How do I submit work?','Can I start as a beginner?','Can I stop after the second lesson?','Yes. Continuing is optional. There is no automatic charge.','How can I change tracks?','Reopen the catalog and choose another track. Repeat trial terms are pending.'],
ka:['როგორ გავაგზავნო ნამუშევარი?','შეიძლება ნულიდან დაწყება?','შეიძლება მეორე გაკვეთილის შემდეგ შეჩერება?','დიახ. გაგრძელება არჩევითია. ავტომატური გადახდა არ არის.','როგორ შევცვალო მიმართულება?','კატალოგიდან აირჩიეთ სხვა პროგრამა. განმეორებითი მონაწილეობის პირობები ჯერ არ დადგენილა.'],
tr:['Çalışmamı nasıl iletirim?','Sıfırdan başlayabilir miyim?','İkinci dersten sonra bırakabilir miyim?','Evet. Devam etmek isteğe bağlıdır. Otomatik ödeme yoktur.','Programı nasıl değiştiririm?','Katalogdan başka bir program seçin. Tekrar deneme koşulları henüz belirlenmedi.']}[lang];
const qa=[[faq12[2],faq12[3]],[faq12[4],faq12[5]],[t[40]+' / Arcade',t[4]+'. '+t[1]],[faq12[0],docs[4][1]+" "+t[31]+' '+t[32]+' '+t[57]],[faq12[1],t[29]+' · '+t[30]+'. '+t[48]+' → Compass. '+t[57]],[t[37],docs[6][1]],[t[47],docs[0][1]]];
add(Q('.questions6'),'beforeend',qa.map(([q,a])=>`<details class="faq12"><summary>${q}</summary><p>${a}</p></details>`).join(''));
const controls=`<div class="choices12"><button data-memory="deny">${d[1]}</button><button data-memory="allow">${d[2]}</button><button data-reset>${d[3]}</button><output aria-live="polite"></output></div>`;
add(Q('footer'),'beforebegin',`<section class="block12" id="documents"><div class="wrap"><small>QISONA / v1 · ${t[28]}</small><h2>${d[0]}</h2><p>${docs[7][1]}</p><div class="docLinks12">${docs.slice(0,7).map(([v],i)=>'<a href="#doc-'+i+'">'+v+' ↗</a>').join('')}</div><h3>${d[0]} · ${t[54]}</h3><p>${docs[1][1]}</p>${controls}<p><a href="mailto:qisonaletodiani@gmail.com">qisonaletodiani@gmail.com</a></p></div></section><dialog id="paper12" class="panel9"><button class="close9" aria-label="${t[55]}">×</button><small>QISONA / v1 · ${t[28]}</small><h2></h2><p></p><p>${docs[7][1]}</p><a href="mailto:qisonaletodiani@gmail.com">qisonaletodiani@gmail.com</a></dialog>`);
add(Q('footer'),'beforeend','<a href="#documents">'+d[0]+' / Cookies</a>');
add(Q('#settings9 form'),'beforeend','<p>'+docs[1][1]+'</p>'+controls.replaceAll('<button ','<button type="button" '));
function memoryUI(){
 document.querySelectorAll('[data-memory]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.memory===(memory12.choice||'deny')))
}
memoryUI();
const paper=Q('#paper12');paper.querySelector('button').onclick=()=>paper.close();
paper.onclose=()=>{if(location.hash.startsWith('#doc-'))history.replaceState(null,'',location.pathname+location.search)};
function route(){
 const id=location.hash;
 if(/^#course-[1-8]$/.test(id)){
  selected=Number(id.slice(-1))-1;filter='all';document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter==='all')));render();outline(selected)
 }else if(/^#doc-[0-6]$/.test(id)){
  const [title,body]=docs[+id.slice(-1)];paper.setAttribute('aria-label',title);paper.querySelector('h2').textContent=title;paper.querySelector('p').textContent=body;if(!paper.open)paper.showModal()
 }else if(paper.open)paper.close()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-memory],[data-reset],.go12,.privacyLink,.docLinks12 a');
 if(!b)return;
 if(b.hasAttribute('data-reset')){if(confirm(d[4]))memory12.reset()}
 else if(b.dataset.memory){const ok=memory12.choose(b.dataset.memory);memoryUI();b.parentNode.querySelector('output').textContent=d[ok?5:6]}
 else if(b.hash===location.hash){e.preventDefault();route()}
});
addEventListener('hashchange',route);
if(location.hash.startsWith('#course-')||location.hash.startsWith('#doc-'))addEventListener('load',route);
})();
