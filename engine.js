function createRotor(node){
 const data=[],tau=Math.PI*2;
 function quad(a,b,c,d,layer,material){
 let [x,y,z]=b.map((v,i)=>v-a[i]),[u,v,w]=c.map((v,i)=>v-a[i]);
 let n=[y*w-z*v,z*u-x*w,x*v-y*u],len=Math.hypot(...n)||1;
 n=n.map(v=>v/len);
 for(let pt of [a,b,c,a,c,d])data.push(...pt,...n,layer,material);
 }
 function lathe(profile,layer,m,start=0,end=tau,count=128,X=0,Y=0){
 for(let i=0;i<count;i++){
 const pt=([r,z],j)=>[X+r*Math.cos(j),Y+r*Math.sin(j),z];
 let a=start+(end-start)*i/count,b=start+(end-start)*(i+1)/count;
 profile.forEach((p,k)=>{let q=profile[(k+1)%profile.length];quad(pt(p,a),pt(q,a),pt(q,b),pt(p,b),layer,m)});
 if(end-start<6.28)for(let t of [a,b])for(let j=1;j<profile.length-1;j++)quad(pt(profile[0],t),pt(profile[j],t),pt(profile[j+1],t),pt(profile[0],t),layer,m);
 }}
 function band(r,R,z,h,L,m,...args){lathe([[r,z],[R,z],[R,z+h],[r,z+h]],L,m,...args)}
 function plate(r,R,z,h,L,m,...args){let e=.009;lathe([[r,z],[R,z],[R,z+h-e],[R-e,z+h],[r+e,z+h],[r,z+h-e]],L,m,...args)}
 for(let i=0;i<5;i++){
 let z=-.25+i*.102,L=(i-2)/2;
 plate(.621,.944,z,.074,L,1);
 band(.605,.626,z+.017,.032,L,i%2?3:0);
 band(.935,.966,z+.012,.018,L,i%2?3:0);
 for(let j=0;j<64;j++){
 let a=j*tau/64;band(.94,.984,z+.034,.037,L,j%8===0?2:1,a,a+.075,2);
 }
 if(i!==4)band(.67,.89,z+.073,.027,L,i%2?2:0);
 }
 for(let j=0;j<12;j++){
 let a=j*tau/12,b=a+tau/12;
 plate(.646,.992,.235,.061,1,j===6||j===7?2:0,a+.006,b-.006,18);
 for(let ang of [a+.061,b-.061]){
 let x=.901*Math.cos(ang),y=.901*Math.sin(ang);
 band(.001,.025,.296,.004,1,4,0,tau,18,x,y);
 band(.009,.020,.3,.006,1,5,0,tau,16,x,y);
 band(.001,.011,.301,.006,1,4,0,tau,6,x,y);
 }
 for(let k=0;k<6;k++)band(.939,.974,.296,.003,1,4,a+.16+k*.036,a+.174+k*.036,1);
 }
 band(.616,.643,.25,.033,1,3);
 band(.99,1,.21,.023,1,5);
 function tail(pts,z,h,m){
 let p=(i,t)=>[...pts[i],t];
 quad(...pts.map((_,i)=>p(i,z+h)),1,m);quad(...pts.map((_,i)=>p(i,z)),1,m);
 pts.forEach((_,i)=>{let j=(i+1)%4;quad(p(i,z),p(j,z),p(j,z+h),p(i,z+h),1,1)});
 }
 tail([[.05,.24],[.52,.24],[1.13,.955],[.66,.955]],.126,.19,0);
 tail([[.105,.264],[.498,.264],[1.072,.933],[.68,.933]],.316,.012,2);
 for(let [x,y] of [[.19,.3],[.47,.3],[.72,.89],[.98,.89]])band(.001,.016,.328,.004,1,4,0,tau,10,x,y);
 for(let j=0;j<180;j++)band(.675,j%5===0?.752:.705,.296,.298-.296,1,4,j*tau/180,j*tau/180+.004,1);
 const gl=node.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
 if(!gl)return rasterRotor(node,data);
 const program=gl.createProgram();
 function shader(type,source){
  const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s);
 }
 shader(gl.VERTEX_SHADER,`
 attribute vec3 pos,norm;
 attribute vec2 part;
 varying vec3 N,P,W;
 varying float mat;
 uniform vec4 turn;
 uniform vec2 camera;
 void main(){
 float a=turn.x,b=turn.y,c=turn.z+part.x*turn.w*.65;
 mat3 rot=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b))*mat3(cos(c),sin(c),0.,-sin(c),cos(c),0.,0.,0.,1.);
 vec3 v=pos;v.z+=part.x*turn.w*1.04;
 W=rot*v;
 P=pos;N=rot*norm;mat=part.y;
 float z=camera.x-W.z;
 gl_Position=vec4((W.xy*vec2(1.,-1.)+vec2(-.045,.05)*camera.y)*3.3,z*1.005-.16,z);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec3 N,P,W;
 varying float mat;
 uniform vec2 camera;
 float sheen(float x,float k){return exp(-abs(x)*k);}
 void main(){
 vec3 n=normalize(N);
 vec3 eye=normalize(vec3(0.,0.,camera.x)-W);
 vec3 r=reflect(-eye,n);
 float a=atan(P.y,P.x),d=length(P.xy);
 float brush=fract(sin(floor(d*1050.)*.374)*127.91)-.5;
 float sky=.26+.33*(-r.y)+.65*sheen(r.y+.35*r.x+.36,6.)+.8*sheen(r.x-.42,18.)+.55*sheen(r.x+r.y+.7,13.)+.27*cos(3.*a+2.*r.x);
 float edge=pow(1.-abs(dot(eye,n)),3.);
 float light=.25+.68*abs(dot(n,normalize(vec3(-.6,-.9,.65))));
 vec3 col=vec3(.94,.965,1.)*(.13+sky*.65+light*.22+brush*.093);
 if(mat>0.5)col=vec3(.075,.085,.097)*(.34+light+sky*1.5)+vec3(.07*sky);
 if(mat>1.5)col=vec3(.72,.99,.025)*(.5+light*.53)+vec3(.19*sky);
 if(mat>2.5)col=vec3(.79,1.,.13);
 if(mat>3.5)col=vec3(.018,.021,.024);
 if(mat>4.5)col=vec3(.88,.9,.95)*(.42+sky*.65);
 if(mat<.5&&d>.692&&d<.8&&P.z>.19){
 float tick=fract(a*38.197);
 if(tick<.104&&d<.714+.04*step(.81,fract(a*7.6394)))col*=.24;
 }
 gl_FragColor=vec4(col+edge*.17,1.);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
 for(let [name,size,offset] of [['pos',3,0],['norm',3,3],['part',2,6]]){
 let loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,32,offset*4)
 }
 const turn=gl.getUniformLocation(program,'turn'),cam=gl.getUniformLocation(program,'camera'),count=data.length/8;
 gl.enable(gl.DEPTH_TEST);
 return (a,b,c,explode,zoom)=>{
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform4f(turn,a,b,c,explode);gl.uniform2f(cam,(4.46+1.46*explode)*(1-zoom)+.13*zoom,1-zoom);gl.drawArrays(gl.TRIANGLES,0,count)
 }
}
