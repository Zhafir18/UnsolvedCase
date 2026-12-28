export const NAMA_PANGKAT = { 1: 'Detektif Magang', 2: 'Detektif Andal', 3: 'Detektif Legendaris' };
export const BATAS_PETUNJUK = 3;

// Setiap salah jawab dan setiap petunjuk dihitung satu poin. Makin sedikit makin tinggi pangkatnya.
export function hitungPangkat(salah, petunjuk) {
  const poin = salah + petunjuk;
  return { bintang: poin === 0 ? 3 : poin <= 2 ? 2 : 1, salah, petunjuk };
}

export const kataBintang = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
export const catatan = ({ salah, petunjuk }) =>
  `${salah === 0 ? 'Tanpa salah jawab' : `${salah} kali salah jawab`}, ${petunjuk === 0 ? 'tanpa petunjuk' : `${petunjuk} petunjuk`}`;
