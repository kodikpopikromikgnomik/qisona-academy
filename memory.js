const memory12=(()=>{
 const keys=['academy-lang','academy-plan','academy-track','qisona-academy-interest','qisona-first-build','qisona-missions','qisona-region','qisona:programs:v1'];
 const flag='qa-choice-v1',tab=['q-switch','restore9'];let enabled=false,choice=null;
 try{choice=localStorage.getItem(flag);enabled=choice==='allow'}catch{}
 const make=(key,allowed)=>{
 let map=new Map();
 function disk(){try{return window[key]}catch{return null}}
 return {
 getItem(k){if(enabled&&allowed.includes(k))try{return disk().getItem(k)??map.get(k)??null}catch{}return map.get(k)??null},
 setItem(k,v){map.set(k,String(v));if(enabled&&allowed.includes(k))try{disk().setItem(k,v)}catch{}},
 removeItem(k){map.delete(k);if(enabled)try{disk().removeItem(k)}catch{}},
 sync(){for(const k of allowed)try{if(!enabled)disk().removeItem(k);else if(map.has(k))disk().setItem(k,map.get(k))}catch{}}
 }}
 const local=make('localStorage',keys),session=make('sessionStorage',tab);
 return {local,session,get choice(){return choice},choose(v){choice=v;enabled=v==='allow';local.sync();session.sync();try{localStorage.setItem(flag,v);return true}catch{return false}},reset(){for(const k of keys.slice(2).filter(k=>k!=='qisona-region'))try{localStorage.removeItem(k)}catch{}for(const k of tab)try{sessionStorage.removeItem(k)}catch{}location.reload()}}
})();
