# Langkah demi langkah

Kerjakan berurutan. Tiap langkah ada tanda berhasilnya.

| Langkah | Hasilnya |
|---|---|
| [1. Ambil programnya](#1-ambil-programnya) | kodenya ada di laptop |
| [2. Buat bot](#2-buat-bot) | alatnya punya kotak surat |
| [3. Buat proyek servernya](#3-buat-proyek-servernya) | kodenya ada di Google |
| [4. Simpan kunci dan token](#4-simpan-kunci-dan-token) | rahasianya di server |
| [5. Cari nomor kalian](#5-cari-nomor-kalian) | cuma kalian yang dituruti |
| [6. Buat kartu](#6-buat-kartu) | alatnya punya kartu |
| [7. Terbitkan servernya](#7-terbitkan-servernya) | server punya alamat |
| [8. Isi secrets.h dan upload](#8-isi-secretsh-dan-upload) | alat tahu ke mana bertanya |
| [9. Coba](#9-coba) | **klik! kipasnya menjawab** |
| [10. Jadi orang iseng](#10-jadi-orang-iseng) | terbukti orang lain diabaikan |

## 1. Ambil programnya

1. Di VS Code, tekan `Ctrl+Shift+P`, ketik `Git: Clone`, lalu tekan Enter.
2. Tempel alamat ini, lalu tekan Enter: `https://github.com/hendrieepis/esp32-kipas-dari-kampus.git`
3. Pilih folder tempat menyimpannya, lalu klik **Open**.

**Berhasil kalau** di sisi kiri terlihat folder `include`, `server`, dan `src`.

## 2. Buat bot

Bot itu akun Telegram khusus untuk alat. Membuatnya cukup dengan mengobrol.

1. Di Telegram, cari **BotFather** yang bercentang biru, lalu kirim `/newbot`.
2. Kirim nama botnya, bebas. Misalnya `Kipas Kampus`.
3. Kirim username-nya. Harus berakhiran `bot`, dan cuma boleh huruf, angka, dan garis bawah. Misalnya `nama_kalian_bot`.
4. BotFather membalas dengan token, bentuknya seperti ini:

        Done! Congratulations on your new bot.
        Use this token to access the HTTP API:
        1234567890:HURUF-DAN-ANGKA-PANJANG

5. Buka bot kalian lewat link `t.me/...` di balasan itu, lalu tekan **Start**.

**Berhasil kalau** obrolan dengan bot kalian terbuka. Botnya belum menjawab, dan itu wajar.

**Ditolak "Sorry, this username is invalid"?** Biasanya karena tanda hubung. `nama-kalian-bot` ditolak, `nama_kalian_bot` boleh.

**Tokennya rahasia.** Yang memegangnya bisa membaca pesan dan membalas atas nama bot kalian. Telanjur tersebar? Kirim `/revoke` ke BotFather, lalu pakai token yang baru.

## 3. Buat proyek servernya

1. Buka [script.google.com](https://script.google.com/), lalu klik **New project**.

    ![Tombol New project](gambar/01-proyek-baru.png)

2. Klik "Untitled project" dan beri nama, misalnya `esp32-ai-telegram`.
3. Hapus semua isi `Code.gs` sampai kosong.

    ![Code.gs yang sudah dikosongkan](gambar/02-kosongkan.png)

4. Tempel semua isi `server/Kode.gs`, lalu tekan `Ctrl+S`.

**Berhasil kalau** tulisan "Unsaved changes" hilang.

## 4. Simpan kunci dan token

1. Klik **Project Settings**, ikon gerigi di sisi kiri.

    ![Menu Project Settings](gambar/03-project-settings.png)

2. Gulir ke paling bawah, sampai **Script Properties**, lalu klik **Add script property**.
3. Isi dua baris. Nama di kolom **Property** harus persis, dan **Value** tanpa tanda kutip:

    | Property | Value |
    |---|---|
    | `DEEPSEEK_API_KEY` | kunci DeepSeek |
    | `TOKEN_BOT` | token dari BotFather |

    ![Mengisi DEEPSEEK_API_KEY dan TOKEN_BOT, isinya ditutup](gambar/04-rahasia.png)

4. Klik **Save script properties** (5).

**Kenapa tidak ditulis di kode?** Kode sering disalin, dibagikan, atau masuk screenshot. Kalau terpisah, rahasianya tidak ikut.

## 5. Cari nomor kalian

Siapa saja bisa mengirim pesan ke bot kalian. Jadi server perlu tahu nomor Telegram kalian, supaya yang lain diabaikan.

1. Klik ikon `< >` untuk kembali ke kode (1). Buka pilihan fungsi di sebelah **Debug**, lalu pilih **lihatPengirim** (2).

    ![Memilih lihatPengirim](gambar/05-lihat-pengirim.png)

2. Klik **Run**.

    ![Tombol Run](gambar/06-run.png)

3. Google meminta izin, jadi klik **Review permissions**, lalu pilih akun kalian.

    ![Tombol Review permissions](gambar/07-review.png)

4. Muncul "Google hasn't verified this app"? Pastikan email yang tertulis email kalian sendiri. Klik **Advanced**, lalu **Go to esp32-ai-telegram (unsafe)**.

    ![Peringatan aplikasi belum diverifikasi, emailnya ditutup](gambar/08-belum-diverifikasi.png)

    **Kenapa muncul?** Karena program ini belum didaftarkan ke Google. Aman, karena yang membuat kalian sendiri. Kalau emailnya milik orang lain, jangan dilanjutkan.

5. Izin yang diminta cuma **Connect to an external service**, yaitu untuk menghubungi Telegram dan DeepSeek. Klik **Continue**.

    ![Izin Connect to an external service](gambar/09-izin.png)

6. Sekarang kirim `halo` ke bot kalian. Fungsinya menunggu 20 detik. Terlewat? Klik **Run** lagi, lalu kirim lagi.
7. Nomor kalian muncul di **Execution log**, setelah nama kalian. Salin angkanya.

    ![Nomor pengirim di Execution log, ditutup](gambar/10-nomor.png)

    Di log kalian ada dua baris tambahan di atasnya: nama bot, dan tulisan "Menunggu". Pastikan nama botnya benar.

8. Kembali ke **Project Settings**, tambahkan satu baris lagi: `ID_PEMILIK`, isinya angka tadi. Klik **Save script properties**.

    ![Script Properties dengan ID_PEMILIK](gambar/11-id-pemilik.png)

**Berhasil kalau** di Script Properties sekarang ada tiga baris.

**Muncul `telegram 401`?** Tokennya salah salin. Ambil lagi dari BotFather, lalu perbaiki `TOKEN_BOT`.

## 6. Buat kartu

1. Kembali ke kode, pilih fungsi **buatKartu**, lalu klik **Run**.
2. Salin kode panjang setelah `Kartu untuk kamar-adit:`.

    ![Kartu di Execution log, nomornya ditutup](gambar/12-kartu.png)

**Berhasil kalau** kartunya muncul di **Execution log**.

Kartunya telanjur masuk screenshot? Jalankan `buatKartu` sekali lagi. Yang lama langsung tidak berlaku.

## 7. Terbitkan servernya

1. Klik **Deploy**, lalu **New deployment**.

    ![Menu New deployment](gambar/13-new-deployment.png)

2. Klik gerigi di sebelah **Select type** (1), pilih **Web app** (2).
3. **Execute as** diisi **Me** (3), dan **Who has access** diisi **Anyone** (4). Lalu klik **Deploy** (5).

    ![Pengaturan deployment, emailnya ditutup](gambar/14-deploy.png)

4. Salin **Web app URL** yang berakhiran `/exec`, lalu klik **Done**.

    ![Web app URL, alamatnya ditutup](gambar/15-alamat.png)

**Berhasil kalau** kalian punya alamat yang diawali `https://script.google.com/macros/s/`.

**Kenapa Anyone?** ESP32 tidak bisa login Google. Jadi siapa saja boleh mengetuk, tapi yang tidak punya kartu tidak dibukakan.

**Mau membagikan screenshot?** Tutup juga **Deployment ID**, bukan cuma URL-nya. Isinya sama dengan alamat server kalian.

## 8. Isi secrets.h dan upload

1. Di folder `include`, salin `secrets.example.h` menjadi `secrets.h`.
2. Isi kelimanya, tanda kutipnya jangan dihapus:

        #define WIFI_NAMA "Wi-Fi rumah"
        #define WIFI_SANDI "password-nya"
        #define SERVER_URL "https://script.google.com/macros/s/.../exec"
        #define NAMA_ALAT "kamar-adit"
        #define KARTU "kode panjang dari langkah 6"

3. Simpan, sambungkan papannya, lalu **Upload** dari PlatformIO dan buka **Monitor**.

**Berhasil kalau** di monitor muncul `Wi-Fi tersambung. Kirim pesan ke bot kalian.`

`NAMA_ALAT` di sini harus sama dengan yang di `Kode.gs`. Token bot dan nomor Telegram kalian **tidak** diisi di sini.

## 9. Coba

Kirim ke bot kalian, satu per satu:

![Obrolan dengan bot: bertanya, menyalakan, mematikan, dan pertanyaan di luar kipas](gambar/16-hasil.png)

**Berhasil kalau** relay berbunyi klik, dan jawabannya sesuai dengan keadaan kipas.

Coba juga dua ini:

- **Tekan tombol BOOT.** Relay langsung bergerak, padahal alatnya sedang menunggu pesan.
- **Tanya lagi setelah menekan tombol.** Jawabannya ikut berubah, karena alat melihat relay-nya sendiri.

## 10. Jadi orang iseng

Minta teman mencari username bot kalian, lalu mengirim `nyalain delapan jam!`

**Berhasil kalau** teman kalian tidak dapat jawaban, dan relay-nya diam.

Sekarang cari rahasia di dalam firmware. Di Linux atau macOS, buka terminal di folder proyek:

```bash
strings .pio/build/c6/firmware.bin | grep -E "sk-|api.telegram"
```

**Berhasil kalau** tidak ada yang muncul. Alatnya memang tidak pernah berhubungan langsung dengan Telegram atau DeepSeek.

Anggap alatnya hilang. Di Apps Script, pilih **cabutKartu**, lalu **Run**. Kirim pesan lagi: tidak ada jawaban, dan di monitor muncul `{"galat":"kartu"}`.

Mau dipakai lagi? Jalankan `buatKartu`, isi kartu barunya di `secrets.h`, lalu upload.

[Lihat cara kerjanya](cara-kerja.md){ .tombol }
