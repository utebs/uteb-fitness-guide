'use strict';
function streetArt(c,sport){
 const accent=['#ff545c','#46e6cd','#ffc061'][sport],park=sport===1,arena=sport===2;
 const {sin,cos,PI}=Math;
 const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 function oval(x,y,a,b,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);c.fill()}
 function poly(f,...a){c.fillStyle=f;c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fill()}
 function line(x,y,u,v,w,f){c.lineWidth=w;c.strokeStyle=f;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
 function font(s,x,y,size,color,align='center'){c.fillStyle=color;c.font='900 '+size+'px Arial';c.textAlign=align;c.fillText(s,x,y)}
 function gradient(y,to,...colors){const g=c.createLinearGradient(0,y,0,to);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
 function glow(x,y,r,f){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,'transparent');rect(x-r,y-r,r*2,r*2,g)}
 function disc(x,y,r,col){
  oval(x,y,r,r,'#090d18');oval(x,y-1,r*.9,r*.9,col);oval(x,y,r*.76,r*.76,'#212a3c');oval(x,y,r*.59,r*.59,'#101624');oval(x,y,r*.23,r*.23,'#bfc9d4');oval(x,y,r*.12,r*.12,'#151628')
 }
 function backdrop(week){
  const sky=park?['#133855','#e7918b','#ffe194']:arena?['#12131f','#603342','#bd724d']:['#10142e','#47335e','#cb5d6c'];
  rect(0,0,960,440,gradient(0,246,...sky));const sx=park?713:185;
  glow(sx,124,152,'#ffd792a8');oval(sx,124,46,46,park?'#fff1bf':'#ffaf92');
  for(let layer=0;layer<3;layer++){
   for(let j=0;j<40;j++){
    const x=j*29-14*layer,y=177+layer*33+sin(j*42+layer*11)*32;
    rect(x,y,27,302-y,['#5e48649c','#312c46','#181d32'][layer]);
    for(let a=4;a<22;a+=7)for(let b=5;b<278-y;b+=10)if(sin(x*a+b)>0)rect(x+a,y+b,3,4,'#ffce9977')
   }
  }
  if(park){
   rect(0,206,960,95,gradient(205,300,'#557489','#254154','#192d3f'));
   for(let i=0;i<100;i++)rect(sx+sin(i*75)*(i+36),209+i*.7,4+i%25,1,'#ffbd9177');
   for(let x=0;x<960;x+=60)rect(x,230,4,76,'#111e31');rect(0,231,960,5,'#111e31');
   for(let x of [28,844]){rect(x,65,9,245,'#142235');rect(x,65,93,7,accent);rect(x+86,65,9,245,'#142235');for(let j=0;j<7;j++)rect(x,117+j*26,92,5,'#142235')}
  }else{
   for(let x=0;x<960;x+=120){rect(x,0,9,298,'#15182b');rect(x,0,2,285,'#62627c')}
   for(let y of [0,85,205,259])rect(0,y,960,6,'#121425');
   rect(0,0,960,75,'#090e1e');rect(0,236,960,73,'#151a2b');
   for(let x of [56,856]){
    rect(x,80,24,209,'#0e1323');rect(x+6,80,3,209,accent);
    for(let j=0;j<3;j++){rect(x-38,183+j*40,151,6,'#44465c');for(let k=0;k<4;k++)disc(x-28+39*k,171+j*40,13+j*2,'#4d5668')}
   }
   if(arena)for(let i=0;i<50;i++){
    const x=i*20,y=214+sin(i*32)*9;
    oval(x,y,9,12,'#111423');oval(x,y+32,16,23,'#111423');if(i%5===0)line(x,y+18,x-15,y-16,6,'#111423')
   }
   for(let x of [112,480,848]){
    glow(x,45,146,accent+'66');rect(x-68,42,136,5,'#fff2df');poly('#fff5ec0c',x-68,47,x+68,47,x+180,310,x-180,310)
   }
  }
  rect(0,291,960,149,gradient(291,440,park?'#855563':'#323046','#0b1020'));
  for(let x=-800;x<1800;x+=135)line(480+(x-480)*.48,291,x,440,2,'#13172980');
  for(let y of [310,342,392])rect(0,y,960,2,'#10152691');
  rect(0,292,960,3,accent);rect(0,295,960,18,gradient(295,313,accent+'45',accent+'00'));
  const words=park?'COAST  /  TRACK':arena?'PLATFORM  /  03':'AFTER  /  HOURS';
  rect(316,31,328,50,'#080d1de6');font(words,480,63,24,'#fff');rect(334,77,73*(week+1),3,accent)
 }
 function person(x,y,scale,mass,time,pose,face,role,beat=0){
  const coach=role===1,rival=role>=2,skin=coach?'#af6954':rival?'#a96548':'#e7986b',light=coach?'#da936d':rival?'#d99263':'#ffbd84',dark=coach?'#713e3d':'#894338';
  const kit=coach?'#c5cdde':rival?(role===3?'#446481':park?'#9a4672':'#46465e'):accent,shadow=coach?'#8091ac':rival?'#27283d':['#ac293f','#177b82','#b06737'][sport];
  const run=pose==='run',moving=run||pose==='walk'||pose==='march',bend=pose==='squat'?beat*39:0,down=pose==='sad'||pose==='hurt',s=sin(time*(run?14:9)),bob=moving?-Math.abs(s)*5:sin(time*2)*1.6;
  c.save();c.translate(x,y);c.scale(scale*face,scale);c.lineCap='round';
  oval(0,1,69,7,'#070b1899');
  const hip=-93+bend+bob,shoulder=hip-69+(down?8:0),width=25+mass*13,lean=run?20:down?10:0;
  function leg(sign){
   const front=sign===1,col=front?'#353952':'#1a2033',swing=moving?s*sign:0;
   const ankle=sign*19+swing*(run?45:23),rise=moving?Math.max(0,sign*cos(time*(run?14:9)))*(run?34:16):0;
   const kx=sign*(15+bend*.47)+swing*(run?42:20)+Math.max(0,rise)*.66,ky=hip*.51-rise*.5;
   line(sign*10,hip,kx,ky,23+mass*9,col);line(kx,ky,ankle,-10-rise,15+mass*5,col);
   line(kx,ky,ankle*.45+kx*.55,ky*.55+(-10-rise)*.45,19+mass*6,col);
   line(sign*13,hip,kx,ky,4,front?'#596078':'#343e58');line(ankle,-10-rise,ankle+13,-6-rise,13,'#0b1021');
   line(ankle-5,-3-rise,ankle+20,-3-rise,5,'#e9ecfa');line(ankle,-13-rise,ankle+6,-10-rise,4,kit)
  }
  leg(-1);leg(1);
  const head=shoulder-28+(down?6:0);
  line(lean,shoulder,lean+1,head,19+mass*5,dark);
  function arm(sign){
   const x=lean+sign*width,y=shoulder+5,w=15+mass*10;
   let ex=x+sign*8,ey=y+34,hx=ex+2,hy=ey+33;
   if(moving){ex+=sign*s*(run?37:19);hx=ex+22+sign*s*14;hy=ey+(run?-18:15)-sign*s*15}
   if(pose==='reach'||pose==='victory'){const a=pose==='reach'?-.95+beat*2.4:1.25;ex=x+sign*33*cos(a);ey=y-33*sin(a);hx=ex+sign*31*cos(a+.19);hy=ey-31*sin(a+.19)}
   if(pose==='squat'){ex=x+sign*18;ey=y+26;hx=lean+sign*9;hy=y+15}
   if((coach&&sign===1&&pose==='talk')||pose==='curl'){ex=x+sign*12;ey=y+30;hx=ex+sign*(coach?29:14);hy=ey-(coach?13:30*beat)}
   if(pose==='hurt'&&sign===1){hx=lean-23;hy=y+9}
   line(x,y,ex,ey,w+3,dark);line(x,y,ex,ey,w,skin);oval(x,y+3,w*.68,w*.71,light);line(x,y+7,ex,ey,w*.46,light);
   line(ex,ey,hx,hy,w*.74,skin);line(ex,ey,ex*.61+hx*.39,ey*.61+hy*.39,w*.86,light);
   line(hx*.8+ex*.2,hy*.8+ey*.2,hx,hy,w*.82,'#151d30');oval(hx,hy+2,9,10,light);
   if(pose==='curl')disc(hx,hy,19+mass*5,accent)
  }
  arm(-1);
  let waist=18+mass*6;
  poly(shadow,lean-width,shoulder+2,lean-10,shoulder-6,lean+12,shoulder-6,lean+width,shoulder+2,waist,hip+5,-waist,hip+5);
  poly(kit,lean-width+3,shoulder+1,lean-10,shoulder-6,lean,shoulder+4,lean+11,shoulder-6,lean+width-3,shoulder+2,lean+width-6,shoulder+24,-waist+5,hip-10);
  poly('#ffffff30',lean-width,shoulder+3,lean-12,shoulder-4,lean-7,shoulder+20,lean-width+6,shoulder+25);
  c.save();c.translate(lean,shoulder+34);c.scale(face,1);font(coach?'C':rival?'09':'01',0,0,18,rival?'#fff':'#182032');c.restore();
  rect(-waist-2,hip-7,2*waist+4,11,'#151b2a');rect(-7,hip-6,14,8,'#687186');arm(1);
  c.translate(lean+(down?10:3),head);c.rotate(down?.34:run?.21:0);
  poly(skin,-16,-15,13,-13,16,4,18,7,14,9,10,21,-3,20,-15,11);
  poly(light,0,-13,13,-11,16,5,18,7,13,8,9,17,2,11);
  oval(-12,4,5,6,skin);
  poly('#12182b',-16,5,-21,-14,-13,-23,-15,-27,1,-24,13,-27,20,-16,14,-8,-2,-10,-9,2);
  if(rival&&park){oval(-20,-10,7,9,'#1e1631');line(-20,-9,-30,13,10,'#1e1631');rect(-18,-12,33,4,'#ea7491')}
  if(role===3){oval(0,-16,20,11,'#402531');poly('#402531',-11,4,2,12,14,10,11,23,-3,22)}
  if(coach){rect(-19,-19,36,11,'#273550');rect(-4,-11,31,4,accent);poly('#292137',-10,6,2,13,14,11,10,22,-3,22)}
  if(!coach&&!rival)rect(-18,-11,34,4,accent);
  line(5,-3,12,-2,2.7,'#251831');oval(10,1,1.6,2,'#17172b');line(8,11,12,10,1.6,dark);
  c.restore()
 }
 let cache,chapter=-1;
 return (g,stats)=>{
  if(chapter!==stats.week){
   chapter=stats.week;cache=document.createElement('canvas');cache.width=960;cache.height=440;
   const main=c;c=cache.getContext('2d');backdrop(chapter);c=main
  }
  c.drawImage(cache,0,0);
  const time=g.elapsed,walking=g.phase==='walk',hot=g.phase==='warm',race=g.phase==='dash',cast=g.phase==='plot'||g.phase==='response';
  for(let i=0;i<31;i++)oval((i*331+time*9)%960,286-((i*71+time*13)%209),1.45,1.45,'#ffe7c963');
  if(g.phase==='end'){
    for(let j=0;j<80;j++){
     const yy=(time*(42+j%46)+j*76)%418,xx=480+440*sin(j*53)+sin(time*2+j)*24;
     rect(xx,yy,3+3*cos(time*3+j),7,[accent,'#fff3a6','#f4f7ff'][j%3])
    }
    rect(374,129,212,77,'#0c1020ed');font(stats.week===3?'★  FINAL  ★':'★  0'+(stats.week+1)+'  ★',480,178,29,accent)
  }
  if(g.phase==='portrait'){
   person(292,374,1.22,.05,time,'idle',1,0);
   person(668,374,1.22,stats.mass,time,'idle',-1,0);
   font(g.left,292,415,23,'#fff');font(g.right,668,415,23,accent);
   font('→',480,250,44,accent);return
  }
  if(walking){
   for(let i=0;i<3;i++){
    const x=480+(i-1)*274,col=i===g.round?accent:'#76819a';
    oval(x,364,80,12,col);oval(x,361,76,10,'#11192a');
    font(i<g.round?'✓':'0'+(i+1),x,135,30,col);
    if(i===g.round){const y=148+6*sin(time*4);poly(col,x-14,y,x+14,y,x,y+15)}
   }
   person(870,316,.81,.43,time,'talk',-1,1);
   person(480+g.x*274/198,358,.92,stats.mass,time,g.walk?'walk':'idle',g.facing||1,0)
  }else if(race){
   for(let i=0;i<8;i++)rect(((i*160-time*215)%1280+1280)%1280,353,88,4,'#fff7');
   for(let y=294;y<395;y+=11)for(let j=0;j<2;j++)rect(849+j*11,y,11,11,(Math.floor(y/11)+j)%2?'#eee':'#131527');
   person(108+710*g.pace*.88,330,.79,.45,time,'run',1,2);
   person(108+760*g.pace,386,.96,stats.mass,time,'run',1,0)
  }else{
   const npc=cast&&['ego','compare','friend','hurt'].includes(g.event);
   const posing=hot?['march','reach','squat'][g.warmIndex]:g.phase==='end'||g.phase==='won'?'victory':cast&&g.event==='compare'&&g.phase==='plot'?'sad':'idle';
   if(npc){
     const big=!park&&(g.event==='compare'||g.event==='friend'&&stats.week===1);
     person(504,337,big?1.23:1.07,big?1.24:park?.28:.57,time,g.event==='ego'&&g.phase==='response'?'hurt':g.event==='ego'?'curl':'idle',-1,big?3:2,.55+.55*sin(time*6))
   }
   person(700,363,1.18,.42,time,hot?posing:'talk',-1,1,g.beat);
   person(258,373,1.24,stats.mass,time,posing,1,0,g.beat);
   if(hot){for(let j=0;j<3;j++)rect(411+j*49,239,39,6,j<g.warmIndex?accent:'#667086')}
   if(!park&&!hot&&g.phase!=='end'){
    for(let j=0;j<stats.rank;j++)disc(474+(j-(stats.rank-1)/2)*17,371,18,j%2?'#e1e6ea':accent)
   }
  }
 }
}
