---
title: Gizlilik ve Engelleme
description: Nora'da reklam ve izleyici engelleme, bağlantı temizleme, WebRTC sızıntı koruması ve vekil sunucu ayarları.
sidebar:
  order: 3.7
---
Nora varsayılan olarak reklamları ve izleyicileri engeller, bağlantıları temizler ve WebRTC üzerinden IP sızıntılarını önler. Vekil sunucu kullanmak isteğe bağlıdır.

## Reklamları ve İzleyicileri Engelleme

**Ayarlar → Tercihler** bölümündeki **Ağ engelleme listesini etkinleştir** ayarı, bilinen reklam ve izleme sunucularına giden istekleri engeller. EasyList, EasyPrivacy ve Brave'in listelerini kullanır ve varsayılan olarak açıktır. En yeni kuralları almak için **Engelleme listesini güncelle** seçeneğine dokunun.

Bir sayfa çalışmıyorsa **⋮** menüsünden **Bu sitedeki reklamları engelle** ayarını kapatın. Masaüstünde bu ayar sekmenin menüsündedir. Diğer sitelerde engelleme açık kalır.

![Nora'nın “Tercihler” sayfası: “Ağ engelleme listesini etkinleştir” ve “WebRTC IP sızıntılarını önle” açık, “Vekil sunucuyu etkinleştir” kapalı](/screenshots/nora/privacy/blocklist.webp "Engelleme listesi, WebRTC ve vekil sunucu ayarları sayfanın sonundadır.")

## Bağlantılardan İzlemeyi Kaldırma

Nora, bir bağlantıyı açtığınızda, paylaştığınızda veya kopyaladığınızda `fbclid`, `igsh` ve `utm_source` gibi izleme parametrelerini kaldırır. Herhangi bir ayarı açmanız gerekmez.

## WebRTC Sızıntılarını Önleme

Siteler, vekil sunucu veya VPN kullansanız bile, tarayıcıdaki aramaların arkasındaki teknoloji olan WebRTC ile gerçek IP adresinizi bulabilir. **WebRTC IP sızıntılarını önle** ayarı bunu engeller ve varsayılan olarak açıktır.

Çoğu arama çalışmaya devam eder. Bağlanmayan bir arama olursa **Ayarlar → Tercihler** bölümünden bu ayarı kapatın ve sayfayı yeniden yükleyin.

## Vekil Sunucu Kullanma

Android ve iOS'ta **Ayarlar → Tercihler** bölümünden **Vekil sunucuyu etkinleştir** ayarını açın ve bir HTTP veya SOCKS vekil sunucusunun bilgilerini girin. Bu, açtığınız siteler ve Akış için geçerlidir. Masaüstü uygulamasında bu ayar yoktur.

- Kullanıcı adı ve parola cihazınızda kalır. Yedeklere veya senkronizasyona dahil edilmez.
- Android'de kullanıcı adı ve parola ayarlıyken cihazınızdaki diğer uygulamalar da vekil sunucu bağlantısını kullanabilir.
- iOS 16 yalnızca HTTP vekil sunucusunu ve yalnızca Akış için destekler. Diğer her şey için iOS 17 veya üstü gerekir.

![Nora'nın vekil sunucu ayarları: HTTP ve SOCKS türleri ile ana makine, bağlantı noktası, kullanıcı adı ve parola alanları](/screenshots/nora/privacy/proxy.webp "Ana makineyi ve bağlantı noktasını girin. Kullanıcı adı ve parola isteğe bağlıdır.")

## Site Verilerini Temizleme

Tek bir sitedeki oturumunuzu kapatıp verilerini kaldırmak için siteyi açın ve **⋮ → Araçlar → Site Verileri → Site verilerini temizle** seçeneğini belirleyin. Bu yalnızca geçerli profili etkiler. Bir profilin tamamını temizlemek için [Profiller ve Hesaplar](/tr/nora/profiles/) sayfasına bakın.
