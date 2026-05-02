type Tab = "learn" | "camera" | "translate" | "quiz" | "chat" | "about";

interface Props {
  onNavigate: (tab: Tab) => void;
}

const SECTIONS = [
  {
    id: "learn" as Tab,
    icon: "📚",
    title: "Learn Signs",
    color: "#7C5CFC",
    gradient: "linear-gradient(135deg, #7C5CFC22, #A78BFA11)",
    border: "#7C5CFC",
    desc: "Browse 50+ ISL vocabulary words, alphabets, and phrases with hand shape descriptions and translations in Hindi, Punjabi, and Tamil. Perfect for beginners starting their ISL journey.",
    badge: "50+ Signs",
  },
  {
    id: "camera" as Tab,
    icon: "📷",
    title: "Camera Recognition",
    color: "#22D3EE",
    gradient: "linear-gradient(135deg, #22D3EE22, #06B6D411)",
    border: "#22D3EE",
    desc: "Use your webcam to detect hand gestures in real time. The app reads your finger positions and maps them to ISL signs instantly — no internet needed for this feature.",
    badge: "Live Detection",
  },
  {
    id: "translate" as Tab,
    icon: "🔄",
    title: "Translate",
    color: "#F06292",
    gradient: "linear-gradient(135deg, #F0629222, #EC407A11)",
    border: "#F06292",
    desc: "Convert sentences between ISL and 6 Indian languages — Hindi, Punjabi, Tamil, Telugu, Bengali, Marathi. AI handles the grammar difference between SOV (ISL) and spoken language structure.",
    badge: "6 Languages",
  },
  {
    id: "quiz" as Tab,
    icon: "🧩",
    title: "Quiz",
    color: "#FBBF24",
    gradient: "linear-gradient(135deg, #FBBF2422, #F59E0B11)",
    border: "#FBBF24",
    desc: "Test your ISL knowledge with interactive multiple-choice questions. Each round shows a sign symbol with a description — pick the right word and track your accuracy score over time.",
    badge: "Track Progress",
  },
  {
    id: "chat" as Tab,
    icon: "🤖",
    title: "AI Tutor",
    color: "#34D399",
    gradient: "linear-gradient(135deg, #34D39922, #10B98111)",
    border: "#34D399",
    desc: "Chat with an AI trained specifically on ISL. Ask how to perform any sign, understand grammar rules, learn regional language equivalents, or explore ISL culture — get instant detailed answers.",
    badge: "Powered by Groq",
  },
  {
    id: "about" as Tab,
    icon: "ℹ️",
    title: "About",
    color: "#A78BFA",
    gradient: "linear-gradient(135deg, #A78BFA22, #8B5CF611)",
    border: "#A78BFA",
    desc: "Learn about the technology behind this app — how gesture recognition, regional language mapping, and AI work together to make ISL accessible for 18 million deaf individuals in India.",
    badge: "Our Mission",
  },
];

export default function Dashboard({ onNavigate }: Props) {
  return (
    <div className="flex flex-col gap-8 p-6 max-w-6xl mx-auto">
      <div className="text-center py-6">
        <div
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl text-4xl mb-4"
          style={{ background: "linear-gradient(135deg, #7C5CFC, #F06292)" }}
        >
          🤟
        </div>
        <h2 className="text-3xl font-black text-white mb-2">
          Welcome to{" "}
          <span style={{ background: "linear-gradient(135deg, #7C5CFC, #F06292)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            ISL AI
          </span>
        </h2>
        <p className="text-[#9B98C0] text-base max-w-xl mx-auto leading-relaxed">
          Your complete toolkit for learning, practicing, and translating Indian Sign Language — powered by AI.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => onNavigate(s.id)}
            className="text-left rounded-2xl overflow-hidden transition-all duration-200 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
            style={{ background: s.gradient, border: `1px solid ${s.border}40` }}
          >
            <div className="h-1" style={{ background: s.color }} />
            <div className="p-5 flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: `${s.color}20` }}
                >
                  {s.icon}
                </div>
                <span
                  className="text-xs font-bold px-2 py-1 rounded-full"
                  style={{ background: `${s.color}20`, color: s.color }}
                >
                  {s.badge}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{s.title}</h3>
                <p className="text-sm text-[#9B98C0] leading-relaxed">{s.desc}</p>
              </div>
              <div
                className="flex items-center gap-1 text-sm font-semibold mt-1"
                style={{ color: s.color }}
              >
                Open {s.title} →
              </div>
            </div>
          </button>
        ))}
      </div>

      <div
        className="rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4"
        style={{ background: "linear-gradient(135deg, #7C5CFC22, #F0629211)", border: "1px solid #7C5CFC40" }}
      >
        <div className="text-4xl">💡</div>
        <div className="flex-1 text-center sm:text-left">
          <p className="text-white font-bold mb-1">Quick Tip</p>
          <p className="text-[#9B98C0] text-sm">
            Start with <span style={{ color: "#7C5CFC" }}>Learn Signs</span> to build your vocabulary, then practice with the <span style={{ color: "#FBBF24" }}>Quiz</span>. Use the <span style={{ color: "#34D399" }}>AI Tutor</span> whenever you have questions.
          </p>
        </div>
        <button
          onClick={() => onNavigate("learn")}
          className="px-5 py-2 rounded-xl font-bold text-white text-sm whitespace-nowrap"
          style={{ background: "linear-gradient(135deg, #7C5CFC, #A78BFA)" }}
        >
          Get Started →
        </button>
      </div>
    </div>
  );
}
