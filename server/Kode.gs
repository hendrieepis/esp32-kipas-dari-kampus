// Tempel di script.google.com. Rahasianya TIDAK ditulis di sini, tapi di
// Project Settings, Script Properties:
//   DEEPSEEK_API_KEY  kunci AI
//   TOKEN_BOT         dari BotFather
//   ID_PEMILIK        nomor kalian, dari lihatPengirim
const NAMA_ALAT = "kamar-adit";    // dipakai buatKartu dan cabutKartu
const JATAH_HARIAN = 50;           // kalimat per alat per hari
const LAMA_TUNGGU = 20;            // detik, menunggu pesan baru
const UMUR_PESAN = 120;            // detik, lebih tua dari ini dibuang

const ATURAN =
  'Kamu mengatur satu kipas di kamar. Terjemahkan kalimat pengguna menjadi JSON: ' +
  '{"kipas":"nyala","menit":60}, {"kipas":"mati"}, atau {"kipas":"cek"}. ' +
  'Menit 1 sampai 480. Kalau lamanya tidak disebut, pakai 60. ' +
  'Gerah, panas, atau sumuk berarti nyala. Dingin, atau orangnya pergi, berarti mati. ' +
  'Bertanya keadaan kipas, misalnya masih nyala atau sisa berapa lama, berarti cek. ' +
  'Kalau kalimatnya tidak berhubungan dengan kipas atau udara kamar, ' +
  'jawab {"kipas":"tolak"}.';

function doPost(e) {
  let hasil;
  // Pesan galat dari Google bisa memuat alamat bertoken, jadi jangan diteruskan.
  try { hasil = layani(e.postData.contents); } catch (_) { hasil = { galat: "server" }; }
  return ContentService.createTextOutput(JSON.stringify(hasil));
}

function layani(isi) {
  let p;
  try { p = JSON.parse(isi) || {}; } catch (_) { return { galat: "bentuk" }; }
  if (!kartuCocok(p.alat, p.kartu)) return { galat: "kartu" };
  if (!rahasia("ID_PEMILIK")) return { galat: "pemilik" };
  if (typeof p.balas === "string" && p.balas) kirimBalasan(p.balas.slice(0, 100));
  const pesan = ambilPesan();
  if (!pesan) return { kosong: true };
  if (pesan.text.length > 200) return { kipas: "tolak" };
  if (!ambilJatah(p.alat)) return { galat: "jatah" };
  return tanyaAI(pesan.text);
}

function rahasia(nama) {
  return PropertiesService.getScriptProperties().getProperty(nama);
}

function kartuCocok(alat, kartu) {
  const asli = rahasia("KARTU_" + alat);
  return !!asli && kartu === asli;
}

// ---- Telegram ----

function telegram(perintah, isi) {
  const res = UrlFetchApp.fetch("https://api.telegram.org/bot" + rahasia("TOKEN_BOT") + "/" + perintah, {
    method: "post",
    contentType: "application/json",
    muteHttpExceptions: true,
    payload: JSON.stringify(isi),
  });
  if (res.getResponseCode() !== 200) throw new Error("telegram " + res.getResponseCode());
  return JSON.parse(res.getContentText()).result;
}

// Satu pesan yang boleh dijalankan, atau null. Yang lain dibuang.
function ambilPesan() {
  const simpan = PropertiesService.getScriptProperties();
  const daftar = telegram("getUpdates", {
    offset: Number(simpan.getProperty("BERIKUTNYA") || 0),
    timeout: LAMA_TUNGGU,
    allowed_updates: ["message"],
  });
  for (const kiriman of daftar) {
    // Dicatat sebelum dijalankan, supaya tidak pernah dijalankan dua kali
    simpan.setProperty("BERIKUTNYA", String(kiriman.update_id + 1));
    if (bolehJalan(kiriman.message)) return kiriman.message;
  }
  return null;
}

function bolehJalan(pesan) {
  if (!pesan || !pesan.from || typeof pesan.text !== "string") return false;
  if (pesan.chat.type !== "private") return false;                     // bukan dari grup
  if (String(pesan.from.id) !== rahasia("ID_PEMILIK")) return false;   // bukan pemiliknya
  return Date.now() / 1000 - pesan.date <= UMUR_PESAN;                 // pesan basi
}

// Selalu ke pemiliknya, tidak bisa ke orang lain.
function kirimBalasan(teks) {
  telegram("sendMessage", { chat_id: rahasia("ID_PEMILIK"), text: teks });
}

// ---- AI ----

function ambilJatah(alat) {
  const kunci = LockService.getScriptLock();
  if (!kunci.tryLock(5000)) return false;
  try {
    const simpan = PropertiesService.getScriptProperties();
    const hari = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
    const [tanggal, jumlah] = (simpan.getProperty("PAKAI_" + alat) || "").split(" ");
    const terpakai = tanggal === hari ? Number(jumlah) : 0;
    if (terpakai >= JATAH_HARIAN) return false;
    simpan.setProperty("PAKAI_" + alat, hari + " " + (terpakai + 1));
    return true;
  } finally { kunci.releaseLock(); }
}

function tanyaAI(kalimat) {
  const res = UrlFetchApp.fetch("https://api.deepseek.com/chat/completions", {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: "Bearer " + rahasia("DEEPSEEK_API_KEY") },
    muteHttpExceptions: true,
    payload: JSON.stringify({
      model: "deepseek-flash",
      thinking: { type: "disabled" },
      response_format: { type: "json_object" },
      temperature: 0,
      max_tokens: 60,
      messages: [{ role: "system", content: ATURAN }, { role: "user", content: kalimat }],
    }),
  });
  const galat = { 401: "kunci", 402: "saldo", 429: "sibuk" };
  if (res.getResponseCode() !== 200) return { galat: galat[res.getResponseCode()] || "ai" };
  try { return rapikan(JSON.parse(JSON.parse(res.getContentText()).choices[0].message.content)); }
  catch (_) { return { kipas: "tolak" }; }
}

// Yang keluar dari server cuma urusan kipas, apa pun isi jawaban AI.
function rapikan(j) {
  if (j.kipas === "mati" || j.kipas === "cek") return { kipas: j.kipas };
  if (j.kipas === "nyala" && Number.isInteger(j.menit)) return { kipas: "nyala", menit: j.menit };
  return { kipas: "tolak" };
}

// ---- Dijalankan dari editor ----

// Jalankan ini, lalu langsung kirim satu pesan ke bot kalian. Ditunggu 20 detik.
function lihatPengirim() {
  console.log("Token ini milik bot @" + telegram("getMe", {}).username);
  console.log("Menunggu. Kirim satu pesan ke bot itu sekarang.");
  const daftar = telegram("getUpdates", { timeout: LAMA_TUNGGU, allowed_updates: ["message"] });
  if (!daftar.length) console.log("Belum ada pesan. Jalankan lagi, lalu langsung kirim pesan.");
  for (const { message: m } of daftar) if (m && m.from) console.log(m.from.first_name + ": " + m.from.id);
}

// Kartunya tampil di log, salin ke secrets.h.
function buatKartu() {
  const kartu = Utilities.getUuid();
  PropertiesService.getScriptProperties().setProperty("KARTU_" + NAMA_ALAT, kartu);
  console.log("Kartu untuk " + NAMA_ALAT + ": " + kartu);
}

// Alatnya hilang? Jalankan ini. Alat lain tidak terganggu.
function cabutKartu() {
  PropertiesService.getScriptProperties().deleteProperty("KARTU_" + NAMA_ALAT);
  console.log("Kartu " + NAMA_ALAT + " dicabut");
}
