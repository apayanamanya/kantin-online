// Perhitungan harga di BROWSER, untuk ditampilkan ke pembeli sebelum memesan.
// Aturan lengkap ada di README.md bagian "Aturan Harga".

const PAJAK_PERSEN = 0.1; // pajak 10%
const BIAYA_LAYANAN = 2000; // biaya layanan per pesanan
const DISKON_MAHASISWA = 0.1; // diskon 10% untuk mahasiswa
const BATAS_DISKON_MAKSIMAL = 10000; // batas maksimal diskon Rp10.000 per pesanan

// keranjang: [{ id, nama, harga, jumlah }], mahasiswa: boolean
function hitungRincianBrowser(keranjang, mahasiswa = false) {
  if (keranjang.length === 0) {
    return { subtotal: 0, diskon: 0, pajak: 0, biaya_layanan: 0, total: 0 };
  }

  const subtotal = keranjang.reduce((jml, item) => jml + item.harga * item.jumlah, 0);
  let diskon = 0;
  if (mahasiswa) {
    diskon = Math.floor(subtotal * DISKON_MAHASISWA);
    if (diskon > BATAS_DISKON_MAKSIMAL) {
      diskon = BATAS_DISKON_MAKSIMAL;
    }
  }

  const pajak = Math.round((subtotal - diskon) * PAJAK_PERSEN);
  const total = (subtotal - diskon) + pajak + BIAYA_LAYANAN;

  return { subtotal, diskon, pajak, biaya_layanan: BIAYA_LAYANAN, total };
}

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

function tampilkanKeranjangDenganDiskon(keranjang, mahasiswa = false) {
  const r = hitungRincianBrowser(keranjang, mahasiswa);

  const barisDiskon = document.getElementById('baris-diskon');
  if (barisDiskon) {
    if (mahasiswa && r.diskon > 0) {
      barisDiskon.style.display = '';
      document.getElementById('diskon').textContent = `-${formatRupiah(r.diskon)}`;
    } else {
      barisDiskon.style.display = 'none';
    }
  }

  document.getElementById("subtotal").textContent = formatRupiah(r.subtotal);
  document.getElementById("pajak").textContent = formatRupiah(r.pajak);
  document.getElementById("biaya-layanan").textContent = formatRupiah(r.biaya_layanan);
  document.getElementById("total").textContent = formatRupiah(r.total);
}