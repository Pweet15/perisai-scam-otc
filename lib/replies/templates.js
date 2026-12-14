// Template draf balasan aman (Bahasa Indonesia + Inggris).
// Selalu pay-first atau escrow; tidak pernah menyuruh kirim token dulu.

const TEMPLATES = {
  "seed-phrase": {
    id: "Maaf, saya tidak akan memasukkan seed phrase atau private key ke situs mana pun. Tidak ada layanan P2P resmi yang meminta itu. Transaksi hanya bisa lanjut dengan bayar dulu atau escrow/rekber pilihan saya.",
    en: "Sorry, I will never enter my seed phrase or private key on any website. No legitimate P2P service asks for that. We can only proceed with payment first or through an escrow of my choice.",
  },
  "fake-token": {
    id: "Pembayaran yang kamu kirim bukan dari kontrak USDT/USDC resmi, jadi tidak bisa saya terima sebagai pembayaran. Kalau serius, bayar dengan USDT resmi (kontrak terverifikasi di explorer) dulu, atau lewat escrow/rekber. Token baru saya kirim setelah pembayaran resmi terkonfirmasi on-chain.",
    en: "The payment you sent is not from the official USDT/USDC contract, so I cannot accept it as payment. If you are serious, pay with official USDT (verified contract on the explorer) first, or use escrow. I will only send tokens after a real payment is confirmed on-chain.",
  },
  "send-first": {
    id: "Saya tidak pernah kirim token dulu, termasuk untuk test atau verifikasi. Syarat saya hanya dua: kamu bayar dulu, atau dana masuk escrow/rekber dulu. Di luar itu saya tidak bisa lanjut.",
    en: "I never send tokens first, including for tests or verification. My only terms are: you pay first, or the funds go into escrow first. Otherwise I cannot proceed.",
  },
  "escrow-refusal": {
    id: "Syarat saya tidak berubah: bayar dulu atau escrow/rekber yang saya tunjuk. Kalau dua-duanya tidak bisa, berarti kita tidak bisa transaksi. Terima kasih.",
    en: "My terms do not change: payment first, or an escrow of my choice. If neither works for you, we cannot do this deal. Thank you.",
  },
  "price-anomaly": {
    id: "Harga tawaranmu jauh di atas harga pasar, jadi saya harus ekstra hati-hati. Saya hanya lanjut dengan bayar dulu memakai USDT resmi, atau escrow/rekber. Boleh kirim bukti pembayaran on-chain (tx hash) bila sudah bayar.",
    en: "Your offer is far above the market price, so I have to be extra careful. I will only proceed with payment first in official USDT, or through escrow. Please share the on-chain tx hash once paid.",
  },
  "fake-marketplace": {
    id: "Saya tidak transaksi lewat situs P2P/marketplace yang tidak saya kenal. Kita lanjut hanya dengan bayar dulu, atau escrow/rekber pilihan saya.",
    en: "I do not trade through P2P/marketplace sites I do not know. We can only proceed with payment first, or through an escrow of my choice.",
  },
  "fake-proof": {
    id: "Screenshot belum cukup sebagai bukti bayar. Tolong kirim tx hash-nya, saya cek sendiri di explorer. Token saya kirim setelah pembayaran resmi terkonfirmasi masuk.",
    en: "A screenshot is not enough proof of payment. Please send the tx hash so I can verify it on the explorer myself. I will send the tokens after the official payment is confirmed.",
  },
  pressure: {
    id: "Saya tidak bisa dipaksa memutuskan sekarang. Saya perlu waktu untuk verifikasi. Syarat saya tetap: bayar dulu atau escrow/rekber.",
    en: "I cannot be rushed into a decision. I need time to verify. My terms remain: payment first, or escrow.",
  },
  default: {
    id: "Terima kasih. Syarat saya: bayar dulu dengan USDT resmi, atau lewat escrow/rekber yang saya tunjuk. Setelah pembayaran terkonfirmasi on-chain, token langsung saya kirim. Boleh kirim tx hash bila sudah bayar.",
    en: "Thank you. My terms: payment first in official USDT, or through an escrow of my choice. Once the payment is confirmed on-chain, I will send the tokens right away. Please share the tx hash once paid.",
  },
};

/**
 * Pilih draf balasan berdasarkan temuan terberat.
 * @returns {{id: string, en: string, basedOn: string}}
 */
export function draftReply(findings) {
  const top = findings[0];
  const key = top && TEMPLATES[top.id] ? top.id : "default";
  return { ...TEMPLATES[key], basedOn: key };
}
