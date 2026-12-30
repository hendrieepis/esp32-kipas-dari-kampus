# Kipas dari kampus: ESP32-C6 + Telegram + AI

Tanya dan perintah kipas di rumah dari mana saja, dengan kalimat bebas di Telegram. Alatnya yang menjemput pesan, jadi tidak ada pintu yang dibuka ke internet, dan cuma pemiliknya yang dituruti.

Token bot dan kunci DeepSeek tinggal di Google Apps Script. ESP32-C6 cuma membawa kartu.

## Cara singkat

1. Di Telegram, kirim `/newbot` ke BotFather, lalu simpan tokennya.
2. Buat proyek di script.google.com, tempel `server/Kode.gs`. Di Script Properties, isi `DEEPSEEK_API_KEY` dan `TOKEN_BOT`.
3. Kirim satu pesan ke bot kalian, jalankan `lihatPengirim`, lalu simpan nomornya sebagai `ID_PEMILIK`.
4. Jalankan `buatKartu`, lalu Deploy sebagai Web app (Execute as: Me, Who has access: Anyone).
5. Salin `include/secrets.example.h` menjadi `include/secrets.h`, isi Wi-Fi, alamat server, dan kartunya.
6. Jalankan `pio run -t upload`, lalu kirim `kipasku masih nyala nggak ya?` ke bot.

Satu bot untuk satu alat.

**Jangan dipakai untuk kompor, pemanas, atau kunci pintu.** AI bisa salah, dan kalian tidak ada di rumah untuk melihatnya.

## Uji di laptop

```bash
node uji/uji_server.mjs                              # tanpa internet, tanpa kunci
DEEPSEEK_API_KEY=... node uji/uji_kalimat.mjs        # 21 kalimat, masing-masing 5 kali
```

Lanjutan dari [esp32-kunci-di-server](https://github.com/hendrieepis/esp32-kunci-di-server). Lisensi: [MIT](LICENSE).
