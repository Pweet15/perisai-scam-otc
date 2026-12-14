# app/ — UI Next.js (App Router)

- `page.js` — halaman utama: tempel chat, pilihan aset + harga acuan,
  tombol Periksa, hasil skor + alasan + draf balasan (salin sekali ketuk),
  riwayat penilaian di localStorage browser saja.
- `layout.js` + `globals.css` — kerangka + gaya mobile-first.
- `api/analyze/route.js` — POST /api/analyze: detektor lokal + skor +
  balasan + lapis AI Nexus (stub sampai 14 Des 2026).
  Chat pengguna tidak disimpan di server.
