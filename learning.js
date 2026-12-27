(()=>{
const keys=Array.from(document.querySelectorAll('.questions6 button'));
keys.forEach((key,i)=>{
 key.onclick=()=>{
 const open=key.getAttribute('aria-expanded')==='false';
 key.setAttribute('aria-expanded',String(open));
 document.getElementById(key.getAttribute('aria-controls')).inert=!open;
 };
 key.onkeydown=e=>{
 const next={ArrowDown:(i+1)%keys.length,ArrowUp:(i+keys.length-1)%keys.length,Home:0,End:keys.length-1}[e.key];
 if(next!==undefined){e.preventDefault();keys[next].focus()}
 };
});
})();
