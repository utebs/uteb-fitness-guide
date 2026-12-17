// Uses only local files. One active animation at a time.
let stopPreview=()=>{};
function showMotion(row,i){
  stopPreview();
  const mount=$('.demonstration',row);
  let frame=0,last=0,clock=850,play=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  let speed=1,t=.5,dirty=true,visible=true;
  const isBench=i===6;
  mount.innerHTML=`<div class="stageHead"><small class="tag">${names[i]+' / 3D'}</small><span class="state"></span></div>
    <div class="stage">${'<canvas aria-label="'+names[i]+' 3D" tabindex="0"></canvas>'}</div>
    <div class="player"><button class="toggle"></button><input type="range" min="0" max="1000" class="seek" aria-label="${tr('Hareket aşaması','Movement phase')}"><button class="speed">1×</button></div>`;
  const stage=$('.stage',mount),toggle=$('.toggle',mount),seek=$('.seek',mount);
  let draw,reset=()=>{};
  const display=()=>{toggle.textContent=play?tr('Ⅱ Duraklat','Ⅱ Pause'):tr('▷ Oynat','▷ Play');dirty=true;last=0};
  toggle.onclick=()=>{play=!play;display()};
  seek.oninput=()=>{play=false;t=+seek.value/1000;clock=1700*Math.acos(1-2*t)/Math.PI;display()};
  $('.speed',mount).onclick=e=>{speed=speed===1?.5:speed===.5?.25:1;e.currentTarget.textContent=speed+'×'};
  {
    const canvas=$('canvas',stage),ctx=canvas.getContext('2d');
    let renderer,buffer,cam,errors=[0,0,0],gaming=false,selected=-1;
    const labels=[tr('Ayaklar','Feet'),tr('Kalça','Hips'),tr('Bar yolu','Bar path')];
    const tips=[tr('Ayak tabanlarını sabit bir zemine yerleştir.','Keep the soles planted on stable ground.'),tr('Kalçanı sehpayla temasta tut.','Maintain hip contact with the bench.'),tr('Barı göğse kontrollü indir. Yukarı iterken omuz hizasına doğru geri taşı.','Lower toward the chest with control. Press back toward the shoulder line.')];
    mount.insertAdjacentHTML('beforeend',`<div class="camera">
    <button data-view="0">↺ ${tr('Başlangıç','Reset')}</button><button data-view="1">${tr('Yan','Side')}</button><button data-view="2">${tr('Üst','Top')}</button><button data-view="3">${tr('Tutuş','Grip')}</button><button data-view="4">${tr('Ayak','Feet')}</button>
    <button data-zoom=".8" aria-label="${tr('Uzaklaştır','Zoom out')}">−</button><output class="zoom"></output><button data-zoom="1.25" aria-label="${tr('Yakınlaştır','Zoom in')}">+</button></div>
    <p class="instruction">${tr('Döndürmek için sürükle. Yakınlaştırmak için tekerleği veya iki parmağını kullan. Yakın planda Shift ile sürükleyerek ya da iki parmakla kaydır.','Drag to rotate. Scroll or pinch to zoom. Shift-drag or use two fingers to pan.')}</p>
    <div class="challenge"><button class="challengeBtn"></button><strong class="gameScore" role="status"></strong><div class="fixes"></div><p class="coach" role="status"></p></div>`);
    if(!isBench){
      $('[data-view="2"]',mount).textContent=tr('Ön','Front');
      $('[data-view="3"]',mount).textContent=tr('Üst vücut','Upper body');
      $('[data-view="4"]',mount).textContent=tr('Bacaklar','Legs');
      const top=document.createElement('button');top.textContent=tr('Üst','Top');top.dataset.view='5';
      $('[data-view="2"]',mount).after(top);
      $('.challenge',mount).hidden=true;
    }
    const buttons=(isBench?labels:[]).map((title,k)=>{
      const pin=document.createElement('button');pin.className='pin';pin.textContent=k+1;pin.setAttribute('aria-label',title);stage.append(pin);
      const btn=document.createElement('button');$('.fixes',mount).append(btn);
      pin.onclick=btn.onclick=()=>{errors[k]=0;selected=k;dirty=true;status()};
      return {pin,btn};
    });
    const gameBtn=$('.challengeBtn',mount);
    function status(){
      const score=3-errors.reduce((a,b)=>a+b,0);
      gameBtn.textContent=gaming?tr('Gösterime dön','Exit game'):tr('Form oyunu · 3 hatayı düzelt','Form game · Correct 3 errors');
      $('.gameScore',mount).textContent=gaming?score+' / 3':'';
      $('.coach',mount).textContent=gaming?(selected<0?tr('Modeldeki kırmızı noktalara dokun. Her dokunuş bir hatayı düzeltir.','Tap the red points on the model. Each tap fixes one error.'):tips[selected]+(score===3?tr(' ✓ Tamamladın. Doğru hareketi oynatabilirsin.',' ✓ Complete. Play the corrected rep.') :'')):tr('Öğrenirken bir eğitmen ve gözcüden destek al. Çizim kişisel form analizi yapmaz.','Practise with a coach and a spotter. This model does not assess personal form.');
      buttons.forEach(({btn,pin},k)=>{btn.hidden=!gaming;btn.disabled=!errors[k];btn.textContent=(errors[k]?(k+1)+' · ':'✓ ')+labels[k];pin.hidden=!gaming||!errors[k]});
    }
    const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
    function view(k){
      if(!isBench){cam=fitnessCamera(i,k);dirty=true;return}
      let [yaw,pitch,zoom,focus]=[[-.58,.43,.96,[0,59,0]],[.04,.14,1.13,[0,60,0]],[0,1.564,.8,[0,57,0]],[-.78,.28,1.94,[-30,90,26]],[.42,.23,2.1,[55,29,12]]][k];
      cam={yaw,pitch,zoom,focus};dirty=true;
    }
    function zoom(v){cam.zoom=clamp(cam.zoom*v,.54,3.8);dirty=true}
    $$('.camera [data-view]',mount).forEach(b=>b.onclick=()=>view(+b.dataset.view));
    $$('.camera [data-zoom]',mount).forEach(b=>b.onclick=()=>zoom(+b.dataset.zoom));
    gameBtn.onclick=()=>{gaming=!gaming;selected=-1;errors.fill(gaming?1:0);play=false;t=0;clock=0;view(0);display();status()};
    const points=new Map();
    function pan(dx,dy){
      const factor=245/(canvas.clientWidth*cam.zoom);
      cam.focus[0]-=dx*Math.cos(cam.yaw)*factor;
      cam.focus[2]+=dx*Math.sin(cam.yaw)*factor;
      cam.focus[1]=clamp(cam.focus[1]+dy*factor,0,220);
      cam.focus[0]=clamp(cam.focus[0],-95,95);cam.focus[2]=clamp(cam.focus[2],-100,100);
    }
    canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY])};
    canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>points.delete(e.pointerId);
    canvas.onpointermove=e=>{
      const p=points.get(e.pointerId);if(!p)return;
      const dx=e.clientX-p[0],dy=e.clientY-p[1];
      if(points.size>1){
        const q=[...points.values()].find(a=>a!==p);
        zoom(Math.hypot(e.clientX-q[0],e.clientY-q[1])/Math.max(1,Math.hypot(p[0]-q[0],p[1]-q[1])));pan(dx/2,dy/2);
      }else if(e.shiftKey)pan(dx,dy);
      else{cam.yaw-=dx*.012;cam.pitch=clamp(cam.pitch+dy*.009,.035,1.564)}
      points.set(e.pointerId,[e.clientX,e.clientY]);dirty=true;
    };
    canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0014))},{passive:false});
    canvas.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home'].includes(e.key))return;
      e.preventDefault();dirty=true;
      if(e.key==='Home')view(0);
      else if(e.key==='+'||e.key==='-')zoom(e.key==='+'?1.2:1/1.2);
      else if(e.key==='ArrowLeft'||e.key==='ArrowRight')cam.yaw+=e.key==='ArrowLeft'?.15:-.15;
      else cam.pitch=clamp(cam.pitch+(e.key==='ArrowUp'?.12:-.12),.035,1.564);
    };
    view(0);status();
    draw=()=>{
      const w=Math.min(1120,Math.max(480,Math.round(stage.clientWidth*devicePixelRatio))),h=Math.round(w*stage.clientHeight/Math.max(1,stage.clientWidth));
      if(!h||!stage.clientWidth)return;
      if(!buffer||w!==canvas.width||h!==canvas.height){
        canvas.width=w;canvas.height=h;buffer=ctx.createImageData(w,h);renderer=benchRenderer(w,h,buffer.data);
      }
      const loc=renderer(t,cam,errors,i);
      ctx.putImageData(buffer,0,0);
      buttons.forEach(({pin},i)=>{pin.style.left=100*loc[i][0]/w+'%';pin.style.top=100*loc[i][1]/h+'%'});
      $('.zoom',mount).textContent=Math.round(cam.zoom/(cam.base||.96)*100)+'%';
      $('.state',mount).textContent=isBench?(gaming&&errors.some(Boolean)?tr('Hatalı örnek','Form errors'):t<.15?tr('Göğüs hizası','Chest level'):t>.85?tr('Üst konum','Top position'):tr('Kontrollü tekrar','Controlled rep')):t<.12?tr('Başlangıç','Start'):t>.88?tr('Bitiş','End'):tr('Kontrollü tekrar','Controlled rep');
    };
  }
  const resize=new ResizeObserver(()=>{dirty=true});resize.observe(stage);
  const observer=new IntersectionObserver(e=>{visible=e[0].isIntersecting;last=0});observer.observe(stage);
  function tick(now){
    if(visible&&row.open&&!document.querySelector("dialog[open]")){
      if(play&&last){clock+=Math.min(90,now-last)*speed*(i===52?.55:1);t=(1-Math.cos(clock*Math.PI/1700))/2;dirty=true}
      if(dirty){draw();seek.value=t*1000;dirty=false}
      last=now;
    }
    frame=requestAnimationFrame(tick);
  }
  display();frame=requestAnimationFrame(tick);
  stopPreview=()=>{cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();mount.replaceChildren();reset()};
}
