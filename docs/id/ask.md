<!-- source: ask.md b55cf8f8e1c6 -->

# Tanya

Tanya menjawab pertanyaan tentang apa pun yang sedang Anda lihat: bacaan Alkitab, kata, hasil pencarian, entri jurnal, atau buku. Jawabannya diambil dari tafsiran, leksikon, dan kamus Anda sendiri, dan sumbernya disebutkan. Jawabannya berangkat dari pemahaman Pentakosta tentang iman Kristen historis, dan pandangan lain digambarkan dengan adil.

- Chat tetap tersimpan di komputer Anda: temukan di bawah **Terbaru** di panel Tanya mana pun. Membuka salah satunya membawa Anda kembali ke tempat chat itu dimulai.
- **Tambahkan ke jurnal**, di bawah jawaban, menyimpannya sebagai entri jurnal baru.
- Setelah setiap jawaban, kotak pertanyaan menyarankan pertanyaan berikutnya dalam warna abu-abu; → atau Tab mengetikkannya. Matikan di Pengaturan › Asisten AI › **Sarankan pertanyaan berikutnya**.
- Tanya juga mengenal panduan ini, jadi Anda dapat menanyakan cara melakukan sesuatu di aplikasi ("bagaimana cara menyembunyikan sorotan saya?").

<!-- github -->
**Isi:** [Claude Code, Codex, Antigravity, atau Copilot](#claude-code-codex-antigravity-or-copilot) · [Jawaban dari pustaka Anda](#answers-from-your-library) · [Apa yang dikirim](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity, atau Copilot

Tanya menjalankan alat AI yang sudah Anda pasang dan masuki di komputer ini, jadi alat itu memakai akun Anda sendiri:

- **Claude Code**: Claude Opus, Sonnet, dan Haiku, masing-masing versi terbaru dari jenisnya (Sonnet baru muncul tanpa perlu memperbarui aplikasi).
- **Codex**: model yang ditawarkan akun Codex Anda.
- **Antigravity**: model yang ditawarkan akun Google Anda, seperti Gemini.
- **GitHub Copilot**: model apa pun yang diizinkan paket Anda.

Pilih model dari menu di panel Tanya mana pun; model itu menjadi bawaan. Pengaturan › Asisten AI menunjukkan alat mana yang ditemukan.

**Jika tidak ada alat yang terpasang, Tanya disembunyikan.** Pasang salah satunya dan masuk<!-- mac --> (jalankan Codex atau Antigravity sekali di Terminal)<!-- /mac -->, lalu buka Pengaturan, dan Tanya akan muncul.

<!-- windows -->
Di Windows, pasang setiap alat di akun Windows tempat Anda memakai aplikasi: sebuah alat dan proses masuknya terikat pada satu akun.

| Alat | Pasang dengan |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` di PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` di PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Lalu masuk: `claude`, `agy`, `codex login`, atau `copilot` (ketik `/login`). Terminal yang dibuka sebelum pemasangan mungkin tidak menemukan alatnya: keluar dari Windows lalu masuk kembali.
<!-- /windows -->

## Jawaban dari pustaka Anda

Untuk pertanyaan tentang suatu bacaan, aplikasi memberikan kepada asisten bahan dari pustaka Anda tentang bacaan itu: tafsiran, bacaan itu dalam setiap Alkitab, entri leksikon, kamus, perbedaan dari KJV, dan buku referensi yang mengutip ayat-ayatnya.

- Asisten memutuskan apa yang dibutuhkannya. Pertanyaan singkat langsung dijawab; "apa perbedaan pendapat para penafsir?" membuatnya membaca dan membandingkan mereka.
- Asisten diminta menyebutkan sumber untuk setiap poin, dan memberi tahu jika pustaka Anda tidak memiliki apa pun.
- **Sertakan jurnal saya** (Pengaturan › Asisten AI, awalnya mati) menambahkan entri Anda tentang bacaan itu.
- Matikan **Cari di pustaka saya** (Pengaturan › Asisten AI) untuk hanya memberikan teks bacaannya.

Buku dan renungan bekerja dengan cara yang sama: asisten dapat mencari di seluruh buku.

## Apa yang dikirim

Pertanyaan pertama dikirim bersama apa yang sedang Anda lihat, seperti bacaan Alkitab atau entri jurnal yang terbuka. Setelah itu, hanya yang dipilih asisten untuk dibaca yang dikirim.

- **Teks berlisensi**: matikan di Pengaturan › Asisten AI, maka tidak ada teks modul berhak cipta yang dikirim. Alkitab berlisensi diganti dengan Alkitab domain publik, dan tafsiran, kamus, serta buku berlisensi tidak disertakan.
- Setiap alat AI hanya diizinkan membaca dan mencari. Tidak satu pun dapat mengubah file.
- Setiap alat menyimpan riwayat pertanyaan Anda sendiri, sama seperti saat Anda memakainya sendiri.
