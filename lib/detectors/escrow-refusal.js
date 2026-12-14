// Detektor: menolak pay-first DAN escrow/rekber.
// Menolak dua-duanya = tidak berniat membayar sama sekali.
const ESCROW_REFUSAL = [
  /(no|not|won'?t|don'?t|never|tidak|nggak|gak|enggan|menolak)[^.!?\n]{0,30}(escrow|rekber|middleman)/i,
  /(escrow|rekber)[^.!?\n]{0,30}(no|not|won'?t|tidak|nggak|gak|refuse|menolak)/i,
  /no\s+(escrow|middleman)/i,
  /tanpa\s+(escrow|rekber)/i,
];
const PAYFIRST_REFUSAL = [
  /(no|not|won'?t|don'?t|never|tidak|nggak|gak|menolak)[^.!?\n]{0,30}(pay\s*first|bayar\s*dulu|payment\s*first)/i,
  /(pay\s*first|bayar\s*dulu)[^.!?\n]{0,30}(no|not|won'?t|tidak|nggak|gak|refuse|menolak)/i,
  /i\s+(will\s+)?(pay|send\s+payment)\s+after/i,
  /bayar\s+setelah\s+(token|terima|diterima)/i,
];

function matchAny(chat, patterns) {
  const out = [];
  for (const re of patterns) {
    const m = chat.match(re);
    if (m) out.push(m[0].trim());
  }
  return out;
}

export function detectEscrowRefusal(chat) {
  const escrow = matchAny(chat, ESCROW_REFUSAL);
  const payFirst = matchAny(chat, PAYFIRST_REFUSAL);
  if (!escrow.length && !payFirst.length) return null;

  const both = escrow.length > 0 && payFirst.length > 0;
  return {
    id: "escrow-refusal",
    title: both
      ? "Menolak bayar dulu DAN menolak escrow"
      : "Menolak salah satu syarat aman (bayar dulu / escrow)",
    severity: both ? "high" : "medium",
    weight: both ? 70 : 35,
    evidence: [...new Set([...escrow, ...payFirst])],
    explanation: both
      ? "Pembeli menolak dua-duanya: tidak mau bayar dulu dan tidak mau lewat escrow/rekber. Itu artinya dia tidak berniat membayar — satu-satunya jalan yang dia sisakan adalah kamu kirim token dulu. Akhiri negosiasi."
      : "Pembeli menolak salah satu syarat aman. Tawarkan hanya dua opsi: bayar dulu, atau escrow/rekber yang kamu tunjuk. Bila keduanya ditolak, akhiri negosiasi.",
  };
}
