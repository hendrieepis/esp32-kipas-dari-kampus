# Kipas dari kampus: ESP32-C6 + Telegram + AI

![Kipas lupa dimatikan, tanya lewat Telegram](docs/gambar/kipas-dari-kampus.png)

Tanya dan perintah kipas di rumah lewat Telegram, dengan kalimat bebas. Alatnya yang menjemput pesan, jadi tidak ada pintu yang dibuka ke internet, dan cuma pemiliknya yang dituruti. Token bot dan kunci DeepSeek tinggal di Google Apps Script, sedangkan ESP32-C6 cuma membawa kartu.

**Tutorial lengkap: https://hendrieepis.github.io/esp32-kipas-dari-kampus/**

![Blok diagram cara kerja](docs/gambar/alur.svg)

## Cara singkat

1. Di Telegram, kirim `/newbot` ke BotFather, lalu simpan tokennya.
2. Buat proyek di script.google.com, tempel `server/Kode.gs`. Di Script Properties, isi `DEEPSEEK_API_KEY` dan `TOKEN_BOT`.
3. Jalankan `lihatPengirim`, kirim satu pesan ke bot kalian, lalu simpan nomornya sebagai `ID_PEMILIK`.
4. Jalankan `buatKartu`, lalu Deploy sebagai Web app (Execute as: Me, Who has access: Anyone).
5. Salin `include/secrets.example.h` menjadi `include/secrets.h`, isi Wi-Fi, alamat server, dan kartunya.
6. Jalankan `pio run -t upload`, lalu kirim `kipasku masih nyala nggak ya?` ke bot.

Baru pertama kali? Ikuti [langkah demi langkah](https://hendrieepis.github.io/esp32-kipas-dari-kampus/langkah/).

**Jangan dipakai untuk kompor, pemanas, atau kunci pintu.** AI bisa salah, dan kalian tidak ada di rumah untuk melihatnya.

Video: [episode 3 seri ESP32 + AI](https://youtu.be/5n7jsCk0L3Q). Lanjutan dari [esp32-kunci-di-server](https://github.com/hendrieepis/esp32-kunci-di-server). Lisensi: [MIT](LICENSE).
