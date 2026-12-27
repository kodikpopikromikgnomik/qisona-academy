(()=>{
const lang=document.documentElement.lang,R=winterRates,cur=market.currency;
const words={
ru:'Новогодние тарифы|Первый поток|Разом|Ежемесячно|Индивидуально|Цена после акции|Экономия|За весь курс|За одного ученика|ак. ч.|занятие|занятия|мин|Месяц|Тарифы|Формат оплаты|Выбрать программу|До|Стоимость обучения|Заявка на консультацию. Запись и оплата ещё не открыты.|Стоимость пакета рассчитана на каждую выбранную программу отдельно.|По каждой выбранной программе',
en:'New Year rates|First cohort|Upfront|Monthly|One-to-one|Price after the offer|You save|Course total|Per student|academic hours|lesson|lessons|min|Month|Rates|Pricing option|Choose a program|Until|Tuition|Consultation request only. Enrollment and payments are not open yet.|The package price applies to each selected program separately.|For each selected program',
ka:'საახალწლო ფასები|პირველი ნაკადი|ერთიანად|ყოველთვიურად|ინდივიდუალურად|ფასი აქციის შემდეგ|დანაზოგი|კურსის სრული ფასი|ერთი მოსწავლისთვის|აკად. სთ|გაკვეთილი|გაკვეთილი|წთ|თვე|ტარიფები|გადახდის ფორმა|აირჩიე პროგრამა|დასრულება|სწავლის საფასური|განაცხადი კონსულტაციისთვის. რეგისტრაცია და გადახდა ჯერ არ დაწყებულა.|პაკეტის ფასი თითოეული პროგრამისთვის ცალ-ცალკე ითვლება.|თითოეული არჩეული პროგრამისთვის',
tr:'Yeni yıl fiyatları|İlk dönem|Peşin|Aylık|Bire bir|Kampanya sonrası fiyat|Tasarruf|Kurs toplamı|Öğrenci başına|akademik saat|ders|ders|dk|Ay|Fiyatlar|Ödeme seçeneği|Program seç|Bitiş|Eğitim ücreti|Yalnızca danışma talebidir. Kayıt ve ödeme henüz açılmadı.|Paket fiyatı seçilen her program için ayrı hesaplanır.|Seçilen her program için'
}[lang].split('|'),w=words;
let plan='once';try{const p=memory12.local.getItem('academy-plan');if(R.modes.includes(p))plan=p}catch{}
const $w=s=>document.querySelector(s),fmt=(c,v)=>new Intl.NumberFormat(lang,{style:'currency',currency:c,currencyDisplay:'narrowSymbol',maximumFractionDigits:0}).format(v);
const session=m=> (m==='pack'?R.pack+' '+w[11]:'1 '+w[10])+' · '+R.minutes+' '+w[12];
const label=m=>m==='monthly'?w[3]:m==='once'?w[2]:w[4]+' · '+session(m);
const options=m=>R.modes.map(p=>'<option value="'+p+'" '+(m===p?'selected':'')+'>'+label(p)+'</option>').join('');
function summary(ids,c=cur,m=plan){
 if(!ids.length)return '';
 const a=R.calc(ids,c,m),money=n=>fmt(c,n);
 return [label(m),ids.length>1&&['pack','solo'].includes(m)?w[21]:'',...a.schedule.map((v,i)=>w[13]+' '+(i+1)+' · '+money(v)),market.names[6]+' · '+money(a.total),a.save?w[5]+' · '+money(a.next)+' / '+w[6]+' '+money(a.save):''].filter(Boolean).join('\n')
}
function picker(list,render){
 const select=document.createElement('select');select.className='rateSelect';select.ariaLabel=w[15];select.innerHTML=options(plan);
 select.onchange=()=>{choose(select.value);render()};list.prepend(select)
}
function choose(p){plan=p;try{memory12.local.setItem('academy-plan',p)}catch{}paint()}
window.ratesUI={summary,picker,options,get plan(){return plan},title:w[15],amount:ids=>fmt(cur,R.calc(ids,cur,plan).total)};
const promo=document.createElement('section');promo.id='winter';
promo.innerHTML='<div class="ice"><div class="crystal" aria-hidden="true">'+Array.from({length:9},(_,i)=>'<i style="--z:'+i+'"></i>').join('')+'</div><small></small><h2></h2><p></p><button class="rateCurrency">'+cur+' ⌄</button></div><div class="offerBody"><select class="rateSelect" aria-label="'+w[16]+'">'+courses.map((x,i)=>'<option value="'+i+'">'+x.title+'</option>').join('')+'</select><div class="switchRates">'+w.slice(2,5).map((v,i)=>'<button data-tab="'+i+'">'+v+'</button>').join('')+'</div><div class="sizes">'+['solo','pack'].map(m=>'<button data-size="'+m+'">'+session(m)+'</button>').join('')+'</div><div class="numbers" aria-live="polite"></div><div class="winterActions"><button class="add" data-add="0"></button><button class="inline8" data-apply></button></div></div>';
$w('#programs .filters').before(promo);
$w('.noaccount').insertAdjacentHTML('afterend','<a class="toRates" href="#winter"></a>');
$w('.rateCurrency').onclick=()=>regionDialog();
promo.querySelector('select').onchange=e=>{selected=Number(e.target.value);filter='all';document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter==='all')));render();paint()};
promo.querySelectorAll('[data-tab]').forEach((b,i)=>b.onclick=()=>choose(R.modes[i]));
promo.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>choose(b.dataset.size));
function paint(){
 const a=R.calc([selected],cur,plan).rows[0],sale=R.active(),money=n=>fmt(cur,n),individual=['solo','pack'].includes(plan);
 const heading=sale?w[0]:w[18];
 $w('.toRates').textContent=heading+' ↘';
 $w('.ice small').textContent='QISONA  /  '+(sale?w[1]:w[14]);
 $w('.ice h2').textContent=heading;
 $w('.ice p').textContent=w[8]+(sale&&R.end?' · '+w[17]+' '+new Intl.DateTimeFormat(lang,{timeZone:R.zone,day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(Date.parse(R.end)-1)+(lang==='ru'?' МСК':' MSK'):'');
 promo.querySelector('select').value=selected;
 promo.querySelectorAll('[data-tab]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Math.min(R.modes.indexOf(plan),2))));
 promo.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(plan===b.dataset.size)));
 $w('.sizes').hidden=!individual;
 const detail=individual?session(plan):a.g+' · '+a.h+' '+w[9];
 const box=$w('.numbers');
 box.innerHTML='<small>'+detail+'</small><strong>'+money(a.qty>1?a.unit:a.total)+(a.qty>1?' × '+a.qty:'')+'</strong>'+(a.qty>1?'<div>'+(individual?market.names[6]:w[7])+' · '+money(a.total)+'</div>':'')+(sale?'<p>'+w[5]+' · '+(a.qty>1?money(a.next/a.qty)+' × '+a.qty+' = ':'')+money(a.next)+'</p><b>'+w[6]+' '+money(a.save)+' · '+new Intl.NumberFormat(lang,{style:'percent',maximumFractionDigits:2}).format(a.save/a.next)+'</b>':'');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)box.animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],230);
 promo.querySelector('[data-add]').dataset.add=selected;window.basketSync();
 const btn=$w('.price9');btn.textContent=label(plan)+' · '+money(a.total)+' ↗';btn.onclick=()=>promo.scrollIntoView();
 $w('.terms6>div:nth-child(2) .mono').textContent=heading;
 $w('.terms6>div:nth-child(2) h3').textContent=w[15];
 $w('.terms6>div:nth-child(2) p').textContent=w.slice(2,5).join(' · ')+'. '+w[19];
 $w('.bag-bottom p').textContent=w[19]
}
new IntersectionObserver(([entry])=>document.body.classList.toggle('viewingRates',entry.isIntersecting),{rootMargin:'0px 0px -30px 0px'}).observe(promo);
new MutationObserver(paint).observe($w('#detailtitle'),{childList:true});
paint();
if(R.end&&R.active()){
 let expired=false;
 function refresh(){if(!expired&&!R.active()){expired=true;paint();dispatchEvent(new Event('ratesExpired'))}}
 const check=()=>{refresh();if(!expired)setTimeout(check,Math.min(86400000,Math.max(100,Date.parse(R.end)-Date.now())))};
 check();addEventListener('pageshow',refresh);document.addEventListener('visibilitychange',refresh)
}
})();
