# lib/detectors/ — detektor pola rule-based

Satu file per pola (lihat `docs/pola-scam.md`), digabung di `index.js`
lewat `runDetectors(chat, {referencePrice})`:

- `seed-phrase.js` — minta seed phrase / recovery phrase / private key (kritis).
- `fake-token.js` — kontrak bayaran tidak resmi / nama token homoglyph (kritis).
- `send-first.js` — tuntutan kirim token dulu / test transfer (kritis).
- `fake-marketplace.js` — link P2P/marketplace tidak dikenal; domain penipu dikenal = kritis.
- `escrow-refusal.js` — tolak bayar dulu dan/atau escrow.
- `price-anomaly.js` — harga tawaran vs harga pasar acuan (>20x bahaya, 5–20x waspada).
- `fake-proof.js` — bukti bayar hanya screenshot.
- `pressure.js` — ancaman / ultimatum / desakan waktu.

Setiap detektor mengembalikan `{id, title, severity, weight, evidence,
explanation}` atau `null`.
