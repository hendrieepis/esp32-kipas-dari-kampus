# Tantangan

## 1. Kayla boleh bertanya, tapi tidak boleh menyalakan

Simpan nomor Kayla sebagai `ID_TAMU` di Script Properties. Lalu ubah tiga tempat di `Kode.gs`:

- `bolehJalan`: terima dua nomor,
- `layani`: kalau pengirimnya tamu dan hasilnya bukan `cek`, ubah menjadi `tolak`,
- `kirimBalasan`: jawab ke yang bertanya. Petunjuk: simpan nomor pengirimnya di Script Properties sebelum bertanya ke AI.

**Coba buktikan:** Kayla bertanya, dia yang dapat jawaban. Kayla menyuruh menyalakan, kipasnya diam.

## 2. Sapaan yang gratis

Kirim `/start` ke bot: kalimatnya ikut dikirim ke AI, dan jatahnya berkurang satu. Buat supaya `/start` langsung dijawab dari server dengan contoh kalimat, tanpa AI.

Petunjuk: di `layani`, sebelum `ambilJatah`. Setelah membalas, kembalikan `{ kosong: true }`.

## 3. Lebih cepat basi

Ubah `UMUR_PESAN` menjadi 30, lalu terbitkan versi baru. Cabut listrik alatnya, kirim `nyalain`, tunggu satu menit, lalu nyalakan alatnya lagi.

**Coba buktikan:** kipasnya tetap diam.

Setiap kali mengubah server, uji dulu di laptop. Perlu Node.js, tapi tidak perlu internet atau kunci:

```bash
node uji/uji_server.mjs
```
