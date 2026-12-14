# data/fixtures/ — contoh chat uji (dianonimkan)

Empat kasus nyata Desember 2026, nama asli diganti "Pembeli"
(sumber pola: `docs/pola-scam.md`; salinan terstruktur di `lib/samples.js`):

- `rodrigo-seed-phrase.txt` — phishing "aktivasi P2P".
- `saleh-fake-usdt.txt` — USDT palsu homoglyph + ancaman.
- `mary-fake-proof.txt` — bukti bayar palsu + harga 1.000x pasar + marketplace palsu.
- `coin-dealers-send-first.txt` — minta kirim dulu + tolak escrow.

Target uji (`npm test`): keempatnya **Bahaya** dengan alasan benar,
plus satu kontrol pembeli wajar harus **Aman**.
