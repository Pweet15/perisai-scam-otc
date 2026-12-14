// POST /api/analyze — analisis chat pembeli OTC.
// Lapis 1: detektor pola lokal (lib/detectors) — jalan tanpa AI.
// Lapis 2: analisis AI via Fireworks Nexus (lib/ai/nexus.js) —
// stub sampai kupon builder tiba Senin 14 Des 2026.
// Chat pengguna tidak disimpan di server.
import { NextResponse } from "next/server";
import { runDetectors } from "../../../lib/detectors/index.js";
import { scoreFindings, LEVEL_ADVICE } from "../../../lib/scoring/score.js";
import { draftReply } from "../../../lib/replies/templates.js";
import { analyzeWithNexus } from "../../../lib/ai/nexus.js";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body bukan JSON valid." }, { status: 400 });
  }

  const chat = typeof body.chat === "string" ? body.chat.trim() : "";
  if (!chat) {
    return NextResponse.json(
      { error: "Chat kosong — tempel dulu percakapan pembelinya." },
      { status: 400 }
    );
  }
  if (chat.length > 20000) {
    return NextResponse.json(
      { error: "Chat terlalu panjang (maksimal 20.000 karakter)." },
      { status: 400 }
    );
  }

  const asset = typeof body.asset === "string" ? body.asset : "Umum";
  const referencePrice =
    typeof body.referencePrice === "number" && body.referencePrice > 0
      ? body.referencePrice
      : null;

  const findings = runDetectors(chat, { referencePrice });
  const { score, level } = scoreFindings(findings);
  const reply = draftReply(findings);

  let ai;
  try {
    ai = await analyzeWithNexus({ chat, asset, referencePrice, findings });
  } catch {
    ai = { available: false, reason: "Analisis AI tidak tersedia saat ini." };
  }

  return NextResponse.json({
    score,
    level,
    advice: LEVEL_ADVICE[level],
    findings,
    reply,
    ai,
  });
}
