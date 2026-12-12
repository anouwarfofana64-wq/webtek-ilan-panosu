export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);

  if (!yanit.ok) {
    throw new Error(`Sunucu yanıtı başarısız (durum kodu: ${yanit.status})`);
  }
  return await yanit.json();
}