// All dimensions are in cm. The athlete faces +X with the left/right axis on Z.
function fitnessCamera(id,k=0){
 const is=(...list)=>list.includes(id);
 let target=[0,90,0],yaw=.72,pitch=.17,z=.9;
 if(is(0,16,25)){target=[8,71,0];yaw=is(16)?1.04:.41;z=1.08;pitch=.32}
 if(is(2,40,43,44)){target=[0,30,0];yaw=.36;z=1.28;pitch=.32}
 if(is(11,14,15,28,29,30,32,33,34,35,38,39)){
   target=[9,76,0];z=1.04;
   if(is(32,33,11)){target=[12,91,0];z=.91}
   if(is(34,38,39)){target=[30,69,0];yaw=.44;z=1.13}
 }
 if(is(12,13,14,15,17,18,19,30,31))yaw=1.17;
 if(is(15,17))yaw=-.92;
 if(is(20,21)){z=.76;target=[0,108,0];yaw=.37}
 if(is(22,23,24,26,27,9,10,35))yaw=.42;
 if(is(22,23,24)){target=[17,102,0];z=.81}
 if(is(32,33)){yaw=-.52;target=[12,99,0];z=.84}
 if(id===35)yaw=.19;
 if(id===34){target=[36,69,0];z=1.02}
 if(id===31)z=.8;
 if(is(36,37,1))yaw=.49;
 if(is(41,42))yaw=-.46;
 if(is(3,4,45,46,47,49,50)){target=[0,id===3?60:38,0];z=id===49?1.03:1.16;pitch=.31;yaw=.26}
 if(is(5,48)){target=[0,123,0];z=.67;yaw=.92}
 if(is(7,51,52)){target=[0,91,0];yaw=.52;z=.82}
 if(is(8,53,54)){target=[0,88,0];yaw=.75;z=.83}
 const high=is(2,40,43,44)?[ -36,30,0 ]:is(0,16,25)?[34,89,0]:[target[0]+9,target[1]*1.55,0];
 const low=is(2,40,43,44)?[40,26,0]:[is(34,38,39)?65:11,34,0];
 const views=[[yaw,pitch,z,target],[.015,.085,z,target],[1.57,.09,z,target],[yaw,.18,z*1.77,high],[.42,.22,1.84,low],[0,1.557,.95,[0,74,0]]];
 const [a,b,zoom,focus]=views[k];return {yaw:a,pitch:b,zoom,focus:focus.slice(),base:z};
}
function fitnessScene(api){
 const {add,sub,mul,unit,dot,cross,X,Y,Z,tube,sweep,ball,box,skin,dark,cloth,steel,white,red}=api;
 const len=p=>Math.hypot(...p),mix=(a,b,t)=>add(a,mul(sub(b,a),t));
 const sin=Math.sin,cos=Math.cos,pi=Math.PI;
 const offset=(p,x,y,z=0)=>add(p,[x,y,z]);
 function link(a,b,guide,L=31,R=30){
   const v=sub(b,a),d=len(v),n=unit(v),u=unit(sub(guide,mul(n,dot(n,guide))));
   const l=(L*L-R*R+d*d)/(2*d);
   return add(add(a,mul(n,l)),mul(u,Math.sqrt(Math.max(0,L*L-l*l))));
 }
 function ring(a,b,from,to,r,c){tube(mix(a,b,from),mix(a,b,to),r,c,12)}
 let tier=2,stack=0;
 function dumbbell(p,dir=Z,r=8){
   r*=stack?.42+.069*stack:[.54,.76,1][tier];
   const q=d=>add(p,mul(unit(dir),d));
   tube(q(-13),q(13),1.4,steel);
   for(let s of [-1,1]){
     tube(q(s*7),q(s*12),r,dark,12);tube(q(s*12),q(s*12.6),r*.79,red,12);
     tube(q(s*12.7),q(s*13.4),r*.64,cloth,12);tube(q(s*13.4),q(s*14.2),r*.23,steel,12)
   }
 }
 function wire(a,b,color=steel,r=.65){tube(a,b,r,color,8)}
 function bar(p,w,dir=Z,r=1.6){tube(add(p,mul(dir,-w)),add(p,mul(dir,w)),r,steel)}
 function post(x,z,h=200){
   box([x,h/2,z],[5,h,6],cloth);box([x,2,z],[22,4,22],dark);
   for(let j=16;j<h;j+=14)ball([x,j,z+3.1],.9,.9,.35,steel,6);
 }
 function pulley(a,b){
   const [x,y,z]=a;post(x,z,Math.max(140,y+7));bar(a,4,Z,5);bar(a,4.5,Z,2.4);
   wire(a,b);ball(mix(a,b,.95),1.6,1.6,1.6,red,8);
 }
 function seat(x,h,w=43,back=false,z=0){
   box([x,h-4,z],[w,8,31],dark);box([x,h-1,z],[w+.3,1,31.4],red);
   box([x,(h-8)/2,z],[7,h-8,7],steel);box([x,2,z],[w,4,40],cloth);
   if(back){box([x-w*.5,h+30,z],[8,62,33],dark);box([x-w*.5,h+59,z],[8.4,1.4,33.4],red)}
 }
 function limb(A,E,H){
   ball(A,8.7,8.6,8.6,cloth);
   sweep(A,E,[[0,6.8],[.27,7.7],[.58,6.2],[.87,4.3],[1,4]],skin);
   sweep(A,E,[[0,8.5],[.15,8.7],[.39,7.8]],cloth);
   ring(A,E,.34,.39,8,red);ball(E,4.1,4.1,4.1,skin);
   sweep(E,H,[[0,4],[.22,5.1],[.43,4.4],[.77,3.14],[.9,3.3],[1,3.6]],skin);
   ring(E,H,.72,.82,3.55,dark);ball(H,4.5,4.8,4.4,skin);
   for(let n=-1;n<=1;n++)ball(offset(H,2.3,1.65*n),2.8,1.45,3.8,skin,8);
 }
 function leg(A,K,F,s,footAngle=0){
   sweep(A,K,[[0,9.4],[.24,10.2],[.57,8.3],[.84,6.2],[1,5.4]],skin);
   sweep(A,K,[[0,10.5],[.23,11.6],[.59,9.1],[.63,9.3]],dark);ring(A,K,.55,.585,9.7,red);
   ball(K,5.8,5.9,5.8,skin);
   sweep(K,F,[[0,5.35],[.16,5],[.35,6.3],[.55,5.5],[.85,3.7],[1,3.3]],skin);
   sweep(K,F,[[.65,4.95],[.77,4.35],[1,3.9]],white);ring(K,F,.72,.76,4.69,dark);
   const pt=(x,y,z=0)=>offset(F,x*cos(footAngle)-y*sin(footAngle),x*sin(footAngle)+y*cos(footAngle),z*s);
   sweep(pt(-7,-4),pt(20,-4,2),[[0,2,4],[.09,4.3,5],[.34,6.3,5.3],[.68,3.5,5.5],[.94,2.7,4.7],[1,1,2.5]],dark);
   sweep(pt(-7,-7.4),pt(21,-7.4,2),[[0,.5,3],[.09,1.55,5.5],[.9,1.5,5.5],[1,.6,3]],white);
   for(let j=0;j<3;j++)wire(pt(4+j*2,1-j,-3),pt(4+j*2,1-j,4),white,.52);
 }
 function body(P,U,f,shrug){
   const xyz=(h,d,z=0)=>add(add(add(P,mul(U,h)),mul(f,d)),[0,0,z]);
   sweep(xyz(-6,0),xyz(59,0),[[0,9,14],[.21,10,14],[.43,9.7,14.6],[.67,11.3,18.4],[.82,12.3,20],[.96,10,16],[1,6,8]],cloth,24,Z);
   sweep(xyz(-10,0),xyz(7,0),[[0,5,10],[.25,10,16],[.55,11.4,16.4],[1,10.7,15.7]],dark,20,Z);
   tube(xyz(54,0),xyz(68,1),6.6,skin);
   const head=xyz(73,2);
   ball(head,9.1,10.4,8.5,skin,20);ball(xyz(68,6),6,6.1,6.5,skin);
   ball(xyz(76,-.5),9.6,9.7,8.9,dark,20);ball(xyz(80,4),7.5,5.4,8.6,dark);
   ball(xyz(71,11),2.25,2.2,1.5,skin,12);ball(xyz(67.7,11.3),.6,.42,2.25,[100,79,72],10);
   for(let s of [-1,1]){
     ball(xyz(72,1,8.2*s),1.8,2.1,1.2,skin,10);
     ball(xyz(73,10.7,3.1*s),.55,.69,1.38,[61,51,47],10);
     ball(xyz(74.6,10.6,3.3*s),.72,.6,2,dark,10);
     tube(xyz(54,0,6*s),xyz(53+shrug,0,18*s),7.6,cloth);
   }
   for(let j=0;j<3;j++)tube(xyz(44,11.3,5+j*2),xyz(48,11.3,6+j*2),.73,j?white:red,8);
   return xyz;
 }
 // Bodyweight and barbell exercises. The same articulated body is used in the games.
 function loadedBar(c,r=21){
   if(stack)r*=.47+stack*.053;else if(r<20)r*=[.35,.68,1][tier];
   bar(c,109);
   for(const s of [-1,1]){
     const p=z=>offset(c,0,0,z*s);
     tube(p(63),p(104),2.5,steel);
     tube(p(66),p(74),r,dark,28);
     tube(p(74),p(75),r*.9,red,28);
     tube(p(75),p(76),r*.74,cloth,24);
     tube(p(76),p(78),5,steel);
     if(stack){for(let k=0;k<Math.floor(stack/2);k++)tube(p(79+k*4),p(82.7+k*4),r*.94,k%2?red:cloth,20)}else if(tier===2)tube(p(79),p(82),r*.77,cloth,20);
   }
 }
 function other(id,t){
   const is=(...a)=>a.includes(id);
   if(is(3,4,45,46,47)){
     const low=id===46,incline=id===3,plank=id===4,still=plank||id===47;
     const support=incline?51:0,down=still?0:t;
     const h=support+(plank?35:64-44*down)+(still?1.6*t:0);
     const ankle=[-79,18,0],anchor=low?[-45,6,0]:ankle;
     const slope=Math.asin((h-anchor[1])/(low?97:140));
     const U=[cos(slope),sin(slope),0],f=[sin(slope),-cos(slope),0];
     const P=add(anchor,mul(U,low?44:87));
     const xyz=body(P,U,f,0);
     const x=anchor[0]+Math.sqrt((low?97:140)**2-((support+64)-anchor[1])**2);
     if(incline)seat(x+3,51,38);
     else box([0,-1,0],[220,2,82],cloth);
     for(const s of [-1,1]){
       const A=xyz(0,0,s*10),K=low?[-45,6,s*11]:xyz(-43,0,s*10);
       const F=low?[-85,24,s*10]:[-79,18,s*10];
       leg(A,K,F,s,-1.38);
       const S=xyz(53,0,18*s),H=plank?offset(S,30,6-S[1]):[x,support+5,s*24];
       const E=plank?offset(S,0,6-S[1]):link(S,H,[-1,0,.96*s]);
       limb(S,E,H);
       if(!plank)tube(H,offset(H,10,-2),2.9,skin);
     }
   }else if(is(5,48)){
     const assisted=id===5;
     const P=[-7-8*t,113+58*t,0],xyz=body(P,[-.03,.99955,0],[.99955,.03,0],0);
     bar([0,221,0],82,Z,2.2);
     for(const s of [-1,1]){
       post(0,78*s,223);
       const S=xyz(53,0,19*s),H=[0,221,36*s],A=xyz(0,0,10*s);
       const K=offset(A,7,-43),F=offset(K,assisted?-43:-13,assisted?1:-42);
       leg(A,K,F,s,assisted?-1.35:-.54);limb(S,link(S,H,[-.48,-.8,s]),H);
     }
     if(assisted){
       box([-8,P[1]-53,0],[40,9,43],cloth);
       box([-9,(P[1]-57)/2,0],[6,P[1]-57,6],steel);
       box([-9,3,0],[46,6,54],dark);
     }
   }else if(id===49){
     const xyz=body([-26,54,0],X,[0,-1,0],0);
     box([0,-1,0],[250,2,85],cloth);
     for(const s of [-1,1]){
       const S=xyz(53,0,18*s),A=xyz(0,0,10*s);
       const q=s===1?pi*t/2:0;
       const H=offset(S,60*sin(q),-49*cos(q));
       const k=s===-1?pi*t/2:0;
       const K=offset(A,-44*sin(k),-48*cos(k)),F=offset(K,-43,4);
       limb(S,mix(S,H,.5),H);leg(A,K,F,s,-1.3);
     }
   }else if(id===50){
     const h=12+27*t,a=Math.asin((h-12)/60);
     const xyz=body([0,h,0],[-cos(a),-sin(a),0],[-sin(a),cos(a),0],0);
     box([0,-.5,0],[184,1,72],cloth);
     for(const s of [-1,1]){
       const A=xyz(0,0,s*10),S=xyz(53,0,s*19);
       const F=s===1?[60,9,15]:[69,h+53,-13];
       leg(A,s===1?link(A,F,Y):mix(A,F,.5),F,s,s>0?0:1.88);
       limb(S,[-23,6,25*s],[6,6,29*s]);
     }
   }else if(is(7,51,52)){
     const u=id===51?Math.min(1,t*1.38):t;
     const tilt=.12+.48*u,U=[sin(tilt),cos(tilt),0],f=[cos(tilt),-sin(tilt),0];
     const P=[-1-26*u,95-44*u,0],xyz=body(P,U,f,0);
     const C=xyz(56,-10);loadedBar(C,17);
     for(const s of [-1,1]){
       const A=xyz(0,0,9*s),F=[-1,9,21*s],S=xyz(53,0,19*s),H=offset(C,0,0,40*s);
       leg(A,link(A,F,[1,0,.22*s],44,44),F,s);
       limb(S,link(S,H,[-.62,-1,0]),H);
     }
   }else if(is(8,53,54)){
     const rdl=id===54,u=rdl?1-t:id===53?(t<.22?t*1.65:t<.53?.363:.363+(t-.53)*.637/.47):t;
     const angle=(rdl?1.18:1.12)*(1-u);
     const P=[-5-(rdl?34:28)*(1-u),95-(rdl?11:36)*(1-u),0];
     const xyz=body(P,[sin(angle),cos(angle),0],[cos(angle),-sin(angle),0],0);
     const S0=xyz(53,0),cx=8;
     const C=[cx,Math.max(22,S0[1]-Math.sqrt(60**2-(S0[0]-cx)**2)),0];
     loadedBar(C,22);
     for(const s of [-1,1]){
       const A=xyz(0,0,9*s),F=[-3,9,14*s],S=xyz(53,0,19*s),H=offset(C,0,0,s*25);
       leg(A,link(A,F,[1,0,.07*s],44,44),F,s);limb(S,mix(S,H,.51),H);
     }
   }
 }


 // The training hall and the park share the athlete's coordinate system.
 function world(game){
   const {sport,walk,x,elapsed,phase,round}=game;
   const park=sport===1,arena=sport===2;
   const accent=[red,[79,204,164],[245,178,64]][sport];
   const night=arena?[39,32,47]:[32,40,50];
   const wide=phase==='walk';
   const stageZ=wide?-70:-145;
   const board=park?[63,90,78]:[48,49,60];
   box([0,-3,-70],[820,5,460],board);
   for(let j=-7;j<=7;j++)box([50*j,-.4,-70],[.55,.25,440],night);
   for(let j=-5;j<4;j++)box([0,-.4,j*50],[810,.25,.55],night);
   box([0,160,-290],[1450,590,8],park?[116,176,195]:night);
   if(park){
     ball([156,245,-276],43,43,7,[252,226,159]);
     for(let j=-5;j<=5;j++){
       const b=j*82,ht=112+Math.sin(j*4)*46;
       box([b,ht/2,-249],[71,ht,43],[80,115,134]);
       for(let h=19;h<ht;h+=25)box([b,h,-226],[61,7,2],[155,182,186]);
     }
     for(let x of [-295,-135,122,301]){
       tube([x,1,-174],[x,121,-174],9,[116,84,54],8);
       for(let j=0;j<3;j++)ball([x+(j-1)*29,139+35*(j%2),-176],46,54,45,j%2?[51,128,97]:[36,97,77],10);
     }
     for(let j=-8;j<=8;j++)box([40*j,36,-125],[3,72,3],cloth);
     box([0,72,-125],[670,5,4],steel);
     for(const c of [-200,185]){
       for(let s of [-1,1])tube([c+s*61,0,-94],[c+s*61,203,-94],4,dark,8);
       tube([c-63,204,-94],[c+63,204,-94],3,accent,10);
     }
   }else{
     for(let j=-4;j<=4;j++){
       box([j*87,123,-220],[78,254,10],j%2?[49,53,68]:night);
       box([j*87+37,137,-210],[3,248,5],accent);
       box([j*87,225,-204],[48,5,8],white);
     }
     box([0,177,-201],[248,63,9],dark);
     for(let j=-1;j<=1;j++){
       box([j*70,177,-194],[59,40,3],round>=j+1?accent:cloth);
       for(let k=0;k<j+2;k++)box([j*70+(k-(j+1)/2)*11,177,-191],[5,22,3],white);
     }
     for(let side of [-1,1]){
       if(arena){
         for(let c=0;c<2;c++){
           box([side*194,18+c*30,-163+c*53],[255,23,48],dark);
           for(let j=0;j<6;j++){
             const q=[side*(78+44*j),38+c*31,-162+c*53];
             tube(q,offset(q,0,29),14,[cloth,red,[77,78,98]][(j+c)%3],8);
             ball(offset(q,0,38),9,11,9,skin,8);
           }
         }
       }else{
         for(let j=0;j<2;j++){
           const p=[side*175,38+48*j,-96];
           box(p,[174,6,31],steel);
           for(let k=-2;k<=2;k++)dumbbell(offset(p,k*33,11),X,10);
         }
         for(let k of [-72,72])box([side*175+k,42,-96],[6,85,8],dark);
       }
     }
   }
   for(let k=0;k<3;k++){
     const p=[(k-1)*198,0,wide?0:-28];
     if(!wide&&k!==1)continue;
     box(p,[wide?162:275,2,wide?102:210],dark);
     box(offset(p,0,1,wide?50:104),[wide?162:275,2,3],!wide||k===round?accent:steel);
     if(wide){
       for(let n=0;n<=k;n++)box(offset(p,(n-k/2)*14,1.2,25),[7,1,20],k<=round?accent:steel);
       if(k===round){
         const y=201+6*sin(elapsed*3);
         for(let d of [-1,1])tube(offset(p,0,y,0),offset(p,d*15,y+14,0),3,accent,8);
       }
     }
   }
   // Coach, with a coloured tracksuit and a gesturing hand.
   const cx=wide?-295:-139,cz=wide?-30:-48;
   const pt=(x,y,z=0)=>[cx+x,y,cz+z];
   const reach=13*sin(elapsed*2);
   for(let side of [-1,1]){
     const foot=pt(4,9,side*17);
     tube(foot,pt(0,92,side*9),8,cloth);
     ball(foot,13,7,6,white);
     const sh=pt(0,141,side*18),el=pt(9,114,side*24),palm=side>0?pt(35,131+reach,23):pt(11,85,-18);
     tube(sh,el,7,accent);tube(el,palm,5,skin);ball(palm,5,6,5,skin);
   }
   sweep(pt(0,83),pt(0,150),[[0,10,15],[.6,12,17],[.9,13,23],[1,9,12]],accent,14);
   box(pt(12,122),[1.5,45,2],white);
   ball(pt(0,160),10,14,10,skin);ball(pt(-3,166),11,10,11,dark);
   ball(pt(4,170),14,4,12,accent);
   for(let side of [-1,1])ball(pt(9,162,side*4),1,1.4,1,dark,8);
   if(wide){
     const q=walk?sin(elapsed*10):0;
     const root=[x,94-3*Math.abs(q),0];
     const xyz=body(root,Y,X,0);
     for(let s of [-1,1]){
       const A=xyz(0,0,9*s),F=offset(root,s*20*q,9-root[1]+Math.max(0,-s*q)*7,s*13);
       leg(A,link(A,F,X,44,44),F,s);
       const S=xyz(53,0,s*19),E=offset(S,-q*s*10,-29,4*s);
       limb(S,E,offset(E,6-q*s*11,-27,0));
     }
   }
 }


 return function exercise(id,t,level=2,plates=0){
   stack=plates;
   tier=level;
   if(typeof id==='object')return world(id);
   if((id>=3&&id<9)||id>=45)return other(id,t);
   const is=(...ids)=>ids.includes(id);
   const seated=is(11,14,15,28,29,30,32,33,34,35,38,39);
   const squat=is(1,36,37),bridge=is(2,40),crunch=is(43,44),calf=is(41,42);
   const bend=is(0,16,25),lift=calf?8*t:0;
   let P=[0,94+lift,0],tilt=0;
   if(seated){P=[0,is(38,39)?62:55,0];seat(6,P[1]-10,43,is(11,28,29,30,38,39))}
   if(is(32,33))tilt=-.13;
   if(squat){
     P=[-28*t,94-40*t,0];tilt=.55*t;
     if(id===36)seat(-34,43,38);
   }
   if(bend){P=[-30,82,0];tilt=1.22;if(id!==16)seat(19,44,78,false,-23)}
   if(bridge||crunch){
     const h=bridge?12+27*t:12;
     const a=bridge?Math.asin((h-12)/60):-.36*t;
     P=[0,h,0];tilt=-pi/2-a;
     box([-6,.5,0],[180,1,69],cloth);
   }
   if(id===35){tilt=.23;box([22,94,0],[7,33,24],dark);box([22,43,0],[5,85,5],steel)}
   if(id===15){box([15,94,0],[6,41,24],dark);box([15,45,0],[5,90,5],steel)}
   if(id===25)tilt=1.32;
   const U=[sin(tilt),cos(tilt),0],f=[cos(tilt),-sin(tilt),0];
   const shrug=is(18,19)?6*t:0;
   const xyz=body(P,U,f,shrug);
   const top=xyz(53,0),sy=top[1];
   if(is(32,33)){
     const H=[21,157-57*t,0];post(77,0,197);
     tube([77,196,0],[21,196,0],2.8,cloth);bar([21,196,0],4,Z,4.8);wire([21,196,0],H);
     bar(H,id===32?54:20);
     bar([29,66,0],24,Z,5.5);tube([29,66,0],[77,66,0],2,steel);
   }
   if(id===1)dumbbell(xyz(43,24),Y,10);
   if(id===21)dumbbell([ -29*cos(-.52+2.12*t),sy+29+29*sin(-.52+2.12*t),0],Z,7);
   if(is(19,23,27,34)){
     let C=id===19?[18,sy+shrug-56,0]:id===23?[9+29*cos(.08+1.42*t),sy-30-29*sin(.08+1.42*t),0]:id===27?[6+29*sin(.18+2.33*t),sy-30-29*cos(.18+2.33*t),0]:[57-39*t,81,0];
     pulley(id===23?[63,196,0]:id===34?[118,79,0]:[53,8,0],C);bar(C,id===34?15:32);
     if(id===34)for(const s of [-1,1]){bar(offset(C,0,0,15*s),7,X);box([100,19,15*s],[5,34,19],cloth)}
   }
   if(id===22){
     const split=[20+27*cos(.05+1.45*t),sy-13-29*sin(.05+1.45*t),0];
     pulley([66,204,0],split);
   }
   if(is(14,15,29,30)){post(id===15?62:-35,0,157);box([id===15?62:-35,75,0],[13,140,28],cloth)}
   if(id===38){box([36,36,0],[7,72,8],steel);bar([26,72,0],25,Z,5)}
   for(let s of [-1,1]){
     const A=xyz(0,0,9*s);
     let F=[0,9+lift,14*s],K,foot=calf?-.44*t:0;
     if(seated){F=[46,9,16*s];K=[42,54,13*s]}
     if(id===34){F=[86,19,15*s];K=link(A,F,Y,46,45);foot=.75}
     if(is(38,39)){
       K=[43,62,13*s];const q=.13+1.78*t;
       F=offset(K,44*cos(q),-44*sin(q));foot=pi/2-q;
       if(id===38){const pad=offset(F,-6*sin(q),-6*cos(q));tube(K,pad,2.3,steel);tube(offset(pad,0,0,-9),offset(pad,0,0,9),5.4,dark)}
       else{const end=[121,7,14*s];wire(F,end,red,1.35);bar(end,6,Z,4);box([121,3,s*14],[12,6,18],dark)}
     }
     if(squat)F=[0,9,19*s];
     if(bend)F=[-16,9,17*s];
     if(id===42&&s<0){F=[-28,28,-15];foot=-.85}
     if(bridge||crunch)F=[60,9,15*s];
     if(id===31)F=[s*16,9,15*s];
     if(!K)K=link(A,F,[1,bridge||crunch?1:0,.16*s],44,44);
     leg(A,K,F,s,foot);
     if(id===40){
       const band=mix(A,K,.73);
       ring(A,K,.68,.79,8.55,[193,57,73]);
       const side=mul(unit(cross(sub(K,A),Z)),7.7);
       for(let k of [-1,1]){
         const edge=add(band,mul(side,k));
         wire(edge,[edge[0],edge[1],0],[193,57,73],2);
       }
     }
     const S=xyz(53+shrug,0,19*s);
     let E,H,guide=[-1,-.7,.38*s],weight=false,axis=Z;
     const down=(angle,r=30)=>[sin(angle)*r,-cos(angle)*r,0];
     const out=(angle,r=30)=>[.14*r,-cos(angle)*r,s*sin(angle)*r];
     if(is(0,25)&&s<0)H=[41,49,-23];
     else if(id===0){
       E=offset(S,-30*sin(1.65*t),-30*cos(1.65*t),3*s);H=offset(E,3,-29);weight=true;axis=X;
     }else if(id===1){H=xyz(43,24,s*6);guide=[0,-1,s*.35]}
     else if(bridge){E=[-23,6,25*s];H=[6,6,29*s]}
     else if(crunch){
       H=id===43?xyz(1,5,23*s):xyz(47,16,-9*s);guide=[.4,1,.85*s];
     }else if(is(36,37)){
       E=offset(S,29,-7,0);H=offset(E,30,-1,0);
     }else if(is(9,10)){
       E=add(S,down(.11+1.46*t));H=add(E,down(.27+1.47*t));H[2]+=4*s;
       if(id===9){weight=true;axis=X}else pulley([-55,9,26*s],H);
     }else if(id===11){
       H=offset(S,4,6+51*t,(31-24*t)*s);guide=[0,-.45,s];weight=true;axis=Z;
     }else if(is(12,13,14)){
       if(id!==13||s>0){
         const q=.16+1.36*t;E=add(S,out(q));H=add(E,out(q-.15));H[0]+=id===14?22:5;
         if(id===12){weight=true;axis=X}
         if(id===13)pulley([12,9,-78],H);
         if(id===14){
           H=offset(E,29,4);
           const pad=offset(E,-4,-3,6*s);
           tube(offset(S,-32,0),offset(pad,-10,0),2.3,steel);
           tube(offset(pad,-12,0),offset(pad,8,0),5,dark);bar(H,7,Y);
           tube(pad,offset(H,0,-6),2.1,steel);
         }
       }
     }else if(is(15,16,17,30,31)){
       const opening=id===30||id===31?1-t:t;
       const q=.05+1.5*opening;
       const vector=(ang,l)=>add(mul(f,cos(ang)*l),[0,0,s*sin(ang)*l]);
       E=add(S,vector(q,30));H=add(E,vector(q-.41,30));
       if(id===16){weight=true;axis=U}
       if(is(15,30)){
         const hub=[id===15?62:-35,156,0],pivot=[S[0],156,S[2]];
         tube(hub,pivot,2.5,steel);tube(pivot,[H[0],156,H[2]],2.5,cloth);
         tube([H[0],156,H[2]],offset(H,0,-8),1.9,steel);bar(H,10,Y,2.3);
       }
       if(id===17)pulley([98,sy,-73*s],H);
       if(id===31)pulley([-49,sy,112*s],H);
     }else if(id===18){E=offset(S,0,-30,6*s);H=offset(E,3,-29,s);axis=X;weight=true}
     else if(id===19)H=[18,sy+shrug-56,20*s];
     else if(is(20,21)){
       E=offset(S,1,30,-5*s);
       const q=-.52+2.12*t;
       H=[-29*cos(q),sy+29+29*sin(q),s*(id===21?5:12)];
       if(id===20)pulley([-69,35,14*s],H);
     }else if(is(22,23,24)){
       if(id!==24||s>0){
         E=offset(S,9,-29,0);
         const q=.08+1.42*t;H=offset(E,29*cos(q),-29*sin(q),(id===22?-7+10*t:0)*s);
         if(id===22)wire([20+27*cos(.05+1.45*t),sy-13-29*sin(.05+1.45*t),0],H,dark,1.6);
         if(id===24)pulley([65,193,20],H);
       }
     }else if(id===25){
       E=add(S,mul(U,-30));H=offset(E,-29*sin(t*1.28),-29*cos(t*1.28),5*s);weight=true;axis=X;
     }else if(is(26,27,28)){
       E=offset(S,6,-30,3*s);H=add(E,down(.18+2.33*t,29));
       if(id!==27){weight=true;H[2]+=s*5}
     }else if(id===29){
       H=offset(S,16+43*t,-7+6*t,(13-9*t)*s);
       guide=[-.3,-1,1.2*s];
       const axle=[-33,156,34*s];
       tube([-33,156,0],axle,2.5,steel);tube(axle,offset(H,0,0,s*11),2.7,cloth);bar(H,12);
     }else if(is(32,33)){
       H=[21,157-57*t,(id===32?40:20)*s];guide=[-.45,-1,s];
       if(id===33)bar(H,7,X);
     }else if(id===34){H=[57-39*t,81,s*15];guide=[-1,-.8,.7*s]}
     else if(id===35){
       H=offset(S,48-46*t,-33,6*s);guide=[-1,-.1,.4*s];weight=true;axis=X;
     }else if(is(38,39))H=[13,60,22*s];
     else if(calf){
       post(53,22*s,130);H=[53,122,22*s];guide=[-.35,-1,.18*s]
     }
     if(!H){E=offset(S,0,-30,6*s);H=offset(E,5,-29)}
     if(!E)E=link(S,H,guide);
     limb(S,E,H);
     if(weight)dumbbell(H,axis);
   }
 };
}


