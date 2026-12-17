'use strict';
const weekDays=[['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'],['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']];
const disciplines=['Fitness','Calisthenics','Powerlifting'];
const splitList=[
[
['Tam vücut','Full body','Üç günün varsa itiş, çekiş ve bacak hareketlerini her seansta birlikte çalışabilirsin. A ve B farklı hareket seçimlerini gösterir. Sonraki haftaya B ile başla.','With three days, combine a push, a pull and a leg movement each session. A and B use different exercises. Begin the next week with B.',
['Tam vücut A','Full body A',1,29,0],null,['Tam vücut B','Full body B',2,11,32],null,['Tam vücut A','Full body A',1,29,0],null,null],
['Üst / Alt','Upper / Lower','Dört güne ayırabileceğin bir örnek. Üst vücut gününü alt vücut izler. İkinci seansta farklı hareketler kullanılır.','A four-day example alternating upper and lower sessions. The second session for each uses different exercises.',
['Üst A','Upper A',29,0,12],['Alt A','Lower A',1,2,41],null,['Üst B','Upper B',32,11,26],['Alt B','Lower B',36,38,40],null,null],
['PPL · İt / Çek / Bacak','PPL · Push / Pull / Legs','İtiş gününde göğüs, omuz ve triceps, çekiş gününde sırt ve biceps birlikte çalışır. Bu üç günlük örnek bir turdur. İki tur altı gün eder ve başlangıçta şart değildir.','Push combines chest, shoulders and triceps. Pull pairs back with biceps. One cycle is shown. Two cycles take six days and are optional.',
['İtiş','Push',29,11,22],null,['Çekiş','Pull',32,0,26],null,['Bacak','Legs',1,38,41],null,null],
['Bölgesel','Body-part split','Her gün bir bölgeye odaklanır. Örneğin göğüs çalışırken triceps de yük alır. Bu yüzden kol gününü araya başka bölgeler koyarak planladık.','Each session has a regional focus. Chest work also involves triceps, so arm day is separated from chest day.',
['Göğüs','Chest',29,30],['Sırt','Back',32,34],null,['Bacak','Legs',36,38,41],['Omuz','Shoulders',12,15],['Kollar','Arms',26,22],null]
],[
['Destekli tam vücut','Assisted full body','İtiş, çekiş ve bacağı birleştir. Şınavı sabit bir yükseltide, barfiksi destekli makinede öğren. Hareket boyunca kontrol korununca desteği kademeli azalt.','Pair pushing, pulling and legs. Learn push-ups on a secure raised surface and use assisted pull-ups. Reduce assistance gradually when control is consistent.',
['Temeller','Basics',3,5,37],null,['Gövde kontrolü','Trunk control',46,49,2],null,['Teknik','Technique',5,3,4],null,null],
['Beceri odaklı','Skill focus','Önce öğrenmek istediğin beceriye zaman ayır. Zorlandığında daha kolay varyasyona dön. Desteksiz tekrar bir takvim hedefi değildir.','Practise the skill you want to learn first. Return to an easier variation when needed. An unassisted rep has no fixed deadline.',
['İtiş ve denge','Push and balance',3,47,49],null,['Çekiş ve bacak','Pull and legs',5,37,2],null,['Birleşik prova','Mixed practice',3,5,4],null,null]
],[
['Üç gün · Temel','Three days · Basics','Ana kaldırışı başa koy. Ardından itiş ve çekiş ekle. İlk denemelerde antrenörle, yüksüz veya hafif eğitim ekipmanıyla çalış.','Start with a main lift, then include a push and a pull. Learn with a coach using unloaded or light training equipment.',
['Squat odağı','Squat focus',7,6,0],null,['Deadlift odağı','Deadlift focus',8,11,32],null,['Bench odağı','Bench focus',6,36,34],null,null],
['Teknik günleri','Technique days','Her seansta bir ana kaldırışa yoğunlaş. Yardımcı hareketlerle aynı becerinin parçalarını pekiştir. Yarışma ağırlığı denemesi içermez.','Practise one main lift each session, then reinforce its components with accessory movements. No maximum attempts are included.',
['Squat','Squat',7,36,49],null,['Bench press','Bench press',6,34,22],null,['Deadlift','Deadlift',8,2,4],null,null]
]];
let guideSport=0,splitIndex=0;
function installGuide(){
 const section=document.createElement('div');section.className='planner';section.id='plans';
 $('#guide h2').after(section);
 function display(){
  const n=Number(en),plans=splitList[guideSport],plan=plans[splitIndex];
  section.innerHTML='<small class="tag">'+tr('Haftalık programlar','Weekly schedules')+'</small><div class="sportswitch"></div><div class="splits"></div><p>'+plan[n+2]+'</p><div class="days"></div><p class="disclaimer">'+tr('Bunlar günleri düzenlemek için örneklerdir. Yeni başlıyorsan aralıklı iki veya üç günü tercih et. Dört ve beş günlük dağılımlar karşılaştırma içindir. Hareket adına basarak 3D gösterimi açabilirsin.','These are illustrative schedules. Beginners can start with two or three nonconsecutive days. Longer splits are shown for comparison. Select an exercise to open its 3D demonstration.')+'</p><a href="#program'+guideSport+'">'+tr('Program kaynağı','Programming reference')+' ↘</a>';
  function choices(list,target,sel,fn){
   list.forEach((label,j)=>{const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-pressed',String(sel===j));b.onclick=()=>{fn(j);display();$$(target+' button',section)[j].focus({preventScroll:true})};$(target,section).append(b)});
  }
  choices(disciplines,'.sportswitch',guideSport,j=>{guideSport=j;splitIndex=0});
  choices(plans.map(p=>p[n]),'.splits',splitIndex,j=>splitIndex=j);
  plan.slice(4).forEach((session,i)=>{
    const day=document.createElement('div');day.className=session?'day':'day easy';
    day.innerHTML='<span>'+weekDays[n][i]+'</span><b>'+(session?session[n]:tr('Dinlenme','Rest'))+'</b><div></div>';
    if(session)session.slice(2).forEach(id=>{
      const b=document.createElement('button');b.textContent=names[id]+' ↗';
      b.onclick=()=>{
        const input=$('#f0');input.checked=true;input.onchange();
        rows.forEach((r,k)=>r.open=k===id);
        requestAnimationFrame(()=>rows[id].scrollIntoView({block:'start'}));
      };$('div',day).append(b);
    });
    $('.days',section).append(day);
  });
  const copy=document.createElement('button');copy.className='copyPlan';copy.textContent=tr('Bu planı düzenle ↗','Customise this plan ↗');section.append(copy);
 }
 display();
}

