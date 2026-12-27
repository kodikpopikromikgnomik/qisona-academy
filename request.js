(()=>{
const n=market.names;const lang=document.documentElement.lang;
const text={
ru:['Оставить заявку','Связаться в Telegram','Обсудить обучение','Это запрос на консультацию. Запись и оплата ещё не открыты.','Как к тебе обращаться?','Telegram или почта','Направления','Нужна помощь с выбором','Что хочешь создать?','Необязательно','Согласен на передачу данных анкеты команде QISONA Academy в Telegram для ответа на мой запрос.','Отправить заявку','Подготовить сообщение','Бот пока не подключён. Можно подготовить текст и отправить его лично в Telegram или по почте.','Введи @username или электронную почту.','Проверь сообщение','Автоматической отправки не было. Выбери канал и отправь сообщение в приложении.','Открыть Telegram','Написать на почту','Изменить','Отправляем…','Заявка доставлена','Команда получила заявку в Telegram.','Закрыть','Нет подтверждения доставки. Проверь связь или отправь сообщение вручную.','Новая заявка','Имя','Контакт','Цель','Выбрано','Скопировать','Скопировано','Если тебе нет 18 лет, заполни анкету вместе с родителем.','Укажи имя.'],
en:['Request info','Chat on Telegram','Discuss your learning plan','This is a consultation request. Enrollment and payments are not open yet.','Your name','Telegram or email','Programs','Help me choose','What would you like to build?','Optional','I agree to share my form details with the QISONA Academy team on Telegram so they can reply.','Send request','Prepare message','The bot is not connected yet. Prepare a message to send via Telegram or email.','Enter @username or an email address.','Review your message','Nothing was sent automatically. Choose a channel and send the message in the app.','Open Telegram','Email us','Edit','Sending…','Request delivered','The team received your request on Telegram.','Close','Delivery unconfirmed. Check your connection or send a message manually.','New request','Name','Contact','Goal','Selected','Copy','Copied','If you are under 18, fill this in with a parent.','Enter your name.'],
ka:['განაცხადის დატოვება','მოგვწერე Telegram-ში','განვიხილოთ სწავლა','ეს კონსულტაციის მოთხოვნაა. ჩაწერა და გადახდა ჯერ არ დაწყებულა.','რა გქვია?','Telegram ან ელფოსტა','მიმართულებები','დამეხმარეთ არჩევაში','რისი შექმნა გსურს?','არასავალდებულო','თანახმა ვარ, პასუხის მისაღებად ჩემი მონაცემები Telegram-ით გადაეცეს QISONA Academy-ს გუნდს.','განაცხადის გაგზავნა','წერილის მომზადება','ბოტი ჯერ არ არის ჩართული. მოამზადე წერილი და გაგზავნე Telegram-ით ან ელფოსტით.','მიუთითე @username ან ელფოსტა.','შეამოწმე წერილი','წერილი ავტომატურად არ გაგზავნილა. აირჩიე არხი და გაგზავნე აპიდან.','გახსენი Telegram','ელფოსტით გაგზავნა','შეცვლა','იგზავნება…','განაცხადი მიღებულია','გუნდმა შენი განაცხადი Telegram-ში მიიღო.','დახურვა','მიღება ვერ დადასტურდა. შეამოწმე კავშირი ან თავად გაგზავნე.','ახალი განაცხადი','სახელი','კონტაქტი','მიზანი','არჩეულია','კოპირება','დაკოპირდა','თუ 18 წლამდე ხარ, შეავსე მშობელთან ერთად.','მიუთითე სახელი.'],
tr:['Başvuru bırak','Telegram ile yaz','Eğitimi konuşalım','Bu bir görüşme talebidir. Kayıt ve ödeme henüz açılmadı.','Adın','Telegram veya e-posta','Programlar','Seçim için yardım istiyorum','Ne yapmak istersin?','İsteğe bağlı','Bana yanıt verilmesi için form bilgilerimin Telegram üzerinden QISONA Academy ekibine iletilmesini kabul ediyorum.','Talebi gönder','Mesaj hazırla','Bot henüz bağlı değil. Mesajını hazırlayıp Telegram veya e-posta ile gönderebilirsin.','@username veya e-posta adresini gir.','Mesajını kontrol et','Otomatik gönderim yapılmadı. Bir kanal seçip mesajı uygulamadan gönder.','Telegram aç','E-posta yaz','Düzenle','Gönderiliyor…','Talep iletildi','Ekip talebini Telegram üzerinden aldı.','Kapat','Teslimat doğrulanamadı. Bağlantını kontrol et veya kendin gönder.','Yeni talep','Ad','İletişim','Hedef','Seçilen','Kopyala','Kopyalandı','18 yaşından küçüksen bir ebeveynle birlikte doldur.','Adını gir.']
}[lang];
const $8=s=>document.querySelector(s),telegram='https://t.me/QisonaRRL',mail='qisonaletodiani@gmail.com';
const copy10={
ru:'Свяжитесь с нами|Напишите нам напрямую|Оставьте контакт, и мы сами свяжемся с вами.|Телефон|Любой способ|Телефон, ник или ссылка|Вопрос или отзыв|Как с вами связаться?|Программа и тариф|Оставьте заявку|Ваше имя|Где вам ответить?|Сообщение|Укажите номер с кодом страны|Ник или ссылка на профиль|Ваш контакт|Автоотправка пока недоступна. Вы сможете проверить текст и отправить его вручную.',
en:'Get in touch|Message us directly|Leave your contact details and we’ll get back to you.|Phone|Any method|Phone, username or link|Question or feedback|How can we reach you?|Program and pricing|Request a reply|Your name|Preferred channel|Message|Include the country code|Username or profile link|Contact details|Automatic delivery is unavailable. You can review your message and send it manually.',
ka:'დაგვიკავშირდით|მოგვწერეთ პირდაპირ|დაგვიტოვეთ საკონტაქტო ინფორმაცია და თავად დაგიკავშირდებით.|ტელეფონი|ნებისმიერი გზა|ნომერი, სახელი ან ბმული|კითხვა ან შეფასება|როგორ დაგიკავშირდეთ?|პროგრამა და ტარიფი|დატოვეთ განაცხადი|თქვენი სახელი|სად გიპასუხოთ?|შეტყობინება|მიუთითეთ ქვეყნის კოდი|სახელი ან პროფილის ბმული|თქვენი კონტაქტი|ავტომატური გაგზავნა ჯერ მიუწვდომელია. შეგიძლიათ შეამოწმოთ ტექსტი და თავად გაგზავნოთ.',
tr:'Bize ulaşın|Bize doğrudan yazın|İletişim bilgilerinizi bırakın, size biz ulaşalım.|Telefon|Herhangi bir yöntem|Telefon, kullanıcı adı veya bağlantı|Soru veya geri bildirim|Size nasıl ulaşalım?|Program ve ücret|İletişim talebi bırakın|Adınız|Tercih ettiğiniz kanal|Mesaj|Ülke kodunu ekleyin|Kullanıcı adı veya profil bağlantısı|İletişim bilgileriniz|Otomatik gönderim henüz kullanılamıyor. Mesajınızı kontrol edip kendiniz gönderebilirsiniz.'
}[lang].split('|'),x=copy10;
text[2]=x[7];text[26]=x[10];text[28]=x[12];text[13]=x[16];
const connect=$8('#connect9');
connect.querySelector('h2').textContent=x[0];
connect.querySelector('.channels').insertAdjacentHTML('beforebegin','<div class="reply10"><p>'+x[2]+'</p><button class="inline8" data-apply>'+text[0]+' <span>↗</span></button></div><h3>'+x[1]+'</h3>');
document.body.insertAdjacentHTML('beforeend',`
<div class="dock8"><button type="button" aria-haspopup="dialog" aria-controls="connect9"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18 3 21V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4Z"/><path d="M8 9h8M8 13h5"/></svg>${n[7]}<span>↗</span></button></div>
<dialog id="lead8" aria-labelledby="heading8"><header><small>QISONA / ACADEMY</small><button aria-label="${text[23]}">×</button></header>
<h2 id="heading8">${text[2]}</h2><form>
<p id="info8" role="status">${text[13]}</p>
<label>${L12[45]}<select name="topic">${['trial','choose','parent','rates','feedback'].map((k,i)=>`<option value="${k}">${L12[40+i]}</option>`).join('')}</select></label><div class="fields8"><label>${x[10]}<input name="person" autocomplete="given-name" maxlength="64" required></label>
<label>${x[11]}<select name="via"><option value="Other">${x[4]}</option><option value="Phone">${x[3]}</option><option>WhatsApp</option><option>Telegram</option><option>Instagram</option><option>Email</option></select></label></div>
<label><span id="hint9">${x[15]}</span><input name="contact" placeholder="${x[5]}" maxlength="240" required autocapitalize="off" spellcheck="false"></label>
<label>${x[6]}<textarea name="goal" rows="2" maxlength="400" placeholder="${text[9]}"></textarea></label>
<details><summary>${x[8]} · ${text[9]}<b></b></summary><div class="tracks8">${courses.map((c,i)=>`<label><input type="checkbox" value="${i}">${c.title}</label>`).join('')}</div>
<label>${ratesUI.title}<select name="plan">${ratesUI.options(ratesUI.plan)}</select></label>
${market.controls()}<p>${n[14]} · ${lang.toUpperCase()} — ${n[8]}</p></details>
<output id="rateSummary"></output><p>${text[32]}</p>
<p>${L12[46]} <a href="#doc-0" class="privacyLink">${L12[47]} ↗</a></p>
<button class="send8" type="submit">${text[12]}</button></form>
<div id="draft8" hidden><p role="status"></p><textarea readonly aria-label="${text[15]}" rows="6"></textarea><a class="send8" target="_blank" rel="noopener noreferrer">${text[17]} ↗</a><a>${text[18]} ↗</a><div><button>${text[30]}</button><button>${text[19]}</button></div></div>
<div id="done8" hidden><p>${text[22]}</p><button class="send8">${text[23]}</button></div></dialog>`);
const dock=$8('.dock8'),modal=$8('#lead8'),form=modal.querySelector('form'),draft=$8('#draft8'),done=$8('#done8'),title=$8('#heading8'),send=form.querySelector('button'),checks=[...form.querySelectorAll('.tracks8 input')],basket=$8('#basket');
dock.querySelector('button').onclick=window.contactPanel;
const f=form.elements;
f.via.onchange=()=>{
 const v=f.via.value,phone=v==='Phone';
 f.contact.setCustomValidity('');f.contact.inputMode=phone?'tel':v==='Email'?'email':'text';
 f.contact.autocomplete=phone?'tel':v==='Email'?'email':'off';
 f.contact.placeholder=({Other:x[5],Phone:x[13],Email:'name@example.com',WhatsApp:'+… / wa.me/…',Instagram:x[14],Telegram:x[14]})[v];
 $8('#hint9').textContent=v==='Other'?x[15]:f.via.selectedOptions[0].text
};
f.via.onchange();
f.topic.onchange=()=>{
 const t=f.topic.value;
 form.classList.toggle('noRates',t!=='rates');
 form.querySelector('details').hidden=['parent','feedback'].includes(t);
 form.querySelector('summary').firstChild.textContent=t==='rates'?x[8]:L12[56]+' · '+L12[48];
 f.person.parentElement.firstChild.textContent=t==='parent'?L12[53]:x[10];count()
};
const indexList=()=>form.querySelector('details').hidden?[]:checks.filter(i=>i.checked).map(i=>+i.value);
f.plan.onchange=f.currency.onchange=count;
function count(){let ids=indexList();$8('#rateSummary').textContent=f.topic.value==='rates'?ratesUI.summary(ids,f.currency.value,f.plan.value):'';form.querySelector('summary b').textContent=ids.length===0?'':ids.length===1?courses[ids[0]].title:text[29]+' · '+ids.length}
checks.forEach(i=>i.onchange=count);
addEventListener('ratesExpired',()=>{count();if(modal.open&&!draft.hidden&&f.topic.value==='rates')view(form)});
let busy=false;
// Private preview only. No form transport.
function view(which){form.hidden=which!==form;draft.hidden=which!==draft;done.hidden=which!==done;title.textContent=text[which===form?2:which===draft?15:21];modal.scrollTop=0}
window.launchInquiry=openForm;
function openForm(e){
 const root=e.currentTarget,topic=root.dataset.topic|| (root.closest('#winter,#detail,#basket')?'rates':root.closest('#compass-result')?'choose':'feedback');
 f.topic.value=topic;f.topic.onchange();
 form.dataset.source=root.closest('section')?.id|| (root.closest('#basket')?'basket':root.closest('#top')?'hero':'contact');

 if(connect.open)connect.close();if(basket.open)basket.close();
 let ids=[];if(e.currentTarget.closest('#basket'))try{ids=JSON.parse(memory12.local.getItem('qisona:programs:v1')||'[]')}catch{}
 f.plan.value=ratesUI.plan;if(e.currentTarget.closest('#detail,#winter'))ids=[selected];
 else if(e.currentTarget.closest('#compass-result'))ids=[...document.querySelectorAll('#shortlist [data-add]')].slice(0,1).map(b=>+b.dataset.add);
 if(root.dataset.course!==undefined)ids=[Number(root.dataset.course)];
 if(['trial','parent','feedback'].includes(topic)&&root.dataset.course===undefined)ids=[];
 form.querySelector('details').open=false;checks.forEach(c=>c.checked=ids.includes(+c.value));count();view(form);modal.showModal();document.documentElement.classList.add('applying8')
}
for(const parent of ['.detail-actions','.bag-bottom','.channels','#shortlist']){
 const el=$8(parent),b=document.createElement('button');b.type='button';b.dataset.apply='';b.textContent=text[0]+' ↗';b.className='inline8';
 if(parent==='#shortlist')el.after(b);else if(parent==='.bag-bottom')el.querySelector('p').after(b);else el.append(b)
}
$8('#winter [data-apply]').textContent=text[0]+' ↗';document.querySelectorAll('[data-apply]').forEach(b=>b.onclick=openForm);
modal.querySelector('header button').onclick=done.querySelector('button').onclick=()=>modal.close();
modal.onclose=()=>document.documentElement.classList.remove('applying8');
modal.oncancel=e=>{if(busy)e.preventDefault()};
const [copy,edit]=draft.querySelectorAll('button');
edit.onclick=()=>view(form);
copy.onclick=async()=>{let a=draft.querySelector('textarea');try{await navigator.clipboard.writeText(a.value);copy.textContent=text[31]}catch{a.focus();a.select()}};
function fallback(data,failed){
 const msg=[text[25]+' · QISONA Academy',text[26]+': '+data.person,f.via.selectedOptions[0].text+': '+data.contact,f.topic.selectedOptions[0].text,data.topic==='rates'?ratesUI.summary(data.programs,data.currency,data.plan):'',n[14]+': '+lang.toUpperCase(),n[1]+': '+market.countries[data.country],n[2]+': '+data.currency,data.programs.length&&text[6]+': '+data.programs.map(i=>courses[i].title).join(', '),data.goal&&text[28]+': '+data.goal].filter(Boolean).join('\n');
 draft.querySelector('p').textContent=text[failed?24:16];draft.querySelector('textarea').value=msg;
 const [tg,em]=draft.querySelectorAll('a');tg.href=telegram;em.href='mailto:'+mail;
 if(data.via==='WhatsApp'||data.via==='Instagram'){tg.href=data.via==='WhatsApp'?'https://wa.me/995511706008':'https://www.instagram.com/ltdn_qisona?gwpx=enJscGtnYnptemYy';tg.textContent=data.via+' ↗'}else tg.textContent=text[17]+' ↗';
 draft.querySelector('p').textContent=L12[58];
 copy.textContent=text[30];view(draft)
}
for(const input of form.querySelectorAll('input'))input.oninput=()=>input.setCustomValidity('');
form.onsubmit=async e=>{
 e.preventDefault();if(busy)return;
 const data={via:f.via.value,plan:f.plan.value,country:f.country.value,currency:f.currency.value,person:form.elements.person.value.trim(),contact:form.elements.contact.value.trim(),goal:form.elements.goal.value.trim(),lang,programs:indexList(),topic:f.topic.value,source:form.dataset.source,consent:false};
 if(!data.person){form.elements.person.setCustomValidity(text[33]);return form.reportValidity()}
 if(!validReplyChannel(data.via,data.contact)){f.contact.setCustomValidity(n[16]+' '+f.contact.placeholder);return form.reportValidity()}
 return fallback(data,false)
};
let anchor=Math.max(0,scrollY),hidden=false;
function onScroll(){
 const y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight)),diff=y-anchor;
 if(y<=10)hidden=false;
 else if(diff>10)hidden=true;
 else if(diff< -4)hidden=false;
 else {if(hidden&&diff>0||!hidden&&diff<0)anchor=y;return}
 anchor=y;dock.classList.toggle('away8',hidden);dock.inert=hidden
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
})();
