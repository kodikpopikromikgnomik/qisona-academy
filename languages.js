(()=>{
const picker=document.querySelector('.locale7 select'),lang=document.documentElement.lang;
const ids=['top','mission','compass','outcomes','lab','programs','method','pass','faq','contacts'];
const by=id=>document.getElementById(id);
let state;
try{
 memory12.local.setItem('academy-lang',lang);
 const previous=memory12.local.getItem('qisona-academy-interest');
 if(previous&&!memory12.local.getItem('academy-track')){
 const idx=courses.findIndex(c=>c.title===previous);
 if(idx>=0)memory12.local.setItem('academy-track',idx)
 }
 state=JSON.parse(memory12.session.getItem('q-switch'));
 memory12.session.removeItem('q-switch');
}catch{}
if(state?.target===lang){
 try{window.resumeQuiz(state.quiz)}catch{}
 const section=by(state.section);
 if(section&&state.section!=='top')requestAnimationFrame(()=>section.scrollIntoView({behavior:'instant'}))
}
picker.onchange=()=>{
 const target=picker.value;
 if(!['ru','ka','en','tr'].includes(target)||target===lang)return;
 let section='top';
 for(const id of ids)if(by(id)?.getBoundingClientRect().top<innerHeight*.35)section=id;
 try{memory12.session.setItem('q-switch',JSON.stringify({target,section,quiz:window.quizSnapshot()}));memory12.local.setItem('academy-lang',target)}catch{}
 location.assign('./'+(target==='ru'?'index.html?lang=ru':target+'.html')+(target==='ru'?'&':'?')+'country='+market.country+'&currency='+market.currency+(section==='top'?'':'#'+section));
};
window.addEventListener('pageshow',()=>{picker.value=lang;try{memory12.local.setItem('academy-lang',lang)}catch{}});
})();
