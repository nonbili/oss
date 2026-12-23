---
title: Profiller ve Hesaplar
description: Nora profilleriyle aynı sitede birden fazla hesap kullanın, her site için ayrı oturum açın ve oturum açmadan gezinin.
sidebar:
  order: 3.6
---
Her profilin kendi çerezleri ve site verileri vardır. Bir profilde bir hesaba, ikinci bir profilde başka bir hesaba giriş yapın, iki oturum da açık kalır. Bir profili oturum açılmamış halde de tutabilirsiniz.

## Profil Ekleme

**Ayarlar → Profiller ve Oturumlar** bölümünü açın ve **+** düğmesine dokunun. Sekmelerini ayırt edebilmek için profile bir ad ve renk verin.

Her profilin yanındaki **⋮** menüsünde şu işlemler bulunur:

- **Düzenle:** Adı veya rengi değiştirin.
- **Profil çerezlerini dışa aktar:** Profilin çerezlerini dosya olarak kaydedin. Dosyada oturum bilgileri bulunabilir, bu yüzden kimseyle paylaşmayın.
- **Verileri sil:** Bu profildeki tüm oturumları kapatın ve sekmelerini kapatın.
- **Sil:** Profili, verilerini ve sekmelerini kaldırın. Default profili silinemez.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profiller ve Oturumlar</h2>
    <p class="screenshot-card__body">
      Profilleriniz ve altlarında oturum ayarları.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Nora'nın “Profiller ve Oturumlar” ayarları: dört profil, “Site başına bir profil” ve “Oturum açma uyarılarını gizle”" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profil seçin</h2>
    <p class="screenshot-card__body">
      Yeni sekmenin üstünden bir profil seçin, ardından bir site açın.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Site listesinin üstünde “Otomatik”, Default, Work ve Personal profillerini gösteren Nora yeni sekme sayfası" />
    </div>
  </figure>
</div>

## Sekme İçin Profil Seçme

- **Yeni sekme:** Bir site açmadan önce sayfanın üstünden bir profil seçin.
- **Zaten açık olan sekme:** **⋮** menüsünden **Profilde yeniden aç** seçeneğini belirleyin. Masaüstünde bu seçenek sekmenin menüsündedir.
- **Sayfadaki bağlantı:** Bağlantıya basılı tutun ve **Profilde aç** seçeneğini belirleyin.

Bir sekmeden açtığınız bağlantılar o sekmenin profilinde kalır.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profilde yeniden aç</h2>
    <p class="screenshot-card__body">
      Geçerli sayfayı başka bir hesaba geçirin.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Bir Bluesky sayfası için Default profilinin seçili olduğu Nora “Profildeki sekmeyi yeniden aç” penceresi" />
    </div>
  </figure>
</div>

## Her Siteyi Otomatik Olarak Ayırma

Kendiniz profil oluşturmadan her siteye ayrı bir oturum vermek için **Ayarlar → Profiller ve Oturumlar** bölümünden **Site başına bir profil** ayarını açın. Varsayılan olarak kapalıdır.

Bundan sonra yeni sekmeler **Otomatik** profilini kullanır. Bir siteden açılan bağlantı, başka bir siteye gitse bile o sitenin oturumunda kalır. Her sekme için yine kendi profillerinizden birini seçebilirsiniz.

Bu oturumları görmek ve artık ihtiyaç duymadıklarınızı silmek için **Otomatik profilleri yönet** seçeneğine dokunun. Birini sildiğinizde o sitedeki oturumunuz kapanır.

## Oturum Açmadan Gezinme

**Ayarlar → Profiller ve Oturumlar** bölümünden **Oturum açma uyarılarını gizle** ayarını açın. Nora; Facebook, Instagram, Threads, Tumblr ve X'te oturum açma ve uygulamada açma istemlerini gizleyen bir gizli profil ekler. Diğer profilleriniz değişmez.

Bu profilde Instagram masaüstü sitesi olarak açılır. Böylece herkese açık bir hesabın gönderilerini kaydırmaya devam edebilir ve oynatabilirsiniz. Bir site bu şekilde iyi çalışmazsa **⋮** menüsünden **Bu sitede oturum açma uyarılarını gizle** ayarını kapatın.

Herkese açık gönderileri bulmak için **⋮ → Araçlar → Ara** bölümünü açın ve **Herkese açık gönderileri ara** alanını kullanın. DuckDuckGo üzerinden her seferinde tek bir ağda arama yapar.

Bu mod istemleri gizler. IP adresinizi gizlemez ve gizli hesapları açmaz.

## Çerezle Oturum Açma

Bazı siteler uygulama içinden oturum açmanıza izin vermez. Böyle bir durumda oturumunuzu masaüstü tarayıcısından kopyalayın:

1. Bilgisayarda sitede oturum açın. Ardından tarayıcının geliştirici araçlarından sayfa isteğinin `Cookie` başlığını kopyalayın veya bir tarayıcı uzantısıyla `cookies.txt` dosyasını dışa aktarın.
2. Nora'da aynı siteyi bir sekmede açın.
3. **⋮ → Araçlar → Site Verileri** bölümünü açın ve **Çerez yükle** seçeneğine dokunun.
4. Bir profil seçin, ardından başlığı yapıştırın veya dosyayı içe aktarın.

Bu çerezlere sahip olan herkes hesabınızı kullanabilir. Bunları paylaşmayın ve işiniz bitince kopyaları silin.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Site Verileri</h2>
    <p class="screenshot-card__body">
      Açık olan sitenin çerezlerini dışa aktarın, yükleyin veya temizleyin.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="“Çerezleri Dışa Aktar”, “Çerez yükle” ve “Site verilerini temizle” düğmeleriyle Nora'nın “Site Verileri” araçları" />
    </div>
  </figure>
</div>
