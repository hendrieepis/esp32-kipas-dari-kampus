# Catatan

## Yang masih harus dijaga

- **Alat cuma tahu relay-nya, bukan kipasnya.** Kabel kipasnya dicabut orang, dia tetap bilang nyala.
- **Satu bot untuk satu alat.** Kalau dipakai berdua, pesannya bisa terambil alat yang salah.
- **Akun Telegram kalian jadi kuncinya.** Yang memegang HP kalian bisa memerintah kipasnya.
- **Password Wi-Fi ikut di firmware.** Kartunya juga, tapi kartu bisa dicabut.
- **Proyek Apps Script jangan dibagikan.** Yang bisa mengeditnya bisa membaca kunci dan tokennya.
- **Sekarang ada tiga yang bisa mati:** internet, server, dan Telegram. Tombol di alat tetap harus ada.

## Sudah dicoba?

| Yang dicoba | Hasilnya |
|---|---|
| Papan relay ESP32-C6, lewat Telegram dan server Google asli | jalan, 5 kalimat benar semua |
| Tombol BOOT waktu alat menunggu pesan | langsung bekerja |
| Pesan yang menumpuk sebelum alatnya hidup | dibuang, tidak dijalankan |
| Batas waktu 1 menit waktu alat menunggu pesan | mati tepat waktu (server tiruan di laptop) |
| 21 kalimat ke DeepSeek, masing-masing 5 kali | hasilnya selalu sama |
| `Kode.gs` di laptop | lolos 36 kasus, termasuk orang lain, pesan basi, dan jatah habis |
| Mencari `sk-` dan alamat Telegram di firmware | tidak ada |
| Pesan dari akun orang lain | diabaikan di server tiruan, belum dicatat di Telegram asli |
| HP memakai data seluler, dan jalan sehari penuh | belum dicatat |

## Rujukan

- [Bot API Telegram, getUpdates](https://core.telegram.org/bots/api#getupdates)
- [Web app di Apps Script](https://developers.google.com/apps-script/guides/web)
- [Batas pemakaian Apps Script](https://developers.google.com/apps-script/guides/services/quotas)
- [Mode JSON DeepSeek](https://api-docs.deepseek.com/guides/json_mode)
- [RelayAman](https://github.com/hendrieepis/RelayAman)

Videonya: [episode 3 seri ESP32 + AI](https://youtu.be/3WiCw5jtyzc).
