#include <Arduino.h>
#include <HTTPClient.h>
#include <RelayAman.h>
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include "perintah.h"
#include "secrets.h"

const int PIN_RELAY = 19;   // papan relay ESP32-C6
const int PIN_TOMBOL = 9;   // tombol BOOT di ESP32-C6

extern const uint8_t awal[] asm("_binary_x509_crt_bundle_start");
extern const uint8_t akhir[] asm("_binary_x509_crt_bundle_end");

struct Balasan { char teks[80]; };
QueueHandle_t kotakPerintah, kotakBalasan;  // penghubung kedua tugas

// ===== Tugas 1: menunggu pesan. Tidak pernah menyentuh relay. =====

// Mengirim balasan (kalau ada), lalu menunggu pesan berikutnya.
int tanyaServer(const String &balas, String &jawaban) {
  JsonDocument req;
  req["alat"] = NAMA_ALAT;
  req["kartu"] = KARTU;
  req["balas"] = balas;
  String isi, tujuan;
  serializeJson(req, isi);

  WiFiClientSecure client;
  client.setCACertBundle(awal, akhir - awal);
  int kode;
  {
    HTTPClient http;
    http.setTimeout(45000);  // server menahan jawabannya sampai 20 detik
    http.begin(client, SERVER_URL);
    http.addHeader("Content-Type", "application/json");
    kode = http.POST(isi);
    tujuan = http.getLocation();
    http.end();
  }
  if (kode == 302) {  // Google menaruh jawabannya di alamat lain
    HTTPClient http;
    http.setTimeout(20000);
    http.begin(client, tujuan);
    kode = http.GET();
    if (kode == 200) jawaban = http.getString();
    http.end();
  }
  return kode;
}

void tungguPesan(void *) {
  String balas;
  for (;;) {
    if (WiFi.status() != WL_CONNECTED) { delay(1000); continue; }
    String jawaban;
    int kode = tanyaServer(balas, jawaban);
    balas = "";
    JsonDocument j;
    if (kode != 200 || deserializeJson(j, jawaban)) {
      Serial.printf("Server tidak menjawab (%d). Dicoba lagi.\n", kode);
      delay(10000);
      continue;
    }
    if (j["kosong"] | false) continue;  // tidak ada pesan, tanya lagi
    Serial.println("Dari server: " + jawaban);
    String galat = j["galat"] | "";
    if (galat == "jatah") balas = "Jatah hari ini habis.";
    else if (galat == "saldo") balas = "Saldo AI habis.";
    else if (galat == "ai" || galat == "sibuk" || galat == "kunci") balas = "AI tidak menjawab. Kipas tidak diubah.";
    else if (galat != "") delay(10000);  // kartu, pemilik, atau server: lihat monitor
    else {
      Perintah p = periksa(jawaban.c_str());  // tetap diperiksa lagi di alat
      Balasan b;
      xQueueSend(kotakPerintah, &p, portMAX_DELAY);
      xQueueReceive(kotakBalasan, &b, portMAX_DELAY);
      balas = b.teks;
    }
  }
}

// ===== Tugas 2: loop(). Cuma di sini relay digerakkan. =====

RelayAman kipas(PIN_RELAY);
bool menyala = false;
unsigned long sejak = 0, lama = 0;

void nyalakan(int menit) {
  kipas.mati();  // supaya hitungannya mulai dari nol
  kipas.batas(menit * 60UL);
  kipas.nyala();
  menyala = true;
  sejak = millis();
  lama = menit * 60000UL;
}
void matikan() { kipas.mati(); menyala = false; }

// Balasannya dibuat setelah relay bergerak, dari keadaan yang sebenarnya.
Balasan jalankan(const Perintah &p) {
  Balasan b;
  if (p.aksi == TOLAK) {
    snprintf(b.teks, sizeof b.teks, "Maaf, tidak paham. Kipas tidak diubah.");
    return b;
  }
  if (p.aksi == NYALA) nyalakan(p.menit);
  if (p.aksi == MATI) matikan();
  if (!menyala) {
    snprintf(b.teks, sizeof b.teks, "Kipas mati.");
  } else {
    unsigned long lewat = millis() - sejak;
    unsigned long sisa = lewat < lama ? (lama - lewat + 59999) / 60000 : 0;
    snprintf(b.teks, sizeof b.teks, "Kipas nyala, sisa %lu menit.", sisa);
  }
  return b;
}

void setup() {
  Serial.begin(115200);
  Serial.setTxTimeoutMs(0);  // jangan menunggu kalau Monitor tidak dibuka
  kipas.mulai();
  pinMode(PIN_TOMBOL, INPUT_PULLUP);
  WiFi.begin(WIFI_NAMA, WIFI_SANDI);
  kotakPerintah = xQueueCreate(1, sizeof(Perintah));
  kotakBalasan = xQueueCreate(1, sizeof(Balasan));
  xTaskCreate(tungguPesan, "pesan", 12288, NULL, 1, NULL);
}

void loop() {
  static bool dulu = HIGH, tersambung = false;
  if (tersambung != (WiFi.status() == WL_CONNECTED)) {
    tersambung = !tersambung;
    Serial.println(tersambung ? "Wi-Fi tersambung. Kirim pesan ke bot kalian." : "Wi-Fi terputus.");
  }
  Perintah p;
  if (xQueueReceive(kotakPerintah, &p, 0)) {
    Balasan b = jalankan(p);
    Serial.println(b.teks);
    xQueueSend(kotakBalasan, &b, 0);
  }
  if (kipas.cek()) {
    menyala = false;
    Serial.println("waktunya habis, kipas mati");
  }
  bool kini = digitalRead(PIN_TOMBOL);  // tetap bekerja tanpa internet
  if (dulu == HIGH && kini == LOW) {
    menyala ? matikan() : nyalakan(60);
    Serial.println(menyala ? "tombol: nyala" : "tombol: mati");
    delay(200);
  }
  dulu = kini;
  delay(5);  // memberi giliran ke tugas lain
}
