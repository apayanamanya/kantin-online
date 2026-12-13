// Perhitungan harga di SERVER.
// Server selalu menghitung ulang total supaya harga tidak bisa dicurangi dari browser.
// Aturan lengkap ada di README.md bagian "Aturan Harga".

const { MENU } = require("../data/menu");

const PERSEN_PAJAK = 0.1; // pajak 10%
const BIAYA_LAYANAN = 2000; // biaya layanan per pesanan
const DISKON_MAHASISWA = 0.1; // diskon 10& untuk mahasiswa
const BATAS_DISKON_MAKSIMAL = 10000; // batas maksimakl diskon Rp10,000 per pesanan

function cariMenu(id) {
  return MENU.find((m) => m.id === Number(id));
}

// items: [{ id, jumlah }], mahasiswa: boolean
function hitungRincian(items, mahasiswa = false) {
  let subtotal = 0;
  for (const item of items) {
    const menu = cariMenu(item.id);
    if (!menu) throw new Error(`Menu dengan id ${item.id} tidak ditemukan`);
    subtotal += menu.harga * item.jumlah;
  }

  // Hitung diskon mahasiswa jika applicable 
  let diskon = 0;
  if (mahasiswa) {
    diskon = Math.floor(subtotal * DISKON_MAHASISWA);
    // Batasi maksimal diskon
    if (diskon > BATAS_DISKON_MAKSIMAL) {
      diskon = BATAS_DISKON_MAKSIMAL;
    }
  }

// Hitung pajak setelah diskon (sesuai spesifikasi)
  const pajak = Math.round((subtotal - diskon) * PERSEN_PAJAK);
  const total = (subtotal - diskon) + pajak + BIAYA_LAYANAN;

  return { subtotal, diskon, pajak, biaya_layanan: BIAYA_LAYANAN, total };
}

module.exports = { hitungRincian, cariMenu };
