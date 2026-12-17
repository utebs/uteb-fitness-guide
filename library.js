const muscles=[
  [
    "front",
    "Ön omuz",
    "Front deltoid",
    "shoulder",
    "Göğüs",
    "Chest"
  ],
  [
    "side",
    "Yan omuz",
    "Lateral deltoid",
    "shoulder",
    "Üst trapez",
    "Upper trapezius"
  ],
  [
    "rear",
    "Arka omuz",
    "Rear deltoid",
    "shoulder",
    "Üst sırt",
    "Upper back"
  ],
  [
    "trap",
    "Üst trapez",
    "Upper trapezius",
    "shoulder",
    "Ön kol",
    "Forearms"
  ],
  [
    "tri",
    "Triceps",
    "Triceps",
    "arms",
    "Üç baş birlikte",
    "All three heads"
  ],
  [
    "bi",
    "Biceps",
    "Biceps",
    "arms",
    "Ön kol",
    "Forearms"
  ],
  [
    "pec",
    "Göğüs",
    "Chest",
    "chest",
    "Ön omuz",
    "Front deltoid"
  ],
  [
    "lat",
    "Kanat",
    "Lats",
    "back",
    "Biceps",
    "Biceps"
  ],
  [
    "mid",
    "Üst sırt",
    "Upper back",
    "back",
    "Arka omuz",
    "Rear deltoid"
  ],
  [
    "quad",
    "Ön uyluk",
    "Quadriceps",
    "legs",
    "Kalça",
    "Glutes"
  ],
  [
    "ham",
    "Arka uyluk",
    "Hamstrings",
    "legs",
    "Kalça",
    "Glutes"
  ],
  [
    "glute",
    "Kalça",
    "Glutes",
    "legs",
    "Arka uyluk",
    "Hamstrings"
  ],
  [
    "calf",
    "Baldır",
    "Calves",
    "legs",
    "Ayak bileği çevresi",
    "Ankle stabilisers"
  ],
  [
    "abs",
    "Karın",
    "Abdominals",
    "core",
    "Gövde dengeleyicileri",
    "Trunk stabilisers"
  ]
];
const additions=[
  [
    "front",
    "raise",
    "Dumbbell Front Raise",
    "Dambılla öne kaldırış",
    "Avuçların birbirine dönükken ağırlığı öne kaldır. Omuz hizasında dur.",
    "Raise the weights forward with palms facing each other. Stop at shoulder level."
  ],
  [
    "front",
    "raise",
    "Cable Front Raise",
    "Kabloyla öne kaldırış",
    "Alçak makaraya sırtını dön. Kolu öne kaldırıp kabloyu kontrollü geri bırak.",
    "Stand facing away from a low pulley. Raise the arm forward and return slowly."
  ],
  [
    "front",
    "press",
    "Seated Shoulder Press",
    "Oturarak omuz itişi",
    "Sırtını yasla. Dambılları omuz hizasından yukarı it. Belini geriye çukurlaştırma.",
    "Support your back. Press up from shoulder level without arching your lower back."
  ],
  [
    "side",
    "lateral",
    "Dumbbell Lateral Raise",
    "Dambılla yana açış",
    "Dirseklerini hafif bük. Kolları biraz öne doğru yana aç. Omuzlarını silkme.",
    "Keep elbows soft. Raise the arms out and slightly forward without shrugging."
  ],
  [
    "side",
    "lateral",
    "Cable Lateral Raise",
    "Kabloyla yana açış",
    "Makaraya yan dur. Dıştaki kolunu yana aç. Gövdenle ivme verme.",
    "Stand sideways to the low pulley. Raise the outside arm without swinging."
  ],
  [
    "side",
    "lateral",
    "Machine Lateral Raise",
    "Makinede yana açış",
    "Kol desteğini ayarla. Dirseklerinle pedleri yana kaldır, ağırlığı yavaşça geri getir.",
    "Adjust the pads. Lift them sideways with the elbows and lower under control."
  ],
  [
    "rear",
    "reverse",
    "Reverse Pec Deck",
    "Makinede ters açış",
    "Göğsünü pede yasla. Kollarını iki yana geriye aç, gövdeni sabit tut.",
    "Keep the chest on the pad and open the arms back without moving the trunk."
  ],
  [
    "rear",
    "reverse",
    "Bent-over Reverse Fly",
    "Öne eğilerek ters açış",
    "Kalçadan eğil. Hafif dambılları iki yana aç, boynunu sırtınla aynı doğrultuda tut.",
    "Hinge forward. Open light dumbbells out to the sides with a neutral neck."
  ],
  [
    "rear",
    "reverse",
    "Cable Reverse Fly",
    "Çapraz kablo açışı",
    "Omuz hizasındaki karşı kabloları tut. Dirseklerin hafif bükülüyken geriye açıl.",
    "Hold opposite cables at shoulder height. Sweep outward with soft elbows."
  ],
  [
    "trap",
    "shrug",
    "Dumbbell Shrug",
    "Dambılla omuz silkme",
    "Kolların yanındayken omuzlarını düz yukarı kaldır. Daire çizmeden indir.",
    "With arms at your sides lift the shoulders straight up and lower without rolling."
  ],
  [
    "trap",
    "shrug",
    "Cable Shrug",
    "Kabloyla omuz silkme",
    "Alt makarayı tut. Dirsekleri bükmeden omuz kuşağını yükseltip indir.",
    "Hold the low cable. Elevate and lower the shoulders without bending your elbows."
  ],
  [
    "tri",
    "over",
    "Overhead Cable Extension",
    "Baş üstü kabloyla arka kol",
    "Üst kolunu başına yakın tut. Dirseğini aç, sonra yavaşça bük.",
    "Keep upper arms near the head. Extend the elbows and bend them slowly."
  ],
  [
    "tri",
    "over",
    "Overhead Dumbbell Extension",
    "Baş üstü dambılla arka kol",
    "Hafif dambılı iki elle destekle. Belini sabit tutarak dirseklerini aç.",
    "Support a light dumbbell in both hands. Extend your elbows with the trunk steady."
  ],
  [
    "tri",
    "push",
    "Rope Pushdown",
    "Halatla arka kol",
    "Dirsekleri yanına al. Halatı aşağı bastır, dönüşte üst kolunu oynatma.",
    "Tuck elbows at your sides. Press the rope down and keep upper arms still on return."
  ],
  [
    "tri",
    "push",
    "Straight Bar Pushdown",
    "Düz barla arka kol",
    "Bilekleri düz tut. Dirseğini açarak barı indir ve kontrollü dön.",
    "Keep wrists straight. Extend elbows to press down, then return slowly."
  ],
  [
    "tri",
    "push",
    "Single-arm Pushdown",
    "Tek kolla arka kol",
    "Tek sapı kavra. Omzunu öne düşürmeden dirseğini aç.",
    "Grip a single handle. Extend the elbow without rolling the shoulder forward."
  ],
  [
    "tri",
    "kick",
    "Dumbbell Kickback",
    "Geriye arka kol açışı",
    "Sehpadan destek al. Üst kolu gövdeye paralel tutup ön kolu geriye uzat.",
    "Brace against a bench. Keep the upper arm parallel to the torso and extend the forearm back."
  ],
  [
    "bi",
    "curl",
    "Dumbbell Curl",
    "Dambılla pazı büküşü",
    "Avuç içleri öne dönükken dirseğini bük. Dambılı savurmadan indir.",
    "With palms facing forward bend the elbows. Lower without swinging."
  ],
  [
    "bi",
    "curl",
    "Cable Curl",
    "Kabloyla pazı büküşü",
    "Alt makaradan barı yukarı çek. Üst kolun gövdenin yanında kalsın.",
    "Curl the low cable bar upward with upper arms beside your torso."
  ],
  [
    "bi",
    "curl",
    "Seated Curl",
    "Oturarak pazı büküşü",
    "Dik otur. Dirseklerini sabit tutup dambılları omuzlarına doğru çek.",
    "Sit tall. Bring the dumbbells toward your shoulders with steady elbows."
  ],
  [
    "pec",
    "chest",
    "Machine Chest Press",
    "Makinede göğüs itişi",
    "Sapları göğüs hizasına ayarla. Sırtını pedden ayırmadan it.",
    "Set handles at chest level. Press forward with your back on the pad."
  ],
  [
    "pec",
    "fly",
    "Pec Deck Fly",
    "Makinede göğüs açışı",
    "Dirseklerini hafif bük. Kolları göğsünün önünde birleştirip kontrollü aç.",
    "Bring arms together in front of your chest with soft elbows and return slowly."
  ],
  [
    "pec",
    "fly",
    "Standing Cable Fly",
    "Ayakta kablo açışı",
    "Ayaklarını dengeli yerleştir. Sapları geniş bir yay çizerek önde buluştur.",
    "Use a stable stance. Bring the handles together in a wide arc."
  ],
  [
    "lat",
    "pull",
    "Lat Pulldown",
    "Öne lat çekişi",
    "Diz desteğini ayarla. Barı üst göğse doğru çek, enseye indirme.",
    "Set the thigh pad. Pull the bar toward the upper chest, not behind your neck."
  ],
  [
    "lat",
    "pull",
    "Neutral-grip Pulldown",
    "Paralel tutuşla çekiş",
    "Avuç içlerin birbirine bakarken dirseklerini aşağı çek. Geriye savrulma.",
    "With palms facing each other pull elbows down without swinging back."
  ],
  [
    "mid",
    "row",
    "Seated Cable Row",
    "Oturarak kablo küreği",
    "Gövden dikken sapı karnına çek. Dirsekleri geriye götürüp yavaşça dön.",
    "Sit upright. Pull the handle to the abdomen, moving the elbows back. Return slowly."
  ],
  [
    "mid",
    "row",
    "Chest-supported Row",
    "Göğüs destekli kürek",
    "Göğsünü destekten ayırmadan dirseklerini arkaya çek.",
    "Draw the elbows back without lifting the chest off the pad."
  ],
  [
    "quad",
    "squat",
    "Box Squat",
    "Kutuya squat",
    "Sağlam bir kutuya kontrollü oturur gibi alçal. Temas edince ayaklarınla iterek kalk.",
    "Lower toward a stable box. Once you touch it press through the feet to stand."
  ],
  [
    "quad",
    "squat",
    "Bodyweight Squat",
    "Vücut ağırlığıyla squat",
    "Ayak tabanını yerde tut. Kalça ve dizleri birlikte bük, rahat derinlikten kalk.",
    "Keep feet flat. Bend hips and knees together and return from a comfortable depth."
  ],
  [
    "ham",
    "legcurl",
    "Seated Leg Curl",
    "Oturarak bacak büküşü",
    "Dizini makinenin dönme eksenine hizala. Pedi aşağı ve geriye çek.",
    "Align the knee with the machine pivot. Curl the pad down and back."
  ],
  [
    "ham",
    "legcurl",
    "Resistance Band Leg Curl",
    "Oturarak lastikle bacak büküşü",
    "Önde sağlam bir noktaya bağlı lastiğe karşı topuğunu sandalyenin altına çek.",
    "With a securely anchored band in front, draw your heel under the chair."
  ],
  [
    "glute",
    "bridge",
    "Banded Glute Bridge",
    "Lastikli kalça köprüsü",
    "Lastiği dizlerinin üstüne yerleştir. Dizleri ayaklarla hizada tutarak kalçanı kaldır.",
    "Place a band above the knees. Keep knees aligned with feet while lifting the hips."
  ],
  [
    "calf",
    "calf",
    "Standing Calf Raise",
    "Ayakta baldır yükselişi",
    "Denge için sabit bir destek tut. Topuklarını kaldır, kontrollü indir.",
    "Hold a stable support. Lift your heels and lower slowly."
  ],
  [
    "calf",
    "calf",
    "Supported Single-leg Calf Raise",
    "Destekli tek ayak baldır yükselişi",
    "Sabit bir yere tutun. Tek ayak üzerinde topuğunu kaldırıp yavaşça indir.",
    "Hold a support. Raise one heel while standing on that leg and lower slowly."
  ],
  [
    "abs",
    "crunch",
    "Crunch",
    "Karın sıkıştırma",
    "Dizlerin bükülüyken kürek kemiklerini hafifçe kaldır. Başını ellerinle çekme.",
    "Bend the knees and lift the shoulder blades slightly. Avoid pulling on your head."
  ],
  [
    "abs",
    "crunch",
    "Arms-crossed Crunch",
    "Kollar çapraz karın sıkıştırma",
    "Kollarını göğsünde çaprazla. Kaburgaları kalçaya yaklaştırıp yavaşça geri in.",
    "Cross arms over the chest. Bring ribs toward hips and lower slowly."
  ]
];
additions.push(...[
  [
    "pec",
    "floorpush",
    "Push-up",
    "Şınav",
    "Ellerini sağlam zemine yerleştir. Vücudunu düz tutarak göğsünü yere yaklaştır ve tekrar yukarı it.",
    "Plant the hands on the floor. Keep a straight body line as you lower your chest and press back up."
  ],
  [
    "pec",
    "kneepush",
    "Knee Push-up",
    "Diz üstü şınav",
    "Dizlerini yumuşak bir zemine yerleştir. Başından dizlerine kadar düz bir çizgiyi koruyarak şınav çek.",
    "Rest your knees on a padded surface. Maintain a straight line from head to knees while pressing."
  ],
  [
    "abs",
    "highplank",
    "High Plank",
    "Yüksek plank",
    "Ellerini omuzlarının altına koy. Gövden sabit kalırken nefes alıp ver.",
    "Stack shoulders above hands. Keep the torso steady as you breathe."
  ],
  [
    "lat",
    "hangpull",
    "Pull-up",
    "Barfiks",
    "Sabit barda sallanmadan dirseklerini aşağı çek. Kontrollü in. Gerekirse önce destekli seçeneği kullan.",
    "Draw elbows down on a secure bar without swinging. Lower with control. Use assistance first if needed."
  ],
  [
    "abs",
    "bird",
    "Bird Dog",
    "Çapraz kol ve bacak uzatma",
    "Dört ayak pozisyonunda karşı kol ve bacağını uzat. Kalçanı döndürmeden geri dön ve taraf değiştir.",
    "From all fours extend opposite arm and leg. Return without twisting and switch sides."
  ],
  [
    "glute",
    "singlebridge",
    "Single-leg Bridge",
    "Tek bacak kalça köprüsü",
    "Bir ayağı yerde tut, diğer bacağını uzat. Kalçanı dengeli kaldır ve indir.",
    "Plant one foot and extend the other leg. Lift and lower the hips while keeping them level."
  ],
  [
    "quad",
    "pauseSquat",
    "Pause Squat",
    "Duraklamalı squat",
    "Önce yüksüz çalış. Rahat derinlikte kısa süre dur, gerginliği koruyarak dengeli kalk.",
    "Rehearse unloaded. Pause at a comfortable depth and stand while maintaining control."
  ],
  [
    "quad",
    "slowSquat",
    "Tempo Squat",
    "Yavaş inişli squat",
    "Eğitmenle hafif yük kullan. Yavaş ve dengeli alçal, sonra kontrollü doğrul.",
    "With a coach use a light load. Descend slowly and stand with control."
  ],
  [
    "ham",
    "pauseDead",
    "Pause Deadlift",
    "Duraklamalı deadlift",
    "Hafif bir eğitim barını diz altına kadar kaldırıp kısa süre dur. Barı yakın tutarak doğrul.",
    "With a light training bar pause just below the knees. Keep the bar close while standing up."
  ],
  [
    "ham",
    "rdl",
    "Romanian Deadlift",
    "Romen deadlift",
    "Ayakta başla. Dizlerini hafif büküp kalçanı geriye gönder. Barı bacaklarına yakın tut ve kontrol edebildiğin noktadan dön.",
    "Start standing. Soften the knees and hinge at the hips. Keep the bar close and reverse within a controlled range."
  ]
]);