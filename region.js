(()=>{
const {currency,country,names:n,countries,controls,demo,money}=market;
const $r=q=>document.querySelector(q);
const links=['https://t.me/QisonaRRL','https://wa.me/995511706008','https://www.instagram.com/ltdn_qisona?gwpx=enJscGtnYnptemYy','mailto:qisonaletodiani@gmail.com'];
const labels=['Telegram','WhatsApp','Instagram','Email'];
const paths=['<path d="M21 3 3 11l5 2 10-7-8 9 7 5z"/>','<path d="M4 17a9.5 9.5 0 1 1 3 3L2 22z"/><path d="M8 7c-2 2 0 5 2 7s6 4 7 1l-3-2-1 1-3-3 1-1z"/>','<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".65"/>','<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 7 9 7 9-7"/>'];
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+paths[i]+'</svg>';
const anchor=i=>'<a href="'+links[i]+'" rel="noopener noreferrer" target="_blank">'+icon(i)+'<span>'+labels[i]+'</span><i>↗</i></a>';
const dialog=(id,title,content)=>'<dialog class="panel9" id="'+id+'" aria-label="'+title+'"><button class="close9" aria-label="'+n[15]+'">×</button><small>QISONA / ACADEMY</small><h2>'+title+'</h2>'+content+'</dialog>';
document.body.insertAdjacentHTML('beforeend',dialog('settings9',n[0],'<form>'+controls()+'<p>'+n[8]+'</p><button class="apply9">'+n[4]+'</button></form>')+dialog('connect9',n[7],'<div class="channels">'+links.map((_,i)=>anchor(i)).join('')+'</div>'));
const settings=$r('#settings9'),connect=$r('#connect9');
for(const el of [settings,connect])el.querySelector('button').onclick=()=>el.close();
const openContacts=e=>{e.preventDefault();connect.showModal()};
$r('#links a[href="#contacts"]').onclick=openContacts;
$r('#contacts .channels a').after(...[1,2].map(i=>{let t=document.createElement('template');t.innerHTML=anchor(i);let a=t.content.firstChild;a.querySelector('span').innerHTML='<small>'+labels[i]+'</small>'+['','+995 511 70 60 08','@ltdn_qisona'][i];return a}));
window.contactPanel=openContacts;
let fromBag=false;
window.regionDialog=(bag=false)=>{fromBag=bag;settings.querySelector('form').reset();settings.showModal()};
$r('.locale7').insertAdjacentHTML('afterend','<button class="region9" aria-label="'+n[0]+'">'+currency+' ⌄</button>');
$r('.region9').onclick=()=>regionDialog();
settings.querySelector('form').onsubmit=e=>{
 e.preventDefault();let f=e.target,c=f.elements.country.value,u=f.elements.currency.value;
 market.save(c,u);
 try{memory12.session.setItem('q-switch',JSON.stringify({target:document.documentElement.lang,quiz:window.quizSnapshot(),section:'top'}));memory12.session.setItem('restore9',JSON.stringify([scrollY,fromBag]))}catch{}
 const url=new URL(location.href);url.searchParams.set('country',c);url.searchParams.set('currency',u);if(memory12.choice!=='allow')url.hash='winter';location.assign(url)
};
try{const a=JSON.parse(memory12.session.getItem('restore9'));memory12.session.removeItem('restore9');if(a)window.addEventListener('load',()=>requestAnimationFrame(()=>{scrollTo({top:a[0],behavior:'instant'});if(a[1])$r('.headbag').click()}))}catch{}
const amount=$r('#amount'),rate=demo[0];
amount.textContent=money(rate+3);
$r('.challenge-desc').textContent=$r('.challenge-desc').textContent.replace(/1[ ,]500 ₽/,money(rate)).replace(/4[ ,]500 ₽/,money(rate*3));
$r('#lab .code').querySelectorAll('div').forEach(line=>{if(line.textContent.includes('1500'))line.lastChild.textContent=' = '+rate});
$r('#lab .product').querySelectorAll('strong').forEach(x=>{if(x.textContent.includes('1 500'))x.textContent=money(rate)});
$r('.challenge-desc').insertAdjacentHTML('afterend','<p class="practice9">'+n[17]+'</p>');
$r('#catalog-add').parentElement.insertAdjacentHTML('beforebegin','<button class="price9"></button>');
$r('.terms6').insertAdjacentHTML('afterend','<p class="note9">'+n[8]+'</p>');
})();
