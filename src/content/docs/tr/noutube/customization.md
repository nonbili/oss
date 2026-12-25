---
title: Özel Stiller ve Betikler
description: NouTube'da YouTube ve YouTube Music'e kendi CSS ve JavaScript kodunuzu ekleyin.
sidebar:
  order: 8
---
NouTube'da Shorts'u, yorumları ve YouTube'un diğer bölümlerini gizleyen anahtarlar vardır. Bunlar için [Oynatma ve Dikkat Dağıtmayan İzleme](/tr/noutube/playback/) sayfasına bakın. Bunların dışındaki her şey için **Ayarlar → Kullanıcı Stilleri ve Betikleri** bölümünde kendi CSS ve JavaScript kodunuzu ekleyebilirsiniz.

## Stil Ekleme

1. **Stil ekle** seçeneğine dokunun ve bir ad girin.
2. CSS kodunuzu yazın veya bir dosya yüklemek için klasör düğmesine dokunun.
3. **Kaydet** düğmesine dokunun.

Örneğin bu stil, video küçük resimlerini gri tonlamalı yapar:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Stiller hem YouTube'da hem de YouTube Music'te geçerlidir. YouTube telefonlarda ve bilgisayarlarda farklı sayfalar kullanır, bu yüzden biri için yazılan stil diğerinde çalışmayabilir.

## Betik Ekleme

1. **Betik ekle** seçeneğine dokunun ve bir ad girin.
2. JavaScript kodunuzu yazın veya bir dosya yüklemek için klasör düğmesine dokunun.
3. Geçerli sayfada denemek için **Çalıştır** düğmesine, ardından **Kaydet** düğmesine dokunun.

Örneğin bu betik sayfanın başına geri kaydırır:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Her betik için iki seçenek vardır:

- **Araç çubuğuna sabitle:** Betiği gerektiğinde çalıştırabilmeniz için araç çubuğuna bir düğme ekler. Birden fazla betik sabitlerseniz düğme bir liste açar.
- **Belge başlangıcında çalıştır:** Betiği sayfa oluşturulmadan önce çalıştırır. YouTube yüklenmeden önce bir şeyi değiştirmesi gereken betikler için bunu kullanın. Masaüstünde henüz kullanılamaz.

Sabitlenenler dahil, açık olan betikler her sayfa yüklendiğinde de çalışır. Bir videodan diğerine geçmek genellikle yeni bir sayfa yüklemez, bu yüzden betik yeniden çalışmaz.

![NouTube'un özel stil düzenleyicisinde Gray thumbnails adlı bir stil](/screenshots/noutube/customization/style-editor.webp "Bir stil için yalnızca bir ad ve biraz CSS yeterlidir.")
![NouTube'un özel betik düzenleyicisinde, araç çubuğuna sabitlenmiş Back to top adlı bir betik](/screenshots/noutube/customization/script-editor.webp "Kaydetmeden önce betiği “Çalıştır” ile deneyin.")

## Userscript İçe Aktarma

Bir userscript dosyası yüklediğinizde NouTube dosyadaki adı ve betiğin ne zaman çalışması gerektiğini okur. `@match` kurallarını dikkate almaz, bu yüzden betik hem YouTube'da hem de YouTube Music'te çalışır. Bazı userscript'lerin ihtiyaç duyduğu `GM_` işlevlerini sunmadığından bu betikler çalışmayabilir.

Betikler, oturum açtıysanız hesabınız dahil, YouTube'daki her şeyi okuyabilir ve değiştirebilir. Yalnızca güvendiğiniz betikleri ekleyin.

## Stillerinizi ve Betiklerinizi Yedekleme

**Ayarlar → İçe ve dışa aktar** bölümündeki **Ayarları dışa aktar** seçeneği, stillerinizi ve betiklerinizi ayarlarınızla birlikte kaydeder. [Senkronizasyon ve Yedekleme](/tr/noutube/sync-and-backup/) sayfasına bakın.

## Bir Şey Çalışmayı Bırakırsa

YouTube sık sık değişir ve bu yüzden bir stil veya betik bozulabilir. Nedenini bulmak için **Kullanıcı Stilleri ve Betikleri** bölümündeki anahtarlarla bunları tek tek kapatın. Düzeltmesi en kolay olanlar kısa kurallardır.
