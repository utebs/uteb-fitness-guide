'use strict';
const conversations=[
 [
  "İlk dambıl",
  "First dumbbell",
  "Hocam, haftalık programımı neye göre kurmalıyım? Günleri nasıl dizmeliyim?",
  "Coach, how should I build my weekly program and space the days?",
  "Önce düzenli gelebileceğin günleri seç. Üç günümüz var. Pazartesi, çarşamba ve cuma itiş, çekiş ve bacağı bir araya getirip aralara dinlenme koyacağız. Hafif dambılla başla.",
  "Pick days you can reliably attend. We have three. Combine pushing, pulling and legs on Monday, Wednesday and Friday with recovery between them. Start with light dumbbells."
 ],
 [
  "İlk mola",
  "First break",
  "Kasım ağrımadı. Dün boşuna mı çalıştım?",
  "I am not sore. Was yesterday wasted?",
  "Hayır. İlerlemeni hareketin kontrolü ve tekrarların tutarlılığıyla takip et. Bugün aynı bölgeyi zorlamadan dinlen.",
  "No. Track your control and consistency across reps. Give those muscles a break today."
 ],
 [
  "Ağırlık rafı",
  "The weight rack",
  "Daha ağır dambıla ne zaman geçebilirim?",
  "When can I move to a heavier dumbbell?",
  "Tekniğin birden fazla seansta tutarlı olsun. Kolay geliyorsa eğitmenle küçük bir artışı değerlendir. Bugün oyunda ikinci rafı açtın. Gerçekte belirli bir günde artırman gerekmez.",
  "Look for consistent technique across sessions. If it feels easy, discuss a small change with a coach. You unlocked rack two in this game. Real progress has no fixed deadline."
 ],
 [
  "Program masası",
  "Planning desk",
  "PPL mi tam vücut mu seçmeliyim?",
  "PPL or full body?",
  "PPL, itiş, çekiş ve bacağı ayrı günlere böler. Üç günün varsa tam vücut planıyla temel hareketleri haftada daha sık prova edebilirsin.",
  "PPL separates pushes, pulls and legs into different days. With three sessions, full body gives you more opportunities to practise the basics."
 ],
 [
  "Son set",
  "Last set",
  "Son tekrarı savurarak tamamlasam olur mu?",
  "Should I swing to finish the last rep?",
  "Hareketin kontrolü bozuluyorsa seti bitir. Bugünkü görev hızlanmak değil, pazartesi öğrendiğin ritmi yeni ekipmanla korumak.",
  "End the set if you lose control. Today keep Monday’s rhythm with the new equipment."
 ],
 [
  "Kayıt defteri",
  "Training log",
  "Defterime neleri yazayım?",
  "What goes in my log?",
  "Hareketi, kullandığın yükü, tekrarlarını ve nasıl hissettiğini not al. Aynı hareketin farklı günlerini karşılaştır.",
  "Record the exercise, load, repetitions and how they felt. Compare the same exercise across days."
 ],
 [
  "Salon anahtarı",
  "The gym key",
  "İkinci haftanın planını değiştirmeli miyim?",
  "Do I need a different plan next week?",
  "Uygulayabildiğin düzeni koru. Hareketler oturdukça tek bir değişkeni güncelle. Bu haftanın ödülü salon anahtarı.",
  "Keep a schedule you can follow. Change one variable at a time as technique settles. You earned the gym key."
 ],
 [
  "İlk deneme",
  "First attempt",
  "Hocam, haftalık programımı neye göre kurmalıyım? Günleri nasıl dizmeliyim?",
  "Coach, how should I build my weekly program and space the days?",
  "Pazartesi kolay itiş ve destekli çekiş, çarşamba gövde kontrolü, cuma birleşik prova yapacağız. Aradaki günler toparlanma için. Şu an barfiks çıkmıyor, yerde şınav da zor. Desteği kullanacağız.",
  "Monday is easier pushing and assisted pulling, Wednesday is trunk control, Friday is a combined rehearsal. Recover in between. A pull-up is out of reach and floor push-ups are hard, so we will use support."
 ],
 [
  "Destek seçimi",
  "Finding support",
  "Şınavda belim düşüyor. Nereden başlayayım?",
  "My hips sag during push-ups. Where do I start?",
  "Ellerini sabit, yüksek bir yüzeye koy. Başından topuğuna kadar çizgiyi koruyabildiğin bir seviye seç.",
  "Start with hands on a stable raised surface. Choose a height where you can hold a straight line from head to heels."
 ],
 [
  "Denge dersi",
  "Balance lesson",
  "Barfiks çekemiyorsam nasıl gelişirim?",
  "How do I progress without a pull-up yet?",
  "Destekli barfikste gövdeni savurmadan çekiş ve inişi öğren. Destek miktarını azaltmak için hareketin tamamını kontrol edebilmeyi bekle.",
  "Practise pulling and lowering without swinging on the assisted machine. Wait for consistent control before reducing assistance."
 ],
 [
  "Toparlanma",
  "Recovery",
  "Her gün barfiks denemem gerekir mi?",
  "Should I attempt pull-ups daily?",
  "Hayır. Zor çekişlerin arasına dinlenme koy. Bugün bir sonraki prova için ritmi gözden geçir.",
  "No. Allow recovery between demanding pulls. Review your rhythm today."
 ],
 [
  "Gösteri provası",
  "Show rehearsal",
  "İlk serbest tekrara hazır mıyım?",
  "Am I ready for an unassisted rep?",
  "Karakterimiz bugün ilk şınavını ve barfiksini deneyecek. Bu hızlandırılmış bir hikâye. Gerçekte gerektiği kadar destek kullanabilirsin.",
  "Our character will try a first floor push-up and pull-up. This story compresses time. In real training keep assistance as long as needed."
 ],
 [
  "Park günlüğü",
  "Park diary",
  "İlerlemeyi sadece tekrar sayısıyla mı ölçeyim?",
  "Do only reps count?",
  "Hayır. Aynı hareketi daha az destekle, daha dengeli veya daha kontrollü yapman da ilerlemedir.",
  "No. Using less assistance, better balance or steadier control also counts."
 ],
 [
  "Ekibe katıl",
  "Join the crew",
  "Yeni haftada daha zor hareket şart mı?",
  "Must I choose harder moves next week?",
  "Temel hareketlerde rahat olana kadar aynı düzeyde kal. Park ekibindeki yerini kazandın.",
  "Keep the same level until the basics feel comfortable. You earned your place on the team."
 ],
 [
  "Boş bar",
  "Training bar",
  "Hocam, haftalık programımı neye göre kurmalıyım? Günleri nasıl dizmeliyim?",
  "Coach, how should I build my weekly program and space the days?",
  "Üç teknik günü seçtik. Pazartesi squat, çarşamba bench press, cuma deadlift öncelikli. Ana harekete dinç başla, yardımcıları sonra yap. Hafif eğitim barıyla başlıyoruz.",
  "We have three technique days. Squat leads Monday, bench press Wednesday and deadlift Friday. Start fresh with the main lift and do assistance work later. We start with a light training bar."
 ],
 [
  "Güvenlik turu",
  "Safety check",
  "Squat öncesi neyi kontrol edeyim?",
  "What should I check before squatting?",
  "Eğitmeninle sehpa yüksekliğini ve güvenlik kollarını ayarla. Önce yüksüz prova yap.",
  "Set the rack height and safeties with your coach. Rehearse unloaded first."
 ],
 [
  "Bench günü",
  "Bench day",
  "Barı indirirken nelere dikkat etmeliyim?",
  "What matters when lowering the bar?",
  "Gözcünle anlaş. Ayaklarını sabitle, barı göğüs hizasına kontrollü indir. Göğüsten sektirme.",
  "Agree on a signal with your spotter. Plant your feet and lower toward your chest without bouncing."
 ],
 [
  "Yük seçimi",
  "Choosing the load",
  "Her denemede yük ekleyeyim mi?",
  "Should I add load on every attempt?",
  "Hayır. Her tekrarda aynı kontrolü korumayı öğren. Bugün ağır deneme yok. Oyunda açılan plaka gerçek yük önerisi değil.",
  "No. Learn to repeat the lift with control. No heavy testing today. Unlocked plates are game items only."
 ],
 [
  "Platform provası",
  "Platform rehearsal",
  "Deadlift sırasında bar nerede olmalı?",
  "Where should the bar travel in a deadlift?",
  "Barı bacaklarına yakın tut. Kalça ve dizlerini açıp dik dur. Bitişte geriye yaslanma.",
  "Keep the bar close to your legs. Stand tall as the hips and knees straighten. Avoid leaning back."
 ],
 [
  "Skor masası",
  "Score desk",
  "Yarışmada toplam nasıl bulunur?",
  "How is a competition total scored?",
  "Her kaldırışın en iyi geçerli sonucu toplanır. Oyundaki puan ise zamanlama ve görevlerden gelir.",
  "Add the best valid attempt from each lift. This game scores timing and completed missions instead."
 ],
 [
  "Kupa günü",
  "Cup day",
  "Bir sonraki hafta neye odaklanayım?",
  "What should I focus on next week?",
  "En çok zorlandığın kaldırışın tekniğini koçunla gözden geçir. Planına dinlenme günlerini de yaz. İlk kupan hazır.",
  "Review the lift you found hardest with your coach. Include rest days in your plan. Your first cup is ready."
 ]
];
const campaigns=[
 {coach:'Deniz',title:['Gece vardiyası','Night shift'],place:['Gece salonu','Night gym'],ids:[[29,0,1],[11,26,2],[29,0,1]],prize:['Salon anahtarı','Gym key']},
 {coach:'Ekin',title:['İlk barfiks','First pull-up'],place:['Sahil parkı','Seaside park'],ids:[[3,5,37],[46,49,5],[45,49,48]],prize:['Park rozeti','Park badge']},
 {coach:'Arda',title:['Podyuma doğru','To the platform'],place:['Şehir kupası','City cup'],ids:[[7,6,8],[6,7,8],[8,7,6]],prize:['Şehir kupası','City cup']}
];
const breaks=[
  [['Bir toparlanma günü planla','Plan a recovery day'],['Rahat bir yürüyüş','Easy walk'],['Dinlenme ve günlük tutma','Rest and journal'],['Dünkü tekniği hatırla. Bugün zor bir set gerekmiyor.','Recall yesterday’s technique. No hard set is needed today.'],['İlk günün notları hazır. Yarın bunlara bakacağız.','Your first-day notes are ready for tomorrow.']],
  [['Antrenmandan sonraki öğünü seç','Choose a meal after practice'],['Mercimek, bulgur ve yoğurt','Lentils, bulgur and yogurt'],['Yumurtalı sandviç ve ayran','Egg sandwich and yogurt drink'],['Bulgur karbonhidrat, mercimek ve yoğurt protein sağlar.','Bulgur provides carbohydrates. Lentils and yogurt provide protein.'],['Ekmek karbonhidrat, yumurta ve ayran protein sağlar.','Bread provides carbohydrates. Eggs and the yogurt drink provide protein.']],
  [['Antrenman günlüğünü tamamla','Finish the training log'],['Tekniğimi not et','Record technique'],['Dinlenmemi not et','Record recovery'],['En kontrollü tekrarı ve zorlandığın noktayı kaydet.','Record the steadiest rep and your sticking point.'],['Uyku ve enerji düzeyini not et. Gelecek haftayla karşılaştır.','Note sleep and energy levels. Compare them next week.']],
  [['Gelecek haftanın hedefini seç','Choose next week’s focus'],['Tekniği pekiştir','Refine technique'],['Düzeni sürdür','Stay consistent'],['Bir harekette kontrolü izle.','Track control on one exercise.'],['Uygulayabileceğin günleri önceden ayır.','Reserve realistic training days in advance.']]
];
const levelText=[
 [['Hafif dambıl','Light dumbbells'],['Orta boy dambıl','Medium dumbbells'],['Yeni dambıl seti','New dumbbell set']],
 [['Yüksek şınav · Destekli barfiks','Incline push-up · Assisted pull-up'],['Diz üstü şınav · Denge','Knee push-up · Balance'],['İlk şınav · İlk barfiks','First push-up · First pull-up']],
 [['Hafif eğitim barı','Training bar'],['Küçük plakalar','Small plates'],['Platform seti','Platform set']]
];
function gameCamera(g){
 const wide=g.phase==='walk',id=g.move;
 const floor=[3,49,45,46,2].includes(id),pull=id===48||id===5;
 return {yaw:wide?.06:id===6?-.27:floor?.22:id===12?.92:.35,pitch:wide?.25:.21,zoom:wide?.42:pull?.62:floor?.92:id===11?.77:.81,focus:wide?[0,92,0]:[-34,pull?115:floor?84:id===6?76:91,0],world:g};
}
function installGames(){
 const menu=document.createElement('section');menu.id='stories';
 menu.innerHTML='<small class="tag">UTEB / STORY MODE</small><h2>'+tr('Antrenörünü seç','Choose your coach')+'</h2><p>'+tr('Her branşta 4 hafta · 12 bölüm · 36 istasyon · 8 rozet. Oyundaki gelişim hızlandırılmıştır. Gerçek antrenmanda ilerleme süresi kişiden kişiye değişir.','Per sport · 4 weeks · 12 episodes · 36 stations · 8 badges. Progress is accelerated for the game. Real training takes a different amount of time for everyone.')+'</p><div class="quests"></div>';
 $('#sports').after(menu);
 campaigns.forEach((c,i)=>{
   const btn=document.createElement('button');btn.className='quest q'+i;
   btn.innerHTML='<small>'+disciplines[i]+'　/　0'+(i+1)+'</small><b>'+tr(...c.title)+'</b><span>'+tr('Koç ','Coach ')+c.coach+' · '+tr(...c.place)+'</span><strong></strong>';
   btn.onclick=()=>careerHub(i,btn);$('.quests',menu).append(btn);refreshEntry(i,btn);
 });
}
function refreshEntry(i,btn){
 const state=read('season'+i,null);
 $('strong',btn).textContent=state?.complete&&state.week===3?'★ '+tr('Final','Final')+' · '+totalXP(state)+' XP':state?tr('Hafta ','Week ')+((state.week||0)+1)+'/4 · '+weekDays[+en][state.day]:tr('Pazartesi başla ▷','Begin Monday ▷');
}
function playStory(sport,entry){
 const c=campaigns[sport],dialog=document.createElement('dialog'),lang=+en;
 const key='season'+sport;
 const initial=(week=0,history=[])=>({week,history,memory:0,day:0,round:0,score:0,complete:false,notes:[],stage:'intro',sets:[]});
 let state={...initial(),...(read(key,null)||{})};
 const route=()=>state.history.at(-1)?.notes[3]||0;
 const circuit=()=>itinerary(sport,state.week,route(),g.level);
 const chapter=()=>episodes[sport][state.week];
 const assistance=()=>state.week&&day()>0?state.notes[day()/2-1]:null;
 const target=()=>Math.max(2,2+g.level+state.week-(assistance()===1?1:0));
 const cueCount=()=>Math.max(1,[1,2,2,3][state.week]-(assistance()===1?1:0));
 const windowSize=()=>1.65-.2*g.level-.08*state.week+(assistance()===0?.4:0)+(boost()?.12:0);
 const nickname=read('nickname','');
 const choices=()=>seasonChoices(state.week);
 dialog.className='arcade q'+sport;
 dialog.innerHTML=`<div class="gameHead"><strong>${tr(...c.title)}</strong><small class="points"></small><button class="music"></button><button class="exitGame">${tr('Çık','Exit')} ×</button></div>
 <div class="weekStrip"></div><div class="scene"><canvas width="960" height="440" aria-label="${tr(...c.place)}"></canvas><span class="sceneTag"></span><strong class="gear"></strong></div>
 <div class="vitals"></div><div class="gamePanel"><div class="speaker"><b>${c.coach}</b><span class="say" aria-live="polite"></span><button class="ask">${tr('Koça sor','Ask coach')}</button></div>
 <div class="talk"></div><div class="tracks"><div class="goal"></div><i></i></div><div class="gamePrompt"></div>
 <div class="gameActions"><button data-dir="-1">←</button><button class="action"></button><button data-dir="1">→</button></div>
 <div class="help"></div></div>`;
 document.body.append(dialog);dialog.showModal();
 const get=s=>$(s,dialog),canvas=get('canvas'),ctx=canvas.getContext('2d');
 const dirs=$$('[data-dir]',dialog),action=get('.action');
 const g={sport,phase:'intro',round:0,x:-268,walk:false,elapsed:0};
 let frame,prev=0,dir=0,held=false,t=0,hit=0,score=0,penalty=0,progress=0,wait=0,position=0,velocity=0,block=0,clock=0;
 const text=(sel,msg)=>{if(get(sel).textContent!==msg)get(sel).textContent=msg};
 const day=()=>state.day,training=()=>[0,2,4].includes(day()),lesson=()=>careerLesson(state,sport);
 const ask=()=>state.week&&day()===0?tr('Hocam, bu hafta planımız nasıl değişiyor?','Coach, how does our plan change this week?'):lesson()[2+lang],reply=()=>state.week&&day()===0?(route()?tr('Düzen rotası. İstasyon sırasını ters çevirdim. ','Consistency route. I reversed the order. '):tr('Teknik rotası. Yeni hareketi kontrollü dene. ','Technique route. Practise the new skill with control. '))+tr(...missions[state.week][sport])+' · '+names[newSkills[sport][(state.week+route())%3]]:lesson()[4+lang];
 const dayName=()=>weekDays[lang][day()];
 const persist=()=>{save(key,state);if(totalXP(state)>read('record'+sport,0))save('record'+sport,totalXP(state));refreshEntry(sport,entry)};
 const gear=()=>tr(...levelText[sport][g.level]);
 function updateScene(){
    g.level=Math.min(2,Math.floor(day()/2));g.round=state.round;g.move=circuit()[state.round];t=0;
    if(sport===1&&!state.week&&day()===0&&state.stage==='intro')g.move=48;
    if(sport===0&&!state.week&&day()===0&&state.stage==='intro')g.move=26;
 }
 const story=()=>storyBook[sport][state.week*3+g.level];
 const stats=()=>playerStats(state,sport);
 const entryEvent=()=>state.events?.find(v=>v.day===day());
 const boost=()=>entryEvent()?.path===0;
 const storyText=(name,speech)=>{text('.speaker b',name);text('.say',speech)};
 function showStory(){
   if(entryEvent())return warmup();
   const ep=story(),options=plotOptions[ep[0]];
   g.phase='plot';g.event=ep[0];clock=0;hud();action.hidden=true;
   storyText(nickname||tr('Sen','You'),ep[3+lang]);
   text('.sceneTag',ep[1+lang]);
   text('.gear',g.event==='compare'?tr('Moral düştü','Morale dip'):tr('Bölüm ','Episode ')+(state.week*3+g.level+1)+' / 12');
   text('.help',tr('Takım seçimi hedefi genişletir. Odak seçimi ilk hatanın puan kaybını siler.','Team widens the window. Focus cancels the first mistake penalty.'));
   for(let j=0;j<2;j++)button((j?tr('Odak','Focus'):tr('Takım','Team'))+' · '+options[2*j+lang],()=>{
    if(g.phase!=='plot')return;
    state.events??=[];state.events.push({day:day(),path:j});state.stage='response';persist();gymSound('hit');response()
   })
 }
 function response(){
  const ep=story();g.event=ep[0];g.phase='response';hud();
  text('.sceneTag',ep[1+lang]);storyText(c.coach,ep[5+lang]);
  text('.gamePrompt',boost()?tr('Takım bağı +1 · Geniş hedef','Team bond +1 · Wider target'):tr('Özgüven +1 · İlk hata koruması','Confidence +1 · First miss protected'));
  if(g.event==='compare')text('.gear',tr('Moral toparlandı · Koç desteği','Morale restored · Coach support'));
  text('.action',tr('Birlikte ısın →','Warm up together →'));
  text('.help',tr('Bu kısa oyun gerçek ısınma süresini temsil etmez.','This short game compresses the warm-up.'))
 }
 function warmup(k=0){
   g.phase='warm';g.warmIndex=k;clock=0;g.beat=0;hud();state.stage='warm';state.warm=k;persist();
   const lines=[
   [tr('Yerinde adım','March'),tr('Önce hafif tempoda hareket ederek vücudu hazırlayalım. İşaret renkli alana geldiğinde dokun.','Start with easy movement to get ready. Tap when the marker enters the zone.')],
   [tr('Kol açma','Arm sweep'),tr('Omuzları rahat bir aralıkta hareket ettir. Ağrı hissedersen dur. Şimdi ritmi yakala.','Move the shoulders in a comfortable range. Stop if it hurts. Catch the rhythm.')],
   [tr('Yüksüz prova','Unloaded rehearsal'),tr('Hareketi yük olmadan prova ediyoruz. Kontrol, ağırlıktan önce gelir.','Rehearse without a load. Control comes before weight.')]];
   text('.sceneTag',tr('Isınma','Warm-up')+' 0'+(k+1)+' / 03');text('.gear',lines[k][0]);text('.say',lines[k][1]);
   text('.action',tr('Ritmi yakala','Match beat'));text('.help',tr('Dokun veya boşluğa bas · Isınmada puan kaybı yok.','Tap or press Space · No penalty in warm-up.'));
   targetBar()
 }
 function targetBar(){
   get('.tracks').hidden=false;get('.goal').style.left='32%';get('.goal').style.width='36%';get('.tracks i').style.left='0%';position=0
 }
 function dash(){
   g.phase='dash';g.pace=0;clock=0;hit=0;block=0;hud();state.stage='dash';persist();targetBar();
   text('.sceneTag',state.week===3&&day()===4?tr('Bayrak finali','Relay final'):tr('Pist provası','Track practice'));
   text('.gear',tr('Sahil pisti','Coastal track'));storyText('Ada',tr('Bayrak sende! Renkli alanda her dokunuş seni çizgiye yaklaştırır.','Take the baton! Each tap inside the zone gets you closer to the line.'));
   text('.action',tr('Adım at','Stride'));text('.help',tr('Her geçişte bir kez dokun.','Tap once per pass.'))
 }
 function depart(){
   if(state.week)sequence();else beginWalk()
 }
 function rhythm(){
    if(block>0||g.phase==='dash'&&hit>=6)return;
    if(position<.32||position>.68){gymSound('miss');text('.gamePrompt',tr('Sonraki geçişi bekle','Wait for the next pass'));return}
    gymSound('hit');
    if(g.phase==='warm'){
     if(g.warmIndex<2)warmup(g.warmIndex+1);
     else if(sport===1&&day()===4)dash();
     else depart()
    }else{
     block=.36;hit++;if(hit===6){gymSound('win');action.disabled=true;text('.action',tr('Finiş!','Finish!'))}
    }
 }
 function rhythmStep(dt){
  const race=g.phase==='dash';
  position=.5-.5*Math.cos(clock*(race?3.6+state.week*.24:2.7));g.beat=position;
  get('.tracks i').style.left=position*100+'%';
  if(race){
   g.pace=Math.min(hit/6,g.pace+dt*.58);
   text('.gamePrompt',hit+' / 6');
   if(g.pace>=1&&block<=0)depart()
  }
 }
 const footage=streetArt(ctx,sport);
 let layer,render3D,frameData,prevDraw=-500,slow=0,quality=608,lastStep=0;
 function prepare3D(){
   layer=document.createElement('canvas');layer.width=quality;layer.height=Math.round(quality*440/960);
   const dst=layer.getContext('2d');frameData=dst.createImageData(layer.width,layer.height);
   render3D=benchRenderer(layer.width,layer.height,frameData.data)
 }
 function paintScene(now){
   const lifting=['play','lift','won','rep'].includes(g.phase)||!state.week&&day()===0&&sport===1&&['intro','ready'].includes(g.phase);
   if(lifting){
     if(now-prevDraw<31&&g.phase!=='won')return;
     if(g.phase==='won'&&paintScene.won)return;
     paintScene.won=g.phase==='won';prevDraw=now;
     const start=performance.now();if(!layer)prepare3D();
     const camera=gameCamera(g);camera.growth=stats();camera.athlete=sport;
     render3D(t,camera,[0,0,0],g.move);layer.getContext('2d').putImageData(frameData,0,0);
     ctx.drawImage(layer,0,0,960,440);
     if(performance.now()-start>28&&quality>384&&++slow>4){quality-=112;layer=null;slow=0}
   }else{
     paintScene.won=false;footage(g,stats());
     if((g.walk||g.phase==='dash'||g.phase==='warm'&&!g.warmIndex)&&now-lastStep>(g.phase==='dash'?220:355)){gymSound('step');lastStep=now}
   }
 }

 function hud(){
   text('.speaker b',c.coach);
   const info=stats(),mood=Math.max(0,info.morale-(g.phase==='plot'&&g.event==='compare'?31:0));
   text('.vitals',tr('Moral ','Morale ')+mood+'%   /   '+tr('Takım ','Team ')+info.trust+'   /   '+tr('Odak ','Focus ')+info.confidence+'   /   '+(sport===1?tr('Çeviklik ','Agility '):tr('Yük sv. ','Load Lv. '))+info.rank+'/10');

   action.classList.remove('go');action.disabled=false;action.hidden=false;
   text('.points',tr('H','W')+(state.week+1)+' · '+dayName()+' · '+totalXP(state)+' XP');
   get('.weekStrip').innerHTML=weekDays[lang].map((s,i)=>'<span class="'+(i<day()||state.complete?'cleared':i===day()?'current':'')+'">'+(i<day()||state.complete?'✓ ':'')+s.slice(0,3)+'</span>').join('');
   text('.sceneTag',g.phase==='walk'?tr(...c.place):g.phase==='play'||g.phase==='lift'||g.phase==='won'?names[g.move]:lesson()[lang]);
   text('.gear',state.complete?'★ '+tr(...chapter().slice(0,2)):training()?(state.week?tr(...missions[state.week][sport]):gear()):tr('Toparlanma','Recovery'));
   dirs.forEach(b=>b.hidden=g.phase!=='walk');
   get('.tracks').hidden=g.phase!=='play'||sport===2;
   get('.ask').hidden=!['walk','play','won','choice','ready','response'].includes(g.phase);
   get('.talk').replaceChildren();text('.gamePrompt','');text('.help','');
 }
 function button(title,fn){
    const b=document.createElement('button');b.textContent=title;b.onclick=fn;get('.talk').append(b);
 }
 function intro(){
   g.phase='intro';g.event='';g.walk=false;dir=0;held=false;clock=0;updateScene();hud();
   text('.say',day()===0?(nickname?nickname+', ':'')+tr(...chapter().slice(2)):tr('Bugünün konusu · ','Today’s focus · ')+lesson()[lang]);
   text('.action',ask());text('.help',tr('Soruyu seç veya boşluğa bas.','Choose the question or press Space.'));
 }
 function ready(){
   g.phase='ready';hud();text('.say',reply());
   text('.gamePrompt',training()?circuit().map(i=>names[i]).join(' → '):tr('Dinlenme günü · Günlük görev','Recovery day · Daily mission'));
   text('.action',training()?tr('Hikâyeye geç','Enter story'):tr('Günlük görevi aç','Open daily task'));
   if(day()===0)text('.help',tr('Pzt · Çar · Cum antrenman. Sal · Per · Cmt toparlanma. Pazar değerlendirme.','Train Mon, Wed and Fri. Recover Tue, Thu and Sat. Review on Sunday.'));
 }
 function choice(){
   g.phase='choice';hud();action.hidden=true;
   const b=choices()[[1,3,5,6].indexOf(day())];
   text('.say',tr(...b[0]));
   for(let j=0;j<2;j++)button(tr(...b[j+1]),()=>{
     if(g.phase!=='choice'||paused)return;
     state.notes.push(j);state.score+=25;state.stage=day()===6?'end':'rest';
     state.complete=day()===6;persist();recap();
   });
 }
 function recap(){
    g.phase=state.complete?'end':'rest';hud();
    const b=choices()[[1,3,5,6].indexOf(day())],picked=state.notes.at(-1)||0;
    text('.say',tr(...b[3+picked]));
    if(state.complete){
      text('.gamePrompt','★ '+tr(...chapter().slice(0,2))+' · '+state.score+' / 1000 XP');
      const report=document.createElement('div');report.className='report';
      for(let i=0;i<3;i++){
        const result=state.sets.slice(i*3,i*3+3).reduce((sum,x)=>sum+x,0);
        const col=document.createElement('div');
        col.innerHTML='<b>'+weekDays[lang][2*i]+'</b><meter min="0" max="300" value="'+result+'"></meter><span>'+result+' / 300 XP</span>';
        report.append(col);
      }
      get('.talk').append(report);
      text('.help',tr('Günlüğün · ','Your log · ')+state.notes.map((k,i)=>tr(...choices()[i][k+1])).join(' · '));
      text('.action',state.week===3?tr('Kariyer özetine dön','Return to career'):tr('Sonraki hafta →','Next week →'));
      text('.say',state.week===3?closingLine(sport,stats())+' '+ending(state):tr(...chapter().slice(0,2))+' ✓ · '+tr(...b[3+picked]));
    }else{
      text('.gamePrompt','✓ +25 XP');text('.action',weekDays[lang][day()+1]+' →');
    }
 }
 function nextDay(){
   state.day++;state.round=0;state.stage='intro';persist();intro();
 }
 function sequence(){
   g.phase='memory';hud();action.hidden=true;
   const seq=Array.from({length:state.week+2},()=>Math.floor(Math.random()*3));
   let index=0,clean=true;
   const keys=['◆','▲','●'];
   text('.say',tr('İstasyon şifresini ezberle. Hazır olduğunda gizle ve aynı sırayla gir.','Memorise the station code. Hide it and enter the same sequence.'));
   const reveal=()=>{
    index=0;get('.talk').replaceChildren();text('.gamePrompt',seq.map(i=>keys[i]).join('  '));
    button(tr('Şifreyi gizle','Hide code'),()=>{
     get('.talk').replaceChildren();text('.gamePrompt','0 / '+seq.length);
     keys.forEach((v,j)=>button(v,()=>{
       if(seq[index]!==j){clean=false;text('.say',tr('Şifreyi tekrar incele.','Study the code again.'));reveal();return}
       index++;text('.gamePrompt',index+' / '+seq.length);
       if(index===seq.length){if(clean)state.memory++;beginWalk()}
     }))
    });
    button(tr('Prova yapmadan geç','Skip rehearsal'),beginWalk)
   };reveal()
 }
 function beginWalk(){
   g.phase='walk';state.stage='walk';updateScene();persist();hud();g.walk=false;dir=0;t=0;hit=penalty=progress=velocity=clock=block=0;held=false;
   g.x=g.round===0?-268:(g.round-2)*198;
   text('.say',tr('İstasyon ','Station ')+(g.round+1)+'/3 · '+names[g.move]);
   text('.help',tr('A / D veya yön oklarını basılı tut. Renkli okun altına gel.','Hold A / D or the arrows to reach the marker.'));
   walk(0);
 }

 function walk(dt){
   g.x=Math.min(255,Math.max(-268,g.x+dir*137*dt));g.walk=dir!==0;if(dir)g.facing=dir;
   const delta=(g.round-1)*198-g.x,ready=Math.abs(delta)<=55;
   action.disabled=!ready;
   text('.action',ready?tr('Başla · Boşluk','Start · Space'):tr('İstasyona git','Move to station'));
   text('.gamePrompt',ready?'✓ '+names[g.move]:(delta>0?'→ ':'← ')+names[g.move]);
 }
 function beginTask(){
   g.phase='play';g.safe=entryEvent()?.path===1||story()[0]==='compare';g.cued=false;dir=0;g.walk=false;held=false;hud();clock=0;position=0;wait=1.4+Math.random()*1.8;
   text('.say',sport===0?tr('Hareketi savurmadan tamamla. Her geçişte bir isabet al.','Keep control and score once per pass.'):sport===1?tr('İbreyi kısa dokunuşlarla hedefte tut.','Keep the marker inside the zone with short taps.'):tr('Bu bir komut oyunu. Üç nokta yanınca bas.','This is a cue game. Press when all three dots light up.'));text('.gamePrompt','');
   text('.help',sport===0?tr('İşaret renkli alana gelince tıkla veya boşluğa bas.','Tap or press Space when the marker enters the target.'):sport===1?tr('Basılı tutarak yükselt, bırakarak indir. Hedefte toplam '+target()+' saniye kal.','Hold to rise, release to lower. Accumulate '+target()+' seconds in the target.'):tr('Bekle. ŞİMDİ yazınca tıkla veya boşluğa bas.','Wait. Tap or press Space when you see NOW.'));
   text('.action',sport===0?tr('Ritmi yakala','Catch beat'):sport===1?tr('Basılı tut','Hold'):tr('Bekle…','Wait…'));
   const [left,right]=limits();get('.goal').style.left=left*100+'%';get('.goal').style.width=(right-left)*100+'%';
 }
 function miss(n){gymSound('miss');if(g.safe){g.safe=false;text('.gear',tr('Koç desteği · Puan korundu','Support · Score protected'));return}penalty+=n}
 function limits(){
   const middle=(sport===0?[.78,.52,.68]:[.5,.62,.56])[g.round],size=(sport===0?.16:.20)-g.level*.018-.01*state.week+(assistance()===0?.045:0)+(boost()?.022:0)+(route()===1?.015:0);
   const drift=sport===0&&state.week>=2?Math.sin(clock*1.65)*.072:0;
     return [middle-size+drift,middle+size+drift];
 }
 function finish(){
   gymSound(g.round===2?'win':'hit');held=false;const pts=Math.max(50,100-penalty);state.score+=pts;state.sets.push(pts);state.stage='won';persist();won()
 }
 function won(){
   g.phase='won';updateScene();t=[7,45].includes(g.move)?0:1;hud();
   const last=g.round===2;
   text('.say',last?tr('Bugünlük tamam. Dinlenme de programın parçası.','Day complete. Recovery is part of the plan.'):tr('Güzel! Şimdi yan istasyona geçelim.','Nice work. Let’s go to the next station.'));
   if(!state.week&&sport===1&&g.move===48)text('.say',tr('İlk barfiksin tamam! Bu hızlandırılmış bir oyun. Gerçekte daha uzun sürebilir.','Your first pull-up! Real progress can take much longer than this story.'));
   text('.gamePrompt','✓ '+names[g.move]+' · '+(g.round+1)+'/3 · +'+state.sets.at(-1)+' XP');
   text('.action',last?weekDays[lang][day()+1]+' →':tr('Sıradaki istasyon →','Next station →'));
 }
 function press(){
   if(paused)return;
   if(g.phase==='intro')return ready();
   if(g.phase==='ready')return training()?showStory():choice();
   if(g.phase==='response')return warmup();
   if(g.phase==='warm'||g.phase==='dash')return rhythm();
   if(g.phase==='rest')return nextDay();
   if(g.phase==='end'){
      if(state.week===3){dialog.close();careerHub(sport,entry);return}
      const {history,...past}=state;state=initial(state.week+1,[...history,past]);persist();intro();return
   }
   if(g.phase==='walk'){if(!action.disabled)beginTask();return}
   if(g.phase==='won'){if(g.round===2)nextDay();else{state.round++;beginWalk()}return}
   if(g.phase!=='play'||block>0)return;
   if(sport===1){held=true;return}
   if(sport===0){
     const [lo,hi]=limits();
     if(position>=lo&&position<=hi){hit++;gymSound(g.move===37||g.move===2?'hit':'metal');block=.38;text('.say',tr('Tam zamanında!','Right on time!'));if(hit===target())finish()}
     else{miss(5);block=.24;text('.say',tr('Hedefi kaçırdın. Yeni geçişi bekle.','Missed it. Wait for the next pass.'))}
   }else if(clock>=wait&&clock<wait+(windowSize())){
     penalty+=Math.floor((clock-wait)*12);hit++;
     if(hit<cueCount()){clock=0;wait=1+Math.random()*1.5;text('.say',hit+' / '+cueCount()+' ✓');action.classList.remove('go');text('.action',tr('Bekle…','Wait…'));return}
     g.phase='lift';clock=0;action.disabled=true;text('.action',tr('Kaldırış','Lifting'));text('.gamePrompt','✓');
   }else{miss(10);clock=0;wait=1.4+Math.random()*1.8;text('.say',tr('Erken başladın. Yeniden işaret vereceğim.','Too early. Wait for a fresh signal.'))}
 }
 function step(dt){
   clock+=dt;g.elapsed+=dt;block=Math.max(0,block-dt);
   if(g.phase==='warm'||g.phase==='dash')return rhythmStep(dt);
   if(g.phase==='walk')return walk(dt);
   if(g.phase==='lift'){
     t=g.move===7?(.5-.5*Math.cos(2*Math.PI*Math.min(1,clock/2.3))):Math.min(1,clock/1.5);
     if(clock>2.35){gymSound('metal');finish()}return;
   }
   if(g.phase==='intro'||g.phase==='ready'){
     if(!state.week&&day()===0&&sport===1){
       const attempt=clock%5;g.move=attempt<2.5?48:45;
       t=(attempt<2.5?.19:.43)*Math.abs(Math.sin(attempt*Math.PI/2.5));
     }else t=.5-.5*Math.cos(clock*1.6);
     return;
   }
   if(g.phase==='rep'){
     t=g.move===45?(.5-.5*Math.cos(clock*Math.PI)):Math.min(1,clock/1.55);
     if(clock>=2)finish();
     return;
   }
   if(g.phase!=='play')return;
   if(sport===0){
     if(state.week>=2)get('.goal').style.left=limits()[0]*100+'%';position=.5-.5*Math.cos(clock*(2.1+g.round*.25+state.week*.13));t=position;text('.gamePrompt',hit+' / '+target());
   }else if(sport===1){
     const [lo,hi]=limits();
     velocity+=((held?1:-1)*1.8-velocity*3+(state.week>=2?.48*Math.sin(clock*2):0))*dt;
     position=Math.min(1,Math.max(0,position+velocity*dt));t=g.move===48?position*.9:position;
     if(position>=lo&&position<=hi)progress+=dt;
     text('.gamePrompt',Math.min(progress,target()).toFixed(1)+' / '+target()+'.0 s');
     if(progress>=target()){
       penalty=Math.floor(Math.max(0,clock-5-(g.safe?2:0))*2);
       if(!state.week&&day()===4&&[45,48].includes(g.move)){
         g.phase='rep';clock=0;held=false;hud();action.disabled=true;
         text('.action',tr('İlk tam tekrar','First full rep'));text('.say',tr('Şimdi tüm hareketi birleştir.','Now put the whole movement together.'));
       }else finish();
     }
   }else{
     if(clock>wait+(windowSize())){clock=0;miss(5);text('.say',tr('Süre geçti. Yeni komut geliyor.','Time ran out. New cue coming.'))}
     const go=clock>=wait,decoy=state.week>=2&&clock>wait*.35&&clock<wait*.58;
     if(go&&!g.cued)gymSound('cue');g.cued=go;
     text('.action',go?tr('ŞİMDİ','NOW'):tr('Bekle…','Wait…'));
     action.classList.toggle('go',go);
     text('.gamePrompt',(go?'● ● ●':decoy?'🟡 ○ ○':'○ ○ ○')+' · '+hit+'/'+cueCount());
   }
   get('.tracks i').style.left=position*100+'%';
 }
 function loop(now){
   const dt=prev?Math.min((now-prev)/1000,.095):0;prev=now;
   if(!document.hidden&&!paused){
     step(dt);
     paintScene(now);
   }
   if(dialog.open)frame=requestAnimationFrame(loop);
 }
 const release=()=>{held=false;dir=0};
 let paused=false,prior='';
 get('.ask').onclick=()=>{
    paused=!paused;release();prev=0;
    text('.ask',paused?tr('Geri dön','Resume'):tr('Koça sor','Ask coach'));
    const area=get('.talk');
    if(paused){
      state.asked=true;persist();prior=get('.say').textContent;
      text('.say',tr('Ne öğrenmek istiyorsun?','What would you like to know?'));
      for(const b of area.children)b.hidden=true;
      const options=[
       [ask(),reply()],
       [conversations[sport*7][lang+2],conversations[sport*7][lang+4]],
       ...(training()&&rows[g.move]?[[names[g.move]+tr(' nasıl yapılır?',' · How do I do it?'),$('.detail h3 + p',rows[g.move]).textContent]]:[]),
       [tr('Şu an ne yapmalıyım?','What do I do now?'),get('.help').textContent||reply()],
       [tr('Ne zaman zorlaştırmalıyım?','When should I progress?'),tr('Kontrolün birkaç seans boyunca tutarlıysa koçunla bir değişken seç. Bu oyunun günleri gerçek gelişim takvimi değildir.','After consistent sessions, agree on one change with a coach. The game timeline is fictional.')]
      ];
      const seen=new Set();
      for(const [question,answer] of options)if(!seen.has(question)){
        seen.add(question);button(question,()=>text('.say',answer));area.lastElementChild.className='extraQ';
      }
    }else{
      text('.say',prior);$$('.extraQ',area).forEach(el=>el.remove());for(const b of area.children)b.hidden=false;
    }
    for(const b of [...dirs,action])b.inert=paused;
 };
 dirs.forEach(b=>{
   b.setAttribute('aria-label',b.dataset.dir==='1'?tr('Sağa git','Move right'):tr('Sola git','Move left'));
   b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);dir=Number(b.dataset.dir)};
   b.onpointerup=b.onpointercancel=b.onlostpointercapture=release;
   b.onclick=e=>{if(!e.detail)g.x+=Number(b.dataset.dir)*36};
 });
 action.onpointerdown=e=>{action.dataset.pressPhase=g.phase;if(sport===1&&g.phase==='play'){action.setPointerCapture(e.pointerId);held=true}};
 action.onpointerup=action.onpointercancel=action.onlostpointercapture=()=>held=false;
 action.onclick=e=>{if(e.detail&&action.dataset.pressPhase!==g.phase)return;if(!(sport===1&&g.phase==='play'))press()};
 dialog.onkeydown=e=>{
   if(paused){if(e.code==='Space'){e.preventDefault();get('.ask').click()}return}
   if(['plot','choice','memory'].includes(g.phase))return;
   if(['KeyA','KeyD','ArrowLeft','ArrowRight','Space'].includes(e.code)){
     e.preventDefault();if(e.repeat)return;
     if(e.code==='Space')press();else dir=['KeyA','ArrowLeft'].includes(e.code)?-1:1;
   }
 };
 dialog.onkeyup=e=>{if(e.code==='Space')held=false;else if(['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(e.code))dir=0};
 window.addEventListener('blur',release);
 get('.exitGame').onclick=()=>dialog.close();
 dialog.onclose=()=>{cancelAnimationFrame(frame);window.removeEventListener('blur',release);dialog.remove();entry.focus({preventScroll:true})};
 updateScene();
 function soundLabel(){
   text('.music',read('sound',true)?tr('Ses açık','Sound on'):tr('Ses kapalı','Sound off'));
   get('.music').setAttribute('aria-pressed',String(read('sound',true)))
 }
 soundLabel();get('.music').onclick=()=>{save('sound',!read('sound',true));soundLabel();gymSound('unlock');gymSound('hit')};
 dialog.addEventListener('pointerdown',()=>gymSound('unlock'));dialog.addEventListener('keydown',()=>gymSound('unlock'));
 if(state.stage==='response')response();
 else if(state.stage==='warm')warmup(state.warm||0);
 else if(state.stage==='dash')dash();
 else if(state.complete||state.stage==='rest')recap();
 else if(state.stage==='won')won();
 else if(state.stage==='walk')beginWalk();
 else intro();
 frame=requestAnimationFrame(loop);
}


