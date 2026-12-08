/**
 * Mengubah bahasa seluruh elemen halaman antara Bahasa Indonesia ('id') dan Inggris ('en').
 * Fungsi ini membaca atribut data-id dan data-en pada setiap elemen HTML.
 *
 * @param {string} lang - Kode bahasa ('id' atau 'en')
 */
function setLang(lang) {
  // Perbarui atribut lang pada tag <html>
  document.documentElement.lang = lang;

  // Cari semua elemen yang memiliki terjemahan data-id dan data-en
  const translatableElements = document.querySelectorAll('[data-id][data-en]');
  translatableElements.forEach((el) => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });

  // Perbarui status tombol aktif pada switcher bahasa
  document.getElementById('btn-id').classList.toggle('active', lang === 'id');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
}

/**
 * Membuka jendela modal (lightbox) untuk memperbesar gambar projek atau sertifikat.
 *
 * @param {string} src - Nama/path file gambar yang akan ditampilkan
 * @param {string} title - Judul yang muncul di bagian atas modal
 */
function openPreview(src, title) {
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalElement = document.getElementById('imageModal');

  // Set sumber gambar dan judul modal
  modalImg.src = src;
  modalTitle.textContent = title;

  // Tampilkan modal menggunakan instance Bootstrap Modal
  const modalInstance = new bootstrap.Modal(modalElement);
  modalInstance.show();
}

/**
 * Menutup menu navbar otomatis setelah tautan diklik pada tampilan mobile/HP.
 */
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navCollapse = document.getElementById('navMenu');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });
});