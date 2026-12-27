/* QISONA Compass: deterministic mixed-interest prototype, no remote calls. */
(function(root){
'use strict';
const labels=['Визуал','Код','Автоматизация','Удобство','Данные','Проверка'];
const vectors=[
 [3,5,3,3,2,3],[1,4,5,2,4,3],[3,5,2,4,2,2],[1,3,5,3,3,3],
 [3,3,3,5,2,2],[5,2,1,5,1,2],[1,3,3,2,5,4],[1,4,2,3,3,5]
];
const dimensions=['Что создаём','Как работаем','Что ценим','Как показываем','Что исправляем','Чему учимся'];
const fmt=market.money;
function profile(answers,questions){
 const sum=Array(6).fill(0), contrib=[];
 answers.forEach((v,i)=>{if(!Number.isInteger(v)||!questions[i].a[v])return;const [text,tracks]=questions[i].a[v], values=sum.map((_,k)=>Math.round((vectors[tracks[0]][k]*2+vectors[tracks[1]][k])/3*100)/100);values.forEach((n,k)=>sum[k]+=n);
 contrib.push({i,text,values,primary:labels[values.indexOf(Math.max(...values))]});});
 const percent=sum.map(x=>Math.round(x/Math.max(1,contrib.length)/5*100));
 const [visual,code,automation,ux,data,quality]=percent;
 return {percent,contrib,visual,code,automation,ux,data,quality,accent:'hsl('+Math.round(47+visual*.7+data*.8-automation*.22)+' 64% 38%)',light:'hsl('+Math.round(47+visual*.7+data*.8-automation*.22)+' 38% 94%)',dense:ux<58,studio:visual>=62,auto:automation>=64};
}
let host, questions, answers, edit, current, state;
const base=()=>[
 {id:101,name:'Алина',service:'Консультация',price:market.demo[4],status:'Новая'},
 {id:102,name:'Марк',service:'Настройка сервиса',price:market.demo[5],status:'В работе'},
 {id:103,name:'Нино',service:'Дизайн страницы',price:market.demo[6],status:'Готова'}];
function init(h,q,a,callback){host=h;questions=q;answers=a;edit=callback;state={items:base(),filter:'Все',search:'',code:false,activity:'',auto:null};}
function update(a){answers=a;current=profile(a,questions);window.QisonaMotionProfile=current;window.dispatchEvent(new CustomEvent('qisona:profile',{detail:current}));const meter=document.getElementById('personal-progress');if(meter){meter.innerHTML='<div class="pb-progress-head"><b>ТВОЙ ПРОТОТИП</b><span>'+current.contrib.length+' / '+questions.length+' решений</span></div><div class="pb-mini-bars">'+labels.map((x,i)=>'<div><span>'+x+'</span><i><em style="width:'+current.percent[i]+'%"></em></i></div>').join('')+'</div><p>Каждый ответ меняет комбинацию навыков, внешний вид и устройство будущего проекта.</p>';}}
function say(t){state.activity=t}
function render(reset=false){
 if(reset)state={items:base(),filter:'Все',search:'',code:false,activity:'',auto:null};
 update(answers);const p=current;if(state.auto===null){state.auto=p.auto;state.code=p.code+p.quality>=145;}
 host.style.setProperty('--pb-accent',p.accent);host.style.setProperty('--pb-soft',p.light);host.style.setProperty('--pb-pad',(12+p.ux/5)+'px');host.style.setProperty('--pb-title',(20+p.visual/3)+'px');host.style.setProperty('--pb-radius',Math.round(p.visual/12)+'px');
 const lead=p.percent.indexOf(Math.max(...p.percent)), projectNames=['Forma','Syntax','Relay','Linea','Ledger','Verify'], projectDescriptions=['Выразительный интерфейс для работы с клиентами','Заявки и программная логика','Автоматизированный приём и обработка заявок','Удобная система управления заявками','Учёт заявок и показатели','Система заявок с контролем качества'];
 const total=state.items.reduce((s,x)=>s+x.price,0),ready=state.items.filter(x=>x.status==='Готова').length, filtered=state.items.filter(x=>(state.filter==='Все'||x.status===state.filter)&&(!state.search||((x.name+' '+x.service).toLowerCase().includes(state.search.toLowerCase()))));
 const types=['Консультация','Настройка сервиса','Дизайн страницы'];
 const palette=[['#8430ab','#ef68c4','#491466'],['#4344cd','#6c93ff','#192058'],['#006f68','#18d7bc','#063847'],['#a43959','#ff9571','#661638'],['#1757ab','#2ebef2','#0c2666'],['#6932ba','#a687ff','#251449']][lead];
 const frame=host.closest('#compass-result');
 for(let [i,key] of ['--tone','--pop','--deep'].entries())frame.style.setProperty(key,palette[i]);
 host.style.setProperty('--pb-accent',palette[0]);
 host.style.setProperty('--pb-soft','color-mix(in srgb,'+palette[1]+' 14%,white)');
 host.innerHTML='<div class="pb-intro"><div><p class="pb-eyebrow">QISONA / FIRST PRODUCT</p><h4>Это не картинка.<br>Это твой рабочий прототип.</h4><p>Демонстрационная система заявок, собранная по твоим ответам. Нажми, создай заявку, поменяй статус, проверь логику. Всё работает внутри браузера, без отправки данных.</p></div><div class="pb-strengths">'+labels.map((x,i)=>'<div><span>'+x+'</span><i><em style="width:'+p.percent[i]+'%"></em></i><b>'+p.percent[i]+'%</b></div>').join('')+'<small>Ориентиры по интересам, не оценки способностей.</small></div></div>'+
 '<div class="pb-app '+(p.studio?'pb-editorial':'pb-technical')+' '+(p.dense?'pb-dense':'')+'"><div class="pb-app-top"><strong>'+projectNames[lead]+'<span>.</span></strong><div><span class="pb-small">WORKSPACE / DEMO</span><span class="pb-mode">'+(p.studio?'Визуальный режим':'Рабочий режим')+'</span><button type="button" class="pb-link" data-pb="toggle-code" aria-expanded="'+state.code+'">'+(state.code?'Скрыть код':'Как это работает')+'</button></div></div>'+
 '<div class="pb-hero"><div><small>ПАНЕЛЬ УПРАВЛЕНИЯ</small><h5>'+projectDescriptions[lead]+'</h5><p>'+(p.automation>=65?'Заявки и автоматический процесс в одном месте.':p.ux>=65?'Все действия доступны с одного экрана.':'Статусы, расчёты и рабочая логика.')+'</p></div><div class="pb-hero-mark" aria-hidden="true"><i></i><i></i><i></i></div></div>'+
 '<div class="pb-kpis"><div><span>Всего заявок</span><b>'+state.items.length+'</b></div><div><span>Общая сумма</span><b>'+fmt(total)+'</b></div><div><span>Завершено</span><b>'+ready+' / '+state.items.length+'</b></div></div>'+
 '<div class="pb-body"><section class="pb-orders"><div class="pb-section-title"><h6>Заявки</h6><label class="pb-filter-label">Поиск<input type="search" data-pb="search" value="'+escapeHTML(state.search)+'" placeholder="Имя или услуга"></label></div><div class="pb-filters" aria-label="Статус заявки">'+['Все','Новая','В работе','Готова'].map(s=>'<button type="button" data-pb-filter="'+s+'" aria-pressed="'+(s===state.filter)+'">'+s+'</button>').join('')+'</div><div class="pb-list">'+(filtered.length?filtered.map(x=>'<article><div><strong>'+escapeHTML(x.name)+'</strong><span>'+escapeHTML(x.service)+' · '+fmt(x.price)+'</span></div><label><span class="pb-sr">Статус заявки '+x.id+'</span><select data-order="'+x.id+'">'+['Новая','В работе','Готова'].map(s=>'<option '+(s===x.status?'selected':'')+'>'+s+'</option>').join('')+'</select></label></article>').join(''):'<p class="pb-empty">Ничего не найдено. Измени фильтр.</p>')+'</div></section>'+
 '<form class="pb-new"><h6>Новая заявка</h6><label>Имя<input name="name" required maxlength="35" placeholder="Например, Алекс"></label><label>Услуга<select name="service">'+types.map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>Стоимость, '+market.currency+'<input type="number" name="price" value="'+market.demo[4]+'"  min="1" max="1000000" required></label><label class="pb-auto"><input type="checkbox" data-pb="auto" '+(state.auto?'checked':'')+'> Автоматически взять в работу</label><button class="pb-submit" type="submit">Создать заявку</button></form></div>'+
 '<div class="pb-insight"><div><div class="pb-mini-title">АВТОМАТИЗАЦИЯ</div><div class="pb-flow"><span>Новая заявка</span><span>Проверка</span><span>'+(state.auto?'В работе':'Новая')+'</span></div></div><div><div class="pb-mini-title">АНАЛИТИКА</div><div class="pb-chart" aria-label="Распределение заявок по статусам">'+['Новая','В работе','Готова'].map(s=>'<div><span>'+s+'</span><i><em style="width:'+(100*state.items.filter(x=>x.status===s).length/Math.max(1,state.items.length))+'%"></em></i></div>').join('')+'</div></div></div>'+
 (p.quality>=60?'<div class="pb-qa"><div><strong>Контроль качества</strong><br><span>Проверка суммы, статусов и обязательных полей.</span></div><button type="button" data-pb="open-qa">Проверить систему</button></div>':'')+
 (state.code?'<div class="pb-code"><div class="pb-section-title"><b>Логика прототипа / JavaScript</b><button type="button" data-pb="test">Запустить тесты</button></div><pre><code>function createOrder(name, service, price, auto) {\n  if (!name || price &lt;= 0) throw Error("Проверь поля");\n  return { name, service, price,\n    status: auto ? "В работе" : "Новая" };\n}\n\nfunction revenue(orders) {\n  return orders.reduce((sum, item) =&gt; sum + item.price, 0);\n}</code></pre><output id="pb-tests"></output></div>':'')+
 '<div class="pb-app-bottom"><span role="status">'+escapeHTML(state.activity||'Все изменения сохраняются только до обновления страницы.')+'</span><button type="button" data-pb="reset">Сбросить демо</button></div></div>'+
 '<div class="pb-explain"><h5>Почему именно так?</h5><p>Все шесть ответов влияют на профиль. Можно изменить любой и сразу сравнить результат. Визуал меняет оформление и порядок блоков, удобство — плотность, автоматизация — поведение заявок; код и проверки определяют, насколько заметна техническая часть, а данные — размер аналитического блока.</p><div class="pb-answer-grid">'+p.contrib.map(c=>'<button type="button" data-edit-answer="'+c.i+'"><small>'+dimensions[c.i]+'</small><b>'+escapeHTML(c.text)+'</b><span>'+c.primary+' · изменить</span></button>').join('')+'</div><p class="pb-source">Хочешь посмотреть примеры уже созданных проектов? <a href="https://kodikpopikromikgnomik.github.io/qisona/" target="_blank" rel="noopener">Портфолио QISONA</a>. Этот прототип работает на демонстрационных данных и не является клиентской системой.</p></div>';
 // Keep modules available; emphasis is continuous rather than exclusive.
 host.querySelector('.pb-app').style.setProperty('--pb-code-weight',Math.round(1+p.code/20)+'px');host.querySelector('.pb-app').style.setProperty('--pb-quality',Math.round(p.quality)+'%');host.querySelector('.pb-insight').style.gridTemplateColumns='minmax(0,'+(0.65+p.automation/100)+'fr) minmax(0,'+(0.65+p.data/100)+'fr)';
 host.querySelector('.pb-code')?.style.setProperty('border-left-width',Math.round(1+p.code/20)+'px');
 const demo=host.querySelector('.pb-app');
 demo.id='demo-app';
 const guide=document.createElement('div');guide.className='demo-guide';
 guide.innerHTML='<div><small>ПЕРВЫЙ ШАГ</small><strong>Измени статус заявки и посмотри, как меняется счётчик «Завершено».</strong></div><button type="button">К заявкам ↓</button>';
 demo.querySelector('.pb-kpis').before(guide);
 guide.querySelector('button').onclick=()=>{
 const orders=demo.querySelector('.pb-orders');
 if(!orders.querySelector('select')){state.filter='Все';state.search='';render();host.querySelector('.demo-guide button').click();return}
 orders.scrollIntoView({block:'center',behavior:document.documentElement.classList.contains('still')?'instant':'smooth'});
 orders.querySelector('select').focus({preventScroll:true});orders.classList.add('prompted')};
 if(state.activity){guide.querySelector('strong').textContent=state.activity+' Завершено: '+ready+' из '+state.items.length+'.';guide.querySelector('small').textContent='РЕЗУЛЬТАТ'}
 const details=document.createElement('details');details.className='profile-details';details.open=!!state.expanded;
 details.innerHTML='<summary>Как ответы повлияли на макет</summary>';
 details.append(host.querySelector('.pb-intro'));details.ontoggle=()=>{state.expanded=details.open};
 demo.after(details);
 bind();
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
function createOrder(name,service,price,auto){if(!name.trim()||!Number.isFinite(price)||price<=0)throw Error('Проверь поля');return{name:name.trim(),service,price,status:auto?'В работе':'Новая'}}
function bind(){
 host.querySelectorAll('[data-pb-filter]').forEach(b=>b.onclick=()=>{state.filter=b.dataset.pbFilter;render()});
 host.querySelectorAll('[data-order]').forEach(b=>b.onchange=()=>{let x=state.items.find(i=>i.id===Number(b.dataset.order));x.status=b.value;say('Статус заявки '+x.id+' обновлён.');render()});
 host.querySelector('[data-pb=search]').oninput=e=>{const pos=e.target.selectionStart;state.search=e.target.value;render();let n=host.querySelector('[data-pb=search]');n.focus();try{n.setSelectionRange(pos,pos)}catch{}};
 host.querySelector('[data-pb=auto]').onchange=e=>{state.auto=e.target.checked;say(state.auto?'Автоматизация включена: новые заявки сразу попадут в работу.':'Автоматизация отключена: новые заявки ожидают решения.');host.querySelector('.pb-flow span:last-child').textContent=state.auto?'В работе':'Новая';host.querySelector('.pb-app-bottom [role=status]').textContent=state.activity};
 host.querySelector('.pb-new').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);try{const x=createOrder(f.get('name'),f.get('service'),Number(f.get('price')),state.auto);x.id=Math.max(100,...state.items.map(i=>i.id))+1;state.items.unshift(x);state.filter='Все';state.search='';say('Заявка '+x.id+' создана · '+x.status+'.');render()}catch(error){say(error.message);render()}};
 host.querySelector('[data-pb=open-qa]')?.addEventListener('click',()=>{state.code=true;render();host.querySelector('[data-pb=test]').click();host.querySelector('.pb-code').scrollIntoView({block:'nearest'})});
 host.querySelector('[data-pb=toggle-code]').onclick=()=>{state.code=!state.code;render();if(state.code)host.querySelector('.pb-code').scrollIntoView({block:'nearest'})};
 host.querySelector('[data-pb=test]')?.addEventListener('click',()=>{let checks=[createOrder('Test','A',12,true).status==='В работе',createOrder('Test','A',12,false).status==='Новая'];try{createOrder('Test','A',0,true);checks.push(false)}catch{checks.push(true)}host.querySelector('#pb-tests').textContent=checks.filter(Boolean).length+' / '+checks.length+' теста пройдено: статусы и некорректная цена.'});
 host.querySelector('[data-pb=reset]').onclick=()=>render(true);
 host.querySelectorAll('[data-edit-answer]').forEach(b=>b.onclick=()=>edit(Number(b.dataset.editAnswer)));
}
root.QisonaBuild={profile,init,update,render,createOrder};
})(globalThis);

