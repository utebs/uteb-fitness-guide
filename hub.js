'use strict';
const totalXP=s=>s.score+(s.history||[]).reduce((a,b)=>a+b.score,0);
function careerHub(i,entry){
 const key='season'+i;
 const s={week:0,day:0,score:0,history:[],sets:[],notes:[],...read(key,{})};
 const hub=document.createElement('dialog');hub.className='studio career q'+i;
 const chapter=episodes[i][s.week],finished=s.week===3&&s.complete;
 const spec=playerStats(s,i);const record=read('record'+i,0);
 if(totalXP(s)>record)save('record'+i,totalXP(s));
 const log=read('journal'+i,{});
 const badges=seasonBadges(s),xp=totalXP(s);
 hub.innerHTML=`<div class="dialogHead"><b>UTEB / ${disciplines[i]}</b><button>× ${tr('Kapat','Close')}</button></div>
 <div class="profile"><div><small>${campaigns[i].coach} · ${tr('Hafta','Week')} 0${s.week+1} / 04</small>
 <h2>${tr(...chapter.slice(0,2))}</h2><p>${finished?closingLine(i,spec)+' '+ending(s):tr(...chapter.slice(2))}</p>
 <label>${tr('Karakter adı','Player name')} <input maxlength="20" placeholder="${tr('Sporcu','Athlete')}"></label></div></div>
 <div class="line"><button class="goIn">${finished?tr('Final raporu','Final report'):s.complete?tr('Haftayı değerlendir →','Review week →'):xp?tr('Devam et →','Continue →'):tr('Kariyere başla →','Start career →')}</button>
 <b>${xp} / 4000 XP</b> <small>${tr('Rekor','Best')} · ${Math.max(record,xp)}</small></div>
 <progress value="${xp}" max="4000"></progress>
 <div class="episodes">${episodes[i].map((ep,j)=>'<button '+(j>s.week?'disabled':'')+'><small>0'+(j+1)+' '+(j>s.week?tr('Kilitli','Locked'):j<s.week||finished?'✓':'●')+'</small><br>'+tr(...ep.slice(0,2))+'</button>').join('')}</div>
 <div class="bioStrip"></div><div class="diary"></div>
 <h3>${tr('Rozetler','Badges')} · ${badges.filter(b=>b[0]).length}/8</h3>
 <div class="medals">${badges.map((b,j)=>'<span class="'+(b[0]?'earned':'')+'">'+(b[0]?'★ ':'☆ ')+label(b)+'<br><small>'+tr(...badgeRules[j])+'</small></span>').join('')}</div>
 <button class="wipe">${tr('Sezonu yeniden başlat','Restart season')}</button>`;
 document.body.append(hub);hub.showModal();hub.onclose=()=>hub.remove();
 const portrait=document.createElement('canvas');portrait.width=960;portrait.height=440;
 streetArt(portrait.getContext('2d'),i)({phase:'portrait',elapsed:0,left:tr('İlk gün','Day one'),right:tr('Şimdi','Now')},spec);
 const gallery=document.createElement('details');
 gallery.innerHTML='<summary>'+tr('Karakterimin gelişimi','My character’s progress')+'</summary>';
 portrait.style.width='100%';portrait.style.height='auto';
 gallery.append(portrait);$('.bioStrip',hub).after(gallery);
 $('.bioStrip',hub).textContent=tr('İstasyon ','Stations ')+spec.sets+'/36 · '+tr('Takım ','Team ')+spec.trust+' · '+tr('Odak ','Focus ')+spec.confidence+' · '+(i===1?tr('Çeviklik ','Agility '):tr('Yük seviyesi ','Load level '))+spec.rank+'/10';
 const name=$('input',hub);name.value=read('nickname','');name.oninput=()=>save('nickname',name.value.trim());
 $('.dialogHead button',hub).onclick=()=>hub.close();
 $('.goIn',hub).onclick=()=>{gymSound('unlock');hub.close();playStory(i,entry)};
 $('.wipe',hub).onclick=()=>{if(window.confirm(tr('Bu branşın sezonu ve günlük notları silinsin mi?','Clear this season and its notes?'))){save(key,null);save('journal'+i,{});refreshEntry(i,entry);hub.close();careerHub(i,entry)}};
 function show(j){
  const dayList=weekDays[+en],w=[...s.history,s][j],panel=$('.diary',hub);
  $$('.episodes button',hub).forEach((b,k)=>b.setAttribute('aria-pressed',k===j));
  panel.innerHTML='<h3>'+tr('Günlük','Journal')+' · '+w.score+' XP</h3>'+dayList.map((day,n)=>{
    const k=[1,3,5,6].indexOf(n),note=w.notes[k],pts=w.sets.slice(n/2*3,n/2*3+3);
    const plan=k===-1?itinerary(i,j,s.history[j-1]?.notes[3]||0,n/2).map((id,b)=>names[id]+(pts[b]?' ✓':'' )).join(' · '):note===undefined?tr(...seasonChoices(j)[k][0]):tr(...seasonChoices(j)[k][note+1]);
    return '<div><b>'+day+'</b><span>'+plan+'</span><strong>'+(k<0?pts.reduce((a,b)=>a+b,0):note===undefined?0:25)+' XP</strong></div>'
  }).join('')+'<label>'+tr('Hafta notum','Weekly note')+'<textarea maxlength="400" rows="2"></textarea></label>';
  for(const e of w.events||[]){
   const note=document.createElement('p'),ep=storyBook[i][j*3+e.day/2];
   note.textContent='◆ '+ep[1+Number(en)]+' · '+plotOptions[ep[0]][2*e.path+Number(en)];
   panel.append(note)
  }
  const area=$('textarea',panel);area.value=log[j]||'';area.oninput=()=>{log[j]=area.value;save('journal'+i,log)}
 }
 $$('.episodes button',hub).forEach((b,j)=>b.onclick=()=>show(j));show(s.week)
}
const badgeRules=[
 ['Bir istasyon','One station'],['100 XP / set','100 XP / set'],['7 gün','7 days'],['3 hatasız şifre / hafta','3 perfect codes / week'],['18 istasyon','18 stations'],['Koça sor','Ask coach'],['950 XP / hafta','950 XP / week'],['4 hafta','4 weeks']
];
