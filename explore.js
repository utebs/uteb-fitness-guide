'use strict';
function installMuscles(){
 const wrap=document.createElement('section');wrap.id='muscleExplorer';
 $('#sports').before(wrap);
 const link=document.createElement('a');link.href='#muscleExplorer';link.className='goStudio';link.textContent=tr('3D kas haritası ↘','3D muscle map ↘');$('.hero .btn').after(link);
 wrap.innerHTML=`<small class="tag">UTEB / 3D</small><h2>${tr('Kas haritası','Muscle map')}</h2>
 <div class="atlasLayout"><div class="atlasFrame">
 <div class="atlasStage"><canvas width="430" height="562" tabindex="0" aria-label="${tr('Kas seç. Yön tuşlarıyla döndür, artı ve eksi ile yakınlaştır.','Select a muscle. Arrow keys rotate, plus and minus change zoom.')}"></canvas>
 <span class="atlasLabel"></span><div class="atlasZoom"><button aria-label="${tr('Yakınlaştır','Zoom in')}">+</button><button aria-label="${tr('Uzaklaştır','Zoom out')}">−</button></div></div>
 <div class="atlasViews">${[tr('Ön','Front'),tr('Yan','Side'),tr('Arka','Back'),tr('Sıfırla','Reset')].map(t=>'<button>'+t+'</button>').join('')}</div>
 <p>${tr('Döndürmek için sürükle. Kasa dokun veya listeden seç.','Drag to turn. Tap a muscle or select it from the list.')}</p></div>
 <div class="atlasInfo"><small>${tr('01 / Bölge seç','01 / Select area')}</small>
 <select aria-label="${tr('Kas bölgesi','Muscle region')}">${muscles.map(m=>'<option value="'+m[0]+'">'+label(m)+'</option>').join('')}</select>
 <div class="atlasParts"></div>
 <div class="atlasResult" aria-live="polite"></div>
 <p>${tr('Şematik model. Kırmızı alan seçtiğin bölgeyi gösterir. Hareketler başka kasları da çalıştırabilir.','Illustrative model. Red marks the selected area. Exercises can also involve other muscles.')}</p></div></div>`;
 const get=s=>$(s,wrap),canvas=get('canvas'),ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 const image=ctx.createImageData(w,h),draw=benchRenderer(w,h,image.data),regions=new Uint8Array(w*h);
 const select=get('select');
 const angles={rear:2.62,mid:Math.PI,lat:3.42,tri:2.58,ham:Math.PI,glute:Math.PI,calf:Math.PI,trap:Math.PI,side:1.3,front:.38,bi:.23};
 const heights={abs:115,quad:66,glute:90,ham:66,calf:30,bi:120,tri:120,trap:144,lat:120};
 let yaw=-.17,pitch=.04,zoom=1,key='pec',finger=null,pending=0;
 function paint(){
   pending=0;
   const target=heights[key]||135;
   const focus=90+(target-90)*Math.min(1,(zoom-1)*1.28);
   draw(0,{atlas:true,regions,selected:key,yaw,pitch,zoom:1.69*zoom,focus:[0,focus,0]});
   ctx.putImageData(image,0,0);
 }
 function redraw(){if(!pending)pending=requestAnimationFrame(paint)}
 function resize(delta){zoom=Math.max(1,Math.min(2.35,zoom+delta));redraw()}
 function show(k,orient=true){
   key=k;select.value=key;
   const item=muscles.find(m=>m[0]===key);
   if(orient){yaw=angles[key]||0;pitch=.04}
   get('.atlasLabel').textContent=label(item);
   const siblings=muscles.filter(m=>m[3]===item[3]);
   const parts=get('.atlasParts');parts.replaceChildren();
   if(siblings.length>1)for(const m of siblings){
    const b=document.createElement('button');b.textContent=label(m);b.setAttribute('aria-pressed',String(m===item));b.onclick=()=>show(m[0]);parts.append(b)
   }
   const ids=tags.map((s,i)=>s.split(' ').includes(key)?i:-1).filter(i=>i!==-1).sort((a,b)=>Number(tags[b].split(' ')[0]===key)-Number(tags[a].split(' ')[0]===key));
   const result=get('.atlasResult');
   result.innerHTML='<small>'+tr('02 / Hareket seç','02 / Select exercise')+'</small><h3>'+label(item)+' <span>'+ids.length+tr(' hareket',' exercises')+'</span></h3><div class="atlasMoves"></div>';
   for(const i of ids){
    const b=document.createElement('button');
    b.innerHTML='<span>'+names[i]+'</span><i>↗</i>';
    b.onclick=()=>{
     const input=$('#f0');input.checked=true;input.onchange();
     group=item[3]==='arms'?key:item[3];zone=group==='tri'||group==='bi'?'':key;filters();filterList();
     rows.forEach((r,j)=>r.open=i===j);
     requestAnimationFrame(()=>rows[i].scrollIntoView({block:'start'}))
    };
    get('.atlasMoves').append(b)
   }
   redraw()
 }
 const [plus,minus]=$$('.atlasZoom button',wrap);
 plus.onclick=()=>resize(.25);minus.onclick=()=>resize(-.25);
 $$('.atlasViews button',wrap).forEach((b,j)=>b.onclick=()=>{yaw=[0,Math.PI/2,Math.PI,-.17][j];pitch=.04;if(j===3)zoom=1;redraw()});
 select.onchange=()=>show(select.value);
 function hit(e){
   const r=canvas.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)*w/r.width),y=Math.floor((e.clientY-r.top)*h/r.height);
   if(x<0||x>=w||y<0||y>=h)return;
   return muscles[regions[y*w+x]-1]
 }
 canvas.onpointerdown=e=>{
   if(finger||e.button!==0)return;canvas.setPointerCapture(e.pointerId);
   finger={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,moved:false}
 };
 canvas.onpointermove=e=>{
   if(!finger){canvas.style.cursor=hit(e)?'pointer':'grab';return}
   if(finger.id!==e.pointerId)return;
   const dx=e.clientX-finger.x,dy=e.clientY-finger.y;
   if(Math.hypot(dx,dy)<5&&!finger.moved)return;
   finger.moved=true;yaw=finger.yaw-dx*.014;pitch=Math.max(-.45,Math.min(.45,finger.pitch+dy*.006));redraw()
 };
 canvas.onpointerup=e=>{
   if(finger?.id!==e.pointerId)return;
   const m=hit(e);if(!finger.moved&&m)show(m[0],false);finger=null
 };
 canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(finger?.id===e.pointerId)finger=null};
 canvas.onkeydown=e=>{
   const actions={ArrowRight:()=>yaw+=.2,ArrowLeft:()=>yaw-=.2,ArrowUp:()=>pitch=Math.min(.45,pitch+.08),ArrowDown:()=>pitch=Math.max(-.45,pitch-.08),'+':()=>resize(.25),'-':()=>resize(-.25)};
   if(Object.hasOwn(actions,e.key)){e.preventDefault();actions[e.key]();redraw()}
 };
 show(key,false)
}
