---
title: Özel Stiller ve Betikler
description: Sosyal sitelerin istemediğiniz bölümlerini gizleyin, Nora'ya kendi CSS ve JavaScript kodunuzu ekleyin.
sidebar:
  order: 8
---
Nora'da dikkat dağıtan yaygın öğeleri gizleyen anahtarlar vardır. Ayrıca istediğiniz siteye kendi CSS ve JavaScript kodunuzu ekleyebilirsiniz.

## Yerleşik Seçenekleri Kullanma

**Ayarlar → Uygulamalar** bölümünü açın. Her sitenin seçenekleri adının altında yer alır:

- **Facebook:** Akışı gizleyin.
- **Reddit:** Oyun gönderilerini gizleyin veya Android ve iOS'ta eski Reddit'i açın.
- **X:** Ana zaman çizelgesi sekmelerini, Grok'u, önerileri veya etkileşim sayılarını gizleyin. Açılışta **Takip Edilenler** sekmesinin gelmesini ve en yeni arama sonuçlarının önce gösterilmesini de sağlayabilirsiniz.

Nora'yı kurduğunuzda yalnızca **X (Twitter) alt gezinme çubuğunu kaydırırken gizle** ayarı açıktır. Bir siteyi yeni sekme sayfasından kaldırmak için de burada kapatabilirsiniz.

![Nora'nın “Uygulamalar” ayarlarında X için anahtarlar, aralarında “X'teki Grok arayüzünü gizle” ve “X etkileşim sayılarını gizle” de var](/screenshots/nora/customization/services.webp "Her sitenin seçenekleri. En çok seçenek X'tedir.")
![Her birinin kendi anahtarı olan örnek özel stiller ve betiklerle Nora'nın “Kullanıcı Stilleri ve Betikleri” sayfası](/screenshots/nora/customization/styles.webp "Kendi stillerinizi ve betiklerinizi açıp kapatın.")

## Stil Ekleme

1. **Ayarlar → Kullanıcı Stilleri ve Betikleri** sayfasını açın ve **Stil ekle** seçeneğine dokunun.
2. Bir ad girin ve stilin geçerli olacağı siteleri **Site desenleri** alanına yazın.
3. CSS kodunuzu yazın veya bir dosya yüklemek için **CSS'yi içe aktar** seçeneğini belirleyin.
4. Geçerli sekmede denemek için **Önizleme** seçeneğine dokunun, ardından kaydedin.

Örneğin bu stil, X gönderilerindeki görselleri gizler:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

![Nora'nın ad, site desenleri, hariç tutulan yollar ve CSS alanları bulunan özel stil düzenleyicisi](/screenshots/nora/customization/style-editor.webp "Siteleri seçin, bazı sayfaları hariç tutun ve sonucu önizleyin.")

## Nerede Geçerli Olacağını Seçme

Birden fazla değeri virgülle ayırın.

| **Site desenleri** | Eşleştiği adresler |
| --- | --- |
| `reddit.com` | `reddit.com`. Stiller `www.reddit.com` ile de eşleşir, ancak betikler eşleşmez. |
| `*.reddit.com` | `www.reddit.com` ve `old.reddit.com` gibi tüm alt alan adları |

Bu sitelerdeki bazı sayfaları atlamak için **Hariç tutulan yollar** alanını kullanın. Nora her değeri adresin yolunun ve sorgusunun tamamıyla karşılaştırır. `*` her şeyle eşleşir:

| **Hariç tutulan yollar** | Atlanan sayfalar |
| --- | --- |
| `/groups/*` | `/groups/` altındaki tüm sayfalar |
| `*search_results*` | Yolunda veya sorgusunda `search_results` geçen tüm sayfalar |

## Betik Ekleme

Aynı sayfada **Betik ekle** seçeneğine dokunun. Betik, eşleşen bir sayfa her yüklendiğinde bir kez çalışır. Geçerli sekmede denemek için **Çalıştır** seçeneğine dokunun.

**Araç çubuğuna sabitle** ayarı, eşleşen sitelerde araç çubuğuna betik için bir düğme ekler. Böylece betiği gerektiğinde çalıştırabilirsiniz.

Bir userscript dosyasını da içe aktarabilirsiniz. Nora dosyadaki adı, `@match` ve `@include` sitelerini ve hariç tutulanları okur. `@match` değerinin yolunu değil, yalnızca site bölümünü kullanır. Bazı userscript'lerin ihtiyaç duyduğu `GM_` işlevlerini sunmadığından bu betikler çalışmayabilir.

Bir betik siz sitede gezinirken çalışmaya devam ediyorsa geçerli sayfada durması gerekip gerekmediğini anlamak için `noraUserScript.isExcluded()` işlevini çağırabilir.

Betikler, oradaki hesabınız dahil, eşleştikleri sitelerdeki her şeyi okuyabilir ve değiştirebilir. Yalnızca güvendiğiniz betikleri ekleyin.

## Bir Şey Çalışmayı Bırakırsa

Siteler sık sık değişir ve bu yüzden bir stil veya betik bozulabilir. Nedenini bulmak için stillerinizi ve betiklerinizi tek tek kapatın. Düzeltmesi en kolay olanlar, tek bir siteye yönelik kısa kurallardır.
