'use strict';
const coachLines=[
 [
 ['İbre kaçınca ne yapayım?','What if I miss the marker?','Bir sonraki geçişi bekle. İşaretin yön değiştirdiği noktaları izle.','Wait for the next pass. Watch where the marker changes direction.'],
 ['Hedef neden hareket ediyor?','Why does the target move?','İbreye değil, bölgenin ortasına bak. İkisi buluştuğunda dokun.','Watch the middle of the zone. Tap when it meets the marker.'],
 ['Gösteriyi nasıl bitireceğiz?','How do we finish the demonstration?','Kalabalık bekleyebilir. İlk iki istasyondaki ritmi sonuncuya taşı.','The crowd can wait. Keep your first two stations’ rhythm in the last one.']
 ],[
 ['İbre yukarı kaçıyor. Nasıl yavaşlatırım?','How do I slow a rising marker?','Bırakınca bir süre daha yükselir. Hedefin alt kenarına gelmeden bırakmayı dene.','It keeps rising briefly. Try releasing just before the lower edge.'],
 ['Rüzgârı nasıl okuyacağım?','How do I read the wind?','İbre kendiliğinden yükselirken kısa dokun. Düşüş hızlanınca biraz daha uzun bas.','Tap briefly as the marker rises. Hold longer as the drop accelerates.'],
 ['Dengem bozulunca baştan mı başlarım?','Does losing balance reset my run?','Hayır. Bölgede geçirdiğin saniyeler birikir. Kaldığın yerden devam et.','No. Time inside the zone adds up. Re-enter to continue.']
 ],[
 ['İkinci sinyal ne zaman gelir?','When does the second signal arrive?','Aralık değişir. İlk komuttan sonra elini kaldır ve üç noktanın yeniden yanmasını bekle.','The delay varies. Release after the first cue and wait for all three dots again.'],
 ['Sarı işarette basayım mı?','Should I press on amber?','Sarı işaret dikkat dağıtmak için. Yalnızca ŞİMDİ yazısını gördüğünde bas.','Amber is a decoy. Press only when you see NOW.'],
 ['Son sinyali kaçırırsam ne olur?','What if I miss the last signal?','Biraz puan kaybedersin ama önceki isabetlerin korunur. Yeni komutu bekle.','You lose a few points but keep previous hits. Wait for the next cue.']
 ]
];
function careerLesson(state,sport){
 const w=state.week,d=state.day;
 if(!w||!d)return conversations[sport*7+d];
 const prev=state.history.at(-1),score=state.score;
 const line=coachLines[sport][w-1];
 const event=missions[w][sport];
 const items=[
 null,
 ['Taktik masası','Strategy desk','Dünkü turum nasıldı?','How did I do yesterday?', 'Üç istasyonda '+score+' XP topladın. Yarın süreyi veya hedefi değiştirebilirsin.', 'You earned '+score+' XP at three stations. Pick a modifier for tomorrow.'],
 [...event,...line],
 ['Takım toplantısı','Team meeting','Cuma günü tek başıma mıyım?','Am I on my own on Friday?','Benimle çalışırsan hedefi genişletirim. Takımınla çalışırsan gereken isabet veya saniye sayısı azalır.','I can widen the window, or your team can reduce the required hits or seconds.'],
 ['Son üç istasyon','Last three stations','Dünkü seçimim neyi değiştirdi?','What did yesterday’s choice change?',state.notes[1]?'Takım bir hedefi aldı. Kalan tur sende.':'İsabet alanını veya tepki süreni artırdım.',state.notes[1]?'Your team covered one target. Take it from here.':'I increased your target area or response time.'],
 ['Kapanış saati','Closing time','Yarın kimlere destek olabilirim?','Who can I support tomorrow?','Yeni üyeler rehber arıyor. Takımın da kayıt tutacak birine ihtiyacı var. Kararın finaldeki rolünü etkileyebilir.','New members need a guide. The team needs a recorder. Your choice can affect the finale.'],
 ['Hafta raporu','Weekly review','Geçen haftaya göre nasılım?','How did I do compared to last week?', 'Pazar dahil toplamın '+(score+25)+' XP olacak. Geçen haftan '+prev.score+' XP idi. Şimdi rolünü seç.', 'Including Sunday you will have '+(score+25)+' XP. Last week was '+prev.score+' XP. Choose your role.']
 ];
 return items[d]
}
