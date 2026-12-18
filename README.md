# UTEB Fitness Guide • Dört Haftalık Kariyer

## Proje fikri

Spora yeni başlayan biri, bir hareketin adını bilse bile nasıl yapıldığını ve haftanın hangi gününe yerleştireceğini kestiremeyebilir. UTEB Fitness Guide bu iki soruyu aynı yerde ele alıyor. Kullanıcı fitness, kalistenik veya powerlifting için örnek bir hafta seçiyor. Takvimden bir hareket açıp modeli farklı açılardan izliyor ve kas haritasını inceliyor. Ardından koç eşliğindeki oyunda kendi kararlarının sonucunu görüyor. Arayüz Türkçe ve İngilizce kullanılabiliyor.

## Tasarım kararlarım ve özgün katkım

Üç branşı aynı rehberde karşılaştırmayı, kas gruplarını alt bölgelere ayırmayı ve programdaki hareketleri doğrudan 3B gösterimlere bağlamayı seçtim. Projenin imzası olan haftalık kariyerde her koçla ilk konuşma program kurmak üzerine. Ritim, denge ve tepki görevleri üç branşa farklı oyun deneyimleri kazandırıyor. Bu çalışma bağımsız bir web projesidir.

## Görsel dil ve üretim

Koyu zemin (#090909) üzerinde açık metin (#FAFAFA) kullandım. Kırmızı (#FF4248) önemli işaretleri ve kas haritasındaki çalışma bölgelerini vurguluyor. Oyun kartlarında mint ve sarı renkler branşları ayırıyor. Eğik, kalın ana başlık spor afişlerinden esinleniyor. Metinler Arial, küçük bölüm etiketleri Courier New ile gösteriliyor. Bunlar cihazdaki sistem yazı tipleri. Projede font dosyası dağıtılmıyor.

- Kapak (hero.png) bu proje için yapay zekâ desteğiyle üretilmiş siyah beyaz sporcu görselidir. Masaüstünde yazının arkasına koyu bir geçiş ekledim.
- Oyun kartları (scene0.jpg, scene1.jpg, scene2.jpg) projenin kendi 2B Canvas çizim kodunun ürettiği sahnelerden alındı.
- Branş simgeleri, kas haritaları ve kol çizimi SVG şekilleriyle oluşturuldu. UTEB yazısı ve çizgiler HTML ve CSS ile tasarlandı.
- Model ve ekipmanlar JavaScript ile geometrik parçalardan çiziliyor. Hazır model, dış ikon paketi, ses veya video dosyası kullanılmadı. Bilgi kaynaklarının bağlantıları site içinde ilgili başlıklarda yer alıyor.

## Teknoloji ve kütüphaneler

HTML şablonları iki dilin içeriğini taşıyor. CSS Grid, Flexbox ve medya sorguları ekran boyutuna göre yerleşimi düzenliyor. JavaScript, Canvas 2D üzerinde üç boyutlu noktaları ekrana yansıtıyor ve derinlik bilgisiyle görünür yüzeyleri belirliyor. Tarayıcının localStorage özelliği favorileri ve oyun ilerlemesini saklıyor. Çalıştırmak için harici kütüphane, derleme veya uygulama sunucusu gerekmiyor.

Örneğin guide.js içindeki installGuide işlevi seçilen programın günlerini oluşturur. Hareket düğmesine basıldığında tüm hareketler filtresini seçer, yalnızca ilgili satırı açar ve sonraki çizim karesinde sayfayı o satıra kaydırır. Böylece önceki bir arama seçilen hareketi gizleyemez.

## Çalıştırma

ZIP dosyasının tamamını çıkarıp index.html dosyasını güncel, JavaScript etkin bir tarayıcıda aç. GitHub'a yüklerken dosyaları aynı klasörde tut. Oyunlar ve 3D modeller için internet gerekmez. Dış makaleleri açarken internet gerekir.

## Sunum için kısa tur

1. Oyunlar bölümünde bir koç seç. Pazartesi ilk soruyu tıkla. Koç, hedefe ve müsait günlere göre programı nasıl kuracağını anlatır.
2. Hikâye kararını ver. Üç ısınma aşamasında gösterge renkli alandayken dokun. Sonra istasyonlara geç. A ve D tuşları, yön tuşları veya ekrandaki oklarla işaretli platforma ilerle. Eylem düğmesini veya boşluk tuşunu kullan. “Koça sor” oyunu duraklatır. Koçun yanıtları yazılmış diyaloglardır.
3. Kalistenikte ilk deneme, şınav ve barfikste zorlanmayı gösterir. Bu hikâyede zaman hızlandırılmıştır. Karakterin bir haftada kazandığı beceriler gerçek bir gelişim takvimi değildir.
4. Salon rehberinde üç branş arasında geçiş yap. Fitness bölümünde tam vücut, üst/alt, PPL ve bölgesel düzenleri karşılaştır. Takvimdeki hareket adları 3D gösterime gider.
5. Beslenme ve dinlenme bölümünden araştırma bağlantısını göster. Sayfanın altındaki kaynaklar konuya göre gruplanır. Bench Press, triceps ve deadlift araştırmaları ilgili hareketlerin içindedir.

## İlerleme

Her haftada pazartesi, çarşamba ve cuma üçer istasyon bulunur. Salı, perşembe ve cumartesi toparlanma seçimleri, pazar değerlendirme ve yeni hedef vardır. Her istasyon en fazla 100 XP, dört günlük seçim ise 25'er XP verir. Pazar raporu 1.000 XP üzerinden hesaplanır.

- Deniz ile ritmi yakala. Hedef sayısı 2, 3 ve 4 olarak artar.
- Ekin ile basılı tutup bırakarak dengeyi sağla. Hedefte kalma süresi 2, 3 ve 4 saniyeye çıkar.
- Arda ile komutu bekle. Günler ilerledikçe tepki süresi kısalır. Bu oyun gerçek yarışma kurallarının basitleştirilmiş bir uyarlamasıdır.

İlerleme, tamamlanan istasyonlar ve günler üzerinden tarayıcının yerel depolama alanına yazılır. Aynı tarayıcı ve dosya konumunda devam et. Bir istasyonun ortasında çıkarsan o istasyonu baştan oynarsın. Depolama izni yoksa veya gizli sekmedeysen kayıt kalıcı olmayabilir. Sonraki hafta seçeneği önceki puanları korur. Kariyer ekranındaki yeniden başlatma düğmesi onayla birlikte yalnızca seçili branşın sezonunu ve günlük notlarını sıfırlar.

## Kod düzeni

index.html iki dilin arayüzünü içerir. guide.js takvimleri, coach.js hikâyeleri, app.js filtreleri, library.js hareket bilgilerini yönetir. bench.js derinlik tamponlu 3D çizim işlemlerini yapar. fitness.js egzersizleri ve mekânları, viewer.js kamerayı ve arm.js kol çizimini yönetir. style.css, arcade.css ve week.css görünümü düzenler.

Fikir ve ürün kararları proje sahibine aittir. Kodlar, görsel ve metinler yapay zekâ desteğiyle hazırlanmıştır. Programlar eğitim amaçlı örneklerdir. Kaynakların birebir kopyası veya kişisel antrenman reçetesi değildir.

## Etkileşimli araçlar

Ana kapaktaki Araçlara geç bağlantısı dört uygulamayı açan bölüme götürür.

- Program oluşturucu 55 hareketi haftanın yedi gününe dağıtır. Seçilen günün kas haritası temsili bir şemadır. Klinik ölçüm veya yük hesabı sunmaz. Satırlar fareyle sürüklenebilir. Dokunmatik cihazda satırdaki gün menüsü aynı işi yapar. Bir işlemi geri almak mümkündür. Salon rehberindeki sekiz örnek de düzenlenebilir. PDF için yazdırma ekranında cihaz destekliyorsa PDF olarak kaydet seçilir.
- Karşılaştırmada iki ayrı Canvas aynı tekrar evresini paylaşır. Kullanıcı duraklatıp kaydırıcı ve açı düğmesiyle farkları inceleyebilir. Kaslar, ekipman, avantaj ve teknik birlikte gösterilir.
- Spor mitlerinde sekiz sorunun yanıtı açıklama ve ilgili yayınla birlikte gösterilir. Yanlış cevaplar ayrı bir turda tekrarlanabilir. Kaynaklar Mayo Clinic, Cleveland Clinic, Vispute ve arkadaşları, NIH ODS, Grgic ve arkadaşları ve CDC'dir. Doğrudan bağlantılar her sorunun yanıtında yer alır.
- 24 terimlik sözlük, iki dilde hem başlıklar hem tanımlar içinde arama yapar.

## Kariyer ve oyun tasarımı

Her branş 28 oyun günü, 36 istasyon ve 8 rozet içerir. İlk hafta temel mekanik öğrenilir. Sonraki haftalarda isteğe bağlı hafıza görevleri açılır. Fitness'ta hareketli hedef, kalistenikte rüzgâr etkisi, powerlifting'de yanıltıcı sinyaller oyunun ilerleyen bölümlerinde devreye girer. Bu mekanikler kurgusaldır.

Pazar seçimi sonraki haftanın sırasını belirler. İkinci haftadan itibaren salı ve perşembe seçimleri sonraki turu değiştirir. Son haftada rol, önceki yardım kararları ve son haftanın puanı dört olası sondan birini belirler. Sezonun toplam puanı 4.000 XP ile sınırlıdır. İsim, kayıtlar ve notlar aynı tarayıcıda saklanır. Çevrim içi hesap veya cihazlar arası eşitleme yoktur.

## Yeni dosyalar

- tools.js program düzenleyicisini, haritayı, karşılaştırma ekranını ve yazdırmayı yönetir.
- learn.js soru verilerini, kaynakları ve sözlük aramasını içerir.
- hub.js kariyer ekranını ve günlüğü oluşturur.
- career.js bölüm rotalarını, rozetleri ve finalleri belirler. dialogue.js koç konuşmalarını o haftanın kararlarına göre seçer.
- studio.css yeni araçların mobil, masaüstü ve yazdırma düzenlerini tanımlar.

## Etkileşimli 3B kas haritası

Kapaktaki 3D kas haritası bağlantısı modeli açar. Sürükleyerek döndürün, artı ve eksi ile yakınlığı ayarlayın. Bir bölgeyi doğrudan veya listedeki adıyla seçin. Hareket adına dokununca kütüphane filtrelenir ve ilgili 3B gösterim açılır.

Modeli muscle.js içindeki geometrik kesitlerle oluşturdum. bench.js her pikselde kameraya en yakın yüzeyi belirler. Harita açıkken aynı konumun kas kimliğini ayrı bir dizide saklar. explore.js tıklamayı çizim koordinatlarına çevirir, bu diziden bölgeyi bulur ve ilgili egzersizleri listeler. Harita 14 bölgeyi şematik gösterir. Seçili alanın kırmızısı bir aktivasyon yüzdesi ifade etmez.

Takviye bölümünde fiziksel etkiler ve kanıt sınırları ayrıldı. Kas hücresindeki su değişimi için ek kaynak Antonio ve arkadaşları (2021), https://pmc.ncbi.nlm.nih.gov/articles/PMC7871530/

## Hikâye modu

Her branşın dört oyun haftasında 12 hikâye karşılaşması, 12 etkileşimli ısınma ve 36 egzersiz istasyonu yer alır. Her haftanın üç antrenman gününde koçun sorusundan sonra bir karar sahnesi açılır. Eski bir kayıttan devam edildiğinde tamamlanan istasyonlar korunur. Baştan görmek için kariyer ekranında ilgili sezon yeniden başlatılabilir. Bu işlem o branşın kayıtlarını ve günlük notlarını temizler.

- Gece salonunda Mert'in çekim sırasında kontrolünü kaybetmesi, ağrı üzerine antrenmanın durdurulması ve Bora ile kendini kıyaslayan karakterin yaşadığı moral düşüşü işlenir.
- Sahil parkında ilk denemeden destekli barfikse geçilir. Cuma günleri Ada ile ritim ve koşu oynanır. Son cuma bayrak finalidir.
- Platformda komutlar ve diskler değişir. Fiziksel değişim en çok bu branşta görünür.

Takım tercihi zamanlama penceresini veya hedefi genişletir. Odak tercihi fitness ve powerlifting'de ilk hatayı affeder, kalistenikte zaman cezasını geciktirir. Kararların özeti günlüğe yazılır. Sezon sonunda baskın tercihe göre kapanış konuşması değişir. Karakterimin gelişimi paneli ilk gün ile mevcut görünümü karşılaştırır.

Klavye için boşluk eylem tuşu, A ve D veya yön okları yürüyüş tuşlarıdır. Dokunmatik kontroller aynı eylemleri sunar. Kalistenik dengede eylemi basılı tutmak ibreyi yükseltir. Koça sor oyunu duraklatır. Ses düğmesi efektleri kapatır ve seçimi kaydeder.

### Görüntü ve ses üretimi

street.js sporcuları, kıyafetleri, antrenörleri ve üç mekânı Canvas 2D ile geometrik şekillerden çizer. Sabit arka planı bellekte tekrar kullanır. 3B istasyonlarda bench.js ve fitness.js karakterin ve ekipmanın boyutunu ilerleme verisinden hesaplar. Çizim yavaşladığında yalnızca oyun içindeki 3B görüntünün piksel sayısı azaltılır. Hareket zamanlaması geçen süreye göre hesaplanır. sound.js metal disk çarpması, adım, sinyal, hata ve başarı efektlerini Web Audio API ile üretir. Harici ses dosyası ve seslendirme yoktur. chapters.js karşılaşmaları, coach.js oyun durumlarını yönetir.

Isınma birkaç dokunuşla anlatılan bir oyun mekaniğidir. Seviyeler, fiziksel değişim ve dört haftalık süre gerçek bir kilo hedefi veya antrenman önerisi değildir. Isınma ve ağrıda durma konularında başvurulan genel bilgilendirme [American Academy of Pediatrics, Strength Training](https://www.healthychildren.org/English/healthy-living/sports/Pages/Strength-Training.aspx).
## Yapay Zekâ Kullanımı ve Örnek Prompt

Projenin geliştirilmesinde ChatGPT'den tasarım, kodlama ve içerik oluşturma aşamalarında destek alınmıştır.

### Örnek Prompt

"HTML, CSS ve JavaScript kullanarak modern, mobil uyumlu ve etkileşimli bir fitness rehberi web sitesi oluştur. Sitede Fitness, Calisthenics ve Powerlifting olmak üzere üç farklı spor branşı bulunsun. Her branş için antrenman programları, egzersiz açıklamaları ve eğitici içerikler hazırla.

Ayrıca kullanıcıların bir karakteri yönettiği hikâye tabanlı bir oyun ekle. Karakter antrenman yaptıkça gelişsin, ağırlıkları zamanla artsın ve spor eğitmeni tarafından yönlendirilsin. Oyunda ısınmanın önemi, yanlış ağırlık seçimi, motivasyon kaybı ve doğru antrenman teknikleri gibi konular işlensin.

Web sitesi Türkçe ve İngilizce dil desteğine sahip olsun. Tasarım modern, kullanıcı dostu ve telefon ekranlarına uyumlu olsun."
