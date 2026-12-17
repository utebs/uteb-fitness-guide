'use strict';
function installTools(){
 const titles=[tr('Programımı oluştur','Build my week'),tr('Hareket karşılaştır','Compare exercises'),tr('Doğru mu, yanlış mı?','True or false?'),tr('Spor sözlüğü','Gym glossary')];
 const section=document.createElement('section');section.id='studio';
 section.innerHTML='<small class="tag">UTEB / STUDIO</small><h2>'+tr('Sıra sende','Your turn')+'</h2><div class="launchers"></div>';
 $('#moves').before(section);
 const go=document.createElement('a');go.href='#studio';go.className='goStudio';go.textContent=tr('Araçlara geç ↘','Explore tools ↘');$('.hero .btn').after(go);
 $('#plans').addEventListener('click',e=>{if(e.target.classList.contains('copyPlan'))launch(0,'template')});
 const hints=[tr('7 gün · Kas haritası · PDF','7 days · Muscle map · PDF'),tr('Yan yana 3D · Ortak tempo','Side-by-side 3D · Shared tempo'),tr('Spor mitleri · 8 soru','Gym myths · 8 questions'),dictionary.length+tr(' terim · Hızlı arama',' terms · Quick search')];
 function launch(k,id){
   const d=document.createElement('dialog');d.className='studio';d.setAttribute('aria-label',titles[k]);
   d.innerHTML='<div class="dialogHead"><b>'+titles[k]+'</b><button>× '+tr('Kapat','Close')+'</button></div><div class="desk"></div>';
   document.body.append(d);$('.dialogHead button',d).onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();
   [buildPlan,compareMoves,mythGame,glossary][k]($('.desk',d),id,d);
 }
 titles.forEach((s,k)=>{
   const b=document.createElement('button');b.innerHTML='<small>0'+(k+1)+' ↗</small><b>'+s+'</b><span>'+hints[k]+'</span>';
   b.onclick=()=>launch(k);$('.launchers',section).append(b);
 });
 rows.forEach((r,i)=>{for(const k of [0,1]){
  const b=document.createElement('button');b.className='studioLink';b.textContent=k?tr('Karşılaştır','Compare'):tr('+ Programa ekle','+ Add to week');b.onclick=()=>launch(k,i);$('.star',r).parentElement.append(b)
 }});
}
const moveOptions=(id)=>names.map((n,i)=>[n,i]).sort((a,b)=>a[0].localeCompare(b[0])).map(([n,i])=>'<option value="'+i+'" '+(i===id?'selected':'')+'>'+n+'</option>').join('');
function buildPlan(root,id){
 const days=weekDays[+en],key='myPlan',plan=read(key,days.map(()=>[]));
 let day=0,drag,undo;
 root.innerHTML=`<div class="line"><select aria-label="${tr('Hareket','Exercise')}">${moveOptions(id==="template"?6:id??6)}</select><button class="addMove"></button></div>
 <p>${tr('Önce günü seç, sonra hareket ekle. Satırı başka bir güne sürükle veya gün listesinden taşı. Değişiklikler bu tarayıcıya kaydedilir.','Select a day and add an exercise. Drag a row to another day or use its menu. Changes are saved in this browser.')}</p>
 <div class="plannerGrid"><div class="calendar"></div><aside></aside></div>
 <div class="line"><button class="undo">${tr('Geri al','Undo')}</button><button class="print">${tr('Yazdır / PDF kaydet','Print / Save PDF')}</button><span role="status"></span></div>`;
 const get=s=>$(s,root),say=m=>get('[role=status]').textContent=m;
 function change(fn){
  undo=JSON.stringify(plan);fn();save(key,plan);display();
  say(JSON.stringify(read(key,null))===JSON.stringify(plan)?tr('Kaydedildi','Saved'):tr('Kayıt kapalı. Çıkmadan PDF al.','Storage unavailable. Print before closing.'));
 }
 function move(a,i,b){
   if(a===b||plan[b].includes(plan[a][i]))return say(tr('Hareket bu günde zaten var.','Already on that day.'));
   change(()=>{day=b;plan[b].push(...plan[a].splice(i,1))})
 }
 function display(){
  get('.undo').disabled=!undo;
  get('.addMove').textContent='+ '+days[day];
  get('.calendar').innerHTML=plan.map((items,d)=>`<div class="slot ${day===d?'active':''}"><button aria-pressed="${d===day}">${days[d]} · ${items.length||tr('Dinlenme','Rest')}</button>${items.map(i=>`<div draggable="true"><span>⠿ ${names[i]}</span><select aria-label="${tr('Taşı','Move')} ${names[i]}">${days.map((s,j)=>'<option '+(j===d?'selected':'')+'>'+s+'</option>').join('')}</select><button aria-label="${tr('Sil','Remove')} ${names[i]}">×</button></div>`).join('')}</div>`).join('');
  $$('.slot',root).forEach((slot,d)=>{
    $('button',slot).onclick=()=>{day=d;say('');display()};
    slot.ondragover=e=>{if(drag)e.preventDefault()};
    slot.ondrop=e=>{e.preventDefault();if(drag)move(...drag,d);drag=null};
    $$('div',slot).forEach((row,j)=>{
      row.ondragstart=e=>{drag=[d,j];e.dataTransfer.setData('text/plain',names[plan[d][j]])};
      row.ondragend=()=>drag=null;
      $('select',row).onchange=e=>{move(d,j,e.target.selectedIndex);e.target.selectedIndex=d};
      $('button',row).onclick=()=>change(()=>plan[d].splice(j,1));
    });
  });
  const ids=plan[day],keys=new Set(ids.flatMap(i=>tags[i].split(' ')));
  const aside=get('aside');
  aside.innerHTML='<small class="tag">'+days[day]+'</small><h3>'+tr('Kas haritası','Muscle map')+'</h3><div class="map"></div><p>'+ (muscles.filter(m=>keys.has(m[0])).map(label).join(' · ')||tr('Bugün boş.','No exercises today.'))+'</p>';
  const svg=$('.map svg',rows[0]).cloneNode(true);
  const highlights=new Map();
  const hash=p=>p.ownerSVGElement.children[0].contains(p)+'/'+p.getAttribute('d');
  for(const i of ids)for(const p of $$('.map svg path',rows[i])){
   const color=p.getAttribute('fill');
   if(p.dataset.head&&p.dataset.base==='#f33438')highlights.set('false/M34 65','#f33438');
   if(color==='#f33438'||color==='#ffaaa3'&&!highlights.has(hash(p)))highlights.set(hash(p),color)
  }
  for(const p of $$('path',svg)){
   const color=p.getAttribute('fill');
   if(!color||['none','#444'].includes(color))continue;
   const h=hash(p),side=keys.has('side')&&p.getAttribute('d').startsWith('M23 46'),trap=keys.has('trap')&&h.startsWith('false/M1 37');
   p.setAttribute('fill',side||trap?'#f33438':highlights.get(h)||(h.startsWith('false/M34 65')&&keys.has('tri')?'#f33438':'#bbb'))
  }
  $('.map',aside).append(svg);
 }
 get('.addMove').onclick=()=>{const i=+get('select').value;if(plan[day].includes(i))return say(tr('Zaten eklendi.','Already added.'));change(()=>plan[day].push(i))};
 get('.undo').onclick=()=>{plan.splice(0,7,...JSON.parse(undo));undo=null;save(key,plan);display();say(tr('Geri alındı','Undone'))};
 get('.print').onclick=()=>{
  const paper=document.createElement('article');paper.className='paper';
  paper.innerHTML='<h1>UTEB / '+tr('Haftalık programım','My weekly plan')+'</h1>'+days.map((s,d)=>'<h3>'+s+'</h3><p>'+(plan[d].map(i=>names[i]).join(' • ')||tr('Dinlenme','Rest'))+'</p>').join('');
  root.append(paper);window.print();paper.remove()
 };
 if(id==='template'&&(!plan.flat().length||window.confirm(tr('Mevcut haftan bu örnekle değiştirilsin mi?','Replace your saved week with this template?')))){
   change(()=>plan.splice(0,7,...splitList[guideSport][splitIndex].slice(4).map(s=>s?s.slice(2):[])))
 }else display()
}
function compareMoves(root,id,d){
 const ids=[id??6,id===29?6:29];
 let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,phase=0,last=0,side=0;
 root.innerHTML=`<div class="line"><button></button><input type="range" min="0" max="1000" value="0" aria-label="${tr('Tekrar','Rep')}"><button>${tr('Açı değiştir','Change view')}</button></div><div class="duel">${ids.map((i,k)=>'<div><select aria-label="'+(k?'B':'A')+'">'+moveOptions(i)+'</select><canvas width="456" height="320"></canvas><div class="facts"></div></div>').join('')}</div><p role="status"></p>`;
 const seek=$('input',root),[toggle,view]=$$('button',root);
 const renderers=$$('canvas',root).map(c=>{
   const ctx=c.getContext('2d'),buf=ctx.createImageData(c.width,c.height),draw=benchRenderer(c.width,c.height,buf.data);
   return (t,i)=>{draw(t,i===6?{yaw:side?.04:-.58,pitch:side?.14:.43,zoom:.96,focus:[0,59,0]}:fitnessCamera(i,side),[0,0,0],i);ctx.putImageData(buf,0,0)}
 });
 function paint(){const t=(1-Math.cos(phase))/2;seek.value=Math.round(t*1000);ids.forEach((i,k)=>renderers[k](t,i));toggle.textContent=playing?tr('Duraklat','Pause'):tr('Oynat','Play')}
 function refresh(){
  $$('.facts',root).forEach((f,k)=>{
   const i=ids[k],row=rows[i],info=kit.find(x=>x[0].includes(i));
   const data=[[tr('Çalışan kaslar','Muscles'),muscles.filter(m=>tags[i].split(' ').includes(m[0])).map(label).join(', ')],[tr('Ekipman','Equipment'),label(info)],[tr('Avantaj','Benefit'),info[3+Number(en)]],[tr('Teknik','Technique'),$('.detail h3 + p',row).textContent]];
   f.innerHTML=data.map(([title,desc])=>'<small>'+title+'</small><p>'+desc+'</p>').join('');
  });
  const shared=muscles.filter(m=>ids.every(i=>tags[i].split(' ').includes(m[0]))).map(label);
  $('[role=status]',root).textContent=tr('Ortak kaslar · ','Shared muscles · ')+(shared.join(', ')||'—');paint()
 }
 $$('select',root).forEach((s,k)=>s.onchange=()=>{if(+s.value===ids[1-k]){$$('select',root)[1-k].value=ids[1-k]=ids[k]}ids[k]=+s.value;refresh()});
 toggle.onclick=()=>{playing=!playing;paint()};view.onclick=()=>{side=1-side;paint()};
 seek.oninput=()=>{playing=false;phase=Math.acos(1-2*seek.value/1000);paint()};
 function tick(now){if(!d.open)return;if(playing&&now-last>42){phase+=Math.min(90,now-last)*.0018;last=now;paint()}requestAnimationFrame(tick)}
 refresh();requestAnimationFrame(tick)
}
const kit=[
 [[0,11,28,35],'Dambıl ve sehpa','Dumbbells and bench','Sehpa gövdeyi destekler.','Bench supports your torso.'],
 [[1,9,12,16,18,21,25,26],'Dambıl','Dumbbell','Serbest hareket yolu ve kolay yük seçimi.','Free path with adjustable load.'],
 [[6],'Bar ve sehpa','Barbell and bench','İki el aynı barı kontrol eder.','Both hands control a single bar.'],
 [[7,8,51,52,53,54],'Bar ve plakalar','Barbell and plates','Yükü küçük adımlarla değiştirebilirsin.','Load can change in small increments.'],
 [[14,15,29,30,38],'Makine','Machine','Kılavuzlu yol tekrarı izlemeyi kolaylaştırır.','A guided path makes reps easier to track.'],
 [[10,13,17,19,20,22,23,24,27,31,32,33,34],'Kablo istasyonu','Cable station','Çekiş yönü makaranın konumuyla belirlenir.','Pulley position sets the line of pull.'],
 [[3,36,42],'Sabit destek','Stable support','Destek noktası denge veya konum için referans sağlar.','A stable point helps with balance or position.'],
 [[5],'Bar ve destek','Bar and assistance','Destekle çekişi parça parça öğrenebilirsin.','Practise pulling with assistance.'],
 [[39,40],'Direnç bandı','Resistance band','Taşınabilir direnç sağlar.','Adds portable resistance.'],
 [[48],'Barfiks barı','Pull-up bar','Kendi ağırlığını bara doğru çekersin.','Train pulling with body weight.'],
 [[2,4,37,41,43,44,45,46,47,49,50],'Vücut ağırlığı','Body weight','Özel bir makine gerektirmez.','No dedicated machine needed.']
];
