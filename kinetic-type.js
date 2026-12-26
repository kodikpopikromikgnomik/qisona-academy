import * as THREE from './three/three.module.min.js';
import {glyphs} from './type-glyphs.js';

// Meshes use the exact licensed display font used by the semantic heading.
function shapesFor(char) {
 const path=new THREE.ShapePath();
 for(const [op,...a] of glyphs[char].paths) {
  if(op==='M')path.moveTo(...a);else if(op==='L')path.lineTo(...a);
  else if(op==='Q')path.quadraticCurveTo(...a);else if(op==='C')path.bezierCurveTo(...a);
  else if(op==='Z')path.currentPath?.closePath();
 }
 return path.toShapes();
}
export function makeKineticType(root){
 const faceColors=[0xf7f5ed,0xd4ec54],edgeColors=[0x5d748b,0x75852b];
 const lines=['СОЗДАВАЙ','СВОЁ.'].map((line,i)=>{
  const row=new THREE.Group(),face=new THREE.MeshStandardMaterial({color:faceColors[i],roughness:.43,metalness:.18,envMapIntensity:.35}),side=new THREE.MeshStandardMaterial({color:edgeColors[i],roughness:.29,metalness:.58,envMapIntensity:.6});let offset=0;
  for(const char of line){
   const geo=new THREE.ExtrudeGeometry(shapesFor(char),{depth:.19,bevelEnabled:true,bevelSegments:4,bevelThickness:.014,bevelSize:.009,steps:1,curveSegments:12});
   const mesh=new THREE.Mesh(geo,[face,side]);mesh.position.x=offset;row.add(mesh);offset+=glyphs[char].advance-.025;
  }
  row.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(row),center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());
  const pivot=new THREE.Group();row.position.sub(center);pivot.add(row);root.add(pivot);return {pivot,size,face,side};
 });
 return {lines,layout(width,height,words,progress=1){
   lines.forEach(({pivot,size},i)=>{const a=words[i];if(!a)return;const sx=Math.max(1,(a.width-5)/size.x),sy=Math.min(sx,a.fontSize*.82/size.y);pivot.scale.set(sx,sy,sy);pivot.position.set(-width/2+a.x+a.width/2,height/2-a.y-a.height/2,0);const t=1-Math.max(0,Math.min(1,progress));pivot.rotation.set(.075+t*.10,-.23-t*.32,-.012);pivot.position.z=-t*12;});
 }};
}
