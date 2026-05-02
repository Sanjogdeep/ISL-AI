export default function About() {
  const stats = [
    { num: "18M+", label: "Deaf in India",   color: "#7C5CFC" },
    { num: "6",    label: "Languages",        color: "#22D3EE" },
    { num: "50+",  label: "ISL Signs",        color: "#34D399" },
    { num: "Real", label: "Time Camera",      color: "#FBBF24" },
    { num: "Free", label: "AI Powered",       color: "#F06292" },
    { num: "SOV",  label: "Grammar Engine",   color: "#A78BFA" },
  ];

  const pipeline = [
    { num: "1", title: "Video Capture",        color: "#7C5CFC", desc: "Real-time webcam stream captures hand gestures at 30fps with frame normalization and noise filtering." },
    { num: "2", title: "Gesture Recognition",  color: "#22D3EE", desc: "Hand landmark detection maps finger positions to known ISL signs using finger state pattern matching." },
    { num: "3", title: "NLP Processing",       color: "#F06292", desc: "ISL gloss extraction and grammar correction converts sign sequences into structured text output." },
    { num: "4", title: "Language Mapping",     color: "#34D399", desc: "10,000+ ISL gesture-to-language annotation pairs covering 6 regional Indian languages." },
    { num: "5", title: "Grammar Engine",       color: "#FBBF24", desc: "Converts ISL SOV word order to the correct syntax of the target spoken language automatically." },
    { num: "6", title: "AI Translation",       color: "#A78BFA", desc: "Groq-powered Llama 3.3 AI generates natural, contextually accurate translations and sign explanations." },
  ];

  const features = [
    { icon: "🤟", title: "50+ ISL Signs",            color: "#7C5CFC", desc: "Vocabulary, alphabet, and common phrases with full hand descriptions." },
    { icon: "📷", title: "Camera Recognition",        color: "#22D3EE", desc: "Detect signs from your webcam without needing an internet connection." },
    { icon: "🔄", title: "Bidirectional Translation", color: "#F06292", desc: "Convert text to ISL or ISL descriptions back to any of 6 Indian languages." },
    { icon: "🧩", title: "Interactive Quiz",           color: "#FBBF24", desc: "Test your memory and track accuracy with multiple choice sign challenges." },
    { icon: "🤖", title: "AI Tutor",                  color: "#34D399", desc: "Ask anything about signs, grammar, or ISL culture and get instant answers." },
    { icon: "🌍", title: "6 Regional Languages",      color: "#A78BFA", desc: "Full support for Hindi, Punjabi, Tamil, Telugu, Bengali, and Marathi." },
  ];

  return (
    <div className="flex flex-col gap-8 p-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">About ISL AI</h2>
        <p className="text-sm text-[#4A4870]">Making Indian Sign Language accessible for everyone</p>
        <div className="h-px bg-[#2E3160] mt-4" />
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #7C5CFC40" }}>
        <div className="h-1" style={{ background: "linear-gradient(90deg, #7C5CFC, #F06292, #22D3EE)" }} />
        <div className="p-6" style={{ background: "linear-gradient(135deg, #7C5CFC15, #F0629208)" }}>
          <h3 className="text-lg font-bold text-white mb-3">Our Mission</h3>
          <p className="text-[#9B98C0] leading-relaxed">
            ISL AI bridges the communication gap between the{" "}
            <span className="text-white font-semibold">18 million deaf and hard-of-hearing individuals</span>{" "}
            in India and the broader population. By combining real-time gesture recognition with AI-powered translation across 6 regional Indian languages, we make ISL learning and communication accessible to anyone with a smartphone or computer.
          </p>
          <p className="text-[#9B98C0] leading-relaxed mt-3">
            Indian Sign Language follows{" "}
            <span className="text-[#A78BFA] font-semibold">SOV (Subject-Object-Verb)</span>{" "}
            grammar, which is structurally different from all major spoken Indian languages. Our grammar engine handles this transformation automatically so conversations flow naturally.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {stats.map(s => (
          <div key={s.label} className="rounded-xl overflow-hidden text-center" style={{ background: `${s.color}10`, border: `1px solid ${s.color}30` }}>
            <div className="h-1" style={{ background: s.color }} />
            <div className="p-4">
              <p className="text-2xl font-black" style={{ color: s.color }}>{s.num}</p>
              <p className="text-xs text-[#9B98C0] mt-1">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-bold text-white mb-4">App Features</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl p-4 flex gap-3 items-start" style={{ background: `${f.color}10`, border: `1px solid ${f.color}30` }}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0" style={{ background: `${f.color}20` }}>
                {f.icon}
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{f.title}</p>
                <p className="text-xs text-[#9B98C0] mt-1 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-white mb-4">How It Works</h3>
        <div className="flex flex-col gap-2">
          {pipeline.map((step) => (
            <div key={step.num} className="rounded-lg overflow-hidden flex items-stretch" style={{ border: `1px solid ${step.color}25` }}>
              <div className="w-1" style={{ background: step.color }} />
              <div className="w-10 flex items-center justify-center text-sm font-black shrink-0" style={{ color: step.color, background: `${step.color}15` }}>
                {step.num}
              </div>
              <div className="p-3 flex-1">
                <p className="font-semibold text-white text-sm">{step.title}</p>
                <p className="text-xs text-[#9B98C0] mt-0.5">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-white mb-4">Supported Languages</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { lang: "Hindi",   script: "हिन्दी",  color: "#F06292" },
            { lang: "Punjabi", script: "ਪੰਜਾਬੀ", color: "#FBBF24" },
            { lang: "Tamil",   script: "தமிழ்",  color: "#22D3EE" },
            { lang: "Telugu",  script: "తెలుగు", color: "#34D399" },
            { lang: "Bengali", script: "বাংলা",  color: "#A78BFA" },
            { lang: "Marathi", script: "मराठी",  color: "#7C5CFC" },
          ].map(l => (
            <div key={l.lang} className="rounded-lg p-4 flex items-center gap-3" style={{ background: `${l.color}10`, border: `1px solid ${l.color}30` }}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: `${l.color}20`, color: l.color }}>
                {l.script[0]}
              </div>
              <div>
                <p className="font-semibold text-white">{l.lang}</p>
                <p className="text-sm" style={{ color: l.color }}>{l.script}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center py-4">
        <p className="text-[#4A4870] text-sm">ISL AI — Built with React · TypeScript · Groq AI</p>
      </div>
    </div>
  );
}
