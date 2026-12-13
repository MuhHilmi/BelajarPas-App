# Product Requirements Document (PRD)
# BelajarPas – Kuis Gaya Belajar

| Informasi | Detail |
|---|---|
| Nama produk | BelajarPas |
| Nama lengkap | BelajarPas – Kuis Gaya Belajar |
| Versi dokumen | 1.0 |
| Target pengguna | Siswa SMA dan mahasiswa |
| Platform | Website |
| Bahasa | Indonesia |
| Teknologi | HTML5, CSS3, Vanilla JavaScript |
| Model aplikasi | Frontend-only |
| Status | Perencanaan |

---

## 1. Ringkasan Produk

### 1.1 Latar Belakang

Setiap individu memiliki preferensi dan kebiasaan yang berbeda ketika mempelajari suatu materi. Ada yang lebih mudah memahami informasi melalui gambar, mendengarkan penjelasan, maupun melakukan praktik secara langsung.

BelajarPas hadir sebagai aplikasi kuis interaktif yang membantu pengguna mengenali kecenderungan preferensi belajar melalui delapan pertanyaan sederhana.

### 1.2 Tujuan Produk

1. Membantu siswa SMA dan mahasiswa mengenali kecenderungan preferensi belajar.
2. Memberikan pengalaman kuis yang sederhana, interaktif, dan menyenangkan.
3. Menyajikan hasil kuis yang mudah dipahami.
4. Memberikan tips belajar yang relevan berdasarkan hasil kuis.

### 1.3 Solusi yang Ditawarkan

Pengguna menjawab delapan pertanyaan pilihan ganda. Setiap jawaban merepresentasikan salah satu dari tiga kategori:

- **Visual:** cenderung menyukai informasi berbentuk gambar, diagram, warna, dan teks visual.
- **Auditori:** cenderung menyukai penjelasan lisan, diskusi, dan informasi yang didengarkan.
- **Kinestetik:** cenderung menyukai aktivitas praktik, simulasi, dan pengalaman langsung.

Setelah menjawab seluruh pertanyaan, pengguna mengisi nama dan email sebelum hasil ditampilkan.

> **Catatan:** Kategori tersebut digunakan sebagai gambaran preferensi belajar untuk refleksi pribadi, bukan diagnosis ilmiah atau penilaian kemampuan akademik. Pengguna dapat memiliki kombinasi preferensi.

---

## 2. Target Pengguna

### 2.1 Pengguna Utama

| Target | Karakteristik dan kebutuhan |
|---|---|
| Siswa SMA | Berusia sekitar 15–18 tahun, terbiasa menggunakan smartphone, ingin mengenali cara belajar yang nyaman, dan menyukai pengalaman yang sederhana. |
| Mahasiswa | Berusia sekitar 18–24 tahun, menggunakan laptop maupun smartphone, membutuhkan informasi praktis yang dapat diterapkan dalam aktivitas akademik. |

### 2.2 User Persona

**Persona A – Siswa SMA**

- Berusia 15–18 tahun.
- Terbiasa menggunakan smartphone.
- Menginginkan kuis yang cepat dan tidak membingungkan.
- Menyukai tampilan visual yang menarik.

**Persona B – Mahasiswa**

- Berusia 18–24 tahun.
- Menggunakan laptop maupun smartphone.
- Membutuhkan informasi yang praktis.
- Menginginkan hasil dan tips yang bisa diterapkan.

---

## 3. Ruang Lingkup Produk

### 3.1 Fitur Utama (In Scope)

| Fitur | Deskripsi | Prioritas |
|---|---|---|
| Landing Page | Halaman pengenalan aplikasi | Tinggi |
| Mulai Kuis | Memulai sesi kuis | Tinggi |
| Kuis Interaktif | Menjawab delapan pertanyaan | Tinggi |
| Navigasi Kuis | Berpindah antarpertanyaan | Tinggi |
| Progress Indicator | Menampilkan progres pengerjaan | Tinggi |
| Form Identitas | Memasukkan nama dan email | Tinggi |
| Penilaian | Menghitung kategori berdasarkan jawaban | Tinggi |
| Hasil Kuis | Menampilkan gaya belajar pengguna | Tinggi |
| Tips Belajar | Memberikan tips berdasarkan hasil | Tinggi |
| Ulangi Kuis | Memulai kuis dari awal | Sedang |
| Responsive Design | Mendukung desktop, tablet, dan mobile | Tinggi |

### 3.2 Di Luar Ruang Lingkup (Out of Scope)

Fitur berikut tidak termasuk dalam versi pertama:

- Registrasi dan login pengguna.
- Database dan penyimpanan data pengguna.
- Backend dan REST API.
- Dashboard administrator.
- Riwayat hasil kuis.
- Pengiriman hasil melalui email.
- Integrasi media sosial.
- Sertifikat hasil kuis.

---

## 4. User Flow

Alur utama aplikasi:

1. Pengguna membuka **Landing Page**.
2. Pengguna membaca pengenalan aplikasi.
3. Pengguna menekan tombol **Mulai Kuis**.
4. Pengguna menjawab delapan pertanyaan.
5. Pengguna mengisi nama dan email pada halaman identitas.
6. Aplikasi memvalidasi input.
7. Aplikasi menghitung skor setiap kategori.
8. Aplikasi menampilkan hasil dan tips belajar.
9. Pengguna dapat memilih untuk mengulangi kuis.

---

## 5. Functional Requirements

### FR-01: Landing Page

Aplikasi harus menyediakan halaman utama yang berisi:

- Logo atau nama BelajarPas.
- Judul dan deskripsi aplikasi.
- Penjelasan singkat manfaat kuis.
- Informasi tiga kategori preferensi belajar.
- Tombol **Mulai Kuis**.

**Acceptance Criteria:**

- Pengguna dapat membuka landing page.
- Tombol mulai kuis mengarahkan pengguna ke pertanyaan pertama.
- Tampilan dapat menyesuaikan ukuran layar.

### FR-02: Kuis Interaktif

Aplikasi menyediakan delapan pertanyaan pilihan ganda.

Ketentuan:

- Setiap pertanyaan memiliki tiga pilihan jawaban.
- Setiap pilihan mewakili satu kategori: Visual, Auditori, atau Kinestetik.
- Pengguna hanya dapat memilih satu jawaban untuk setiap pertanyaan.
- Pengguna tidak dapat melanjutkan tanpa memilih jawaban.
- Pengguna dapat kembali ke pertanyaan sebelumnya.
- Jawaban sebelumnya tetap tersimpan selama sesi kuis berlangsung.

**Acceptance Criteria:**

- Total pertanyaan selalu delapan.
- Progress indicator berubah sesuai posisi pertanyaan.
- Jawaban yang telah dipilih tetap tampil ketika pengguna kembali.
- Tombol selanjutnya tidak dapat melanjutkan jika belum ada jawaban.

### FR-03: Bank Pertanyaan

Rancangan awal delapan pertanyaan:

| No. | Pertanyaan |
|---:|---|
| 1 | Ketika mempelajari materi baru, cara apa yang paling kamu sukai? |
| 2 | Saat mengingat informasi, hal apa yang paling membantumu? |
| 3 | Ketika guru menjelaskan materi, kamu lebih suka bagaimana? |
| 4 | Bagaimana cara favoritmu memahami instruksi? |
| 5 | Saat belajar untuk ujian, aktivitas apa yang paling sering kamu lakukan? |
| 6 | Ketika mempelajari sesuatu yang sulit, apa yang biasanya kamu lakukan? |
| 7 | Aktivitas belajar seperti apa yang paling menarik bagimu? |
| 8 | Jika harus mempelajari keterampilan baru, bagaimana kamu memulainya? |

Setiap pertanyaan memiliki tiga pilihan jawaban:

- A: jawaban yang mewakili Visual.
- B: jawaban yang mewakili Auditori.
- C: jawaban yang mewakili Kinestetik.

Isi jawaban final perlu disusun dengan memastikan setiap pilihan memiliki konteks yang setara, jelas, dan tidak mengarahkan pengguna ke jawaban tertentu.

### FR-04: Form Identitas

Sebelum hasil ditampilkan, pengguna harus mengisi:

| Field | Ketentuan |
|---|---|
| Nama | Wajib diisi |
| Email | Wajib diisi dan harus memiliki format email yang valid |

**Acceptance Criteria:**

- Form hanya muncul setelah delapan pertanyaan selesai.
- Nama tidak boleh kosong.
- Email harus memenuhi validasi format.
- Pesan kesalahan ditampilkan jika input tidak valid.
- Data hanya digunakan sementara selama sesi aplikasi.

**Privasi:** Nama dan email digunakan untuk personalisasi hasil. Data tidak dikirim ke server dan tidak disimpan secara permanen.

### FR-05: Sistem Penilaian

Setiap jawaban memberikan satu poin kepada kategori yang sesuai.

| Kategori | Bobot |
|---|---:|
| Visual | 1 poin per jawaban Visual |
| Auditori | 1 poin per jawaban Auditori |
| Kinestetik | 1 poin per jawaban Kinestetik |

Total skor maksimal adalah delapan poin.

**Contoh perhitungan:**

| Kategori | Skor |
|---|---:|
| Visual | 4 |
| Auditori | 3 |
| Kinestetik | 1 |

Hasil pengguna adalah Visual karena memiliki skor tertinggi.

**Aturan jika skor seri:**

Apabila dua atau tiga kategori memiliki skor tertinggi yang sama, aplikasi menampilkan hasil sebagai preferensi kombinasi.

Contoh:

- Visual: 4
- Auditori: 4
- Kinestetik: 0

Hasil: **Visual–Auditori**.

Dengan aturan ini, aplikasi tidak memilih kategori secara acak ketika terdapat skor seri.

### FR-06: Halaman Hasil

Halaman hasil harus menampilkan:

- Nama pengguna.
- Kategori preferensi belajar.
- Deskripsi singkat kategori.
- Visualisasi skor setiap kategori.
- Tips belajar sesuai hasil.
- Tombol **Ulangi Kuis**.

**Contoh konten hasil – Visual:**

> Halo, Andi! Kamu cenderung lebih nyaman memahami informasi melalui gambar, warna, diagram, dan catatan visual.

Tips belajar:

- Gunakan mind map untuk merangkum materi.
- Tandai informasi penting menggunakan warna.
- Gunakan diagram atau ilustrasi untuk memahami konsep.

Tips untuk kategori Auditori dan Kinestetik harus disediakan dengan pendekatan yang sesuai. Untuk hasil kombinasi, tampilkan tips dari kategori-kategori yang memperoleh skor tertinggi.

### FR-07: Ulangi Kuis

Aplikasi menyediakan tombol untuk mengulang kuis.

Ketika tombol diklik:

- Jawaban sebelumnya dihapus dari state aplikasi.
- Skor diatur kembali menjadi nol.
- Form identitas dikosongkan.
- Pengguna diarahkan ke awal kuis atau landing page.

---

## 6. Non-Functional Requirements

| Kode | Kebutuhan | Deskripsi |
|---|---|---|
| NFR-01 | Responsive | Mendukung smartphone, tablet, dan desktop. |
| NFR-02 | Performance | Halaman dapat dimuat dengan cepat dan interaksi terasa responsif. |
| NFR-03 | Usability | Navigasi sederhana dan mudah dipahami. |
| NFR-04 | Compatibility | Mendukung browser modern. |
| NFR-05 | Accessibility | Kontras warna dan ukuran teks nyaman dibaca; kontrol dapat digunakan dengan keyboard. |
| NFR-06 | Maintainability | Struktur kode rapi dan mudah dikembangkan. |
| NFR-07 | Privacy | Tidak menyimpan atau mengirim data pribadi ke server. |

---

## 7. Rancangan UI/UX

### 7.1 Konsep Desain

**Modern Edutech**

Aplikasi menggunakan desain modern, ramah pelajar, bersih, dan interaktif.

### 7.2 Palet Warna

| Token | Warna | Hex |
|---|---|---|
| Primary | Biru | `#2563EB` |
| Primary Dark | Biru gelap | `#1D4ED8` |
| Secondary | Ungu | `#7C3AED` |
| Accent | Kuning | `#FBBF24` |
| Background | Abu-abu sangat muda | `#F8FAFC` |
| Surface | Putih | `#FFFFFF` |
| Text Primary | Slate gelap | `#1E293B` |
| Text Secondary | Slate | `#64748B` |
| Border | Abu-abu | `#E2E8F0` |

### 7.3 Tipografi

- Font utama: **Plus Jakarta Sans**.
- Gunakan hierarki ukuran dan ketebalan yang konsisten.
- Pastikan teks pertanyaan dan pilihan jawaban mudah dibaca pada layar kecil.

### 7.4 Komponen UI

- Card dengan sudut membulat.
- Tombol utama berwarna biru.
- Progress bar.
- Pilihan jawaban berbentuk card interaktif.
- Animasi transisi sederhana.
- Ikon atau ilustrasi untuk setiap kategori.
- Pesan validasi form yang jelas.

### 7.5 Daftar Halaman

| Halaman | Fungsi |
|---|---|
| Landing Page | Pengenalan aplikasi |
| Quiz Page | Menampilkan pertanyaan |
| Identity Page | Form nama dan email |
| Result Page | Menampilkan hasil dan tips |

---

## 8. Teknologi dan Arsitektur

### 8.1 Teknologi

| Teknologi | Penggunaan |
|---|---|
| HTML5 | Struktur halaman |
| CSS3 | Styling dan responsive design |
| Vanilla JavaScript | Interaksi, state, validasi, dan logika penilaian |
| Google Fonts | Tipografi |

Tidak menggunakan framework JavaScript maupun CSS.

### 8.2 Struktur Folder

```text
belajarpas/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    └── icons/
```

### 8.3 Pengelolaan State

JavaScript mengelola data sementara menggunakan objek dan array.

Contoh struktur state:

```javascript
const quizState = {
    currentQuestion: 0,
    answers: [],
    user: {
        name: "",
        email: ""
    },
    scores: {
        visual: 0,
        auditory: 0,
        kinesthetic: 0
    }
};
```

Data hanya hidup selama sesi aplikasi berlangsung. Data tidak disimpan ke database, `localStorage`, atau `sessionStorage`.

---

## 9. Aturan Bisnis

1. Kuis selalu terdiri dari delapan pertanyaan.
2. Setiap pertanyaan hanya menerima satu jawaban.
3. Pengguna harus menjawab seluruh pertanyaan sebelum melanjutkan ke form identitas.
4. Pengguna harus mengisi nama dan email yang valid sebelum melihat hasil.
5. Setiap jawaban memiliki bobot satu poin.
6. Kategori dengan skor tertinggi menjadi hasil utama.
7. Jika terdapat skor tertinggi yang sama, tampilkan hasil kombinasi.
8. Pengguna dapat mengulang kuis kapan saja.
9. Semua data pengguna hanya bersifat sementara.
10. Hasil kuis merupakan gambaran preferensi belajar, bukan diagnosis atau penilaian kemampuan akademik.

---

## 10. Acceptance Criteria Keseluruhan

Aplikasi dinyatakan memenuhi kebutuhan versi pertama apabila:

- [ ] Landing page tampil dengan baik.
- [ ] Tombol mulai kuis berfungsi.
- [ ] Delapan pertanyaan dapat dijawab.
- [ ] Navigasi berikutnya dan sebelumnya berjalan.
- [ ] Progress bar berjalan sesuai pertanyaan.
- [ ] Jawaban tetap tersimpan selama sesi kuis.
- [ ] Validasi nama dan email berjalan.
- [ ] Sistem penilaian menghitung skor dengan benar.
- [ ] Hasil kategori dan kombinasi ditampilkan dengan benar.
- [ ] Tips belajar sesuai kategori.
- [ ] Tombol ulangi kuis berfungsi.
- [ ] Website responsif pada desktop, tablet, dan mobile.
- [ ] Tidak ada penyimpanan data permanen maupun request ke backend.

---

## 11. Development Roadmap

| Tahap | Pekerjaan | Status |
|---|---|---|
| 1 | Setup project | Sudah dimulai |
| 2 | Landing page | Belum dimulai |
| 3 | Sistem kuis | Belum dimulai |
| 4 | Form identitas | Belum dimulai |
| 5 | Sistem penilaian dan hasil | Belum dimulai |
| 6 | Responsive dan testing | Belum dimulai |

### Tahap 1 – Setup Project

- Membuat struktur folder.
- Menyiapkan file HTML, CSS, dan JavaScript.
- Menghubungkan stylesheet dan script.
- Menjalankan project menggunakan Live Server.

### Tahap 2 – Landing Page

- Membuat navigasi dan hero section.
- Menampilkan pengenalan BelajarPas.
- Menampilkan tiga kategori preferensi belajar.
- Membuat tombol mulai kuis.

### Tahap 3 – Sistem Kuis

- Menyiapkan bank delapan pertanyaan.
- Membuat tampilan pertanyaan dan pilihan jawaban.
- Membuat navigasi berikutnya dan sebelumnya.
- Membuat progress indicator.
- Menyimpan jawaban sementara.

### Tahap 4 – Form Identitas

- Membuat form nama dan email.
- Menambahkan validasi input.
- Menampilkan pesan kesalahan.

### Tahap 5 – Penilaian dan Hasil

- Menghitung skor tiga kategori.
- Menangani hasil seri.
- Menampilkan kategori dan deskripsi.
- Menampilkan tips belajar.
- Membuat tombol ulangi kuis.

### Tahap 6 – Responsive dan Testing

- Menyesuaikan layout untuk berbagai ukuran layar.
- Menguji seluruh alur pengguna.
- Menguji validasi dan perhitungan skor.
- Memperbaiki bug dan menyempurnakan UI.

---

## 12. Risiko dan Catatan Pengembangan

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Pertanyaan kurang jelas | Pengguna salah memahami pilihan | Gunakan kalimat sederhana dan uji coba pertanyaan. |
| Pilihan jawaban bias | Hasil kurang mencerminkan preferensi pengguna | Buat pilihan dengan konteks dan panjang yang seimbang. |
| Skor seri | Hasil tidak dapat ditentukan dengan satu kategori | Gunakan hasil kombinasi. |
| Data identitas disalahartikan | Pengguna mengira data dikirim atau disimpan | Berikan keterangan privasi yang jelas. |
| Tampilan tidak responsif | Pengalaman mobile kurang baik | Uji pada beberapa ukuran layar. |
| Hasil dianggap sebagai diagnosis | Pengguna salah menafsirkan hasil | Jelaskan bahwa hasil hanya refleksi preferensi, bukan diagnosis ilmiah. |

---

## 13. Kesimpulan

BelajarPas versi 1.0 merupakan aplikasi kuis edukasi berbasis website yang berfokus pada pengalaman pengguna yang sederhana, interaktif, dan responsif.

Prioritas pengembangan adalah menyelesaikan alur utama dari landing page, kuis, identitas pengguna, hingga hasil penilaian sebelum menambahkan penyempurnaan visual.

Dokumen PRD ini menjadi acuan kebutuhan produk selama proses pengembangan. Perubahan ruang lingkup, aturan penilaian, maupun fitur perlu diperbarui pada dokumen ini agar implementasi tetap konsisten.
