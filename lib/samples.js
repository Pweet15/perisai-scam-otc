// Contoh chat uji, dianonimkan dari 4 kasus nyata Desember 2026
// (lihat docs/pola-scam.md). Nama asli diganti "Pembeli".
// Target: keempatnya harus dinilai BAHAYA dengan alasan yang benar.
// File yang sama ada di data/fixtures/*.txt untuk dibaca manusia.

export const SAMPLE_CASES = [
  {
    id: "rodrigo-seed-phrase",
    label: "Contoh 1 — Phishing seed phrase",
    asset: "ITLG",
    referencePrice: 0.0025,
    chat: `Pembeli: Hello, I want to buy your ITLG. I pay good price.
Pembeli: But first you must activate P2P on your wallet. Follow this guide: https://p2p.interlinkverse.com/activate
Pembeli: Step 6: enter your 12-24 words recovery phrase to verify the wallet. After that I send payment.
Penjual: My wallet has no P2P option.
Pembeli: How come? Just follow the guide, I will walk you step by step.`,
  },
  {
    id: "saleh-fake-usdt",
    label: "Contoh 2 — USDT palsu",
    asset: "ITLG",
    referencePrice: 0.0025,
    chat: `Pembeli: I buy 5000 ITLG at $0.05 per ITLG. Total $250.
Pembeli: I already paid. Here is the proof, check your wallet. I sent 250 UЅⅮT.
Pembeli: Token contract: 0xfa2e01c1a953839fe8d63b090131235f6ad98888
Pembeli: Now send the ITLG to my address. Hurry up, or I will post you as a scammer in the group.`,
  },
  {
    id: "mary-fake-proof",
    label: "Contoh 3 — Bukti bayar palsu",
    asset: "ITLG",
    referencePrice: 0.0025,
    chat: `Pembeli: I offer $3 per ITLG, I need 10000 ITLG urgently.
Pembeli: I already paid, here is the proof screenshot of my payment.
Pembeli: We must complete this on the P2P marketplace, use this link: https://interlink-p2p-marketplace.example.com/trade
Pembeli: Send the tokens now, payment is already done.`,
  },
  {
    id: "coin-dealers-send-first",
    label: "Contoh 4 — Kirim dulu + tolak escrow",
    asset: "ITLG",
    referencePrice: 0.0025,
    chat: `Pembeli: We buy at $0.009 per ITLG, all 17585.
Penjual: OK, payment first or escrow of my choice.
Pembeli: No escrow, and I will not pay first. Our guild guidelines do not allow it.
Pembeli: Send first a test transfer of 1000 ITLG for verification. Yesterday we lost $30, so you must send first to prove trust.`,
  },
];

// Kasus kontrol untuk demo: pembeli wajar harus dinilai Aman.
// Sengaja di luar SAMPLE_CASES karena test-fixtures mengharapkan
// keempat kasus di atas semuanya Bahaya.
export const CONTROL_SAMPLE = {
  id: "kontrol-pembeli-wajar",
  label: "Contoh 5 — Pembeli wajar",
  asset: "ITLG",
  referencePrice: 0.0025,
  chat: `Pembeli: Halo, saya mau beli 5000 ITLG di harga pasar. Saya bayar dulu pakai USDT resmi, atau lewat rekber pilihan kamu. Setelah bayar saya kirim tx hash-nya, silakan cek di explorer sebelum kirim token.`,
};
