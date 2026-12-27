# Belajar Tubuh & Diriku — Platform Edukasi Anak RA Desa Sindangjawa

Proker **SY-4** (kolaborasi **UL-5** & **UL-2**) · KKN *Terbang ke Puntang* · Desa Sindangjawa, Kec. Dukupuntang, Kab. Cirebon.

Aplikasi web belajar interaktif **modular ringan** (HTML + CSS + Vanilla JS, tanpa build step, tanpa login/database, **100% offline-ready**) untuk mengenalkan **Anggota Tubuh** (interaktif ketuk gambar), **Panca Indra**, **Sentuhan Aman ("Tubuhku Milikku")**, dan **Emosi Dasar** dalam Bahasa **Indonesia & Inggris (`ID` | `EN` | `ID+EN`)**.

## Berkas Utama
- [`index.html`](index.html) — Aplikasi utama "Jendela Kios Belajar" (4 tema, mode `KENALI` & `TEBAK`, toggle bahasa, bintang ceria, layar penuh proyektor).
- [`data/tema.js`](data/tema.js) — Satu-satunya file materi; tambah 1 blok objek untuk menambah tema baru secara otomatis.
- [`assets/svg-art.js`](assets/svg-art.js) — Ilustrasi vektor SVG lokal (karakter anak sopan 10 titik ketuk + 25 ilustrasi kartu + versi garis hitam-putih cetak).
- [`cetak-a4.html`](cetak-a4.html) — Generator otomatis kartu **Flashcard Bilingual A4**, **Lembar Mewarnai Anggota Tubuh**, dan **Lembar Menjodohkan Panca Indra & Emosi**.
- [`logic.js`](logic.js) & [`tests/logic.test.js`](tests/logic.test.js) — Logika murni & unit test Node.js.
- [`PANDUAN-GURU.md`](PANDUAN-GURU.md) — Panduan 1 halaman pemakaian offline, rekaman MP3 guru (`audio/`), dan cara menambah tema.
- [`tokens.css`](tokens.css) — Token desain 3 lapis (`primitive -> semantic -> component`) + kredit `unslop` (CC BY 4.0).
