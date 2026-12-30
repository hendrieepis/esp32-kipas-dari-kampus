# Cara kerjanya

## Sekali bertanya, ditunggu 20 detik

Alat bertanya ke server, lalu server bertanya ke Telegram. Telegram tidak langsung menjawab "kosong", tapi menunggu dulu:

```js
const daftar = telegram("getUpdates", {
  offset: Number(simpan.getProperty("BERIKUTNYA") || 0),
  timeout: LAMA_TUNGGU,   // 20 detik
  allowed_updates: ["message"],
});
```

Ada pesan, langsung diberikan. Kosong, baru bertanya lagi.

**Kenapa tidak bertanya tiap 2 detik saja?** Itu sekitar 43.000 kali sehari, sedangkan akun Gmail biasa dibatasi 20.000 permintaan. Dengan menunggu 20 detik, sekitar 4.300 kali.

## Dari siapa, dan kapan?

```js
if (String(pesan.from.id) !== rahasia("ID_PEMILIK")) return false;   // bukan pemiliknya
return Date.now() / 1000 - pesan.date <= UMUR_PESAN;                 // pesan basi
```

Baris kedua sering dilupakan. Siang Wi-Fi rumah mati, dan kalian mengirim "nyalakan". Malamnya Wi-Fi hidup lagi, dan kipasnya menyala sendiri. Telegram menyimpan pesan sampai 24 jam, jadi yang lebih tua dari 2 menit dibuang.

Pesan yang dibuang tidak pernah sampai ke AI, jadi **saldonya tidak terpakai**.

## AI menerjemahkan, alat yang menjawab

Sekarang ada perintah baru: `cek`.

| Kalimat | Jawaban AI |
|---|---|
| kipasku masih nyala nggak ya? | `{"kipas":"cek"}` |
| matiin dong | `{"kipas":"mati"}` |
| aku pulang sejam lagi, gerah banget | `{"kipas":"nyala","menit":60}` |

AI tahu kalian sedang bertanya, tapi dia tidak tahu kipasnya menyala atau tidak. Yang tahu cuma alatnya. Jadi balasannya dibuat di `jalankan`, di `src/main.cpp`, **setelah** relay bergerak.

Alatnya mati listrik? Kalian tidak dapat balasan. Itu lebih jujur daripada dijawab "siap", padahal tidak terjadi apa-apa.

## Kenapa ada dua tugas di alat?

Kalau alat menunggu pesan 20 detik, tombolnya ikut menunggu. Ditekan, diam saja. Jadi pekerjaannya dipisah:

| Tugas | Pekerjaannya |
|---|---|
| `tungguPesan` | bertanya ke server dan menunggu |
| `loop` | relay, tombol, dan batas waktu |

```cpp
xTaskCreate(tungguPesan, "pesan", 12288, NULL, 1, NULL);
```

Yang boleh menggerakkan relay cuma `loop`. Tugas pertama menitipkan perintahnya lewat antrean (`kotakPerintah`), lalu menerima balasannya lewat antrean kedua (`kotakBalasan`). Jadi keduanya tidak pernah berebut relay.

## Alatnya tetap memeriksa

`include/perintah.h` sama dengan episode 1 dan 2, ditambah `cek`. Menit 99999 tetap ditolak di alat, walaupun yang mengirim server sendiri.

## Mengubah aturan tanpa upload

Aturan untuk AI ada di `ATURAN`, di server. Setelah mengubahnya: **Deploy**, **Manage deployments**, klik ikon pensil, **Version** pilih **New version**, lalu **Deploy**. Alamatnya tetap sama, jadi alatnya tidak perlu disentuh.

Jangan memakai **New deployment** untuk ini, karena alamatnya jadi baru.
