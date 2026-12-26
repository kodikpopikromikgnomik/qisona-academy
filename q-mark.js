// QISONA mark: a single connected typographic outline with a cut counter.
import * as THREE from './three/three.module.min.js';
const angle=-Math.PI/4, outerRadius=1, innerRadius=.655, halfStem=.158;
const local=(u,v)=>[u*Math.cos(angle)-v*Math.sin(angle),u*Math.sin(angle)+v*Math.cos(angle)];
function loop(radius,tail) {
  const d=Math.asin(halfStem/radius), a=angle+d, b=angle+2*Math.PI-d;
  return [...Array.from({length:97},(_,i)=>{const t=a+(b-a)*i/96;return [radius*Math.cos(t),radius*Math.sin(t)]}),...tail.map(([u,v])=>local(u,v))];
}
const outer=loop(outerRadius,[[1.365,-halfStem],[1.405,-.112],[1.405,.112],[1.365,halfStem]]);
const counter=loop(innerRadius,[[.305,-halfStem],[.267,-.111],[.267,.111],[.305,halfStem]]);
const outline=[outer,counter];
export function createQGeometry(){
 const trace=(path,points)=>{points.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));path.closePath();return path;};
 const shape=trace(new THREE.Shape(),outer);
 shape.holes.push(trace(new THREE.Path(),[...counter].reverse()));
 const geometry=new THREE.ExtrudeGeometry(shape,{depth:.235,bevelEnabled:true,bevelThickness:.045,bevelSize:.038,bevelSegments:4,steps:1,curveSegments:32});
 geometry.translate(0,0,-.1175);
 geometry.computeVertexNormals();
 return geometry;
}
export function qMarkPath(scale=45,cx=0,cy=0){
 return outline.map(points=>points.map(([x,y],i)=>(i?'L':'M')+(cx+x*scale).toFixed(2)+' '+(cy-y*scale).toFixed(2)).join(' ')+'Z').join(' ');
}
export function qMarkSvg(id,{scale=45,cx=0,cy=0,depth=4}={}){
 const p=qMarkPath(scale,cx,cy);
 return `<path d="${p}" transform="translate(${depth*.55} ${depth})" fill="#795127" fill-rule="evenodd" stroke="#ab7e48" stroke-width=".8"/><path d="${p}" fill="url(#${id})" fill-rule="evenodd" stroke="#ffe8b1" stroke-width=".75" stroke-linejoin="round"/>`;
}
