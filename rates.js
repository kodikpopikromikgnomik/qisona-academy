const winterRates=(()=>{
 // Exact end instant with UTC offset, e.g. ISO 8601. Null means no deadline approved.
 const end='2027-02-01T00:00:00+03:00',zone='Europe/Moscow',groups='CBDCCBBA',hours=[64,80,80,100],months=[2,2,2,3],minutes=60,pack=4,factor=1.25;
 // Rows A-D: first cohort, monthly, next upfront. Last pair: individual, individual C.
 const grid={
 RUB:[[11900,6490,14900],[12900,6990,16100],[16900,8990,21100],[18900,6790,23600],[2190,2690]],
 GEL:[[349,189,436],[399,219,499],[499,269,624],[549,199,686],[59,79]],
 TRY:[[6490,3490,8100],[6990,3790,8750],[8990,4790,11250],[9990,3590,12500],[990,1290]],
 USD:[[149,79,186],[169,89,211],[219,119,274],[239,85,299],[25,32]],
 EUR:[[139,75,174],[159,85,199],[199,109,249],[219,79,274],[23,29]]
 };
 const modes=['once','monthly','solo','pack'];
 const active=(now=Date.now())=>end===null||now<Date.parse(end);
 function line(i,c,m,now){
 const g=groups[i],j='ABCD'.indexOf(g),table=grid[c],row=table[j],qty=m==='monthly'?months[j]:m==='pack'?pack:1;
 const base=m==='once'?row[0]:m==='monthly'?row[1]:table[4][+(g==='C')];
 const future=m==='once'?row[2]:Math.round(base*factor),unit=active(now)?base:future;
 return {g,h:hours[j],unit,qty,total:unit*qty,next:future*qty,save:(future-unit)*qty}
 }
 function calc(ids,c,m,now=Date.now()){
 const rows=ids.map(i=>line(i,c,m,now)),sum=k=>rows.reduce((s,r)=>s+r[k],0);
 const schedule=m==='monthly'?Array.from({length:Math.max(0,...rows.map(r=>r.qty))},(_,j)=>rows.reduce((s,r)=>s+(j<r.qty?r.unit:0),0)):[];
 return {rows,total:sum('total'),next:sum('next'),save:sum('save'),schedule}
 }
 return {calc,active,end,zone,minutes,pack,modes,grid}
})();
