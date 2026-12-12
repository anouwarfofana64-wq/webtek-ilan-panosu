const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";   // localStorage anahtarı (ödevde istenen ad)
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let yuklendi = false; 

function listeyiOku() {
  try {
    const veri = JSON.parse(localStorage.getItem(ANAHTAR));
    // Number(...): değerlerin metin ("2") değil sayı (2) olmasını sağlar
    return Array.isArray(veri) ? veri.map(Number) : [];
  } catch {
    return [];
  }
}

// Sayfa açılırken liste bir kez okunur; yenilenince liste korunur
let liste = listeyiOku();

// Listeyi localStorage'a yazar (her değişiklikten sonra çağrılır)
function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${liste.length}`;
}

// Düğmenin yazısını ve görünümünü ilanın listede olup olmadığına göre ayarlar
function dugmeyiGuncelle(dugme, id) {
  const listede = liste.includes(id);
  dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";
  dugme.classList.toggle("listede", listede);
}

function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugmeyiGuncelle(dugme, Number(ilan.id));

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

function ciz(ilanListesi) {
  $("#ilanlar").replaceChildren(...ilanListesi.map(kart));
  if (ilanListesi.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${ilanListesi.length} ilan`);
}

function suz() {
  if (!yuklendi) return;                    // ilanlar henüz gelmediyse bir şey yapma

  const alan = $("#alan").value;            // ise bütün alanlar
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUyuyor = alan === "" || ilan.alan === alan;
    const metin = `${ilan.pozisyon} ${ilan.firma}`.toLocaleLowerCase("tr");
    return alanUyuyor && metin.includes(aranan);
  });

  ciz(sonuc);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");   // tıklanan bir .basvur düğmesi mi?
  if (!dugme) return;

  const id = Number(dugme.closest(".kart").dataset.id);

  if (liste.includes(id)) {
    liste = liste.filter((x) => x !== id);        // listede varsa çıkar
  } else {
    liste = [...liste, id];                       // yoksa ekle
  }

  listeyiKaydet();
  dugmeyiGuncelle(dugme, id);
  sayaciGuncelle();
});

// ---- Başlatma ----
async function baslat() {
  sayaciGuncelle();                               // sayfa açılınca kayıtlı sayıyı göster
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    if (!yanit.ok) {
      throw new Error(`Sunucu yanıtı başarısız (durum kodu: ${yanit.status})`);
    }

    ilanlar = await yanit.json();

    yuklendi = true;
    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();