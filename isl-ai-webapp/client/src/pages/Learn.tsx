import { useState } from "react";
import { WORDS, ALPHAS, PHRASES, DOMAINS, DOMAIN_COLORS, DOMAIN_BG } from "@/data/isl-data";

type LearnMode = "words" | "alpha" | "phrases";

export default function Learn() {
  const [mode, setMode] = useState<LearnMode>("words");
  const [domain, setDomain] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);

  const filteredWords = WORDS.filter(w => domain === "All" || w.dom === domain);
  const selectedWord = WORDS.find(w => w.w === selected);

  return (
    <div className="flex flex-col gap-6 p-6 max-w-6xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Learn Signs</h2>
        <p className="text-sm text-[#4A4870]">Browse ISL vocabulary with hand descriptions and regional translations in Hindi, Punjabi, and Tamil</p>
        <div className="h-px bg-[#2E3160] mt-4" />
      </div>

      
      <div className="flex gap-2">
        {(["words", "alpha", "phrases"] as LearnMode[]).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className="px-4 py-2 rounded-md text-sm font-semibold transition-all"
            style={mode === m
              ? { background: "#7C5CFC", color: "#fff" }
              : { background: "#22254A", color: "#9B98C0" }}
          >
            {m === "words" ? "Vocabulary" : m === "alpha" ? "Alphabet" : "Phrases"}
          </button>
        ))}
      </div>

      
      {mode === "words" && (
        <div className="flex flex-wrap gap-2">
          {DOMAINS.map(d => (
            <button
              key={d}
              onClick={() => setDomain(d)}
              className="px-3 py-1 rounded-full text-xs font-semibold border transition-all"
              style={domain === d
                ? { background: DOMAIN_COLORS[d] || "#7C5CFC", color: "#fff", borderColor: DOMAIN_COLORS[d] || "#7C5CFC" }
                : { background: "transparent", color: "#9B98C0", borderColor: "#2E3160" }}
            >
              {d}
            </button>
          ))}
        </div>
      )}

      
      {mode === "words" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filteredWords.map(word => (
            <button
              key={word.w}
              onClick={() => setSelected(selected === word.w ? null : word.w)}
              className="isl-card isl-card-hover p-4 text-left rounded-lg transition-all"
              style={selected === word.w ? { borderColor: DOMAIN_COLORS[word.dom], boxShadow: `0 0 12px ${DOMAIN_COLORS[word.dom]}30` } : {}}
            >
              <div className="text-3xl mb-2">{word.sym}</div>
              <div className="font-bold text-white">{word.w}</div>
              <div className="text-sm text-[#9B98C0] mt-1">{word.h}</div>
              <div
                className="domain-tag mt-2 inline-block"
                style={{ background: DOMAIN_BG[word.dom], color: DOMAIN_COLORS[word.dom] }}
              >
                {word.dom}
              </div>
            </button>
          ))}
        </div>
      )}

      
      {mode === "words" && selectedWord && (
        <div className="isl-card rounded-xl p-6 animate-slide-up" style={{ borderColor: DOMAIN_COLORS[selectedWord.dom] }}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-6xl">{selectedWord.sym}</div>
              <div>
                <h3 className="text-2xl font-bold text-white">{selectedWord.w}</h3>
                <div
                  className="domain-tag mt-1 inline-block"
                  style={{ background: DOMAIN_BG[selectedWord.dom], color: DOMAIN_COLORS[selectedWord.dom] }}
                >
                  {selectedWord.dom}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 rounded-lg" style={{ background: "#0B0C1A" }}>
            <p className="text-sm text-[#9B98C0] uppercase font-mono tracking-wider mb-1">How to sign</p>
            <p className="text-white">{selectedWord.desc}</p>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="p-3 rounded-lg" style={{ background: "#1A1C38" }}>
              <p className="text-xs text-[#9B98C0] mb-1">Hindi</p>
              <p className="text-white font-medium">{selectedWord.h}</p>
            </div>
            <div className="p-3 rounded-lg" style={{ background: "#1A1C38" }}>
              <p className="text-xs text-[#9B98C0] mb-1">Punjabi</p>
              <p className="text-white font-medium">{selectedWord.pb}</p>
            </div>
            <div className="p-3 rounded-lg" style={{ background: "#1A1C38" }}>
              <p className="text-xs text-[#9B98C0] mb-1">Tamil</p>
              <p className="text-white font-medium">{selectedWord.ta}</p>
            </div>
          </div>
        </div>
      )}

      
      {mode === "alpha" && (
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
          {ALPHAS.map(a => (
            <button
              key={a.l}
              onClick={() => setSelected(selected === a.l ? null : a.l)}
              className="isl-card isl-card-hover p-4 text-center rounded-lg flex flex-col items-center gap-1 transition-all"
              style={selected === a.l ? { borderColor: "#7C5CFC", boxShadow: "0 0 12px rgba(124,92,252,0.3)" } : {}}
            >
              <div className="text-2xl font-bold text-white">{a.l}</div>
              <div className="text-sm text-[#A78BFA]">{a.h}</div>
            </button>
          ))}
        </div>
      )}
      {mode === "alpha" && selected && ALPHAS.find(a => a.l === selected) && (
        <div className="isl-card rounded-xl p-6 animate-slide-up border-[#7C5CFC]" style={{ borderColor: "#7C5CFC" }}>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-xl flex items-center justify-center text-5xl font-black text-white"
              style={{ background: "linear-gradient(135deg, #7C5CFC, #A78BFA)" }}>
              {selected}
            </div>
            <div>
              <div className="text-3xl font-bold text-[#A78BFA] mb-1">{ALPHAS.find(a => a.l === selected)?.h}</div>
              <p className="text-[#9B98C0] mt-2">{ALPHAS.find(a => a.l === selected)?.d}</p>
            </div>
          </div>
        </div>
      )}

      
      {mode === "phrases" && (
        <div className="flex flex-col gap-3">
          {PHRASES.map((ph, i) => (
            <div key={i} className="isl-card isl-card-hover rounded-lg p-4 flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold shrink-0"
                style={{ background: DOMAIN_BG[ph.d], color: DOMAIN_COLORS[ph.d] }}
              >
                {i + 1}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white">{ph.p}</p>
                <p className="text-sm text-[#9B98C0] mt-1">{ph.h}</p>
              </div>
              <div
                className="domain-tag self-start shrink-0"
                style={{ background: DOMAIN_BG[ph.d], color: DOMAIN_COLORS[ph.d] }}
              >
                {ph.d}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
