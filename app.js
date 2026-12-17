'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const app=$('#app');
function read(k,d){try{return JSON.parse(localStorage.getItem('uteb-'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('uteb-'+k,JSON.stringify(v))}catch{}}
let en=read('english',false),category=0,group='',zone='',search='',starred=false,angle=35,rows=[];
const tr=(a,b)=>en?b:a;
const favourites=new Set(read('saved',[]));
const norm=s=>s.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const names=['Dumbbell Row','Goblet Squat','Glute Bridge','Incline Push-up','Plank','Assisted Pull-up','Bench Press','Back Squat','Deadlift',...additions.map(x=>x[2])];
const branches=[
[6, ...Array.from({length:45},(_,i)=>i).filter(i=>i<3||i>=9)],
[45,46,3,47,4,49,5,48,37,36,2,50,41,42,43,44],
[7,6,8,51,52,53,54,0,1,2,4,22,34,35,38]];
const tags=['lat mid bi','quad glute','glute ham','pec front tri','abs','lat bi','pec tri front','quad glute','ham glute mid',...additions.map(x=>x[0])];
const heads=[['long','Uzun baş','Long head'],['outer','Dış baş','Lateral head'],['inner','İç baş','Medial head']];
const groups=[['','Tüm kaslar','All muscles'],['shoulder','Omuz','Shoulders'],['tri','Triceps','Triceps'],['bi','Biceps','Biceps'],['chest','Göğüs','Chest'],['back','Sırt','Back'],['legs','Bacak ve kalça','Legs and glutes'],['core','Karın','Core']];
const label=r=>r[1+Number(en)];
function makeButtons(container,items,current,select){
  container.replaceChildren();
  for(const item of items){
    const b=document.createElement('button');
    b.textContent=label(item);b.setAttribute('aria-pressed',String(current===item[0]));
    b.onclick=()=>{select(item[0]);filters();filterList()};
    container.append(b);
  }
}
function filters(){
  makeButtons($('#regions'),groups,group,g=>{group=g;zone=''});
  const parts=group==='tri'?heads:muscles.filter(m=>m[3]===group);
  makeButtons($('#areas'),parts.length>1?[['','Tümü','All'],...parts]:[],zone,z=>zone=z);
  let note='';
  if(group==='shoulder')note=tr('Deltoid üç bölümden oluşur. Ön bölüm kolu öne, yan bölüm yana, arka bölüm geriye taşımaya yardım eder. Boyun ile omuz arasındaki üst trapez ise kürek kemiğini yukarı kaldırır.','The deltoid has three parts. The front helps lift the arm forward, the side raises it away from the body and the rear draws it back. The upper trapezius between neck and shoulder elevates the shoulder blade.');
  if(group==='tri'){
    note=tr('Üç baş da dirseği açar. Hareketler bu yüzden birden fazla başta görünür. ','All three heads extend the elbow, so movements appear under multiple heads. ');
    note+=zone==='long'?tr('Uzun baş omuz eklemini de geçer. Kol yukarıdayken daha uzun konumdadır. Baş üstü açışları önce gösteriyoruz.','The long head also crosses the shoulder. Raising the arm lengthens it. Overhead extensions are listed first.'):zone==='outer'?tr('Dış baş kolun dış tarafında yüzeye yakındır. Halat ve bar seçenekleri bu başı tek başına çalıştırmaz.','The lateral head lies near the outer surface. Neither rope nor bar isolates it.'):zone==='inner'?tr('İç baş büyük ölçüde diğer başların altında kalır. Şemada dirseğe yakın görünen kısmı işaretlendi.','The medial head lies mostly beneath the others. The diagram marks its visible area near the elbow.'):tr('Baş seçerek şemada konumunu incele.','Choose a head to see its location.');
  }
  $('#explainer').textContent=note;
}
function filterList(){
  let count=0;
  const selected=muscles.filter(m=>m[3]===group || m[0]===group).map(m=>m[0]);
  rows.forEach((row,i)=>{
    const keys=tags[i].split(' ');
    const visible=(!category||branches[category-1].includes(i))&&(!group||selected.some(x=>keys.includes(x)))&&(!zone||group==='tri'||keys.includes(zone))&&(!starred||favourites.has(i))&&row.dataset.words.includes(norm(search));
    row.hidden=!visible;
    if(visible)count++;
    const star=$('.star',row);
    star.textContent=favourites.has(i)?tr('★ Favoride','★ Saved'):tr('☆ Kaydet','☆ Save');
    star.setAttribute('aria-pressed',String(favourites.has(i)));
    const rank=category?branches[category-1].indexOf(i):(i===6?-1:i);
    row.style.order=group==='tri'&&zone==='long'&&additions[i-9]?.[1]==='over'?'-2':String(rank);
    $('summary span',row).textContent=(['','Fitness','Calisthenics','Powerlifting'][category||Number(row.dataset.sport)]);
    $('summary small',row).textContent=String(category?rank+1:i===6?1:i<6?i+2:i+1).padStart(2,'0');
    if(!visible)row.open=false;
    if(keys.includes('tri')){
      const active=group==='tri'&&zone;
      $$('[data-head]',row).forEach(p=>p.setAttribute('fill',active?(p.dataset.head===zone?'#f33438':'#ffaaa3'):p.dataset.base));
      $('.headText',row).textContent=active?tr('İncelenen bölge · ','Selected area · ')+label(heads.find(h=>h[0]===zone)):'';

    }
  });
  $('#saved').setAttribute('aria-pressed',String(starred));
  $('#count').textContent=count?count+tr(' hareket',' exercises')+'　·　'+tr('Hareketi izlemek için satırı aç','Open a row to watch'):tr('Sonuç yok. Aramayı veya filtreleri temizle.','No matches. Clear the search or filters.');
}
function splitTriceps(row){
  const back=$('.map svg',row).children[1];
  $$('path[d^="M34 65"]',back).forEach(p=>{
    const paths=['M34 65 Q40 66 40 83 L38 86 Q34 80 34 65Z','M34 65 Q48 68 46 90 L40 83 Q40 71 34 65Z','M38 86 L40 81 46 90 46 94 Q41 93 38 86Z'];
    p.outerHTML=paths.map((d,i)=>'<path d="'+d+'" data-head="'+heads[i][0]+'" data-base="'+p.getAttribute('fill')+'" stroke-width=".55"><title>'+label(heads[i])+'</title></path>').join('');
  });
  $('.key',row).insertAdjacentHTML('beforeend','<b class="headText"></b>');
}
function newRow(source,x,i){
  const [key,kind,name,title,tip,english]=x, m=muscles.find(v=>v[0]===key);
  const row=source.cloneNode(true);
  row.dataset.ex='ex'+i;
  $('summary',row).innerHTML='<small>'+(i+1)+'</small>'+name+'<span>Fitness</span>';
  $('h3',row).textContent=tr(title,'Technique');
  const [how,mistake]=$$('p',row);
  how.textContent=tr(tip,english);
  mistake.textContent=tr('Hız almak için savrulma. Hareketin dönüşünü de kontrol et.','Avoid using momentum. Control the return as well.');
  const svg=$('.map svg',row);
  const palette={front:['M23 46'],rear:['M23 46'],tri:['M34 65'],bi:['M34 65'],pec:['M1 52'],lat:['M31 64'],mid:['M1 37'],quad:['M4 144'],ham:['M4 144'],glute:['M1 122'],calf:['M11 194'],abs:['M1 77'],trap:['M1 37'],forearm:['M39 96']};
  const second={front:'pec',side:'trap',rear:'mid',trap:'forearm',bi:'forearm',pec:'front',lat:'bi',mid:'rear',quad:'glute',ham:'glute',glute:'ham'}[key];
  for(const [idx,g] of Array.from(svg.children).entries()){
    for(const p of $$('path',g)){
      if(['none','#444'].includes(p.getAttribute('fill')))continue;
      p.setAttribute('fill','#bbb');
      const d=p.getAttribute('d');
      for(const k of [second,key]){
        if(!k)continue;
        const onBack=['rear','tri','lat','mid','ham','glute','calf','trap'].includes(k);
        if(k!=='side'&&onBack!==Boolean(idx))continue;
        const color=k===key?'#f33438':'#ffaaa3';
        if((k==='side'&&d.startsWith('M23 46'))||(k==='trap'&&d.startsWith('M1 37'))){
          const shape=k==='side'?'M30 47 Q46 45 45 69 L39 64 Q40 54 30 47Z':'M1 37 L27 49 17 54 1 49Z';
          p.insertAdjacentHTML('afterend','<path fill="'+color+'" d="'+shape+'"><title>'+label(muscles.find(v=>v[0]===k))+'</title></path>');
        }else if(palette[k]?.some(prefix=>d.startsWith(prefix)))p.setAttribute('fill',color);
      }
    }
  }
  $('.key',row).innerHTML='<span>'+tr('Ana · ','Primary · ')+label(m)+'</span>'+(key==='tri'?'<b>'+tr('Uzun, dış ve iç baş birlikte','Long, lateral and medial heads together')+'</b>':'<span>'+tr('Destek · ','Support · ')+m[4+Number(en)]+'</span>');
  return row;
}
function render(){
  stopPreview();
  const old=$$('details',app).map(d=>d.open);
  document.documentElement.lang=tr('tr','en');
  app.replaceChildren($(tr('#turkish','#english')).content.cloneNode(true));
  installGames();
  installGuide();
  const list=$('.list'),source=$('details',list);
  additions.forEach((x,i)=>list.append(newRow(source,x,i+9)));
  rows=$$('.list details');
  rows.forEach((r,i)=>{
    r.dataset.sport=String(i<9?Math.floor(i/3)+1:i<45?1:i<51?2:3);
    if(tags[i].includes('tri'))splitTriceps(r);
    const terms=muscles.filter(m=>tags[i].split(' ').includes(m[0])).flatMap(m=>m.slice(1,3));
    r.dataset.words=norm([names[i],$('h3',r).textContent,$('.key',r).textContent,...terms,tags[i]==='trap'?'üst omuz upper shoulder':'',tags[i].includes('tri')?'arka kol triceps uzun baş dış baş iç baş long lateral medial':''].join(' '));
    $('summary',r).classList.add('featured');
    $('.star',r).onclick=()=>{if(favourites.has(i))favourites.delete(i);else favourites.add(i);save('saved',[...favourites]);filterList()};
    const paper=i===6?'28170449':i===8?'32107499':tags[i]==='tri'?'35819335':'';
    if(paper){
      const link=document.createElement('a');link.className='readPaper';link.href='https://pubmed.ncbi.nlm.nih.gov/'+paper+'/';link.target='_blank';link.rel='noopener';
      link.textContent=tr('İlgili araştırma ↗','Related study ↗');$('.buttons',r).after(link);
    }
    const demo=document.createElement('div');demo.className='demonstration';
    $('summary',r).after(demo);
    r.ontoggle=()=>{
      if(!r.isConnected)return;
      if(r.open){
        rows.forEach(other=>{if(other!==r)other.open=false});
        showMotion(r,i);
      }else if(demo.childElementCount)stopPreview();
    };
  });
  $$('details',app).forEach((d,i)=>{if(old.length)d.open=old[i]});
  $$('.lang a').forEach(link=>link.onclick=e=>{e.preventDefault();en=link.lang==='en';save('english',en);render()});
  function reset(i){
    category=i;group=zone=search='';starred=false;$('#search').value='';$('#f'+i).checked=true;filters();filterList();
  }
  function launch(i){
    reset(i);
    const first=rows[branches[i-1][0]];
    rows.forEach(row=>row.open=row===first);
    requestAnimationFrame(()=>$('#moves').scrollIntoView({block:'start'}));
  }
  $$('.card').forEach((card,i)=>{card.onclick=e=>{e.preventDefault();launch(i+1)}});

  $('#search').value=search;$('#search').oninput=e=>{search=e.target.value;filterList()};
  $('#saved').onclick=()=>{starred=!starred;filterList()};
  $('#f'+category).checked=true;
  $$('.filters input').forEach((input,i)=>input.onchange=()=>i?launch(i):reset(0));
  const clear=document.createElement('button');clear.textContent=tr('Sıfırla','Reset');clear.onclick=()=>reset(0);$('.tools',app).append(clear);
  const update=()=>{$('#arm').innerHTML=armView(angle)};
  $('#bend').value=angle;$('#bend').oninput=e=>{angle=Number(e.target.value);update()};update();filters();filterList();installTools();installMuscles();
}


render();
