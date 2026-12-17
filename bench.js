// Centimetres. X points towards the feet, Y up, Z along the bar.
function benchRenderer(width,height,pixels){
 const W=width,H=height,D=new Float32Array(W*H);
 const add=(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],mul=(p,k)=>[p[0]*k,p[1]*k,p[2]*k];
 const sub=(p,q)=>add(p,mul(q,-1)),dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];
 const unit=p=>mul(p,1/(Math.sqrt(dot(p,p))||1));
 const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],tau=2*Math.PI;
 let bulk=1,plates=0,regionMap=null;
 let eye,right,up,center,scale,light;
 const base=new Uint8ClampedArray(pixels.length);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const v=14+24*Math.max(0,1-Math.hypot((x-W*.47)/W,(y-H*.41)/H)*1.55);
   const i=(y*W+x)*4;base[i]=v;base[i+1]=v+1;base[i+2]=v+4;base[i+3]=255;
 }
 function project(p,n){
   const d=sub(p,center),z=dot(d,eye),f=scale*560/(560-z);
   const diffuse=Math.max(0,dot(n,light)),rim=Math.pow(1-Math.min(1,Math.abs(dot(n,eye))),3);
   return [W*.5+dot(d,right)*f,H*.51-dot(d,up)*f,z,.38+.68*diffuse+.14*n[1]+.16*rim,
     34*rim+55*Math.pow(Math.max(0,dot(n,unit(add(light,eye)))),25)];
 }
 // Depth-tested triangle with interpolated vertex lighting.
 function tri(a,b,c,col){
   const ax=a[0],ay=a[1],bx=b[0]-ax,by=b[1]-ay,cx=c[0]-ax,cy=c[1]-ay,det=bx*cy-by*cx;
   if(Math.abs(det)<.001)return;
   const x0=Math.max(0,Math.ceil(Math.min(ax,b[0],c[0]))),x1=Math.min(W-1,Math.floor(Math.max(ax,b[0],c[0])));
   const y0=Math.max(0,Math.ceil(Math.min(ay,b[1],c[1]))),y1=Math.min(H-1,Math.floor(Math.max(ay,b[1],c[1])));
   const du=cy/det,dv=-by/det;
   for(let y=y0;y<=y1;y++){
     let u=(x0-ax)*du-(y-ay)*cx/det,v=(x0-ax)*dv+(y-ay)*bx/det;
     for(let x=x0,j=y*W+x;x<=x1;x++,j++,u+=du,v+=dv){
       const w=1-u-v;
       if(u<-.00001||v<-.00001||w<-.00001)continue;
       const z=w*a[2]+u*b[2]+v*c[2];
       if(z<=D[j])continue;
       D[j]=z;if(regionMap)regionMap[j]=col[3]||0;
       const k=w*a[3]+u*b[3]+v*c[3],s=w*a[4]+u*b[4]+v*c[4],idx=j*4;
       pixels[idx]=k*col[0]+s;pixels[idx+1]=k*col[1]+s;pixels[idx+2]=k*col[2]+s;
     }
   }
 }
 function sweep(a,b,rings,color,N=16,ref){
   if(bulk!==1&&(color===skin||color===cloth||color===dark)&&rings.length>=3&&rings.some(r=>r[1]>6)){
      rings=rings.map(([t,u,v=u])=>[t,u*bulk,v*bulk])
   }
   const axis=sub(b,a),L=Math.hypot(...axis),dir=unit(axis);
   const u=unit(cross(dir,ref||(Math.abs(dir[2])>.97?Y:Z))),v=cross(dir,u);
   let last;
   for(let j=0;j<rings.length;j++){
     const [t,ru,rv=ru]=rings[j],p=add(a,mul(axis,t)),row=[];
     const before=rings[Math.max(j-1,0)],after=rings[Math.min(j+1,rings.length-1)];
     const slope=(before[1]-after[1])/(L*(after[0]-before[0])||.001);
     for(let i=0;i<N;i++){
       const angle=tau*i/N,x=Math.cos(angle),y=Math.sin(angle);
       const q=add(p,add(mul(u,x*ru),mul(v,y*rv)));
       row.push(project(q,unit(add(add(mul(u,x),mul(v,y*(ru/(rv||1)))),mul(dir,slope)))));
     }
     if(last)for(let i=0;i<N;i++){
       let k=(i+1)%N;
       tri(last[i],row[i],row[k],color);tri(last[i],row[k],last[k],color);
     }
     last=row;
   }
 }
 function ball(p,rx,ry,rz,col,n=16){
   const r=[];for(let j=0;j<=9;j++){
     const t=Math.PI*j/9;r.push([.5-.5*Math.cos(t),ry*Math.sin(t),rz*Math.sin(t)]);
   }
   sweep(add(p,[-rx,0,0]),add(p,[rx,0,0]),r,col,n);
 }
 function tube(a,b,r,col,n=16){sweep(a,b,[[0,0],[0,r*.94],[.03,r],[.97,r],[1,r*.94],[1,0]],col,n)}
 function box(p,size,col){
   for(let k=0;k<3;k++)for(let s of [-1,1]){
     let q=p.slice(),n=[0,0,0];n[k]=s;q[k]+=size[k]*s*.5;
     const corners=[];
     for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
       let t=q.slice(),i=(k+1)%3,j=(k+2)%3;t[i]+=size[i]*a/2;t[j]+=size[j]*b/2;
       corners.push(project(t,n));
     }
     tri(corners[0],corners[1],corners[2],col);tri(corners[0],corners[2],corners[3],col);
   }
 }
 const skin=[205,193,181],dark=[34,37,43],cloth=[54,59,68],steel=[157,162,171],white=[228,228,227],red=[217,43,47];
 function model(t,err,level=2){
   const [feet,lift,grip]=err;
   const hip=57+lift*11;
   // Upholstered bench and its steel frame.
   for(const x of [-59,32]){
     box([x,3,0],[7,6,43],cloth);box([x,22,0],[6,37,6],steel);
     for(let s of [-1,1])box([x,3,21*s],[8,6.5,5],dark);
   }
   box([-14,37,0],[121,6,7],cloth);box([-14,42,0],[125,6,29],dark);
   box([-14,45,0],[124,1,28],cloth);
   box([-13,43,0],[124,0.8,29.3],red);
   // Fitted training shirt and shorts.
   sweep([-48,57,0],[16,hip,0],[[0,5,8],[.09,9,17],[.24,12.4,20],[.36,12.1,19],[.55,10,16],[.8,9,14],[1,10,15]],cloth,28);
   sweep([9,hip,0],[34,hip,0],[[0,10.4,15.3],[.45,11.6,17],[.75,11,17],[1,7,13]],dark,24);
   tube([-55,56,0],[-41,58,0],6.6,skin);
   // Head, jaw, ears, brow and hair.
   ball([-61,56,0],11.5,9.7,8.3,skin,24);
   ball([-55.5,60.2,0],6.3,5.2,6.8,skin);
   ball([-64,54,0],10,9.3,8.8,dark,24);
   ball([-68,60.5,0],5.5,5.7,8.1,dark);
   ball([-58.6,65.6,0],2.6,2.1,1.55,skin);
   ball([-54.7,65,0],.48,.5,2.45,[110,84,81],10);
   for(let s of [-1,1]){
     ball([-60,55.5,s*8.1],2,1.6,1.1,skin,12);
     ball([-60.4,64.8,3*s],.72,.44,1.35,[66,56,51],12);
     ball([-62,64.9,3.3*s],.65,.68,2.15,dark,12);
     ball([-30,63.3+lift*2,7.3*s],13,6.6,10.3,cloth);
     if(s===1)for(let j=0;j<3;j++)box([-36+j*2.1,69.6+lift*2,7*s],[1,.6,4],j===0?red:white);
     const A=[22,hip,9*s],K=[63,54+feet*7,24*s],F=[61,9+feet*10,27*s];
     sweep(A,K,[[0,10,8.6],[.22,10,9.2],[.56,8.2,7.7],[.88,6.4,5.8],[1,5.5]],skin);
     sweep(A,K,[[0,10.8,9],[.22,11.5,10],[.6,9.1,8.7],[.64,9.3,8.9]],dark);
     sweep(A,K,[[.55,9.5,9.2],[.588,9.5,9.2]],red);
     ball(K,5.9,6,5.7,skin);
     sweep(K,F,[[0,5.6],[.16,5.1],[.38,6.2],[.53,5.5],[.83,3.5],[1,3.3]],skin);
     sweep(K,F,[[.68,4.65],[.77,4.25],[1,3.9]],white);
     sweep(K,F,[[.73,4.6],[.76,4.5]],dark);
     const y=feet*10;
     sweep([54,5+y,s*27],[81,5+y,s*30],[[0,2,4],[.08,4.6,5],[.32,6.1,5.3],[.63,3.7,5.5],[.91,2.7,4.8],[1,1,2]],dark);
     ball([67,2+y,28.4*s],14.2,1.9,6,white);
     for(let j=0;j<3;j++)tube([64+j*2,10-j+y,24*s],[64+j*2,10-j+y,32*s],.53,white,8);
   }
   const barX=-22-17*t+grip*10*(1-t),barY=73+47*t;
   tube([barX,barY,-108],[barX,barY,108],1.5,white);
   for(let s of [-1,1]){
     const at=z=>[barX,barY,z*s];
     tube(at(60),at(105),2.7,steel);tube(at(61),at(64),4.4,white);
     const radius=plates?.36+.064*plates:[.35,.68,1][level];
     tube(at(65),at(71),18*radius,dark,48);tube(at(71),at(71.5),15.8*radius,red,48);
     tube(at(71.6),at(72),14.4*radius,cloth,48);tube(at(72),at(74),5,steel,24);
     tube(at(74),at(76),3.6,dark);
     for(let k=0;k<Math.floor(plates/2);k++)tube(at(76+k*4),at(79.6+k*4),16*radius,k%2?red:cloth,20);
     tube(at(45),at(46),1.65,red);
     const sh=[-39,58,s*18],wr=[barX,barY-5,38*s];
     const axis=sub(wr,sh),d=Math.hypot(...axis),n=unit(axis),pole=[17,0,s*20];
     const dir=unit(sub(pole,mul(n,dot(n,pole))));
     const dist=(31*31-26*26+d*d)/(2*d);
     const elbow=add(sh,add(mul(n,dist),mul(dir,Math.sqrt(Math.max(0,961-dist*dist)))));
     ball(sh,9.4,9,8.9,cloth);
     sweep(sh,elbow,[[0,7.1],[.22,7.7],[.5,6.6],[.8,4.7],[1,4]],skin);
     sweep(sh,elbow,[[0,8.5],[.14,8.8],[.4,7.8]],cloth);
     sweep(sh,elbow,[[.36,8.1],[.403,8]],red);
     ball(elbow,4.2,4.4,4.3,skin);
     sweep(elbow,wr,[[0,4],[.19,5.1],[.35,4.7],[.77,3.2],[1,2.9]],skin);
     sweep(elbow,wr,[[.81,3.5],[.98,3.3]],dark);
     ball(at(38),4,5.4,4.6,skin);
     for(let j=0;j<4;j++)ball(at(34.9+j*2.05).map((k,i)=>k+[1.2,2,0][i]),3.3,2.7,1.15,skin,10);
     ball([barX-2,barY-1,34*s],2.6,2.7,2,skin,10);
   }
 }
 const floor=base.slice();
 let previous='';
 function ground(){
   const key=[...eye,...center,scale].join();
   if(previous===key)return;
   previous=key;floor.set(base);
   const ox=center[0]+560*eye[0],oy=center[1]+560*eye[1],oz=center[2]+560*eye[2];
   for(let y=0;y<H;y++){
     const b=(H*.51-y)/scale,div=560*eye[1]-b*up[1];
     if(div<=0)continue;
     const r=oy/div;
     for(let x=0;x<W;x++){
       const a=(x-W*.5)/scale;
       const u=ox+r*(a*right[0]+b*up[0]-560*eye[0]),v=oz+r*(a*right[2]+b*up[2]-560*eye[2]);
       const fade=Math.max(0,1-(u*u+v*v)/48000);
       const grid=Math.max(0,1-2*Math.min(Math.abs(u-25*Math.round(u/25)),Math.abs(v-25*Math.round(v/25))));
       const shade=Math.max(0,1-u*u/9700-v*v/2200);
       const j=(y*W+x)*4,val=(12+grid*14)*fade-shade*27;
       for(let k=0;k<3;k++)floor[j+k]+=val;
     }
   }
 }
 const fitness=fitnessScene({add,sub,mul,unit,dot,cross,X,Y,Z,tube,sweep,ball,box,skin,dark,cloth,steel,white,red});
 return function draw(t,cam,err=[0,0,0],id=6){
   const {yaw:a,pitch:b,zoom}=cam;
   eye=[Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)];
   right=[Math.cos(a),0,-Math.sin(a)];up=cross(eye,right);
   center=cam.focus||[0,59,0];scale=Math.min(W/245,H/190)*zoom;
   light=unit(add([-.6,1,.3],mul(eye,.55)));
   if(cam.atlas){
     D.fill(-1e6);pixels.set(base);regionMap=cam.regions;regionMap.fill(0);
     drawMuscles(sweep,ball,cam.selected);
     regionMap=null;return [];
   }
   ground();D.fill(-1e6);pixels.set(floor);
   if(cam.world){
     fitness(cam.world,t);
     if(cam.world.phase==='walk')return [];
   }
   bulk=cam.growth ? .9+cam.growth.mass*.29 : 1;
   plates=cam.growth?.rank||0;
   if(id!==6){fitness(id,t,cam.world?.level,plates);bulk=1;return []}
   model(t,err,cam.world?.level);bulk=1;
   return [[66,7+err[0]*10,27],[24,57+11*err[1],11],[-22-17*t+err[2]*10*(1-t),73+47*t,0]].map(p=>project(p,Y));
 };
}
