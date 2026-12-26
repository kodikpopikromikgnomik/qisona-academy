import * as THREE from './three/three.module.min.js';
import {RoundedBoxGeometry} from './three/RoundedBoxGeometry.js';
import {createQGeometry,qMarkSvg} from './q-mark.js';

const color = [0xe8c584,0x88d2bc,0x95b5ff,0xd4b2ef,0x8dd3ff,0xe9aa88,0xb7d89a,0xe8c584];
const mat=(c,m=.45,r=.33)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,envMapIntensity:1.55});
const alloy=mat(0xb9c6d1,.84,.24), graphite=mat(0x24354b,.67,.39), black=mat(0x0d1521,.28,.44), ceramic=mat(0xe4e9e9,.22,.36), brass=mat(0xdcb570,.82,.22);
const light=(c)=>new THREE.MeshBasicMaterial({color:c});
const boxGeo=new RoundedBoxGeometry(1,1,1,3,.055);
const sphereGeo=new THREE.SphereGeometry(1,16,12);
function group(parent,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g}
function mesh(g,geometry,material,x=0,y=0,z=0){const o=new THREE.Mesh(geometry,material);o.position.set(x,y,z);g.add(o);return o}
function box(g,w,h,d,x,y,z,m){const o=mesh(g,boxGeo,m,x,y,z);o.scale.set(w,h,d);return o}
function ring(g,r,t,x,y,z,m,arc=Math.PI*2){return mesh(g,new THREE.TorusGeometry(r,t,8,Math.max(28,Math.round(88*arc/(2*Math.PI))),arc),m,x,y,z)}
function disc(g,r,d,x,y,z,m){const o=mesh(g,new THREE.CylinderGeometry(r,r,d,48),m,x,y,z);o.rotation.x=Math.PI/2;return o}
function dot(g,r,x,y,z,m){const o=mesh(g,sphereGeo,m,x,y,z);o.scale.setScalar(r);return o}
function line(g,points,m,r=.012){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)),false,'centripetal');return mesh(g,new THREE.TubeGeometry(curve,Math.max(10,points.length*7),r,5,false),m)}
const labelCache=new Map();
function label(g,str,w,h,x,y,z,fg='#edf4f6',bg='#121f30'){
 const key=[str,fg,bg,w/h].join('|');let material=labelCache.get(key);
 if(!material){const canvas=document.createElement('canvas');canvas.width=512;canvas.height= Math.max(70,Math.round(512*h/w));const ctx=canvas.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle=fg;ctx.font='600 '+Math.floor(canvas.height*.47)+'px monospace';ctx.textBaseline='middle';ctx.fillText(str,canvas.width*.08,canvas.height*.52,canvas.width*.84);const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;material=new THREE.MeshBasicMaterial({map:tex});labelCache.set(key,material)}
 return mesh(g,new THREE.PlaneGeometry(w,h),material,x,y,z)
}
export function makeStudioEnvironment(renderer){
 const c=document.createElement('canvas');c.width=1024;c.height=512;const ctx=c.getContext('2d');
 const grad=ctx.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#506988');grad.addColorStop(.38,'#1b2b42');grad.addColorStop(.68,'#121923');grad.addColorStop(1,'#080d17');ctx.fillStyle=grad;ctx.fillRect(0,0,1024,512);
 const panel=(x,y,w,h,core,edge)=>{const a=ctx.createLinearGradient(x,y,x+w,y+h);a.addColorStop(0,edge);a.addColorStop(.24,core);a.addColorStop(.75,core);a.addColorStop(1,edge);ctx.fillStyle=a;ctx.fillRect(x,y,w,h)};
 panel(40,70,170,290,'#fff6d8','#a77c49');panel(450,72,98,350,'#e1edff','#667b9e');panel(710,170,250,70,'#f1f8ff','#7695c8');panel(260,28,150,44,'#ffffff','#c9deff');
 const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;texture.mapping=THREE.EquirectangularReflectionMapping;
 const pmrem=new THREE.PMREMGenerator(renderer);const output=pmrem.fromEquirectangular(texture);texture.dispose();pmrem.dispose();return output;
}
export function buildMark(target,hero=false){
 const model=group(target,0,0,.12), assembly=group(model,0,0,-.22);
 const scale=hero?1:0.84;model.scale.setScalar(scale);
 // Deep instrument bezel: machined bronze accents and segmented blue-black alloy.
 disc(assembly,1.66,.15,0,0,-.35,black);
 ring(assembly,1.63,.085,0,0,-.22,graphite);
 ring(assembly,1.53,.022,0,0,-.12,brass);
 ring(assembly,1.42,.022,0,0,-.14,alloy);
 for(let i=0;i<36;i++){const a=i*Math.PI/18;const tick=box(assembly,i%3===0?.12:.061,.027,.035,Math.cos(a)*1.48,Math.sin(a)*1.48,-.10,i%3===0?brass:alloy);tick.rotation.z=a}
 for(let i=0;i<4;i++){const a=Math.PI*.5*i+.14;const arc=ring(assembly,1.68,.041,0,0,-.12,i===0?brass:alloy,.63);arc.rotation.z=a;dot(assembly,.045,Math.cos(a)*1.68,Math.sin(a)*1.68,-.06,light(i===0?0xffdc92:0x9cdbfc))}
 const glyph=mesh(model,createQGeometry(),brass,0,.025,.27);
 glyph.scale.setScalar(1.09);
 const orbit=group(model,0,0,.19);
 ring(orbit,1.83,.023,0,0,0,alloy,2.0);const a=ring(orbit,1.83,.034,0,0,0,brass,.55);a.rotation.z=Math.PI;dot(orbit,.059,-1.83,0,0,light(0xffd48b));
 return {model,glyph,orbit};
}
function panel(g,w,h,x,y,z,accent,title){
 const p=group(g,x,y,z);box(p,w,h,.14,0,0,0,alloy);box(p,w-.076,h-.076,.07,0,0,.095,black);
 box(p,w-.16,.18,.018,0,h*.5-.16,.149,graphite);
 label(p,title,w-.30,.15,0,h*.5-.16,.161,'#d7e3ed','#24354b');dot(p,.026,-w*.5+.115,h*.5-.16,.177,accent);
 return p
}
function trace(g,n,m,x,y,z){for(let i=0;i<n;i++){box(g,.35+(i%3)*.10,.026,.018,x+.055*(i%2),y-i*.083,z,m)}}
function chip(g,accent){const p=group(g,0,0,.25);box(p,1.61,1.45,.19,0,0,0,graphite);box(p,1.40,1.24,.08,0,0,.13,alloy);box(p,1.20,1.04,.10,0,0,.22,black);
 for(let i=0;i<10;i++){let q=-.60+i*.134;for(const sign of [-1,1]){box(p,.039,.19,.04,q,sign*.77,.04,brass);box(p,.19,.039,.04,sign*.83,q,.04,brass)}}
 const die=box(p,.94,.71,.065,0,0,.31,accent);for(let i=0;i<7;i++){box(p,.76,.019,.016,0,-.225+i*.075,.355,black);box(p,.02,.57,.016,-.33+i*.11,0,.355,black)}
 label(p,'NPU / AI',.78,.19,0,0,.38,'#eef4f7','#121f30');return p
}
export function buildStudyModel(g,i){
 const h=mat(color[i],.42,.29);h.userData.owned=true;
 const l=light(color[i]);l.userData.owned=true;const m=group(g);
 // Distinct silhouettes: silicon package, service stack, browser, network, phone, design kit, data, inspection.
 if(i===0){
   const board=group(m);box(board,3.55,2.10,.13,0,0,-.19,graphite);
   for(let j=0;j<7;j++){const y=-.82+j*.27;line(board,[[-1.60,y,-.09],[-1.30,y,-.09],[-1.05,y*.68,-.09],[-.82,y*.68,-.09]],j%2?alloy:brass);line(board,[[.82,y*.68,-.09],[1.06,y*.68,-.09],[1.30,y,-.09],[1.60,y,-.09]],j%2?alloy:brass);dot(board,.035,-1.60,y,-.07,l);dot(board,.035,1.60,y,-.07,l)}
   chip(board,h);
 }else if(i===1){
   for(let j=0;j<3;j++){const p=group(m,(j-1)*.39,(1-j)*.49,j*.16);box(p,2.60,.79,.42,0,0,0,alloy);box(p,2.48,.65,.062,0,0,.24,black);label(p,['PY / IN','TASK / RUN','API / OUT'][j],.92,.20,-.61,.14,.29);for(let k=0;k<8;k++)box(p,.058,.24,.019,.14+k*.12,-.07,.28,graphite);dot(p,.056,.99,.14,.30,l);dot(p,.032,1.13,.14,.30,brass)}
 }else if(i===2){
   const p=panel(m,2.84,1.82,-.36,.06,0,l,'WEB / JS');
   box(p,.76,1.2,.018,-.93,-.12,.15,graphite);trace(p,9,alloy,-.98,.37,.17);
   box(p,1.65,.43,.018,.48,.30,.15,h);for(let j=0;j<3;j++){box(p,.46,.49,.023,-.05+j*.54,-.27,.15,j===1?h:graphite);box(p,.30,.027,.014,-.05+j*.54,-.37,.174,alloy)}
   const c=panel(m,1.05,1.30,1.12,-.35,.49,l,'JS');trace(c,9,h,-.14,.36,.15)
 }else if(i===3){
   const coords=[[-1.23,.54],[-1.25,-.61],[0,0],[1.23,.73],[1.23,-.70]];
   for(let q=0;q<coords.length;q++){if(q===2)continue;const [x,y]=coords[q];line(m,[[0,0,.02],[x*.45,0,.02],[x*.65,y,.02],[x,y,.02]],q%2?alloy:brass,.027);dot(m,.052,x*.65,y,.06,l)}
   coords.forEach(([x,y],j)=>{const p=group(m,x,y,.13);disc(p,j===2?.55:.35,.20,0,0,0,graphite);ring(p,j===2?.47:.28,.028,0,0,.13,j===2?brass:alloy);disc(p,j===2?.37:.21,.045,0,0,.15,j===2?h:alloy);dot(p,.045,0,0,.19,l)})
 }else if(i===4){
   const p=panel(m,1.22,2.07,-.44,.05,.22,l,'MINI APP');
   box(p,1.02,.37,.02,0,.45,.16,h);for(let j=0;j<3;j++){box(p,1.01,.26,.018,0,.076-j*.32,.16,graphite);dot(p,.045,-.38,.076-j*.32,.19,l);box(p,.53,.025,.01,.04,.076-j*.32,.18,alloy)}
   const q=group(m,.91,.03,-.01);for(let j=0;j<3;j++){box(q,.83,.44,.11,0,.57-j*.56,0,graphite);box(q,.65,.25,.02,0,.57-j*.56,.075,h);line(q,[[0,.35-j*.56,.05],[0,.15-j*.56,.05]],brass)}
 }else if(i===5){
   const p=panel(m,2.05,1.55,-.64,.18,0,l,'DESIGN SYSTEM');box(p,.65,.94,.025,-.55,-.08,.17,h);box(p,.99,.29,.025,.29,.27,.17,ceramic);for(let j=0;j<4;j++)box(p,.87,.036,.012,.29,.02-j*.10,.18,alloy);
   const sw=group(m,1.04,-.18,.24);for(let j=0;j<5;j++){const tab=group(sw,0,-.56+j*.25,j*.044);tab.rotation.z=(j-2)*.13;box(tab,.90,.63,.08,0,0,0,[graphite,h,ceramic,alloy,brass][j]);dot(tab,.028,-.32,.22,.06,black)}
 }else if(i===6){
   const db=group(m,-.95,0,.16);for(let j=0;j<3;j++){disc(db,.61,.20,0,-.60+j*.48,0,alloy);ring(db,.54,.035,0,-.60+j*.48,.12,h);box(db,.77,.15,.02,0,-.60+j*.48,.15,graphite)}
   const p=panel(m,1.87,1.49,.71,.13,.10,l,'ANALYTICS');for(let j=0;j<5;j++){const n=[.35,.63,.46,.83,1.06][j];box(p,.19,n,.11,-.61+j*.30,-.55+n/2,.22,j===4?h:alloy)}
 }else{
   const p=panel(m,2.45,1.68,-.30,.04,0,l,'AUDIT / PASS');for(let j=0;j<4;j++){box(p,.18,.18,.05,-.91,.37-j*.31,.18,j===2?brass:h);box(p,1.53,.03,.025,.10,.37-j*.31,.177,alloy)}
   const lens=group(m,1.03,-.13,.43);ring(lens,.49,.09,0,0,0,alloy);ring(lens,.39,.025,0,0,.03,brass);const glass=mesh(lens,new THREE.CircleGeometry(.38,48),new THREE.MeshPhysicalMaterial({color:0x94c4e9,metalness:.1,roughness:.08,transparent:true,opacity:.27,clearcoat:1}),0,0,.02);glass.material.userData.owned=true;const handle=box(lens,.18,.68,.18,.38,-.50,0,graphite);handle.rotation.z=.63;
 }
 return m;
}
export function makeProcess(g,active,lab){
 const nodes=[];
 for(let i=0;i<3;i++){const p=group(g,(i-1)*1.32,0,.12);box(p,1.04,1.0,.33,0,0,0,alloy);box(p,.88,.84,.08,0,0,.21,graphite);ring(p,.32,.034,0,0,.27,i===2?brass:alloy);disc(p,.25,.045,0,0,.27,black);label(p,(lab?['INPUT','LOGIC','OUTPUT']:['01','02','03'])[i],.60,.16,0,0,.312,'#f7e5b7','#0d1521');for(let j=0;j<4;j++)box(p,.055,.08,.04,-.33+j*.22,-.38,.23,i===2?brass:alloy);nodes.push(p)}
 for(let i=0;i<2;i++){let x=(i-.5)*1.32;line(g,[[x-.17,0,.05],[x+.17,0,.05]],brass,.034);dot(g,.045,x,0,.09,light(0xf8d488))}
 return nodes;
}
// Precisely shaded vector artwork for devices that lack usable WebGL.
export function studioMarkSVG(uid,hero){
 const sc=hero?1.00:.86;
 return `<g transform="translate(190 84) scale(${sc})"><defs>
 <linearGradient id="${uid}m" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff5d5"/><stop offset=".18" stop-color="#f9dda0"/><stop offset=".42" stop-color="#927044"/><stop offset=".58" stop-color="#e4b66d"/><stop offset=".82" stop-color="#f9e3b1"/><stop offset="1" stop-color="#b98f54"/></linearGradient>
 <linearGradient id="${uid}b" x1="0" y1="0" x2="0.85" y2="1"><stop stop-color="#59718b"/><stop offset=".27" stop-color="#2a3e57"/><stop offset=".55" stop-color="#0f1b2d"/><stop offset=".88" stop-color="#5a7187"/><stop offset="1" stop-color="#1b2b41"/></linearGradient>
 <radialGradient id="${uid}a"><stop stop-color="#7892ae" stop-opacity=".44"/><stop offset="1" stop-color="#101a2d" stop-opacity="0"/></radialGradient></defs>
 <ellipse rx="121" ry="78" fill="url(#${uid}a)"/><circle cx="2" cy="5" r="67" fill="#080f1c" stroke="#394a60" stroke-width="2"/><circle r="67" fill="url(#${uid}b)" stroke="#8195a8" stroke-width="1"/><circle r="59" stroke="#c7a773" stroke-width=".8" fill="#101d2e"/><circle r="54" stroke="#62839f" stroke-width=".65" fill="none"/>
 ${Array.from({length:36},(_,i)=>`<path d="M56 0h${i%3===0?6:3}" transform="rotate(${i*10})" stroke="${i%3===0?'#ead4a6':'#9aaab7'}" stroke-width="${i%3===0?1.1:.6}"/>`).join('')}
 <g class="q-float" style="transform-box:fill-box;transform-origin:center">${qMarkSvg(uid+'m',{scale:45,depth:5})}</g>
 <g class="studio-orbit"><circle r="74" fill="none" stroke="#24374c" stroke-width="1.5"/><path d="M-70 -24A74 74 0 0 1 36 -65" stroke="#e9c381" stroke-width="2" fill="none"/><path d="M68 29A74 74 0 0 1 -12 73" fill="none" stroke="#a3bfdf" stroke-width="1.4"/><circle cx="36" cy="-65" r="2.7" fill="#ffdb92"/></g>
 <path d="M-116 0h28m176 0h28" stroke="#9eb0c8" stroke-opacity=".48"/><text x="-120" y="-7" fill="#a2b1c2" font-size="5.5" font-family="monospace">STUDIO</text><text x="89" y="-7" fill="#cfba92" font-size="5.5" font-family="monospace">CORE / Q</text>
 </g>`;
}
export function studioStudySVG(uid,i){
 const c=['#e8c584','#88d2bc','#95b5ff','#d4b2ef','#8dd3ff','#e9aa88','#b7d89a','#e8c584'][i];
 const plate=(x,y,w,h,body,face='#293b50')=>`<g transform="translate(${x} ${y})"><path d="M0 0H${w}L${w+7} 7V${h+7}H7L0 ${h}Z" fill="#0b1626" stroke="#71859d" stroke-width=".8"/><rect width="${w}" height="${h}" rx="3" fill="url(#${uid}steel)" stroke="#b3c1cf" stroke-width=".8"/><rect x="4" y="4" width="${w-8}" height="${h-8}" rx="1" fill="${face}" stroke="#72869a" stroke-width=".45"/>${body}</g>`;
 const blocks=(n,x,y,w)=>Array.from({length:n},(_,j)=>`<rect x="${x+4*(j%2)}" y="${y+6*j}" width="${w-(j%3)*8}" height="2" rx="1" fill="${j%3===0?c:'#95a9bd'}"/>`).join('');
 const mini=(x,y,title)=>plate(x,y,60,65,`<text x="9" y="15" font-size="7" fill="${c}" font-family="monospace">${title}</text>${blocks(6,9,23,39)}`,'#142238');
 let core='';
 if(i===0){core=`<rect x="-112" y="-52" width="224" height="104" rx="12" fill="#273c53" stroke="#9eafbf"/>${Array.from({length:7},(_,j)=>{let y=-39+j*13;return `<path d="M-104 ${y}h20l23 ${-y*.30}h14M104 ${y}h-20l-23 ${-y*.30}h-14" stroke="${j%2?'#9badbe':'#d5a96b'}" fill="none" stroke-width="1.1"/><circle cx="-104" cy="${y}" r="2" fill="${c}"/><circle cx="104" cy="${y}" r="2" fill="${c}"/>`}).join('')}${plate(-46,-40,92,80,`<rect x="16" y="14" width="60" height="50" rx="2" fill="#0d1927" stroke="${c}"/>${Array.from({length:7},(_,j)=>`<path d="M20 ${18+j*7}h52M${23+j*7} 16v44" stroke="#6b603f" stroke-width=".9"/>`).join('')}<rect x="19" y="29" width="54" height="20" fill="#1e2b3c"/><text x="46" y="42" text-anchor="middle" fill="${c}" font-size="9" font-family="monospace">AI / NPU</text>`) }`; }
 else if(i===1){core=[0,1,2].map(j=>plate(-96+j*18,-48+j*28,152,36,`<text x="12" y="17" font-size="7" font-family="monospace" fill="#c6d6e0">${['PY INPUT','TASK RUN','API OUTPUT'][j]}</text><path d="M12 24h48" stroke="${c}" stroke-width="2"/>${Array.from({length:7},(_,k)=>`<rect x="${78+k*8}" y="11" width="4" height="14" fill="#52667c"/>`).join('')}<circle cx="139" cy="12" r="3" fill="${c}"/>`,'#101e31')).join('')}
 else if(i===2){core=plate(-100,-47,154,87,`<rect x="9" y="8" width="136" height="10" fill="#344c66"/><text x="17" y="15" fill="${c}" font-size="6" font-family="monospace">WEB / JAVASCRIPT</text><rect x="9" y="23" width="37" height="56" fill="#263951"/>${blocks(7,14,30,26)}<rect x="52" y="23" width="93" height="18" fill="${c}" opacity=".72"/>${[0,1,2].map(j=>`<rect x="${52+j*31}" y="47" width="27" height="31" fill="#48607e"/>`).join('')}`)+mini(53,-12,'JS / FILE')}
 else if(i===3){const p=[[-91,-34],[-91,35],[0,0],[86,-35],[86,35]];core=p.filter((_,j)=>j!==2).map(([x,y])=>`<path d="M0 0H${x*.55}V${y}H${x}" stroke="#a3aebf" stroke-width="2" fill="none"/><circle cx="${x*.55}" cy="${y}" r="2.5" fill="${c}"/>`).join('')+p.map(([x,y],j)=>`<g transform="translate(${x} ${y})"><circle r="${j===2?27:18}" fill="#101d2d" stroke="#a2b3c8" stroke-width="3"/><circle r="${j===2?22:14}" fill="#344a68" stroke="${c}"/><circle r="5" fill="${c}"/></g>`).join('')}
 else if(i===4){core=plate(-51,-56,65,112,`<text x="9" y="18" font-size="7" font-family="monospace" fill="${c}">MINI APP</text><rect x="9" y="25" width="47" height="26" fill="${c}" opacity=".8"/>${Array.from({length:3},(_,j)=>`<rect x="9" y="${56+j*14}" width="46" height="11" fill="#334a64"/><circle cx="16" cy="${61+j*14}" r="2" fill="${c}"/><path d="M22 ${61+j*14}h27" stroke="#9dafbf" stroke-width="1.4"/>`).join('')}`)+[0,1,2].map(j=>plate(36,-46+j*35,70,26,`<text x="9" y="16" font-family="monospace" font-size="6" fill="${c}">${['BOT','ORDER','STATUS'][j]}</text>`)).join('')}
 else if(i===5){core=plate(-104,-45,138,88,`<rect x="9" y="9" width="45" height="70" fill="${c}"/><rect x="61" y="9" width="67" height="20" fill="#d0dbe1"/><rect x="61" y="35" width="67" height="22" fill="#617890"/>${blocks(3,62,64,62)}`)+['#35485f',c,'#d7e1e4','#92b3c6','#d7b16e'].map((col,j)=>`<g transform="translate(${66+j*7} ${-30+j*13}) rotate(${-16+j*8})"><rect width="44" height="66" rx="3" fill="${col}" stroke="#b6c3ce"/><circle cx="8" cy="8" r="2" fill="#0f1826"/></g>`).join('')}
 else if(i===6){core=[0,1,2].map(j=>`<g transform="translate(-67 ${-32+j*31})"><path d="M-30 0V12C-30 25 30 25 30 12V0" fill="#668199" stroke="#c4d2da"/><ellipse rx="30" ry="12" fill="#aec6d1" stroke="${c}" stroke-width="2"/><ellipse rx="20" ry="6" fill="#354a5b"/><path d="M-20 11H20" stroke="#1b2b40"/></g>`).join('')+plate(-14,-42,116,85,`<text x="10" y="15" font-size="7" font-family="monospace" fill="${c}">LIVE DATA</text>${[25,46,34,58,51].map((h,j)=>`<rect x="${13+j*18}" y="${72-h}" width="12" height="${h}" fill="${j===3?c:'#91a8ba'}"/>`).join('')}`)}
 else {core=plate(-101,-47,164,88,`<text x="12" y="16" fill="${c}" font-family="monospace" font-size="7">AUDIT / QUALITY</text>${Array.from({length:4},(_,j)=>`<rect x="12" y="${23+j*14}" width="9" height="9" rx="1" fill="${c}"/><path d="M14 ${27+j*14}l2 2 4 -5" fill="none" stroke="#18283c" stroke-width="1.2"/><path d="M30 ${27+j*14}H115" stroke="#93a6b8" stroke-width="2"/>`).join('')}`)+`<g transform="translate(67 7)"><circle r="31" fill="#a2c6e7" fill-opacity=".26" stroke="#aabed2" stroke-width="5"/><circle r="25" fill="none" stroke="${c}"/><path d="M21 23l24 29" stroke="#b1c6d7" stroke-width="9" stroke-linecap="round"/><path d="M24 25l19 24" stroke="#1e3047" stroke-width="5" stroke-linecap="round"/></g>`}
 return `<g transform="translate(190 84)"><defs><linearGradient id="${uid}steel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b2c3d4"/><stop offset=".26" stop-color="#526a84"/><stop offset=".55" stop-color="#2a3b50"/><stop offset=".85" stop-color="#829ab2"/><stop offset="1" stop-color="#27394d"/></linearGradient></defs><ellipse rx="110" ry="15" cy="56" fill="#080f1c" opacity=".8"/><g transform="rotate(-6)">${core}</g></g>`
}

// A kinetic signal engine: an actual assembly of independent moving mechanisms.
export function buildSignalEngine(root){
 const rig=group(root);
 const mark=buildMark(rig,true);mark.model.scale.setScalar(.54);mark.model.position.z=.29;
 const frame=group(rig,0,0,-.44);
 ring(frame,1.71,.075,0,0,-.1,graphite);
 ring(frame,1.84,.022,0,0,-.14,alloy);
 ring(frame,1.54,.027,0,0,-.06,brass);
 // Recessed mechanical frame, precision machined radial calibration ticks.
 ring(frame,1.91,.039,0,0,-.22,graphite);ring(frame,1.88,.011,0,0,-.18,alloy);
 const ticks=new THREE.InstancedMesh(boxGeo,alloy,48),dummy=new THREE.Object3D();
 for(let i=0;i<48;i++){const a=i*Math.PI/24;dummy.position.set(Math.cos(a)*1.80,Math.sin(a)*1.80,-.045);dummy.rotation.set(0,0,a);dummy.scale.set(i%4===0?.104:.050,.018,.022);dummy.updateMatrix();ticks.setMatrixAt(i,dummy.matrix)}frame.add(ticks);
 for(let i=0;i<4;i++){const a=i*Math.PI/2+.24,clamp=group(frame,Math.cos(a)*1.89,Math.sin(a)*1.89,-.06);clamp.rotation.z=a;box(clamp,.25,.31,.16,0,0,0,graphite);box(clamp,.18,.23,.035,0,0,.099,alloy);dot(clamp,.026,.004,0,.132,light(i===0?0xd4ec54:0xa6c0d8));}
 
 for(let j=0;j<12;j++){
  const a=j*Math.PI/6, leg=box(frame,.31,.16,.17,Math.cos(a)*1.69,Math.sin(a)*1.69,-.02,j%3===0?brass:graphite);leg.rotation.z=a+Math.PI/2;
  for(let k=0;k<3;k++)dot(leg,.075,-.29+k*.29,0,.62,alloy);
 }
 const axis=group(rig),ringA=group(axis),ringB=group(axis);
 ring(ringA,1.39,.047,0,0,0,alloy,Math.PI*1.6);ring(ringA,1.46,.012,0,0,0,light(0x99ccff),Math.PI*1.6);
 ring(ringB,1.55,.037,0,0,0,brass,Math.PI*1.55);ring(ringB,1.58,.015,0,0,0,light(0xe9c98f),Math.PI*1.55);
 const satellites=group(rig),packets=[],packetMat=mat(0xc5ced8,.7,.25),packetLight=light(0xd4ec54),packetOff=light(0x8db0d0);
 const core=group(rig);
 const beamMat=new THREE.MeshBasicMaterial({color:0xc9f45e,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});
 const beam=new THREE.Mesh(new THREE.TorusGeometry(1,.018,8,90),beamMat);core.add(beam);
 for(let i=0;i<6;i++){
  const node=group(satellites);
  box(node,.53,.36,.19,0,0,0,alloy);box(node,.46,.29,.05,0,0,.12,graphite);
  box(node,.31,.06,.02,-.023,.053,.155,packetMat);box(node,.18,.03,.015,-.09,-.067,.155,packetMat);
  const led=dot(node,.049,.16,-.065,.16,packetOff);
  for(let j=0;j<3;j++)box(node,.08,.048,.045,-.126+j*.126,-.17,.08,brass);
  packets.push({node,led});
 }
 const sparks=group(rig);
 const sparkGeo=new THREE.SphereGeometry(.024,6,6), glints=[];
 for(let i=0;i<30;i++){const gl=mesh(sparks,sparkGeo,i%3===0?light(0xd4ec54):light(0xdab986));gl.visible=false;glints.push(gl)}
 function update(t,activation,pointer={x:0,y:0}){
   const f=Math.max(0,Math.min(1,activation)),hit=f>0&&f<1,burst=hit?Math.sin(f*Math.PI):0;
   rig.rotation.set(.16+pointer.y*.22,-.12+pointer.x*.32,.015);
   mark.glyph.rotation.y=Math.sin(t*.7)*.09+burst*.32;
   mark.model.position.z=.31+burst*.35; mark.orbit.rotation.z=t*.32+f*2.2;
   ringA.rotation.set(.64+Math.sin(t*.53)*.21+burst*.5,t*.32+f*Math.PI,0);
   ringB.rotation.set(-.75+Math.cos(t*.56)*.21,t*-.22-f*Math.PI,1.5);
   packets.forEach(({node,led},i)=>{const a=i*Math.PI/3+t*.22+f*Math.PI*.85; const r=1.89+burst*.28;
     node.position.set(Math.cos(a)*r,Math.sin(a)*r*.83,Math.sin(a)*.37+burst*.17);
     node.rotation.set(Math.sin(a)*.30,-Math.cos(a)*.27,a+Math.PI/2);
     led.material=f>.25?packetLight:packetOff;
   });
   beam.scale.setScalar(.6+f*2.1);beam.position.z=.65;beam.material.opacity=hit?.62*Math.sin(Math.PI*f):0;
   glints.forEach((g,i)=>{g.visible=hit;const a=i*2.399963;const r=.65+f*(1.55+(i%5)*.11);g.position.set(Math.cos(a)*r,Math.sin(a)*r*.82,.51+Math.sin(i*3)*.65);g.scale.setScalar(Math.max(.05,1-f))});
 }
 update(0,0);
 return {rig,mark,update};
}

export function signalEngineSVG(uid){
 const outer=studioMarkSVG(uid+'mark',true);
 // All labels are separate from the page's actual controls; the graphic is decorative.
 return `<g transform="translate(190 86)"><defs><radialGradient id="${uid}core"><stop stop-color="#557593" stop-opacity=".52"/><stop offset="1" stop-color="#101a2d" stop-opacity="0"/></radialGradient><linearGradient id="${uid}packet" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b8c5d2"/><stop offset=".43" stop-color="#495f77"/><stop offset="1" stop-color="#26374c"/></linearGradient></defs><ellipse rx="159" ry="80" fill="url(#${uid}core)"/>
 <g opacity=".55"><circle r="108" fill="none" stroke="#7692af" stroke-width=".45"/><circle r="115" fill="none" stroke="#c2ccd8" stroke-width=".6" stroke-dasharray="1 5"/>${Array.from({length:36},(_,i)=>{const a=i*Math.PI/18;return `<path d="M${(Math.cos(a)*(i%3===0?112:114)).toFixed(2)} ${(Math.sin(a)*(i%3===0?112:114)).toFixed(2)}L${(Math.cos(a)*118).toFixed(2)} ${(Math.sin(a)*118).toFixed(2)}" stroke="${i%3===0?'#dcb570':'#7894b0'}" stroke-width=".7"/>`}).join('')}</g><g class="signal-outer-rotor"><ellipse rx="129" ry="64" fill="none" stroke="#68849e" stroke-width="1"/><ellipse rx="122" ry="58" fill="none" stroke="#b2c5d9" stroke-opacity=".5" stroke-dasharray="2 7"/><path d="M-129 0A129 64 0 0 1 -21 -63M91 46A129 64 0 0 1 36 61" fill="none" stroke="#f0c983" stroke-width="1.7"/></g>
 <g class="signal-ring-tilt"><ellipse rx="98" ry="36" transform="rotate(-27)" fill="none" stroke="#b3c9e6" stroke-width="1.35"/><ellipse rx="98" ry="36" transform="rotate(33)" fill="none" stroke="#e7bc77" stroke-width="1.1"/></g>
 <g transform="translate(-190 -84) scale(1)"><g transform="translate(39 14) scale(.79)">${outer}</g></g>
 <g class="signal-packet-orbit">${Array.from({length:6},(_,i)=>{const a=i*Math.PI/3,x=Math.cos(a)*123,y=Math.sin(a)*58;return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(i*60+90)%360})"><path d="M-17 -10H16L21 -5V14H-12L-17 9Z" fill="#152238" stroke="#7b90a8" stroke-width=".7"/><rect x="-17" y="-10" width="33" height="19" rx="2" fill="url(#${uid}packet)" stroke="#b6c4d2" stroke-width=".7"/><rect x="-13" y="-7" width="25" height="13" rx="1" fill="#1d2c40"/><path d="M-10 -3H9M-10 0H2" stroke="#8da8c0" stroke-width="1.4"/><circle class="signal-led" cx="9" cy="3" r="1.5" fill="#bbd4e5"/></g>`}).join('')}</g>
 <circle class="signal-hit" r="39" fill="none" stroke="#d4ec54" stroke-width="2.2" opacity="0"/>
 <g class="signal-burst" opacity="0">${Array.from({length:18},(_,i)=>{const a=i*Math.PI/9;return `<path d="M${(Math.cos(a)*48).toFixed(2)} ${(Math.sin(a)*48).toFixed(2)}L${(Math.cos(a)*(90+i%3*9)).toFixed(2)} ${(Math.sin(a)*(90+i%3*9)).toFixed(2)}" stroke="${i%3===0?'#d4ec54':'#f1cb8b'}" stroke-width=".7"/>`}).join('')}</g></g>`;
}
