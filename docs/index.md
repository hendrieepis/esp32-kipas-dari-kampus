# Sudah di kampus, kipas lupa dimatikan

![Adit di kampus, bertanya ke kipasnya lewat Telegram](gambar/kipas-dari-kampus.png)

Sudah duduk di kampus, baru ingat: kipas di kamar tadi sudah dimatikan belum, ya? Tanya saja ke kipasnya.

> **Kalian:** kipasku masih nyala nggak ya?<br>
> **Kipas:** Kipas nyala, sisa 45 menit.<br>
> **Kalian:** waduh, matiin dong<br>
> **Kipas:** Kipas mati.

Tidak ada siapa-siapa di rumah. Yang menjawab alatnya sendiri, setelah relay-nya bergerak.

## Masalahnya: remotenya cuma bisa di rumah

Di [episode 3](https://hendrieepis.github.io/esp32-kunci-di-server/), kuncinya sudah aman di server. Tapi halaman remotenya cuma bisa dibuka dari Wi-Fi rumah. Begitu sampai di kampus, tidak bisa lagi.

## Cara yang sering dicoba

| Cara | Kurangnya |
|---|---|
| Membuka port di router | pintunya terbuka untuk semua orang, dan halaman kita tidak punya password |
| Membuat aplikasi sendiri | harus belajar membuat aplikasi dulu |
| Bot Telegram, tokennya di alat | alatnya dibongkar, tokennya ikut terambil |
| **Bot Telegram, tokennya di server** | alatnya cuma membawa kartu, sama seperti episode 3 |

## Idenya: alatnya yang keluar menjemput pesan

![Blok diagram: ESP32-C6, server, Telegram, dan DeepSeek](gambar/alur.svg)

Pintu rumah tetap tertutup. Alatnya yang keluar, lalu bertanya ke server: "ada pesan untukku?"

- **Telegram** seperti kantor pos: menyimpan pesan sampai diambil.
- **Server** memeriksa siapa pengirimnya dan kapan dikirim, baru meminta AI menerjemahkan.
- **ESP32-C6** menggerakkan relay, lalu membalas dari keadaan yang sebenarnya.

Telegram dan servernya gratis. Yang berbayar tetap cuma DeepSeek.

!!! note "Kapan tidak perlu?"

    Kipasnya cuma dinyalakan waktu kalian di rumah? Versi [episode 3](https://hendrieepis.github.io/esp32-kunci-di-server/) sudah cukup, dan tidak perlu membuat bot.

[Mulai dari yang disiapkan](persiapan.md){ .tombol }
