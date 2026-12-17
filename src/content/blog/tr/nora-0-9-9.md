---
title: "Nora 0.9.9, Android’de sekmeleri başparmağınızın erişebileceği yere getiriyor"
description: "Ekranın altından sekmeler arasında geçiş yapın, özel stil ve betiklerde belirli sayfaları atlayın ve yeni sekmeden Xueqiu’da arama yapın."
date: 2026-12-17
product: nora
---

Android telefonunuzda sekme sayısına dokunduğunuzda sekmeleriniz ekranın altından yukarı doğru açılır. Nora, listeyi mevcut sekmenizden açar; siz kaydırdıkça **+** ve **Hepsini kapat** her zaman görünür kalır. Geçiş yapmak için bir sekmeye dokunun veya listeyi kapatmak için üstten aşağı kaydırın.

![Ekranın altındaki panelde Wikipedia, GitHub ve seçili Nonbili OSS sekmesini gösteren Nora’nın Android sekme değiştiricisi](/blog/nora-0-9-9/tab-switcher.webp "Mevcut sekme listede vurgulanır.")

Yeni sekme kısayollarınızın da elinizin altında olmasını mı istiyorsunuz? **Ayarlar → Görünüm → Araç çubuğu** bölümünden **Tek elle kullanım modu**’nu açın. Bu ayar eskiden sekme değiştiricideydi. Artık sekme listesinin yüksekliğini sınırlamadan kısayolları ekranın altına doğru taşır.

## Özel stil ve betiklerde belirli sayfaları atlayın

Makaleleri daha okunaklı hale getiren bir özel stil, grup sayfalarını ve arama sonuçlarını da dar bir sütuna sıkıştırabilir. Artık bu sayfaları hariç tutabilirsiniz.

Stili **Ayarlar → Kullanıcı Stilleri ve Betikleri** bölümünde açın ve **Hariç tutulan yollar** alanına `/groups/*, *search_results*` yazın. Nora, virgülle ayrılmış her deseni sayfanın yolu ve sorgu dizesiyle karşılaştırır. `*` işareti herhangi bir metinle eşleşir.

- `/groups/*`, `/groups/` altındaki tüm sayfaları atlar (örneğin `/groups/42/`).
- `*search_results*`, yolunda veya sorgusunda herhangi bir yerde `search_results` geçen tüm sayfaları atlar (örneğin `/browse?view=search_results`).

![Site desenleri alanında example.com ve Hariç tutulan yollar alanında /groups/\*, \*search_results\* bulunan Nora’nın özel stil düzenleyicisi](/blog/nora-0-9-9/exclude-paths.webp "Birden fazla istisnayı virgülle ayırın.")

Hariç tutulan bir sayfayı ziyaret ettiğinizde Nora stili kaldırır ve sayfadan ayrıldığınızda yeniden uygular; site sayfayı yeniden yüklemeden değiştirse bile bu geçerlidir.

Özel betikler de aynı **Hariç tutulan yollar** alanına sahiptir. Nora, hariç tutulan bir sayfada betiği başlatmaz. Betiğiniz sayfalar arasında gezinirken çalışmaya devam ediyorsa ne zaman duraklayacağına karar vermek için `noraUserScript.isExcluded()` işlevini çağırabilir.

Stiller için **Site desenleri** alanına `example.com` yazmak artık `www.example.com` adresini de kapsar. Ayrıca stil kapalı olduğu, alan adı eşleşmediği veya sayfa hariç tutulduğu için etkin kalmayacaksa **Önizleme** sizi uyarır.

## Xueqiu’yu yeni sekmeye ekleyin

Kısayolu ve aramayı ayrı ayrı etkinleştirebilirsiniz. İkisi de varsayılan olarak kapalıdır.

- Yeni sekme kısayollarınıza eklemek için **Ayarlar → Uygulamalar** bölümünde **Xueqiu**’yu açın.
- Siteyi doğrudan yeni sekmeden aramak için **Ayarlar → Ara** bölümünde **Xueqiu**’yu etkinleştirin.

## Başka neler değişti?

- **X** — Reklam engelleme açıkken Nora artık X’in web istemcisinin hem yeni hem de önceki sürümlerindeki reklamları filtreler.
- **Android** — Çok sayıda görsel bulunan sayfalarda uzun basmak yanlış görseli kaydedebiliyordu. Nora artık dokunduğunuz görseli kaydeder.
- **iPadOS** — Araç çubuğu artık pencere denetimleriyle çakışmadan hizalanır.
- **Diller** — Japonca, Felemenkçe, Tayca ve Farsça ile Nora artık 26 dili destekliyor. Bu sürüm ayrıca mevcut çevirileri düzeltir ve eksikleri tamamlar. **Ayarlar → Görünüm → Dil** bölümünden bir dil seçin veya [Weblate’te Nora’yı çevirmeye yardımcı olun](https://hosted.weblate.org/projects/nora).

[GitHub’daki değişikliklere bakın](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Nora'yı Edinin

Daha fazla bilgi edinmek için [Nora'yı yükleyin veya güncelleyin](/tr/nora/install/) ya da [Nora belgelerini](/tr/nora/) inceleyin.
