'use strict';
const sources=[
 ['Mayo Clinic','https://www.mayoclinic.org/diseases-conditions/sweating-and-body-odor/symptoms-causes/syc-20353895'],
 ['Cleveland Clinic','https://health.clevelandclinic.org/should-you-workout-when-sore'],
 ['Vispute et al. · 2011','https://pubmed.ncbi.nlm.nih.gov/21804427/'],
 ['NIH · ODS','https://ods.od.nih.gov/factsheets/ExerciseandAthleticPerformance-Consumer/'],
 ['Grgic et al. · 2022','https://pubmed.ncbi.nlm.nih.gov/33497853/'],
 ['CDC','https://www.cdc.gov/healthy-schools/sleep/']
];
const myths=[
 [0,0,'Ter miktarı yağ kaybını doğrudan ölçer.','Sweat directly measures fat loss.','Terleme vücudun soğumasına yardım eder. Sıcaklık da ter miktarını etkiler.','Sweat helps cool you down. Heat affects how much you sweat.'],
 [1,1,'Bir antrenman ertesi gün ağrı olmadan da işe yarayabilir.','A session can be effective without next-day soreness.','Yeni bir yüklenme ağrı yaratabilir. İlerlemeyi ağrı yerine kontrollü tekrarlarla takip edebilirsin.','Unfamiliar effort may cause soreness. Track controlled repetitions over time.'],
 [0,2,'Mekik tek başına karın bölgesinden yağ kaybını garanti eder.','Crunches alone guarantee abdominal fat loss.','Altı haftalık çalışmada karın egzersizleri dayanıklılığı artırdı. Karın yağında anlamlı azalma görülmedi.','In a six-week trial, abdominal endurance improved without a significant reduction in abdominal fat.'],
 [1,3,'Protein ihtiyacı besinlerle karşılanabilir.','Food can cover protein needs.','Yumurta, yoğurt ve baklagiller protein sağlar. Protein tozu zorunlu değildir.','Eggs, yogurt and legumes provide protein. Protein powder is optional.'],
 [0,4,'Kas gelişimi için her seti tükenişe götürmek şarttır.','Every set must reach failure for muscle growth.','Araştırmaların toplu değerlendirmesinde tükenişe ulaşmadan da gelişim görüldü.','The review found that growth is possible without reaching failure.'],
 [1,5,'13–18 yaş için genel uyku önerisi günde 8–10 saattir.','The general sleep recommendation for ages 13–18 is 8–10 hours daily.','Uyku süresi yaşa göre değişir. Düzenli yatış ve kalkış saatleri yardımcı olabilir.','Sleep needs vary by age. A consistent bedtime and wake time can help.'],
 [0,3,'Takviye kullanmak düzenli öğünlerin yerini tutar.','Supplements can replace regular meals.','Çeşitli yiyecekler enerji ve farklı besin öğeleri sağlar. Takviyeler dengeli beslenmenin yerini tutmaz.','Varied foods provide energy and nutrients. Supplements cannot replace a balanced diet.'],
 [1,1,'Yeni bir egzersizden sonra kas ağrısı gecikmeli başlayabilir.','Soreness can start some time after a new exercise.','Gecikmiş kas ağrısı saatler sonra ortaya çıkabilir. Keskin bir ağrı hissedersen hareketi durdur.','Delayed soreness may appear hours later. Stop the movement if you feel sharp pain.']
];
function mythGame(root){
 let list=myths.slice(),i=0,wrong=[];
 function show(){
  const done=i===list.length;
  root.innerHTML='<small class="tag">'+(done?tr('Sonuç','Result'):(i+1)+' / '+list.length)+' · '+(i-wrong.length)+tr(' doğru',' correct')+'</small><progress max="'+list.length+'" value="'+i+'"></progress><h3></h3><div class="line"></div><div role="status"></div>';
  const add=(s,fn)=>{const b=document.createElement('button');b.textContent=s;b.onclick=fn;$('.line',root).append(b)};
  if(done){
    $('h3',root).textContent=wrong.length?tr('Tekrar edilecek soru sayısı · ','To review · ')+wrong.length:tr('Hepsi doğru!','All correct!');
    if(wrong.length)add(tr('Yanlışları tekrar çöz','Retry misses'),()=>{list=wrong;wrong=[];i=0;show()});
    add(tr('Baştan başla','Start over'),()=>mythGame(root));return
  }
  const q=list[i],src=sources[q[1]];
  $('h3',root).textContent=q[2+Number(en)];
  [tr('Yanlış','False'),tr('Doğru','True')].forEach((answer,n)=>add(answer,()=>{
    if(q[0]!==n)wrong.push(q);
    i++;$('progress',root).value=i;
    $('small',root).textContent=i+' / '+list.length+' · '+(i-wrong.length)+tr(' doğru',' correct');
    $('[role=status]',root).innerHTML='<h4>'+(n===q[0]?tr('Bildin!','Correct!'):tr('Doğru cevap · ','Correct answer · ')+(q[0]?tr('Doğru','True'):tr('Yanlış','False')))+'</h4><p>'+q[4+Number(en)]+'</p><a target="_blank" rel="noopener" href="'+src[1]+'">'+src[0]+' ↗</a>';
    $('.line',root).replaceChildren();add(i===list.length?tr('Sonuçlar','Results'):tr('Sonraki →','Next →'),show)
  }))
 }
 show()
}
const dictionary=[
 ['Set','Set','Arka arkaya yapılan tekrar grubu. 3×8, sekizer tekrarlı üç set demektir.','A group of reps. 3×8 means three sets of eight.'],
 ['Tekrar','Rep','Bir hareketin tam bir döngüsü.','One complete cycle of a movement.'],
 ['RPE','RPE','Algılanan zorluk puanı. Kuvvet antrenmanında genellikle 1–10 ölçeği kullanılır.','Rating of perceived exertion, often scored from 1 to 10 in lifting.'],
 ['RIR','RIR','Yedek tekrar. RIR 2, düzgün biçimde yaklaşık iki tekrar daha yapabileceğini düşündüğün anlamına gelir.','Reps in reserve. RIR 2 means you estimate two good reps remain.'],
 ['Kademeli yüklenme','Progressive overload','Antrenman talebini zamanla artırma. Aynı yükle daha kontrollü ek tekrar bir örnektir.','Increasing training demands over time, for example adding a controlled rep.'],
 ['Tükeniş','Failure','Geçerli teknikle bir tekrar daha tamamlayamadığın nokta.','The point where another valid rep cannot be completed.'],
 ['Hafifletme haftası','Deload','Antrenman yükünü veya hacmini geçici olarak azaltma.','A temporary reduction in training load or volume.'],
 ['Süper set','Superset','İki hareketi araya çok az dinlenme koyarak eşleştirme.','Two exercises paired with little rest between them.'],
 ['Azalan set','Drop set','Set içinde yükü azaltarak tekrarlara devam etme.','Continuing reps with a reduced load within a set.'],
 ['Çok eklemli hareket','Compound exercise','Birden fazla eklemde hareket oluşur. Squat örneğinde kalça ve diz hareket eder.','Multiple joints move, such as hips and knees in a squat.'],
 ['İzolasyon','Isolation','Tek eklem hareketini öne çıkarır. Örneğin curl sırasında dirseği bükmek.','Emphasises one joint action, such as bending the elbow in a curl.'],
 ['ROM · Hareket açıklığı','ROM · Range of motion','Bir eklemin hareket boyunca taradığı açı aralığı.','The arc a joint travels through.'],
 ['Hipertrofi','Hypertrophy','Kas liflerinin boyutunun zamanla artması.','Increase in muscle fibre size over time.'],
 ['Konsantrik','Concentric','Kasın kuvvet üretirken kısalması. Curl hareketinde dambılı kaldırma evresi.','A muscle shortens under tension, as when lifting a curl.'],
 ['Eksantrik','Eccentric','Kasın yük altında uzaması. Curl hareketinde dambılı kontrollü indirme evresi.','Muscle lengthening under load, as when lowering a curl.'],
 ['İzometrik','Isometric','Görünür eklem hareketi olmadan kuvvet üretme. Örneğin plank.','Producing force without visible joint movement, as in a plank.'],
 ['Tempo','Tempo','Tekrarın iniş, bekleme ve kalkış evrelerinin süresi.','Timing of lowering, pausing and lifting.'],
 ['Hacim','Volume','Belirli sürede yapılan iş miktarı. Haftalık set sayısıyla izlenebilir.','Work performed over time, often tracked with weekly sets.'],
 ['Sıklık','Frequency','Bir hareketin veya kas grubunun haftada kaç kez çalışıldığı.','How often an exercise or muscle group is trained.'],
 ['PPL · İtiş, çekiş, bacak','PPL · Push, pull, legs','Hareketleri itiş, çekiş ve bacak günlerine ayıran düzen.','A split arranging exercises into push, pull and leg days.'],
 ['Gözcü','Spotter','Gerektiğinde kaldırışa yardım edebilen eğitimli kişi.','A trained person ready to assist during a lift.'],
 ['Kişisel rekor','PR · Personal record','Aynı koşullarda şimdiye kadarki en iyi performansın.','Your best performance under comparable conditions.'],
 ['Ego lifting','Ego lifting','Kontrol ve teknik pahasına gösteriş için yük seçmek.','Choosing weight for show at the expense of technique.'],
 ['DOMS','DOMS','Alışılmadık bir yüklenmeden saatler sonra hissedilebilen kas ağrısı.','Delayed onset muscle soreness following unfamiliar effort.']
];
function glossary(root){
 root.innerHTML='<input type="search" placeholder="'+tr('Türkçe veya İngilizce ara · RIR, set…','Search Turkish or English · RIR, set…')+'"><p role="status"></p><div></div>';
 const input=$('input',root);input.setAttribute('aria-label',input.placeholder);
 input.oninput=()=>{
  const hits=dictionary.filter(x=>norm(x.join(' ')).includes(norm(input.value))).sort((a,b)=>a[+en].localeCompare(b[+en],en?'en':'tr'));
  $('p',root).textContent=hits.length+tr(' terim',' terms');
  $('div',root).innerHTML=hits.map(x=>'<article><b>'+x[+en]+'</b> <small>'+(x[0]===x[1]?'':x[+!en])+'</small><p>'+x[2+Number(en)]+'</p></article>').join('')
 };input.oninput()
}
