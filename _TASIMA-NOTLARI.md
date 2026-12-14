# Proje notları: yapılan değişiklikler, yapılacaklar ve alan adı taşıma

- **Şu an:** Site demo olarak **https://unalozturk.com** adresinde yayında. Koddaki bütün canlı adresler unalozturk.com.
- **İleride:** Asıl alan adı **gozendurmus.com** olacak. Gereken adresler, kodda `<!-- TAŞIMA: ... -->` yorumları içinde hazır duruyor.

> Dosya adı `_` ile başlıyor: GitHub Pages siteyi varsayılan Jekyll derlemesiyle yayınladığı sürece bu dosya sitede görünmez.
> (Repoya ileride `.nojekyll` eklenirse dosya `/_TASIMA-NOTLARI.md` adresinden açılabilir hâle gelir.)

---

## 1. Yapılan değişiklikler (14 Aralık 2026)

### Erişilebilirlik
- **404.html:** Menüde ve alt bilgide "Ana Sayfa" bağlantısındaki `aria-current="page"` kaldırıldı.
  Önceden 404 sayfası, ana sayfadaymış gibi davranıyordu: bağlantı altı çiziliydi ve ekran okuyucu "geçerli sayfa" diyordu.
- **basinda/milliyet-pembenar, basinda/sondakika, basinda/haberler:** "Basında" bağlantısında (masaüstü menü, mobil menü, alt bilgi) `aria-current="page"` yerine `aria-current="true"` kullanıldı.
  Alt sayfa için doğru değer bu. Görünüm değişmedi; yalnızca ekran okuyucunun söylediği düzeldi.

### Görseller ve CSS
- `peach-wash-*.webp` ile `process-wash-*.webp` byte byte aynıydı.
  Süreç sayfası artık `peach-wash-*.webp` kullanıyor (`src/tailwind.css` iki satır; `assets/site.css` yeniden derlendi).
  Ekran görüntüleri öncekiyle piksel piksel aynı.
- Kullanılmayan görseller silindi: `process-wash-750/1500`, `aurora-*`, `piano-*`, `reaching-hands-*` (11 dosya).
- **Yeni paylaşım (link önizleme) görselleri**, 1200×630 JPEG; sitenin fontları, suluboya dokuları ve logosuyla hazırlandı:
  - `assets/og-ana-sayfa.jpg` → Ana Sayfa
  - `assets/og-hakkinda.jpg` → Hakkında
  - `assets/og-genel.jpg` → diğer 7 sayfa (Çalışma Alanları, Süreç, Basında ve 3 haber sayfası, İletişim)
- 10 sayfanın `<head>` bölümüne şu etiketler eklendi: `og:image:type`, `og:image:width` (1200), `og:image:height` (630) ve `twitter:card` (`summary_large_image`).
  Her sayfanın `og:image:alt` metni de yeni görsele göre güncellendi.

### Alan adı ve arama motorları
- Bütün canlı adresler **unalozturk.com**:
  - 10 sayfada `canonical` ve `og:url`
  - Ana Sayfa ve Hakkında'daki JSON-LD
  - `og:image`
  - `sitemap.xml` ve `robots.txt`
  Önceden bunların bir kısmı, henüz yayında olmayan psikologgozendurmus.com'u gösteriyordu.
- Her adresin gozendurmus.com karşılığı, hemen yanında `<!-- TAŞIMA: ... -->` yorumu olarak duruyor:
  - `sitemap.xml`: en üstte bir XML yorumu.
  - `robots.txt`: `# TAŞIMA:` satırı.
- **Demo süresince `noindex`:** 10 sayfaya `<meta name="robots" content="noindex" />` eklendi. Google demoyu dizine almaz.
  404.html'de bu etiket zaten vardı ve hep kalmalı.

### Bilerek değiştirilmeyenler
- Alt bilgideki "Psikoloji Konularına Yaklaşım / Süreci İnceleyin" bölümü olduğu gibi kaldı.
- Ana Sayfa'daki tanıtım paragrafı olduğu gibi kaldı (Hakkında'daki ilk paragrafla aynı).
- Sayfa ağırlıkları (masaüstü ~1,3 MB, mobil ~0,5 MB) şimdilik yeterli bulundu.
- İletişim sayfasında yalnızca sosyal medya bağlantıları var; bu bilinçli bir tercih.
- "Designed & Developed by" bağlantısı (`href="https://unalozturk.com"`, sonunda `/` yok) geliştirici bağlantısı.
  Taşımada da **değişmeyecek**.

### İçerik düzenlemeleri (14 Aralık 2026, ikinci tur)
- **Bilgilendirme sayfası kaldırıldı.** Alt bilgideki bağlantısı (10 sayfa), Çalışma Alanları SSS'sindeki
  "Bilgilendirme sayfasını açın" bağlantısı ve `sitemap.xml` kaydı silindi. "Bu site bilgilendirme amaçlıdır…" uyarısı
  her sayfanın alt bilgisinde ve SSS cevabında duruyor. `information-page` stili 404 sayfasında kullanıldığı için CSS'te kaldı.
- **Ana Sayfa:** Çalışma Alanları özetine "yaşam motivasyonu" eklendi.
- **Çalışma Alanları:** Yazım birliği: "öz-yeterlilik" → "özyeterlik", "öz bakım" → "özbakım".
- **Süreç:** Yalnızca bu sayfanın alt bilgisindeki kutu, kendine bağlantı vermesin diye Çalışma Alanları'na yönlendiriyor.
  Diğer sayfaların alt bilgisi aynı.
- **Basın sayfaları:** Haberler.com sayfasının açıklaması ve konu maddeleri kaynaktaki yazıyla uyumlu hâle getirildi
  (açıklama etiketi ve paylaşım metni dahil). Üç haber sayfasında "Röportajın konuları" başlığı "Öne çıkan konular" oldu.
  Basında sayfasının açıklama etiketi ve paylaşım metni ile Ana Sayfa'daki Basında kartı artık haberleri de anıyor
  ("haberler, röportajlar ve söyleşiler"). Milliyet sayfasındaki maddeler olduğu gibi kaldı.
- **CV bilgileri:** Hakkında'daki "Gözen Durmuş’un Hikâyesi" listesine "Klinik deneyim" ve "Süpervizyon ve mesleki eğitim"
  maddeleri eklendi. Süreç'teki "Bilimsel bilgiden yararlanmak" adımına bir cümle, Çalışma Alanları SSS'sindeki eğitim
  geçmişi cevabına stajlar, süpervizyon ve mesleki eğitimler eklendi. Telefon, e-posta ve sağlık bilgisi kullanılmadı.

---

## 2. Şimdi yapılacaklar

- [x] Artık hiçbir yerde kullanılmayan eski paylaşım fotoğraflarını sil:
  ```bash
  git rm assets/gozen-durmus-768.jpg assets/gozen-durmus-home.jpg
  ```
  `gozen-durmus-768.jpg` silinmesi istenmişti. `gozen-durmus-home.jpg` da yeni görsellerle boşa çıktı.
  Not: `gozen-durmus-about-books.jpg` **kalmalı**. Hakkında sayfasındaki JSON-LD (`"image"`) bu dosyayı kullanıyor.
- [x] `Claude outputs/` klasörünü sil (`.gitignore`'da; yayına çıkmıyor).
- [ ] Tüm değişiklikleri commit + push et. ("remove bilgilendirme" commit'i gönderildi; ondan sonraki içerik
  düzenlemeleri henüz commit edilmedi.)
- [ ] Yayından sonra paylaşım önizlemesini kontrol et ve önbelleği yenile:
  https://developers.facebook.com/tools/debug/ ve https://www.linkedin.com/post-inspector/
  (WhatsApp eski önizlemeyi bir süre önbellekte tutabilir.)

---

## 3. Taşıma günü: unalozturk.com → gozendurmus.com

### 3.1 Kod

1. `CNAME` dosyasının içeriğini tek satır olarak `gozendurmus.com` yap.
2. Bütün dosyalarda `https://unalozturk.com/` (**sonunda `/` olan**) → `https://gozendurmus.com/` olarak değiştir.
   Bu değişiklik şunları kapsar: canonical, og:url, og:image, JSON-LD, sitemap.xml ve robots.txt.
   Geliştirici bağlantısı `https://unalozturk.com` sonunda `/` olmadığı için bu değişiklikten etkilenmez.
   ```bash
   grep -rl "https://unalozturk.com/" --include=*.html --include=*.xml --include=*.txt . \
     | xargs sed -i 's#https://unalozturk.com/#https://gozendurmus.com/#g'
   ```
   macOS'ta `sed -i ''` kullan.
3. 9 sayfada `noindex` satırını ve üstündeki `<!-- DEMO: ... -->` yorumunu sil. **404.html'deki `noindex` kalsın.**
4. Artık gereksiz olan `TAŞIMA:` yorumlarını sil:
   - HTML: `<!-- TAŞIMA: ... -->`
   - sitemap.xml: üstteki `<!-- DEMO adresleri ... -->` yorumu
   - robots.txt: `# TAŞIMA:` satırı
5. Kontrol:
   ```bash
   # Yalnızca 10 geliştirici bağlantısı (href="https://unalozturk.com") kalmalı:
   grep -rn "unalozturk.com" --include=*.html --include=*.xml --include=*.txt .
   # noindex yalnızca 404.html'de kalmalı:
   grep -rln 'name="robots"' --include=*.html .
   # TAŞIMA/DEMO yorumu kalmamalı:
   grep -rn "TAŞIMA\|DEMO" --include=*.html --include=*.xml --include=*.txt .
   ```
6. Commit + push.

### 3.2 DNS (alan adının satın alındığı firmanın panelinde)

Kök alan adı (`gozendurmus.com`) için 4 adet **A** kaydı:

```
@   A   185.199.108.153
@   A   185.199.109.153
@   A   185.199.110.153
@   A   185.199.111.153
```

İsteğe bağlı IPv6 için 4 adet **AAAA** kaydı:

```
@   AAAA   2606:50c0:8000::153
@   AAAA   2606:50c0:8001::153
@   AAAA   2606:50c0:8002::153
@   AAAA   2606:50c0:8003::153
```

`www` için bir **CNAME** kaydı (www.gozendurmus.com → gozendurmus.com yönlendirmesi için):

```
www   CNAME   unaldev.github.io
```

Bu adreste çakışan eski A/AAAA/CNAME kayıtları varsa (ör. firmanın park sayfası) silinmeli.
IP adreslerini taşıma günü GitHub'ın resmi sayfasından tekrar kontrol et:
https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

### 3.3 GitHub ayarları

1. Repo → **Settings → Pages → Custom domain**: `gozendurmus.com` yazıp kaydet
   (CNAME dosyası push edildiyse burada otomatik görünür).
2. DNS doğrulanınca **Enforce HTTPS** kutusunu işaretle. Sertifikanın çıkması bir saati bulabilir.
3. Önerilir: Hesap ayarlarından **Settings → Pages → Verified domains** bölümünde `gozendurmus.com`'u doğrula
   (başkasının bu alan adını kendi reposuna bağlamasını önler).

### 3.4 Taşıma sonrası kontroller

- [ ] `https://gozendurmus.com` ve `https://www.gozendurmus.com` açılıyor; www, kök adrese yönleniyor.
- [ ] Rastgele bir adres (`/olmayan-sayfa`) 404 sayfasını düzgün gösteriyor.
- [ ] Sayfa kaynağında `noindex` yok (404 hariç).
- [ ] Paylaşım önizlemesi yeni görselle ve gozendurmus.com adresiyle geliyor.
      Facebook Sharing Debugger ve LinkedIn Post Inspector ile önbelleği yenile.
- [ ] Google Search Console'a `gozendurmus.com` eklendi, `https://gozendurmus.com/sitemap.xml` gönderildi.

### 3.5 unalozturk.com ne olacak?

GitHub Pages bir repoya tek alan adı bağlar. CNAME değişince bu repo artık unalozturk.com'da yayınlanmaz.
Demo sırasında paylaşılmış unalozturk.com linkleri o andan sonra bu siteyi göstermez.
unalozturk.com başka bir repoya (ör. geliştirici sitesine) bağlanacaksa ayrıca ayarlanmalı.

---

## 4. İsteğe bağlı, karar verilmemiş işler

- **Süreç → Konu Başlıkları (tekrar değerlendirilecek):** 4 bağlantı doğru bölümlere gidiyor, ama adları açtıkları
  Çalışma Alanları başlıklarından farklı ("Aile içi iletişim ve sınırlar" → "Aile ve Çift İlişkileri" gibi).
  Beden Algısı ile Yaşam Motivasyonu bu listede yok.

- **BreadcrumbList (yapısal veri):** Alt sayfalara eklenirse Google arama sonuçlarında adres yerine
  "Gözen Durmuş › Basında › Milliyet PembeNar" gibi bir yol gösterebilir.
  Demo `noindex` olduğu için şimdi bir faydası yok. Taşıma sırasında gozendurmus.com adresleriyle eklenmesi önerilir.

---

## 5. Ek: Paylaşım görsellerini yeniden üretmek

Görseller sitenin kendi dosyalarıyla (Corben ve Kumbh Sans fontları, `hero-wash`, `hero-hills`, `paper`, `gold-brush`, `peach-brush`, yaprak görselleri ve logo) 1200×630 HTML olarak tasarlandı.
Ekran görüntüsü JPEG olarak alındı (kalite ~86, 75–112 KB). Metin ya da fotoğraf değişirse aynı ölçüde yeniden üretilmeli.
`og:image:width` / `og:image:height` etiketleri 1200 / 630 varsayıyor.
