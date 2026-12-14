# lib/replies/ — template draf balasan aman

`templates.js`: balasan Bahasa Indonesia + Inggris per pola temuan
(seed phrase, token palsu, kirim dulu, tolak escrow, harga anomali,
marketplace palsu, bukti screenshot, tekanan) + template default.
Selalu pay-first atau escrow; tidak pernah menyuruh kirim token dulu.
`draftReply(findings)` memilih template dari temuan terberat.
