(()=>{
 const root=document.querySelector('#build-motion-quiz'),steps=document.querySelector('#compass-steps');
 const labels=['Визуал','Код','Автоматизация','Удобство','Данные','Проверка'];
 const hints=['Оформление и композиция экранов','Логика и функции продукта','Действия без ручного ввода','Навигация и сценарии пользователя','Хранение и анализ информации','Тесты и поиск ошибок'];
 const icons=['M3 4H21V20H3ZM3 10H21M10 10V20','M8 7L3 12L8 17M16 7L21 12L16 17M14 4L10 20','M14 2L5 14H11L10 22L20 9H13Z','M4 3L10 21L13 14L21 11ZM14 14L21 21','M4 20V12H7V20ZM11 20V4H14V20ZM18 20V9H21V20Z','M3 5L12 2L21 5V11Q21 17 12 22Q3 17 3 11ZM8 11L11 14L16 9'];
 root.innerHTML='<div class="meterTitle">Состав проекта <b></b></div><div class="segments">'+('<i></i>'.repeat(6))+'</div><div class="modGrid">'+labels.map((name,i)=>'<button type="button" class="unit" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg><span>'+name+'</span><b>0%</b><i><em></em></i></button>').join('')+'</div><div class="explain" aria-live="polite"></div><small>Шкалы показывают акценты проекта по твоим ответам, а не уровень знаний.</small>';
 const units=[...root.querySelectorAll('.unit')],note=root.querySelector('.explain'),segments=[...root.querySelectorAll('.segments i')];
 let current,chosen=-1;
 function explain(i){
 chosen=i;
 units.forEach((u,j)=>u.setAttribute('aria-pressed',j===i));
 note.textContent=i<0?'Выбери ответ, чтобы увидеть состав проекта.':labels[i]+' · '+hints[i];
 }
 units.forEach((u,i)=>u.onclick=()=>explain(i));
 function update(p){
 if(!p)return;
 current=p;let n=p.contrib.length;
 root.querySelector('.meterTitle b').textContent=n+' / 6';
 segments.forEach((el,i)=>{const done=p.contrib.some(v=>v.i===i);el.classList.toggle('filled',done);steps.children[i]?.classList.toggle('done',done)});
 units.forEach((u,i)=>{u.querySelector('b').textContent=p.percent[i]+'%';u.querySelector('em').style.transform='scaleX('+p.percent[i]/100+')'});
 let ix=Number(document.querySelector('#compass-numeral').textContent)-1;
 let item=p.contrib.find(v=>v.i===ix);
 explain(item?labels.indexOf(item.primary):-1);
 if(n&&!item)note.textContent='Сейчас в приоритете — '+labels[p.percent.indexOf(Math.max(...p.percent))].toLowerCase()+'.';
 }
 window.addEventListener('qisona:profile',e=>update(e.detail));
 window.addEventListener('selection',e=>{
 const item=current.contrib.find(v=>v.i===e.detail);if(!item)return;
 explain(labels.indexOf(item.primary));
 note.textContent=item.primary+' · '+hints[chosen];
 window.easeNote(note);
 });
 const media=matchMedia('(max-width:900px)');
 function place(){document.querySelector(media.matches?'#live-mobile-mount':'.compass-side').append(root)}
 media.onchange=place;place();update(window.QisonaMotionProfile);
})();
