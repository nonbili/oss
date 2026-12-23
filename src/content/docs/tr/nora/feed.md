---
title: Akış
description: Nora'nın yerleşik akış okuyucusuyla birçok sosyal ağdaki hesapları tek bir kronolojik zaman çizelgesinde takip edin.
sidebar:
  order: 3.5
---
Akış, seçtiğiniz hesapların yeni gönderilerini sekiz sosyal ağdan toplar ve en yeniden eskiye doğru gösterir. Bu hesapların birçoğunu oturum açmadan takip edebilirsiniz.

Akış; Android, iOS ve masaüstünde çalışır. Yeni sekme sayfasından veya Nora'nın **⋮** menüsünden açabilirsiniz.

![Bluesky ve Mastodon hesaplarının gönderilerini tek bir zaman çizelgesinde gösteren Nora Akış ekranı](/screenshots/nora/feed/timeline.webp "Tüm kaynaklardan gelen gönderiler bir arada. Henüz görmediğiniz gönderiler noktayla işaretlenir.")

## Neleri Takip Edebilirsiniz?

Nora, takip ettiğiniz her hesaba veya topluluğa **kaynak** der.

| Ağ | Kaynaklar |
| --- | --- |
| Bluesky, Instagram, Threads, TikTok, X | Profiller |
| Mastodon | Herhangi bir sunucudaki profiller |
| Reddit | Subreddit'ler ve kullanıcı profilleri |
| Facebook | Sayfalar, profiller ve gruplar |

Çoğu Facebook profili ve tüm gruplar, gönderilerini yalnızca oturum açmış hesaplara gösterir. [Kendi Hesaplarınızı Kullanma](#kendi-hesaplarınızı-kullanma) bölümüne bakın.

## Kaynak Ekleme

**Sayfadan:** Bir profili veya topluluğu sekmede açın, ardından **⋮** menüsünden **@…'u izle** seçeneğini belirleyin. Masaüstünde **@…'u izle** seçeneği sekmenin menüsündedir. Takibi bırakmak için aynı seçeneği yeniden belirleyin.

**Bağlantılardan:** Akış'ta üstteki zaman çizelgesi adına dokunun ve **Kaynak ekle** seçeneğini belirleyin. Her satıra bir profil bağlantısı yapıştırın. Nora, siz eklemeden önce hangilerini tanıdığını gösterir.

**Dosyadan:** Aynı menüden **Kaynakları yönet** ekranını açın, ardından **⋮ → Kaynakları içe aktar…** seçeneğini belirleyin. Bir OPML dosyasını veya her satırında bir profil bağlantısı bulunan bir `.txt` dosyasını içe aktarabilirsiniz. OPML klasörleri zaman çizelgesine dönüşür. Yalnızca yukarıdaki ağlara ait bağlantılar içe aktarılır, diğer RSS akışları atlanır.

![Bir Bluesky profilinde Nora'nın üç nokta menüsü, “@bsky.app'u izle” seçeneği kapalı](/screenshots/nora/feed/watch-menu.webp "Geçerli sekmede açık olan profili izleyin.")
![Yapıştırılan üç bağlantının Bluesky, Mastodon ve Reddit kaynağı olarak tanındığı “Kaynak ekle” penceresi](/screenshots/nora/feed/add-sources.webp "Birden fazla profil bağlantısını tek seferde yapıştırın.")

## Kaynakları Zaman Çizelgelerine Ayırma

Arkadaşlarınızı, haberleri ve hobilerinizi ayrı tutmak için zaman çizelgelerini kullanın. Aralarında geçiş yapmak için Akış'ın üstündeki zaman çizelgesi adına dokunun, yeni bir tane oluşturmak için **Yeni zaman çizelgesi** seçeneğini belirleyin.

Bir kaynak aynı anda yalnızca bir zaman çizelgesinde bulunur. Başka bir zaman çizelgesine eklerseniz oraya taşınır. **Tüm kaynaklar** görünümü her zaman her şeyi gösterir.

**Zaman çizelgesi ayarları** ekranında bir zaman çizelgesinin adını, emojisini, kaynaklarını, bildirimlerini ve ne sıklıkta kontrol edileceğini değiştirebilirsiniz. Bir zaman çizelgesini sildiğinizde kaynakları **Tüm kaynaklar** görünümünde kalır.

Bir zaman çizelgesini doğrudan yeni sekme sayfasından açmak için o zaman çizelgesine geçin ve zaman çizelgesi menüsünden **Yeni sekme sayfasına sabitle** seçeneğini belirleyin.

![Kaynak ve ayar işlemlerinin üzerinde “Tüm kaynaklar”, Design, Tech ve Visuals seçeneklerini listeleyen Akış zaman çizelgesi menüsü](/screenshots/nora/feed/timeline-menu.webp "Zaman çizelgeleri arasında geçiş yapın, kaynak ekleyin veya ayarları açın.")
![Design zaman çizelgesi için “Zaman çizelgesi ayarları” ekranı: bildirimler açık, kontrol aralığı 30 dakika ve üç kaynak işaretli](/screenshots/nora/feed/timeline-settings.webp "Zaman çizelgesinde yer alacak kaynakları işaretleyin.")

## Gönderileri Okuma ve Medyaya Göz Atma

- **Orijinalini açın:** Bir gönderiye dokunarak onu kendi sitesinde açın. Orada yanıtları okuyabilir veya etkileşimde bulunabilirsiniz.
- **Tek bir kaynağa odaklanın:** Gönderi sahibinin adına veya avatarına dokunun ya da üstteki sıradan bir kaynak seçin.
- **Yalnızca medyayı görün:** Sadece fotoğraf veya video içeren gönderileri göstermek için ızgara düğmesine dokunun. Her zaman çizelgesi bu seçimi hatırlar.
- **Medyayı kaydedin:** Bir fotoğrafı veya videoyu tam ekran açıp kaydedin ya da gönderinin **⋮** menüsünden **Medyayı kaydet** seçeneğini belirleyin.
- **Yakınlaştırın:** Mobilde iki parmağınızı kullanın, masaüstünde `Ctrl`/`Cmd` tuşunu basılı tutarak kaydırın.

![Fotoğraf ve video gönderilerini üç sütunlu ızgarada gösteren Akış](/screenshots/nora/feed/media-grid.webp "Izgara yalnızca medya içeren gönderileri gösterir.")
![Tek bir Bluesky kaynağına göre filtrelenmiş Akış: son kontrol, en yeni gönderi, kontrol aralığı, hesap ve bildirim durumu](/screenshots/nora/feed/source-details.webp "Kaynağın en son ne zaman kontrol edildiğini görmek için kullanıcı adının yanındaki oka dokunun.")

## Kontrol Sıklığını ve Bildirimleri Ayarlama

Nora varsayılan olarak her kaynağı saatte bir kontrol eder. **Her birini kontrol edin** ayarıyla 15 dakikada bir ile günde bir arasında istediğiniz sıklığı seçebilirsiniz.

Bildirimler varsayılan olarak kapalıdır. **Yeni gönderiler olduğunda bana haber ver** ayarıyla açabilirsiniz.

İkisini de üç düzeyde ayarlayabilirsiniz. En özel olan geçerli olur:

1. **Tek kaynak:** Akış'ta kaynağı seçin, ardından **⋮** menüsünü açın.
2. **Tek zaman çizelgesi:** **Zaman çizelgesi ayarları** ekranını açın.
3. **Her şey:** **Küresel Akış ayarları** ekranını açın.

Android ve iOS'ta arka plan kontrollerinin ne zaman çalışacağına sistem karar verir, bu yüzden gönderiler ve bildirimler geç gelebilir. TikTok kaynakları yalnızca Nora açıkken kontrol edilir. Masaüstünde Nora, simge durumuna küçültülmüş olsa bile çalıştığı sürece kontrol eder.

## Kendi Hesaplarınızı Kullanma

**Küresel Akış ayarları** ekranındaki **Giriş bilgilerimi kullan** ayarı varsayılan olarak açıktır. Bir [Nora profilinde](/tr/nora/profiles/) X, Instagram, Reddit veya Facebook oturumunuz açıksa Akış, aynı ağdaki kaynakları kontrol etmek için o hesabı kullanır. Güncellemeler bu şekilde daha güvenilir olur, ancak site hangi hesapları takip ettiğinizi görebilir.

Birden fazla profiliniz varsa her ağ için hangisinin kullanılacağını seçebilirsiniz. Her şeyi hesap kullanmadan kontrol etmek için **Giriş bilgilerimi kullan** ayarını kapatın. Gizli profil hiçbir zaman kullanılmaz.

![“Küresel Akış ayarları” ekranı: kontrol aralığı, kaynak başına saklanan gönderiler, “Giriş bilgilerimi kullan” ayarı ve her ağ için hesap seçimi](/screenshots/nora/feed/feed-settings.webp "Tüm kaynaklar için varsayılanlar ve her ağda kullanılacak hesap.")

## Bir Kaynak Güncellenmeyi Bırakırsa

Son kontrolü ve varsa hatayı görmek için Akış'ta kaynağı seçin ve kullanıcı adının yanındaki oka dokunun.

- **Site oturum açmanızı istedi:** Herhangi bir Nora profilinde siteye giriş yapın ve **Giriş bilgilerimi kullan** ayarını açık tutun.
- **Site yavaşlamanızı istedi:** Nora bir saat sonra yeniden dener. **Her birini kontrol edin** ayarında daha uzun bir aralık seçmek bu olasılığı azaltır.
- **Instagram hâlâ çalışmıyor:** **imginn üzerinden Instagram'ı okuyun** ayarını **Instagram başarısız olduğunda** veya **İlk olarak, sonra Instagram** olarak belirleyin. Bu yalnızca Nora açıkken çalışır ve imginn robot olmadığınızı doğrulamanızı isteyebilir.
- **X hâlâ çalışmıyor:** **Nitter'dan X'i oku** ayarını **X başarısız olduğunda** veya **İlk olarak, sonra X** olarak belirleyin, ardından en az bir Nitter sunucusu ekleyin.

Her iki alternatif de varsayılan olarak kapalıdır ve **Küresel Akış ayarları** ekranında bulunur. Bunları üçüncü taraflar işletir ve Nora'nın onlardan istediği profilleri görebilirler.

## Kaynakları Yönetme ve Yedekleme

**Kaynakları yönet** ekranı takip ettiğiniz her şeyi listeler. Listede arama yapabilir, ağa göre filtreleyebilir, sıralayabilir veya bir kaynağı kaldırabilirsiniz. Bir kaynağı kaldırdığınızda gönderileri de Akış'tan kaldırılır.

Kaynaklarınızı başka bir yere taşımak için:

- **OPML:** **Kaynakları yönet** ekranında **⋮ → Kaynakları dışa aktar…** seçeneğini belirleyin. Zaman çizelgeleri klasöre dönüşür.
- **Ayar yedeği:** **Ayarlar → Yedekleme** bölümünden dışa aktardığınızda kaynaklar ve zaman çizelgeleri de dahil edilir.
- **Senkronizasyon:** Nora'nın isteğe bağlı senkronizasyonu açıkken kaynaklar ve zaman çizelgeleri cihazlar arasında senkronize edilir. Bildirim tercihleri her cihazda ayrı kalır.

![Sekiz kaynağı arama, sıralama ve ağ filtreleriyle listeleyen “Kaynakları yönet” ekranı](/screenshots/nora/feed/manage-sources.webp "Her satırda en son gönderi ve son başarılı kontrol gösterilir.")

## Depolama ve Diğer Ayarlar

Bu ayarlar **Küresel Akış ayarları** ekranındadır:

- **Kaynak başına saklanan gönderiler:** Varsayılan olarak 100, en fazla 1.000. Daha eski gönderiler kaldırılır.
- **Medya depolaması:** Varsayılan olarak en fazla 1 GB. Önce en eski gönderilerin medyası kaldırılır. Tümünü kaldırmak için **Medya içeriğini temizle** seçeneğini belirleyin.
- **Medya dosyalarını yalnızca Wi-Fi üzerinden indir:** Varsayılan olarak açıktır. Mobil veride fotoğraflar ve videolar önceden değil, görüntülediğinizde yüklenir.
- **Instagram Reels’ı ekle:** Fotoğrafları ve kaydırmalı gönderileri tutup Reels videolarını gizlemek için bunu kapatın.
- **Yeni sekme sayfasında Akışı göster:** Kısayolu gizlemek için bunu kapatın.

## Akış'ı Kapatma

**Ayarlar → Tercihler** bölümünde **Akış** ayarını kapatın. Nora kaynaklarınızı kontrol etmeyi bırakır ve açık Akış sekmelerini kapatır. Kaynaklarınız, yeniden açtığınızda kullanılmak üzere saklanır.
