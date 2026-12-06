---
title: "NouTube 0.7.12 Android Oynatma Kontrollerini Yeniden Sıralanabilir Hale Getiriyor"
description: "Android'de oynatma kontrollerini istediğiniz yere yerleştirin, Opus indirmelerinde kapak görselini koruyun ve 26 uygulama dili arasından seçim yapın."
date: 2026-12-06
product: noutube
---

NouTube 0.7.12 ile **Oynatma hızı** ve **Video kalitesi** düğmelerini Android araç çubuğunun başına taşıyarak video izlerken kolayca ulaşabilirsiniz. Güncelleme ayrıca Android'deki Opus indirmelerine kapak görseli ekliyor ve NouTube'u 26 dile ulaştırıyor.

## Oynatma Kontrollerini Elinizin Altına Alın

Android'de **Ayarlar → Görünüm → Araç çubuğu düğmeleri** yolunu açın. Video izlerken araç çubuğunda ilk sırada görünmeleri için **Oynatma hızı** ve **Video kalitesi** seçeneklerini listenin en üstüne sürükleyin. **Uyku zamanlayıcısı**, **Sıra** ve **Sabitlenen betikler** de aynı listeden yeniden sıralanabilir.

Daha fazla düğmeye ulaşmak için araç çubuğunu yana kaydırın. Soluklaşan kenar, kaydırılacak daha fazla düğme olduğunu gösterir. Varsayılan olarak oynatma kontrolleri sonda yer alır; böylece oynatma kontrolleri görünüp kaybolurken gezinme düğmeleriniz yerini korur.

![Araç çubuğu düğmeleri altındaki ilk iki satırda Oynatma hızı ve Video kalitesi etkinleştirilmiş, sağ tarafta sürükleme tutamaçları bulunan Android Görünüm ayarları](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Oynatma hızı ve Video kalitesi seçeneklerini Araç çubuğu düğmeleri listesinin en üstüne sürükleyin.")
![Dikey modda Big Buck Bunny oynatan NouTube izleme sayfası; araç çubuğunun başında 1x hız ve Otomatik kalite ile kaydırılabilir düğmelerin ucunda soluklaşma efekti](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "İzleme sayfası araç çubuğunda hız ve kalite ilk sırada görünür; soluklaşan kenar kaydırılacak başka düğmeler olduğunu gösterir.")

## Opus İndirmelerinde Kapak Görselini Koruyun

Android'de Opus biçiminde ses indirdiğinizde NouTube, parça üst verilerini ve video küçük resmini `.opus` dosyasının içine gömer. Uyumlu bir ses oynatıcısı, dosyayı açtığınızda başlığı ve kapak görselini gösterebilir.

![Yerel olarak indirilen Big Buck Bunny Opus dosyasını gömülü küçük resim, parça başlığı ve Blender sanatçı etiketiyle gösteren VLC ses oynatıcısı](/blog/noutube-0-7-12/android-opus-cover-art.webp "İndirilen .opus dosyasını VLC'de açtığınızda gömülü kapak görseli ve parça üst verileri görünür.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Topluluk Gönderilerini Kanala Göre Filtreleyin

Zaten bir kanalı engellediyseniz NouTube artık o kanalın videolarının yanı sıra topluluk gönderilerini ve anketlerini de YouTube akışınızdan gizler. Mevcut kanal kayıtlarınız otomatik olarak uygulanır. Başka bir kanal eklemek için **Ayarlar → Engelleme Listesi → Kanallar** yolunu açıp kanal adını, kullanıcı adını veya URL'sini girin.

## 26 Dil Arasından Seçim Yapın

NouTube artık Arapça, Felemenkçe, Estonca, Yunanca, Macarca, Korece, Letonca, İsveççe ve Tayca dillerini destekliyor. Uygulama dilinizi **Ayarlar → Görünüm → Dil** menüsünden seçebilirsiniz. Bu güncelleme ayrıca mevcut dillerdeki eksik çevirileri de tamamlar.

Çevirileri geliştirmeye [Weblate](https://hosted.weblate.org/projects/noutube) üzerinden katkıda bulunabilirsiniz.

## Diğer Düzeltmeler

- **Gemini'ye Sor düğmesini gizle** seçeneği artık YouTube'un Beğen ve Beğenme düğmelerini görünür bırakıyor.
- Android'de YouTube oynatıcısı tam ekrana kaydırma hareketini doğrudan işleyerek hareket çakışmalarını azaltıyor.
- Çerez ve uyku zamanlayıcısı iletişim kutularında yazarken metin yeniden görünür hale geldi.
- **Fotoğraflara Kaydet** artık iOS'ta çökmüyor ve NouTube araç çubuğu iPad'de pencere kontrolleriyle çakışmıyor.

[NouTube'u yükleyin veya güncelleyin](/tr/noutube/install/) ya da [GitHub'da v0.7.12 sürümünü inceleyin](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
