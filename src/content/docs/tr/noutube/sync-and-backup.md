---
title: Senkronizasyon ve Yedekleme
description: NouTube'un cihazlar arasında neleri senkronize ettiği, cihazınızda nelerin kaldığı ve ayarlarınızı nasıl yedekleyip geri yükleyeceğiniz.
sidebar:
  order: 8.5
---
Ücretsiz olarak bir yedek dosyası kaydedin veya cihazlarınızı senkronize etmek için NouTube'un isteğe bağlı ücretli planını kullanın. İkisi de oturumlarınızı içermez, bu yüzden yeni bir cihazda hesaplarınıza yeniden giriş yapmanız gerekir.

## Neler Dahil?

Yedek iki dosyadan oluşur, biri kitaplığınız, diğeri ayarlarınız içindir.

| | Yedekleme | Senkronizasyon |
| --- | --- | --- |
| Kitaplık ve klasörler | Kitaplık dosyası | Evet |
| Ayarlar | Ayar dosyası | Evet |
| Özel stiller ve betikler | Ayar dosyası | Evet |
| Engelleme listesi | Ayar dosyası | Hayır |
| İzleme geçmişi | Hayır | Hayır |
| Kuyruk | Hayır | Hayır |
| İndirilen dosyalar ve indirme klasörü | Hayır | Hayır |
| Vekil sunucu kullanıcı adı ve parolası | Hayır | Hayır |

**Akışlar** bölümündeki kanallar kitaplığınızdan gelir, bu yüzden onunla birlikte taşınır.

## Yedek Oluşturma

**Ayarlar → İçe ve dışa aktar**:

- **Yer işaretlerini CSV dosyasına aktar**, kitaplığınızı klasörleriyle birlikte kaydeder.
- **Ayarları dışa aktar**, ayarlarınızı, engelleme listenizi, stillerinizi ve betiklerinizi bir JSON dosyasına kaydeder.

![Üç içe aktarma ve iki dışa aktarma seçeneği olan NouTube içe ve dışa aktarma sayfası](/screenshots/noutube/sync-and-backup/import-export.webp "Kitaplığınızı ve ayarlarınızı yedeklemek için iki dosyayı da dışa aktarın.")

## Yedeği Geri Yükleme

Aynı sayfada dosyaya uygun seçeneği kullanın:

- **Bağlantı listesini içe aktar**, CSV dosyası içindir. Öğeleri kitaplığınıza **eklenir**.
- **Ayarları içe aktar**, JSON dosyası içindir. Geçerli ayarlarınız, engelleme listeniz, stilleriniz ve betikleriniz **değiştirilir**.

Dosyada açık durumda özel betikler varsa NouTube sizi uyarır. Yalnızca güvendiğiniz dosyaları içe aktarın.

Bir Google hesabından abonelikleri ve oynatma listelerini getirmek için [YouTube Aboneliklerinizi Taşıma](/tr/noutube/library/#youtube-aboneliklerinizi-taşıma) bölümüne bakın.

## Cihazlarınızı Senkronize Etme

**Ayarlar → Eşzamanla** bölümünü açın ve bir NouTube hesabına giriş yapın. **Mevcut plan** alanı, planınızın senkronizasyonu içerip içermediğini gösterir. Ardından diğer cihazlarınızda aynı hesaba giriş yapın. Oturum açmak için **Login NouTube** düğmesine dokunun. Bu, Google hesabınız değil, bir NouTube hesabıdır.

Tüm cihazlarınızdaki değişiklikler birleştirilir. İki cihaz aynı şeyi değiştirirse NouTube, önceden senkronize edilmiş değişikliği korur ve bu cihazdaki sürümün bir kopyasını kaydeder. Bu kopyayı **Eşzamanla** sayfasından geri yükleyebilirsiniz.

## Başka Bir Senkronizasyon Hesabına Geçme

Bu cihazda farklı bir NouTube hesabına ait veriler varsa siz seçim yapana kadar senkronizasyon duraklar:

- **Bu hesabın verilerini kullan:** Bu cihazdakilerin yerine hesaptakileri koyun.
- **Bu cihazı hesapla birleştir:** Yalnızca bu cihazda bulunanları hesaba ekleyin.

Hangisini seçerseniz seçin, NouTube önce bu cihazın bir yedeğini saklar. Bunu dosya olarak kaydetmek için **Geçiş öncesine ait verileri dışa aktar** seçeneğine dokunun.

NouTube'un verilerinizi nasıl işlediğini görmek için [gizlilik politikasını](https://inks.page/p/privacy) okuyun.
