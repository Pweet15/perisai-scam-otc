# Perisai Scam OTC 🛡️

> **Paste a buyer's chat. Get a scam-risk score, plain-language reasons,
> and a safe reply you can copy-paste — before you send any tokens.**
>
> Dibuat untuk **Fireworks Ultra-fast Buildathon** (14–20 Desember 2026),
> trek Indie solo. Registrasi builder **disetujui 12 Desember 2026**.

## Masalahnya

Jual-beli token OTC (over-the-counter) itu manual dan tidak atomic: token
dikirim lewat chain, pembayaran berjalan terpisah, dan tidak ada tempat
resmi untuk memeriksa pembeli. Penjual kecil — misalnya penjual airdrop
seperti ITLG di Telegram/Facebook/WhatsApp — setiap hari menghadapi pembeli
tak dikenal, sebagian jujur, sebagian penipu.

Dalam satu minggu di Desember 2026 saja, builder proyek ini menghadapi:

- **Phishing seed phrase** lewat situs "aktivasi P2P" palsu.
- **USDT palsu** — token berhuruf Cyrillic tiruan dari kontrak acak,
  harga $0, terlihat seperti sudah dibayar.
- **Bukti bayar palsu** — screenshot pembayaran buatan + tawaran
  1.000x harga pasar + desakan pindah ke "P2P marketplace" palsu.
- **Send-first** — menolak bayar dulu dan menolak escrow, lalu menuntut
  kirim token dulu "untuk verifikasi".

Semuanya gagal karena penjualnya hati-hati dan menolak kirim dulu.
Perisai Scam OTC membuat kehati-hatian itu otomatis.

## Cara pakai

1. Buka aplikasi di browser HP (tanpa instal, tanpa login).
2. Tempel chat pembeli ke kolom teks.
3. Pilih aset + harga pasar acuan per token.
4. Tekan **Periksa Chat Ini** — dapat skor risiko 0–100
   (Aman / Waspada / Bahaya) beserta alasannya.
5. Salin draf balasan aman (Bahasa Indonesia / Inggris) dan kirim ke pembeli.

Chat yang ditempel **tidak disimpan di server**. Riwayat penilaian hanya
tersimpan di browser pengguna (localStorage).

## Cara kerja

Dua lapis analisis:

1. **Detektor pola rule-based** (`lib/detectors/`) — pemeriksaan lokal yang
   cepat dan gratis: permintaan seed phrase, token bayaran berkontrak tidak
   resmi / nama homoglyph, tuntutan kirim dulu, penolakan bayar-dulu dan
   escrow, harga jauh di atas pasar, link marketplace tidak dikenal, bukti
   hanya screenshot, tekanan/ancaman. Pola-pola ini dirangkum dari kasus
   nyata di [`docs/pola-scam.md`](docs/pola-scam.md).
2. **Analisis AI via Fireworks Nexus** (`lib/ai/nexus.js`) — model open
   weights menilai konteks chat secara keseluruhan dan menyusun penjelasan
   + balasan. *(Integrasi aktif selama build week, 14–20 Des 2026;
   antarmukanya sudah final, lihat file tersebut.)*

Skor digabungkan di `lib/scoring/`: satu sinyal kritis (seed phrase,
token palsu, kirim dulu, situs P2P penipu dikenal) langsung menaikkan
skor ke zona Bahaya. Draf balasan di `lib/replies/` selalu bersyarat
**bayar dulu atau escrow/rekber** — tidak pernah menyuruh kirim token dulu.

## Menjalankan lokal

Butuh Node.js 20+.

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # uji 4 kasus scam nyata (dianonimkan) + 1 kontrol pembeli wajar
npm run build   # build produksi
```

Konfigurasi Nexus (opsional, untuk lapis AI): salin `.env.example` menjadi
`.env.local` dan isi kredensial Nexus. Tanpa itu aplikasi tetap jalan
dengan detektor pola lokal saja.

## Tech stack

- **Next.js 16 + React 19** — UI mobile-first dan API route `/api/analyze`.
- **Detektor rule-based lokal** — 8 pola scam, jalan tanpa API key.
- **Fireworks Nexus** (build week) — analisis AI model open weights
  lewat `lib/ai/nexus.js`; tanpa kredensial, aplikasi tetap jalan dan
  jujur melaporkan lapis AI belum aktif.
- **localStorage** — riwayat hanya di browser pengguna, tanpa database.

## Struktur proyek

```
perisai-scam-otc/
├── app/
│   ├── page.js              # UI: tempel chat, hasil skor, riwayat
│   ├── layout.js
│   ├── globals.css
│   └── api/analyze/route.js # POST /api/analyze
├── lib/
│   ├── detectors/           # 8 detektor pola rule-based
│   ├── scoring/             # skor 0–100 + level Aman/Waspada/Bahaya
│   ├── replies/             # template balasan aman ID + EN
│   ├── ai/nexus.js          # antarmuka Fireworks Nexus
│   └── samples.js           # 4 contoh chat uji (dianonimkan)
├── data/fixtures/           # contoh chat yang sama sebagai .txt
├── docs/pola-scam.md        # pola scam dari kasus nyata
├── scripts/test-fixtures.mjs
└── RENCANA-BANGUN.md        # rencana harian build week
```

## Status

- ✅ Kerangka aplikasi jalan lokal: UI, API, detektor, skor, balasan, riwayat.
- ✅ 4 kasus scam nyata (dianonimkan) terdeteksi **Bahaya** dengan alasan
  yang benar; pembeli wajar terdeteksi **Aman** (`npm test`).
- 🔜 Senin 14 Des 2026: repo GitHub publik, akun Fireworks Nexus,
  integrasi AI, polish UI.
- 🔜 18–21 Des 2026: overview, demo video, submission HackerSquad
  (deadline 21 Des 14:59 WIB).

## Aturan emas

> Jangan pernah kirim token sebelum pembayaran resmi terkonfirmasi
> on-chain, atau dana masuk escrow/rekber pilihanmu. Tidak ada
> pengecualian untuk "test transfer".

## Lisensi

MIT.
