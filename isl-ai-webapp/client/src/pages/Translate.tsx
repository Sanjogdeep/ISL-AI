import { useState } from "react";
import { LANGS, PHRASES } from "@/data/isl-data";

type Direction = "text2isl" | "isl2text";

export default function Translate() {
  const [lang, setLang] = useState("Hindi");
  const [direction, setDirection] = useState<Direction>("text2isl");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const translate = async () => {
    const text = input.trim();
    if (!text) return;
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/ai/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, lang, direction }),
      });
      const data = await res.json() as { reply?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "Translation failed");
      setOutput(data.reply || "");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Translation failed");
    } finally {
      setLoading(false);
    }
  };

  const clear = () => { setInput(""); setOutput(""); setError(""); };

  const inLabel  = direction === "text2isl" ? `${lang} Text` : "ISL Description";
  const outLabel = direction === "text2isl" ? "ISL Output"  : `${lang} Output`;

  return (
    <div className="flex flex-col gap-6 p-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Translate</h2>
        <p className="text-sm text-[#4A4870]">Convert between text and ISL in 6 Indian languages — AI handles the grammar automatically</p>
        <div className="h-px bg-[#2E3160] mt-4" />
      </div>

      <div className="rounded-xl overflow-hidden" style={{ border: "1px solid #F0629240" }}>
        <div className="h-1" style={{ background: "linear-gradient(90deg, #F06292, #7C5CFC)" }} />
        <div className="p-4 flex flex-wrap items-center gap-4" style={{ background: "#F0629208" }}>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-[#4A4870] font-semibold">LANGUAGE:</span>
            <div className="flex flex-wrap gap-1">
              {LANGS.map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="px-3 py-1 rounded text-xs font-semibold transition-all"
                  style={lang === l
                    ? { background: "#F06292", color: "#fff" }
                    : { background: "#22254A", color: "#9B98C0" }}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setDirection(direction === "text2isl" ? "isl2text" : "text2isl")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ml-auto"
            style={{ background: "#22254A", color: "#F06292", border: "1px solid #F0629240" }}
          >
            <span>{direction === "text2isl" ? `${lang} → ISL` : `ISL → ${lang}`}</span>
            <span>⇄</span>
          </button>
        </div>
      </div>

      <div>
        <p className="text-xs text-[#4A4870] font-semibold mb-2">QUICK EXAMPLES:</p>
        <div className="flex flex-wrap gap-2">
          {PHRASES.slice(0, 6).map((ph, i) => (
            <button
              key={i}
              onClick={() => { setInput(ph.p); setDirection("text2isl"); }}
              className="px-3 py-1 rounded-full text-xs border transition-all hover:border-[#F06292] hover:text-[#F06292]"
              style={{ background: "transparent", color: "#9B98C0", borderColor: "#2E3160" }}
            >
              {ph.p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-[#4A4870] uppercase tracking-wide">Input — {inLabel}</label>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={direction === "text2isl" ? `Type in ${lang} here...` : "Enter ISL gloss or description..."}
            className="w-full rounded-xl p-4 text-white text-sm font-sans resize-none outline-none transition-colors"
            style={{ background: "#12142A", border: "1px solid #2E3160", minHeight: "180px" }}
            onFocus={e => (e.currentTarget.style.borderColor = "#F06292")}
            onBlur={e => (e.currentTarget.style.borderColor = "#2E3160")}
            onKeyDown={e => { if (e.key === "Enter" && e.ctrlKey) translate(); }}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-[#4A4870] uppercase tracking-wide">Output — {outLabel}</label>
          <div
            className="w-full rounded-xl p-4 text-sm font-sans overflow-y-auto"
            style={{ background: "#12142A", border: "1px solid #2E3160", minHeight: "180px", color: error ? "#F87171" : "#E8E6FF" }}
          >
            {loading ? (
              <div className="flex items-center gap-2 text-[#9B98C0]">
                <span className="animate-pulse">●</span>
                <span className="animate-pulse" style={{ animationDelay: "0.2s" }}>●</span>
                <span className="animate-pulse" style={{ animationDelay: "0.4s" }}>●</span>
                <span className="ml-2">Translating…</span>
              </div>
            ) : error ? (
              <div>
                <p className="font-semibold text-[#F87171] mb-1">Error</p>
                <p className="text-sm">{error}</p>
              </div>
            ) : output ? (
              <pre className="whitespace-pre-wrap font-sans">{output}</pre>
            ) : (
              <p className="text-[#4A4870]">Translation will appear here…</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={translate}
          disabled={loading || !input.trim()}
          className="flex-1 py-3 rounded-xl font-bold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: loading ? "#22254A" : "linear-gradient(135deg, #F06292, #7C5CFC)" }}
        >
          {loading ? "Translating…" : "Translate →"}
        </button>
        <button
          onClick={clear}
          className="px-5 py-3 rounded-xl font-semibold transition-all hover:opacity-80"
          style={{ background: "#22254A", color: "#9B98C0" }}
        >
          Clear
        </button>
      </div>

      <p className="text-xs text-center text-[#4A4870]">Tip: Press Ctrl+Enter to translate</p>
    </div>
  );
}
