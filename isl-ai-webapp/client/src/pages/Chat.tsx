import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "ai";
  content: string;
  isError?: boolean;
}

const QUICK_PROMPTS = [
  { text: "How to sign 'water'?",        color: "#7C5CFC" },
  { text: "What is ISL grammar?",         color: "#22D3EE" },
  { text: "ISL vs ASL differences?",      color: "#34D399" },
  { text: "Sign for 'I need a doctor'",   color: "#F06292" },
  { text: "Teach me alphabet A to E",     color: "#FBBF24" },
  { text: "How to sign numbers 1-5?",     color: "#A78BFA" },
];

const WELCOME = `Namaste! I am your ISL AI Tutor.

Ask me anything about Indian Sign Language:
  • How to perform a specific sign
  • ISL grammar rules (SOV structure)
  • Regional language translations
  • Differences between ISL and ASL
  • Tips for learning signs faster

I am ready to help you learn!`;

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: WELCOME },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<Array<{ role: string; content: string }>>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;
    setInput("");

    const newHistory = [...history, { role: "user", content: msg }];
    setHistory(newHistory);
    setMessages(prev => [...prev, { role: "user", content: msg }]);
    setLoading(true);
    setMessages(prev => [...prev, { role: "ai", content: "Thinking…" }]);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newHistory }),
      });
      const data = await res.json() as { reply?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "Request failed");
      const reply = data.reply || "";
      setHistory(prev => [...prev, { role: "assistant", content: reply }]);
      setMessages(prev => {
        const copy = [...prev];
        copy[copy.length - 1] = { role: "ai", content: reply };
        return copy;
      });
    } catch (e: unknown) {
      const errMsg = e instanceof Error ? e.message : "Something went wrong";
      setMessages(prev => {
        const copy = [...prev];
        copy[copy.length - 1] = { role: "ai", content: errMsg, isError: true };
        return copy;
      });
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    setMessages([{ role: "ai", content: WELCOME }]);
    setHistory([]);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto p-6 gap-4" style={{ height: "calc(100vh - 120px)" }}>
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">AI Tutor</h2>
        <p className="text-sm text-[#4A4870]">Ask anything about ISL signs, grammar, and regional language translations</p>
        <div className="h-px bg-[#2E3160] mt-4" />
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="text-xs text-[#4A4870] self-center">Quick:</span>
        {QUICK_PROMPTS.map((q, i) => (
          <button
            key={i}
            onClick={() => send(q.text)}
            disabled={loading}
            className="px-3 py-1 rounded-full text-xs font-medium border transition-all hover:opacity-80 disabled:opacity-40"
            style={{ color: q.color, borderColor: q.color, background: `${q.color}15` }}
          >
            {q.text}
          </button>
        ))}
      </div>

      <div
        className="flex-1 overflow-y-auto rounded-xl p-4 flex flex-col gap-4"
        style={{ background: "#12142A", border: "1px solid #2E3160" }}
      >
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : "flex-row"} animate-slide-up`}>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
              style={m.role === "ai"
                ? { background: "linear-gradient(135deg, #7C5CFC, #A78BFA)", color: "#fff" }
                : { background: "#1A1C38", color: "#A78BFA", border: "1px solid #2E3160" }}
            >
              {m.role === "ai" ? "🤖" : "U"}
            </div>
            <div
              className={`max-w-[80%] rounded-xl px-4 py-3 text-sm ${m.role === "user" ? "rounded-tr-sm" : "rounded-tl-sm"}`}
              style={m.role === "ai"
                ? { background: "#1A1C38", color: m.isError ? "#F87171" : "#E8E6FF", border: "1px solid #2E3160" }
                : { background: "linear-gradient(135deg, #7C5CFC22, #A78BFA11)", color: "#E8E6FF", border: "1px solid #7C5CFC44" }}
            >
              {m.role === "ai" && (
                <p className="text-xs font-semibold mb-1" style={{ color: m.isError ? "#F87171" : "#34D399" }}>
                  {m.isError ? "ERROR" : "ISL AI TUTOR"}
                </p>
              )}
              <pre className="whitespace-pre-wrap font-sans leading-relaxed">{m.content}</pre>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-3">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") send(); }}
          placeholder="Ask anything about ISL…"
          disabled={loading}
          className="flex-1 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors disabled:opacity-60"
          style={{ background: "#12142A", border: "1px solid #2E3160" }}
          onFocus={e => (e.currentTarget.style.borderColor = "#7C5CFC")}
          onBlur={e => (e.currentTarget.style.borderColor = "#2E3160")}
        />
        <button
          onClick={clearChat}
          className="px-4 py-3 rounded-xl text-sm transition-all hover:opacity-80"
          style={{ background: "#22254A", color: "#9B98C0" }}
        >
          Clear
        </button>
        <button
          onClick={() => send()}
          disabled={loading || !input.trim()}
          className="px-6 py-3 rounded-xl font-bold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50"
          style={{ background: loading ? "#22254A" : "linear-gradient(135deg, #7C5CFC, #A78BFA)" }}
        >
          {loading ? "…" : "Send"}
        </button>
      </div>
    </div>
  );
}
