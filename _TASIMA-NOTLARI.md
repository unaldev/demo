# Site notları: gozendurmus.com

Son güncelleme: 25 Aralık 2026

> Bu dosya GitHub'da herkese açık. Buraya şifre, telefon, e-posta ya da özel bilgi yazmayın.
> Adı `_` ile başladığı için sitede görünmez. Repoya `.nojekyll` eklenirse görünür hâle gelir, eklemeyin.

| | |
|---|---|
| Adres | https://gozendurmus.com |
| Repo | github.com/unaldev/demo (`main` dalı) |
| Yayın | GitHub Pages, her `git push` sonrası kendiliğinden |
| Alan adı ve DNS | hosting.com.tr |
| Site | Düz HTML + Tailwind CSS v4 + küçük bir JavaScript dosyası |

**Durum:** Kod taşındı, DNS kayıtları girildi. GitHub'ın alan adını doğrulaması ve güvenlik sertifikası bekleniyor.

---

## 1. Yapılacaklar

### Site açılınca (GitHub)

- [ ] Settings > Pages: "DNS check unsuccessful" yazıyorsa **Check again**'e bas. Alan adını silip yeniden ekleme.
- [ ] Aynı sayfada **Enforce HTTPS** kutusunu işaretle.
- [ ] https://gozendurmus.com açılıyor.
- [ ] https://www.gozendurmus.com ana adrese yönleniyor.
- [ ] http:// ile girince https:// adresine geçiyor.
- [ ] Olmayan bir adres (`/deneme`) "Sayfa bulunamadı" sayfasını gösteriyor.
- [ ] Menü, videolar ve bağlantılar telefonda da çalışıyor (varsa iPhone'da Safari ile de bak).

### Siteyi Google'a tanıtma (Search Console)

Google'ın site sahipleri için ücretsiz paneli. Gözen Hanım'ın Google hesabıyla açılması daha doğru.

- [ ] search.google.com/search-console > mülk ekle > **Alan** > `gozendurmus.com` (başına https ya da www koyma).
- [ ] Google'ın verdiği `google-site-verification=...` kodunu kopyala.
- [ ] hosting.com.tr DNS sayfasında **yeni** kayıt ekle: tür `TXT`, ad `@`, değer kopyalanan kod.
      `v=spf1` ile başlayan TXT kaydı e-posta içindir, onu silme ve değiştirme.
- [ ] Google'a dönüp **Doğrula**'ya bas. Olmazsa birkaç saat sonra yeniden dene. Kaydı sonradan da silme.
- [ ] **Site Haritaları** bölümünde `https://gozendurmus.com/sitemap.xml` adresini gönder.
- [ ] **URL denetimi** ile şu sayfalar için dizine ekleme iste: `/`, `/hakkinda/`, `/danismanlik/`.
- [ ] Bir iki hafta sonra Google'da `site:gozendurmus.com` ara, sayfalar çıkıyor mu bak.

### Paylaşım ve profiller

- [ ] Instagram, YouTube ve LinkedIn profillerine `gozendurmus.com` adresini ekle.
- [ ] Bağlantı önizlemesini kontrol et:
      https://developers.facebook.com/tools/debug/ ve https://www.linkedin.com/post-inspector/
      (WhatsApp eski önizlemeyi bir süre saklayabilir.)

### Güvenlik

- [ ] hosting.com.tr'de alan adının otomatik yenilenmesini aç. Süresi dolarsa site kapanır.
- [ ] GitHub hesap ayarları > Pages > Verified domains: `gozendurmus.com` adresini doğrula.
      Başkasının bu alan adını kendi reposuna bağlamasını önler.

### İsteğe bağlı

- [ ] Bing Webmaster Tools'a siteyi ekle (Search Console'dan aktarabiliyor).
- [ ] Çalışma alanlarındaki konular için ayrı yazılar. Google'da konu aramalarında çıkmanın en etkili yolu.
- [ ] Alt sayfalara BreadcrumbList yapısal verisi (Google sonucunda sayfa yolunu gösterebilir).
- [ ] Süreç > Konu Başlıkları listesine Beden Algısı. Şu an listede yok.

---

## 2. DNS

25 Aralık 2026'da kontrol edildi, hepsi doğru:

| Tür | Ad | Değer |
|---|---|---|
| A | `@` | 185.199.108.153 |
| A | `@` | 185.199.109.153 |
| A | `@` | 185.199.110.153 |
| A | `@` | 185.199.111.153 |
| CNAME | `www` | unaldev.github.io |
| MX | `@` | mail.gozendurmus.com (e-posta) |
| TXT | `@` | `v=spf1 ...` (e-posta) |

Ad sunucuları (NS): `p1.hosting.com.tr` ve `p2.hosting.com.tr`. Değiştirmeyin.

`unaldev.github.io` doğru değer: www adresi GitHub'daki hesaba gider, hangi sitenin açılacağını repodaki `CNAME` dosyası belirler.

**Kontrol etmek için:**

```bash
dig +short gozendurmus.com          # dört adet 185.199... adresi çıkmalı
dig +short www.gozendurmus.com      # unaldev.github.io ile başlamalı
dig +short NS gozendurmus.com       # p1 ve p2.hosting.com.tr çıkmalı
```

Tarayıcıdan: https://dns.google/query?name=gozendurmus.com

**Site açılmazsa sırayla bakın:**

1. Yukarıdaki kayıtlar duruyor mu?
2. Repoda `CNAME` dosyası var mı, içinde yalnızca `gozendurmus.com` mu yazıyor?
3. GitHub > Settings > Pages sayfasında hata var mı?
4. Alan adının süresi dolmuş mu?

---

## 3. Siteyi güncelleme

```bash
cd ~/Desktop/demo
git add .
git commit -m "ne değiştiyse kısaca"
git push
```

Değişiklik bir iki dakikada yayına çıkar. Eski hâli görünürse 10 dakika bekleyip Ctrl+Shift+R yapın.

**Stil değişirse** `src/tailwind.css` düzenlenir, `assets/site.css` elle değiştirilmez:

```bash
npm install      # yalnızca ilk seferde
npm run build
```

**Bilgisayarda görmek için:** `python3 -m http.server 8000`, sonra http://localhost:8000

### Yeni sayfa eklerken

- [ ] Başlık: `Sayfa adı | Psikolog Gözen Durmuş`. `<title>` ve `og:title` aynı olmalı.
- [ ] Kendine ait açıklama: `description` ve `og:description` aynı olmalı (en çok ~155 karakter).
- [ ] `canonical` ve `og:url` sayfanın kendi adresi, sonunda `/` ile.
- [ ] Paylaşım görseli bütün sayfalarda aynı: `og:image` satırlarını başka bir sayfadan aynen al.
- [ ] Yazı tipi için dört `preload` satırı ve menü, başka bir sayfadan aynen.
- [ ] Sayfada tek `h1`.
- [ ] Adresi `sitemap.xml` dosyasına ekle.
- [ ] Menüye de eklenecekse 10 sayfanın hepsinde (üst menü, telefon menüsü, alt bilgi) ekle.

### Basında sayfasına video eklerken

- Kapak görseli iki boyutta: `assets/video-ad-1280.webp` (1280×720) ve `assets/video-ad-640.webp`.
- Mevcut bir video kartını kopyalayıp YouTube kimliğini (`href` ve `data-youtube-id`), görseli, kanal adını ve başlığı değiştirin.
- Sıra: Katarsis en başta, sonrası izlenme sayısına göre.

### Alan adı ya da unvan değişirse

- Adres: `canonical`, `og:url`, `og:image`, JSON-LD, `sitemap.xml`, `robots.txt`, `CNAME`.
- Unvan: ana sayfa başlığı, açıklamalar, alt bilgi, Hakkında'daki JSON-LD ve paylaşım görseli.

---

## 4. Düzenli kontrol

**Ayda bir**
- [ ] Search Console'da hata uyarısı var mı?
- [ ] Basında sayfasındaki videolar ve haber bağlantıları açılıyor mu?
- [ ] Instagram, YouTube ve LinkedIn bağlantıları doğru hesaplara gidiyor mu?

**Altı ayda bir**
- [ ] Hakkında'daki eğitim, staj ve süpervizyon bilgileri güncel mi?
- [ ] DNS kayıtları yerinde mi? (Bölüm 2)

**Yılda bir**
- [ ] Alan adı yenilendi mi?

---

## 5. Bilerek böyle

- **İletişim** sayfasında yalnızca sosyal medya bağlantıları var.
- **Süreç** sayfasının başlığı menüdeki adla aynı: "Süreç".
- **Menü** sayfanın başında zeminsiz, kaydırınca sayfanın kendi renginde kapsül oluyor.
- **Yazım:** Düzeltme işareti kullanılmıyor (hikaye, bakış; "â" yok).
- **Alt bilgi:** "Psikoloji Konularına Yaklaşım" kutusu iki sayfada farklı. Ana sayfada Hakkında'ya, Süreç'te Çalışma Alanları'na gidiyor.
- **noindex** yalnızca `404.html` dosyasında, orada kalmalı.
- **Geliştirici bağlantısı** (`https://unalozturk.com`) alan adı değişse de aynı kalır.
- `gozen-durmus-about-books.jpg` sayfada görünmese de silinmemeli, Hakkında'daki JSON-LD kullanıyor.

**Paylaşım görseli:** Bütün sayfalar aynı görseli kullanıyor: `assets/og-hakkinda.jpg` (1200×630 JPEG). Hakkında'daki önlüklü fotoğraf, sitenin yazı tipleri ve suluboya dokuları kullanılarak hazırlandı. İsim, unvan ya da fotoğraf değişirse aynı ölçüde yeniden üretilmeli.

---

## 6. Geçmiş

**Son değişiklikler**
- Çalışma alanlarında Yaşam Motivasyonu kaldırıldı, yerine ayrı bir DEHB bölümü geldi (27 Aralık 2026).
- Logo ve site simgeleri yenilendi.
- Yeni paylaşım görseli. Artık bütün sayfalar aynı görseli kullanıyor, `og-ana-sayfa.jpg` ve `og-genel.jpg` kaldırıldı.

**25 Aralık 2026**
- Alan adı unalozturk.com'dan gozendurmus.com'a taşındı: bütün adresler değişti, `noindex` kaldırıldı.
- Yeni üst menü.
- Çalışma alanlarına depresyon ve anksiyete bozukluğu, çocuk ve ergen ruh sağlığı, DEHB ve travma eklendi. Bütün sayfaların metinleri gözden geçirildi.
- Basında sayfasına Katarsis X-TRA videosu eklendi, videolar sıralandı.
- Sayfa başlıklarına "Psikolog" eklendi.
- Yazı tipleri önceden yükleniyor, sayfa açılırken yazılar kaymıyor.
- Ana sayfanın alt bilgisindeki tekrar eden başlık değiştirildi.

**14 Aralık 2026**
- Yeni paylaşım görselleri ve etiketleri.
- "Bilgilendirme" sayfası kaldırıldı, uyarı metni her sayfanın alt bilgisine taşındı.
- Hakkında sayfasına klinik deneyim, süpervizyon ve mesleki eğitim bilgileri eklendi.
- Kullanılmayan görseller silindi, erişilebilirlik düzeltmeleri yapıldı.
