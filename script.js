// Booking form -> WhatsApp klinik
document.getElementById('booking-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var nama = document.getElementById('f-nama').value.trim();
  var layanan = document.getElementById('f-layanan').value;
  var tanggal = document.getElementById('f-tanggal').value;
  var jam = document.getElementById('f-jam').value;
  var tgl = tanggal
    ? new Date(tanggal + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : '-';
  var pesan = 'Halo Klinik Sobat Gigih, saya ' + nama + ' mau booking ' + layanan +
              ' pada ' + tgl + ' jam ' + jam + '. Mohon konfirmasinya, terima kasih.';
  window.open('https://wa.me/6281818232355?text=' + encodeURIComponent(pesan), '_blank');
});

// Tanggal booking tidak boleh sebelum hari ini
var tglInput = document.getElementById('f-tanggal');
tglInput.min = new Date().toISOString().split('T')[0];
