'use strict';
const episodes=[
 [
 ['Salon anahtarı','Gym key','Deniz sana boş bir antrenman defteri uzatıyor. İlk sayfayı birlikte doldurun.','Deniz hands you an empty training journal. Fill the first page together.'],
 ['Kalabalık saat','Rush hour','Salonda sıra var. Deniz iki farklı istasyon rotası çizdi. Hangi rotada ritmini koruyabilirsin?','The gym is packed. Deniz mapped two routes. Can you keep your rhythm?'],
 ['Sessiz prova','Silent rehearsal','Kulaklıklar bozuldu. Müziğin yardımı olmadan hareketli hedefi takip et.','Your headphones broke. Track a moving target without a beat.'],
 ['Açık kapı gecesi','Open night','Yeni üyeler salona geldi. Deniz ilk gösteriyi sana bıraktı. Üç istasyonda ritmi koru.','New members arrive. Deniz puts you in charge of the opening demonstration.']
 ],[
 ['Park rozeti','Park badge','Ekin seni barın önünde bekliyor. İlk denemenden sonra destekli rotayı öğren.','Ekin waits by the bar. Try once, then learn the assisted route.'],
 ['Sahil rotası','Coastal route','Parkın bir kısmı kapalı. Ekin iki yeni parkur hazırladı. Dengeyi koruyarak bitir.','Part of the park is closed. Ekin set up two new circuits. Finish with steady control.'],
 ['Rüzgâr değişti','Changing wind','Sahilde rüzgâr var. İbreye etki eden değişken kuvveti kısa dokunuşlarla dengele.','The breeze shifts. Use short taps to counter the changing force on the marker.'],
 ['Park buluşması','Park gathering','Mahalle takımları seni izliyor. Ekin son turu sana emanet etti.','Local teams are watching. Ekin puts you in charge of the final circuit.']
 ],[
 ['Şehir kupası','City cup','Arda sana ilk sporcu kartını veriyor. Komut gelene kadar bekle.','Arda gives you an athlete pass. Wait for the signal.'],
 ['İkinci platform','Second platform','Takımın yedek platforma taşındı. İki komutu arka arkaya doğru yakala.','Your team moves to a backup platform. Catch two consecutive cues.'],
 ['Hakem provası','Referee rehearsal','Tribün sesi yükseliyor. Yanıltıcı sarı uyarıyı geçir, üç noktayı bekle.','The crowd gets louder. Ignore the amber decoy and wait for three dots.'],
 ['Final ışıkları','Final lights','Arda tribünde. Her istasyonda üç komut yakalayarak takıma puan kazandır.','Arda is in the stands. Catch three signals per station for the team.']
 ]
];
const routes=[
 [[29,0,1],[11,26,2],[29,0,1]],
 [[3,5,37],[46,49,5],[45,49,48]],
 [[7,6,8],[6,7,8],[8,7,6]]
];
const newSkills=[[12,6,37],[2,37,3],[51,53,52]];
function itinerary(s,w,path,level){
 const base=routes[s][(level+w)%3].slice();
 if(!w)return base;
 if(path)base.reverse();
 base[(w+level)%3]=newSkills[s][(w+level+path)%3];
 if(new Set(base).size<3)return routes[s][level].slice().reverse();
 return base
}
const missions=[
 [['Hedef merkezini izle','Track the centre'],['İbreyi dengede tut','Steady the marker'],['Sinyali bekle','Wait for the signal']],
 [['Daralan aralık','Narrow window'],['Daha uzun denge','Longer balance'],['Çifte komut','Double cue']],
 [['Hareketli hedef','Moving target'],['Rüzgâr etkisi','Wind drift'],['Sahte sinyal','Decoy signal']],
 [['Ritim finali','Rhythm final'],['Denge finali','Balance final'],['Üçlü komut','Triple cue']]
];
const interludes=[
 [['Bir sonraki turda neye odaklanalım?','What should we focus on next?'],['Daha geniş hedef','Wider target'],['Daha kısa tur','Shorter round'],['Koç hedef alanını genişletti.','The coach widened the target.'],['Bir sonraki turda bir hedef eksildi.','The next round needs one fewer hit.']],
 [['Cuma için nasıl hazırlanacaksın?','How will you prepare for Friday?'],['Koçla ön izleme','Preview with coach'],['Takımla prova','Team rehearsal'],['Cuma hedefin daha geniş.','Friday has a wider target.'],['Ekip bir hedefi senin yerine alacak.','Your team covers one target.']],
 [['Kapanıştan önce kime yardım edersin?','Who will you help before closing?'],['Yeni üyeye yolu göster','Guide a newcomer'],['Takım günlüğünü tut','Keep the team log'],['Yeni üye artık kendi istasyonunu bulabiliyor.','The newcomer can now find their station.'],['Takımın kayıtları tamamlandı.','Team records are complete.']],
 [['Finalde hangi rolü seçiyorsun?','Choose your role for the finale.'],['Yeni üyelere rehber ol','Mentor newcomers'],['Takımı temsil et','Represent the team'],['Koç ilk dersin için kapıyı açtı.','Your coach opens the door to your first class.'],['Takım seni sahneye çağırıyor.','The team calls you to the stage.']]
];
const seasonChoices=w=>w?[interludes[0],interludes[1],interludes[2],w===3?interludes[3]:breaks[3]]:breaks;
function seasonBadges(s){
 const weeks=[...s.history,s],sets=weeks.flatMap(w=>w.sets);
 return [
 [sets.length>0,'İlk adım','First step'],
 [sets.includes(100),'Kusursuz tur','Perfect round'],
 [weeks.some(w=>w.notes.length===4),'İlk hafta','First week'],
 [weeks.some(w=>w.memory>=3),'Hafıza ustası','Memory ace'],
 [sets.length>=18,'Yarı yol','Halfway'],
 [weeks.some(w=>w.asked),'Meraklı sporcu','Curious athlete'],
 [weeks.some(w=>w.score>=950),'Usta','Expert'],
 [s.week===3&&s.complete,'Sezon yıldızı','Season star']
 ]
}
function ending(s){
 const team=s.notes[3],helper=[...s.history,s].filter(w=>w.notes[2]===0).length;
 if(!team)return helper>=2?tr('Parkur rehberi · Yeni sporcular seninle başlıyor.','Trail guide · New athletes start with you.'):tr('Koç yardımcısı · İlk ders planını hazırladın.','Assistant coach · Your first lesson is ready.');
 return s.score>=920?tr('Takım kaptanı · Kupayı takımınla kaldırdın.','Team captain · You lift the trophy together.'):tr('Takım elçisi · Bir sonraki buluşmayı sen açıyorsun.','Team ambassador · You open the next event.')
}
