# Staj ve İş İlanı Panosu

**Ad soyad:** Zaid Anouwar Fofana
<br/>
**Site adresi:** https://anouwarfofana64-wq.github.io/webtek-ilan-panosu
<br/>
**Repo adresi:** https://github.com/anouwarfofana64-wq/webtek-ilan-panosu

ISE-201 Web Teknolojileri dönem ödevi. Yalnızca HTML, CSS ve JavaScript kullandım; sunucu tarafı yok.

## Adımlar

- **Adım 0:** GitHub'da `webtek-ilan-panosu` adında herkese açık bir depo açtım, bilgisayarıma indirdim ve yalnızca bir başlık içeren `index.html` ile GitHub Pages'i açtım.
- **Adım 1:** Sayfanın iskeletini `header` (h1 ve iki bağlantılı `nav`), `main` (iki `section`) ve `footer` ile kurdum. `lang="tr"`, `charset` ve viewport etiketlerini ekledim.
- **Adım 2:** Başvuru formunu yazdım. Her alanın bir `label`'ı var; zorunlu alanlar, e-posta ve URL türleri ve telefon için `pattern` ile tarayıcı doğrulamasını kullandım. `form.js` sayfanın yenilenmesini engelliyor, "Başvurunuz alındı." yazıyor ve formu temizliyor.
- **Adım 3:** `stil.css` dosyasında `--ton` değerini öğrenci numaramdan hesaplayarak 201 yaptım ve ana rengi (`--ana`) ondan ürettim. Sayfa çoğunlukla mavi; vurgu için tamamlayıcı turuncu rengi az miktarda kullandım.
- **Adım 4:** İlan kartlarını `grid-template-columns: repeat(auto-fit, minmax(...))` ile dizdim; telefonda tek sütun, geniş ekranda birden fazla sütun oluyor.
- **Adım 5:** `ilanlar.json` ve `app.js` dosyalarını ekledim, `app.js`'teki iki TAMAMLAYIN boşluğunu doldurdum. `ilanlar.json` dosyasına 9 ve 10 numaralı iki hayali ilan ekledim.
- **Adım 6:** İlanların üstüne alan seçim kutusu (`#alan`) ve arama kutusu (`#arama`) ekledim. İkisi birlikte çalışıyor, büyük/küçük harf fark etmiyor; ilan kalmazsa `#durum` "bos" oluyor.
- **Adım 7:** Her karta "Listeme ekle / Listemden çıkar" düğmesi koydum. Liste `localStorage`'da `basvuracaklarim` anahtarıyla id dizisi olarak saklanıyor ve `#liste-sayisi` listedeki ilan sayısını gösteriyor. Düğmeler için `#ilanlar` üzerinde tek bir dinleyici kullandım.
- **Adım 8:** Veriyi getiren kodu `veri.js` modülüne taşıdım. `app.js` onu `import` ediyor, `index.html`'de betik `type="module"` olarak bağlı.

## Yapay zekâ kullanımı

Bu ödevde yapay zekâ aracı (Claude) kullandım: HTML, CSS ve JavaScript kodlarının taslağını ve açıklamalı yorumları bu araçla hazırladım, adım adım ilerledim. Kodu Live Server'da kendim çalıştırıp denedim.
