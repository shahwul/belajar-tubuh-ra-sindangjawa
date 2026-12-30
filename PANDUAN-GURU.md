# Panduan Guru — Belajar Tubuh & Diriku (RA Desa Sindangjawa)

Media belajar interaktif bilingual untuk anak RA Desa Sindangjawa · KKN *Terbang ke Puntang*.

## 1. Cara Membuka di Kelas (100% Offline, Tanpa Login)
1. Salin satu folder **`belajar-tubuh-ra`** ke laptop atau tablet guru (tidak perlu koneksi internet).
2. Klik dua kali **`index.html`** untuk membuka di Google Chrome atau Microsoft Edge.
3. Tekan tombol **`LAYAR PENUH`** di bawah layar agar nyaman dilihat bersama melalui proyektor atau TV kelas.
4. Pilih bahasa di papan tulis kanan: **`ID`** (Indonesia), **`EN`** (Inggris), atau **`ID+EN`** (keduanya).

## 2. Alur Pemakaian Bersama Anak Usia 4–6 Tahun
- **Mode `KENALI` (5–10 menit):** guru/anak bergantian mengetuk tab **`TUBUH`**, **`INDRA`**, **`AMAN`**, **`EMOSI`**, atau **`BERSIH`**. Ajak anak menirukan pengucapan kata dan gerakan (mis. memegang telinga, tersenyum, atau gerakan mencuci tangan).
- **Mode `TEBAK` (5–10 menit):** suara membacakan pertanyaan, anak mengetuk gambar yang sesuai. Setiap jawaban benar menambah **Bintang Ceria**; jika belum tepat, tidak ada nilai merah atau hukuman.
- **Khusus tema `AMAN` ("Tubuhku Milikku"):** sampaikan dengan tenang dan lembut. Tekankan pesan utama: *"Katakan TIDAK, menjauh, dan cerita ke guru atau orang tua."* Yakinkan anak bahwa mereka tidak pernah salah saat bercerita.
- **Aktivitas kertas (`CETAK A4`):** klik **`CETAK A4`** untuk mencetak kartu flashcard bilingual (bergaris potong), lembar mewarnai anggota tubuh, dan lembar menjodohkan hitam-putih hemat tinta.

## 3. Mengganti Suara ke Rekaman MP3 Guru (Opsional)
Secara default, suara dibacakan otomatis oleh browser (Web Speech API `id-ID` / `en-US`). Jika ingin suara guru yang lebih hangat:
1. Rekam suara singkat dalam format `.mp3` lalu simpan di folder **`audio/`** (mis. `audio/mata-id.mp3`, `audio/mata-en.mp3`).
2. Buka `data/tema.js`, lalu isi baris `audioId: "audio/mata-id.mp3"` atau `audioEn: "audio/mata-en.mp3"` pada item terkait.

## 4. Menambah Tema Baru di `data/tema.js`
Buka `data/tema.js`, lalu salin satu blok tema bertipe `"kartu"` ke dalam array `themes`:

```js
{
  id: "buah-lokal",
  tabLabel: "BUAH",
  tipe: "kartu",
  judulId: "Buah di Sekitar Kita",
  judulEn: "Fruits Around Us",
  instruksiGuruId: "Ajak anak menyebut warna dan rasa buah.",
  instruksiGuruEn: "Invite children to name each fruit's color.",
  tebakPrefixId: "Mana gambar",
  tebakPrefixEn: "Which picture is",
  items: [
    { id: "pisang", labelId: "Pisang", labelEn: "Banana", fungsiId: "Buah lembut berwarna kuning.", fungsiEn: "A soft yellow fruit.", audioId: "", audioEn: "" },
    { id: "mangga", labelId: "Mangga", labelEn: "Mango", fungsiId: "Buah manis dari kebun desa.", fungsiEn: "A sweet fruit from the garden.", audioId: "", audioEn: "" }
  ]
}
```

Setelah disimpan dan halaman dimuat ulang, tab baru otomatis muncul di mode `KENALI`, `TEBAK`, dan `CETAK A4`.
