# Kalau ada masalah

## Waktu menyiapkan server

| Yang muncul | Yang dilakukan |
|---|---|
| `telegram 401` di log | `TOKEN_BOT` salah salin. Ambil lagi dari BotFather |
| `telegram 409` di log | ada program lain yang mengambil pesan dari bot yang sama. Matikan alatnya dulu, lalu jalankan lagi |
| "Belum ada pesan" | cek nama bot di log. Kalau benar, klik **Run**, lalu langsung kirim pesan ke bot itu |
| Username bot ditolak | jangan pakai tanda hubung, dan harus berakhiran `bot` |
| Pilihan fungsinya "No functions" | kodenya belum disimpan. Tekan `Ctrl+S` |

## Bot-nya diam saja

Buka **Monitor** di PlatformIO, lalu cocokkan:

| Di monitor | Yang dilakukan |
|---|---|
| `Wi-Fi terputus.`, atau tidak ada tulisan Wi-Fi | cek `WIFI_NAMA` dan `WIFI_SANDI`. Harus Wi-Fi 2,4 GHz |
| `Server tidak menjawab` | cek internet, dan pastikan `SERVER_URL` berakhiran `/exec`. **Who has access** harus **Anyone**, bukan "Anyone with Google account" |
| `{"galat":"kartu"}` | `KARTU` harus yang terakhir dibuat, dan `NAMA_ALAT` di `secrets.h` harus sama dengan di `Kode.gs` |
| `{"galat":"pemilik"}` | `ID_PEMILIK` belum diisi |
| `{"galat":"server"}` | biasanya `TOKEN_BOT` salah, atau dua alat memakai satu bot |
| Tidak ada tulisan baru | pesannya dibuang: dikirim dari akun lain, atau sudah lebih dari 2 menit. Cek `ID_PEMILIK`, lalu kirim lagi |

## Bot-nya menjawab, tapi

| Jawabannya | Yang dilakukan |
|---|---|
| "Jatah hari ini habis." | tunggu besok, atau naikkan `JATAH_HARIAN` lalu terbitkan versi baru |
| "Saldo AI habis." | isi saldo DeepSeek |
| "AI tidak menjawab. Kipas tidak diubah." | cek `DEEPSEEK_API_KEY` di Script Properties: namanya persis, isinya tanpa tanda kutip |
| "Kipas nyala", padahal kipasnya diam | alat cuma tahu relay-nya. Cek kabel dan colokan kipasnya |
| Kode server sudah diubah, tapi hasilnya sama | belum diterbitkan. **Deploy**, **Manage deployments**, pensil, **New version** |

Masalah kabel atau upload? Lihat [halaman masalah di episode 1](https://hendrieepis.github.io/esp32-remote-kalimat/masalah/).
