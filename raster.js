function rasterRotor(canvas,data){
 const size=canvas.width=canvas.height=640,ctx=canvas.getContext('2d');
 const frame=ctx.createImageData(size,size),pixels=new Uint32Array(frame.data.buffer),depth=new Float32Array(size*size);
 const tris=new Float32Array(data),pt=new Float32Array(9);
 const pack=(r,g,b)=>0xff000000|(Math.min(255,b)<<16)|(Math.min(255,g)<<8)|Math.min(255,r);
 function triangle(color){
 let ax=pt[0],ay=pt[1],az=pt[2],bx=pt[3],by=pt[4],bz=pt[5],cx=pt[6],cy=pt[7],cz=pt[8];
 let x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(size-1,Math.floor(Math.max(ax,bx,cx))),y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(size-1,Math.floor(Math.max(ay,by,cy)));
 if(x1<x0||y1<y0)return;
 let e=bx-ax,f=by-ay,g=cx-ax,h=cy-ay,det=e*h-f*g;
 if(Math.abs(det)<.01)return;
 let du=h/det,dv=-f/det,pu=-g/det,pv=e/det;
 for(let y=y0;y<=y1;y++){
 let u=(x0-ax)*du+(y-ay)*pu,v=(x0-ax)*dv+(y-ay)*pv,idx=y*size+x0;
 for(let x=x0;x<=x1;x++,idx++,u+=du,v+=dv){
 if(u<-.00001||v<-.00001||u+v>1.00001)continue;
 let z=az+(bz-az)*u+(cz-az)*v;if(z>depth[idx]){depth[idx]=z;pixels[idx]=color}
 }
 }
 }
 return(a,b,c,explode,zoom)=>{
 pixels.fill(0);depth.fill(0);
 let camera=(4.46+1.46*explode)*(1-zoom)+.13*zoom;
 let ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
 for(let i=0;i<tris.length;i+=24){
 let part=tris[i+6],mat=tris[i+7],spin=c+part*explode*.65,cc=Math.cos(spin),sc=Math.sin(spin),skip=false;
 for(let j=0;j<3;j++){
 let k=i+j*8,x=tris[k]*cc-tris[k+1]*sc,y=tris[k]*sc+tris[k+1]*cc,z=tris[k+2]+part*explode*1.04;
 let v=y*cb-z*sb,w=y*sb+z*cb,X=x*ca+w*sa,D=camera+x*sa-w*ca;
 if(D<.08){skip=true;break}
 let scale=size*1.65/D;
 pt[j*3]=size*.5+(X-.045*(1-zoom))*scale;pt[j*3+1]=size*.5+(v-.05*(1-zoom))*scale;pt[j*3+2]=1/D
 }
 if(skip)continue;
 let nx=tris[i+3]*cc-tris[i+4]*sc,ny=tris[i+3]*sc+tris[i+4]*cc,nz=tris[i+5];
 let normal=Math.abs(nx*ca+(ny*sb+nz*cb)*sa),angle=Math.atan2(tris[i+1],tris[i])+spin;
 let lit=.48+.22*Math.cos(angle*2+1.1+a)+.21*Math.cos(angle*4-a*3)+.09*Math.sin(angle*7);
 let v=(97+160*lit)*(1-normal*.64),color;
 if(mat===0)color=pack(v*.96,v*.98,v);
 else if(mat===1)color=pack(v*.22,v*.24,v*.27);
 else if(mat===2)color=pack(136+65*lit,185+70*lit,8+14*lit);
 else if(mat===3)color=0xff35ffcd;
 else if(mat===4)color=0xff141310;
 else color=pack(v*.87,v*.9,v);
 triangle(color)
 }
 ctx.putImageData(frame,0,0)
 }
}
