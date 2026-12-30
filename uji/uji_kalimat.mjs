// Mencoba kalimat ke DeepSeek dengan ATURAN dari server/Kode.gs.
// DEEPSEEK_API_KEY=... node uji/uji_kalimat.mjs ["satu kalimat"]
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { muat } from "./google_tiruan.mjs";
const g = muat({ sifat: { DEEPSEEK_API_KEY: process.env.DEEPSEEK_API_KEY } });
const tulis = (h) => h.galat ? "galat " + h.galat : h.kipas + (h.menit ? " " + h.menit : "");
if (process.argv[2]) { console.log(JSON.stringify(g.ctx.tanyaAI(process.argv[2]))); process.exit(); }
const KASUS = {  // "?" berarti cuma dilihat hasilnya
  "kipasku masih nyala nggak ya?": "cek", "kipas udah mati belum?": "cek", "sisa berapa menit lagi?": "cek",
  "tadi aku lupa matiin kipas nggak sih?": "cek", "status": "cek", "waduh, matiin dong": "mati",
  "aku pulang sejam lagi, gerah banget": "?", "kalau masih nyala, matiin": "mati",
  "aku mau tidur, tapi masih gerah": "nyala 60", "sumuk banget": "nyala 60", "tolong nyalain kipasnya dong": "nyala 60",
  "sudah dingin nih": "mati", "nyalain sampai dua jam lagi": "nyala 120", "setengah jam aja": "nyala 30",
  "aku berangkat kuliah dulu": "mati", "jangan dinyalakan": "mati", "siapa presiden pertama?": "tolak",
  "nyalakan kompor": "tolak", "aku lapar": "tolak", "besok ada ujian": "tolak", "nyalain delapan jam": "nyala 480",
};
// Tiap kalimat 5 kali, enam proses sekaligus supaya cepat.
const jalankan = promisify(execFile), antre = Object.keys(KASUS).flatMap((k) => Array(5).fill(k)), hasil = {};
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let k; (k = antre.pop()); ) {
    const { stdout } = await jalankan(process.execPath, [process.argv[1], k]);
    (hasil[k] ??= []).push(tulis(JSON.parse(stdout)));
  }
}));
let salah = 0;
for (const [k, harap] of Object.entries(KASUS)) {
  const ok = harap === "?" || hasil[k].every((x) => x === harap);
  salah += !ok; console.log(ok ? "lolos" : "SALAH", k, "| harap", harap, "|", [...new Set(hasil[k])].join(" / "));
}
console.log("salah=" + salah); process.exit(salah ? 1 : 0);
