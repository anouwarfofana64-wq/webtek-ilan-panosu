const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

// Form gönderilince (doğrulama başarılıysa) çalışır
form.addEventListener("submit", (olay) => {
  // Sayfanın yenilenmesini engeller
  olay.preventDefault();

  // Onay mesajını yazar
  ileti.textContent = "Başvurunuz alındı.";

  // Formdaki bütün alanları temizler
  form.reset();
});