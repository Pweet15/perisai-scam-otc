"use client";

import { useEffect, useRef, useState } from "react";
import { SAMPLE_CASES, CONTROL_SAMPLE } from "../lib/samples.js";

const HISTORY_KEY = "perisai-scam-otc-history";
const MAX_CHARS = 20000;

function levelClass(level) {
  return level.toLowerCase();
}

const SEVERITY_LABEL = {
  critical: "Kritis",
  high: "Tinggi",
  medium: "Sedang",
  low: "Rendah",
};

function ShieldMark() {
  return (
    <svg
      className="shield-mark"
      viewBox="0 0 48 48"
      role="img"
      aria-label="Perisai"
    >
      <path
        d="M24 3 7 9v13c0 11 7.2 19.4 17 23 9.8-3.6 17-12 17-23V9L24 3z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="m16.5 24.5 5.5 5.5 10-11"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  const [chat, setChat] = useState("");
  const [asset, setAsset] = useState("ITLG");
  const [referencePrice, setReferencePrice] = useState("0.0025");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [replyLang, setReplyLang] = useState("id");
  const [history, setHistory] = useState([]);
  const resultRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      if (Array.isArray(saved)) setHistory(saved);
    } catch {
      // riwayat rusak diabaikan
    }
  }, []);

  async function analyze(e) {
    e.preventDefault();
    if (loading || !chat.trim()) return;
    setLoading(true);
    setError("");
    setCopied("");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat,
          asset,
          referencePrice: parseFloat(referencePrice) || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analisis gagal.");
      setResult(data);
      const entry = {
        at: new Date().toISOString(),
        asset,
        score: data.score,
        level: data.level,
        preview: chat.slice(0, 80),
      };
      const next = [entry, ...history].slice(0, 20);
      setHistory(next);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Tidak bisa terhubung ke server. Cek koneksi lalu coba lagi."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  function loadSample(sample) {
    setChat(sample.chat);
    setAsset(sample.asset);
    setReferencePrice(String(sample.referencePrice));
    setResult(null);
    setError("");
    setCopied("");
  }

  function clearAll() {
    setChat("");
    setResult(null);
    setError("");
    setCopied("");
  }

  function clearHistory() {
    setHistory([]);
    localStorage.removeItem(HISTORY_KEY);
  }

  async function copyText(key, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
    } catch {
      // Fallback untuk browser yang memblokir clipboard API
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(key);
      } catch {
        setCopied("");
      }
      document.body.removeChild(ta);
    }
  }

  const overLimit = chat.length > MAX_CHARS;

  return (
    <main>
      <header className="hero">
        <ShieldMark />
        <h1>Perisai Scam OTC</h1>
        <p className="tagline">
          Tempel chat pembeli, dapat skor risiko scam dan draf balasan aman —
          sebelum kamu kirim token apa pun.
        </p>
        <ol className="steps">
          <li>
            <span>1</span> Tempel chat
          </li>
          <li>
            <span>2</span> Periksa
          </li>
          <li>
            <span>3</span> Salin balasan
          </li>
        </ol>
      </header>

      <form className="card" onSubmit={analyze}>
        <div className="field-head">
          <label htmlFor="chat">Chat pembeli</label>
          {chat && (
            <button className="text-btn" type="button" onClick={clearAll}>
              Bersihkan
            </button>
          )}
        </div>
        <textarea
          id="chat"
          value={chat}
          onChange={(e) => setChat(e.target.value)}
          placeholder="Tempel percakapan dengan pembeli di sini…"
          required
          aria-describedby="chat-meta"
        />
        <p className="note chat-meta" id="chat-meta">
          {chat.length > 0
            ? `${chat.length.toLocaleString("id-ID")} / ${MAX_CHARS.toLocaleString("id-ID")} karakter`
            : "Belum ada chat. Tempel dari Telegram, WhatsApp, atau Facebook."}
          {overLimit && (
            <strong className="over-limit">
              {" "}
              Terlalu panjang — potong bagian yang tidak penting.
            </strong>
          )}
        </p>

        <p className="samples-label">
          Belum punya contoh? Coba kasus nyata yang dianonimkan:
        </p>
        <div className="samples">
          {SAMPLE_CASES.map((s) => (
            <button key={s.id} type="button" onClick={() => loadSample(s)}>
              {s.label}
            </button>
          ))}
          <button
            className="sample-control"
            type="button"
            onClick={() => loadSample(CONTROL_SAMPLE)}
          >
            {CONTROL_SAMPLE.label}
          </button>
        </div>

        <div className="row">
          <div>
            <label htmlFor="asset">Aset yang dijual</label>
            <select
              id="asset"
              value={asset}
              onChange={(e) => setAsset(e.target.value)}
            >
              <option value="ITLG">ITLG</option>
              <option value="Umum">Token lain / umum</option>
            </select>
          </div>
          <div>
            <label htmlFor="price">Harga pasar acuan (USD/token)</label>
            <input
              id="price"
              type="number"
              step="any"
              min="0"
              inputMode="decimal"
              value={referencePrice}
              onChange={(e) => setReferencePrice(e.target.value)}
            />
          </div>
        </div>

        <button
          className="primary"
          type="submit"
          disabled={loading || !chat.trim() || overLimit}
        >
          {loading ? (
            <>
              <span className="spinner" aria-hidden="true" /> Memeriksa…
            </>
          ) : (
            "Periksa Chat Ini"
          )}
        </button>
        {error && (
          <p className="error-box" role="alert">
            {error}
          </p>
        )}
        <p className="note privacy">
          Chat yang kamu tempel tidak disimpan di server. Riwayat penilaian
          hanya tersimpan di browser ini.
        </p>
      </form>

      {!result && !loading && (
        <section className="card empty-state" aria-label="Cara kerja">
          <h2>Yang diperiksa</h2>
          <ul className="pattern-list">
            <li>Permintaan seed phrase / private key</li>
            <li>Token bayaran palsu (nama tiruan, kontrak asing)</li>
            <li>Tuntutan kirim token dulu, termasuk “test transfer”</li>
            <li>Menolak bayar dulu dan menolak escrow/rekber</li>
            <li>Harga tawaran jauh di atas pasar</li>
            <li>Link marketplace/P2P tidak dikenal</li>
            <li>Bukti bayar hanya screenshot</li>
            <li>Tekanan, ultimatum, dan ancaman</li>
          </ul>
          <p className="note">
            Hasil penilaian dan draf balasan akan muncul di sini setelah kamu
            menekan “Periksa Chat Ini”.
          </p>
        </section>
      )}

      {loading && (
        <section className="card empty-state" aria-live="polite">
          <p className="loading-line">
            <span className="spinner" aria-hidden="true" /> Memeriksa pola
            scam di chat…
          </p>
        </section>
      )}

      {result && (
        <section
          className={`card result result-${levelClass(result.level)}`}
          aria-live="polite"
          ref={resultRef}
        >
          <div className="score-head">
            <div
              className={`score-ring level-${levelClass(result.level)}`}
              style={{ "--score": result.score }}
              role="img"
              aria-label={`Skor risiko ${result.score} dari 100, level ${result.level}`}
            >
              <div className="score-inner">
                <span className="num">{result.score}</span>
                <span className="of">dari 100</span>
              </div>
            </div>
            <div className="score-text">
              <span className={`badge badge-${levelClass(result.level)}`}>
                {result.level}
              </span>
              <p>{result.advice}</p>
            </div>
          </div>

          <div
            className="meter"
            role="img"
            aria-label={`Meter risiko: ${result.score} dari 100`}
          >
            <div
              className={`meter-fill level-bg-${levelClass(result.level)}`}
              style={{ width: `${result.score}%` }}
            />
          </div>
          <div className="meter-labels" aria-hidden="true">
            <span>Aman</span>
            <span>Waspada</span>
            <span>Bahaya</span>
          </div>

          {result.ai && !result.ai.available && (
            <p className="note ai-note">{result.ai.reason}</p>
          )}
          {result.ai && result.ai.available && result.ai.summary && (
            <p className="ai-note">{result.ai.summary}</p>
          )}

          <h2>Alasan penilaian</h2>
          {result.findings.length === 0 && (
            <p className="note">
              Tidak ada pola scam yang terdeteksi dari detektor pola lokal.
              Tetap verifikasi pembayaran on-chain sebelum kirim token.
            </p>
          )}
          {result.findings.map((f) => (
            <article className="finding" key={f.id}>
              <h3>
                {f.title}
                <span className={`sev sev-${f.severity}`}>
                  {SEVERITY_LABEL[f.severity] || f.severity}
                </span>
              </h3>
              <p>{f.explanation}</p>
              {f.evidence?.length > 0 && (
                <p className="evidence">
                  Bukti di chat:{" "}
                  {f.evidence.map((e, i) => (
                    <code key={i}>{e}</code>
                  ))}
                </p>
              )}
            </article>
          ))}

          <h2>Draf balasan aman</h2>
          <div className="reply-tabs" role="tablist" aria-label="Bahasa balasan">
            <button
              type="button"
              role="tab"
              aria-selected={replyLang === "id"}
              className={replyLang === "id" ? "tab active" : "tab"}
              onClick={() => setReplyLang("id")}
            >
              Bahasa Indonesia
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={replyLang === "en"}
              className={replyLang === "en" ? "tab active" : "tab"}
              onClick={() => setReplyLang("en")}
            >
              English
            </button>
          </div>
          <div className="reply-box">{result.reply[replyLang]}</div>
          <button
            className="copy"
            type="button"
            onClick={() => copyText(replyLang, result.reply[replyLang])}
          >
            {copied === replyLang
              ? "Tersalin ✓"
              : replyLang === "id"
                ? "Salin balasan (ID)"
                : "Salin balasan (EN)"}
          </button>
        </section>
      )}

      {history.length > 0 && (
        <section className="card">
          <div className="field-head">
            <h2>Riwayat penilaian</h2>
            <button className="text-btn" type="button" onClick={clearHistory}>
              Hapus riwayat
            </button>
          </div>
          <p className="note">Tersimpan di browser ini saja, tidak di server.</p>
          {history.map((h, i) => (
            <div className="history-item" key={i}>
              <span className="history-text">
                {new Date(h.at).toLocaleString("id-ID")} · {h.asset} ·{" "}
                {h.preview}…
              </span>
              <span className={`badge badge-${levelClass(h.level)}`}>
                {h.level} {h.score}
              </span>
            </div>
          ))}
        </section>
      )}

      <footer>
        <p className="golden-rule">
          Aturan emas: jangan pernah kirim token sebelum bayaran resmi
          terkonfirmasi on-chain, atau dana masuk escrow/rekber pilihanmu.
        </p>
        <p>
          Perisai Scam OTC · Fireworks Ultra-fast Buildathon 2026 · Skor
          adalah alat bantu, bukan jaminan — keputusan akhir tetap di kamu.
        </p>
      </footer>
    </main>
  );
}
