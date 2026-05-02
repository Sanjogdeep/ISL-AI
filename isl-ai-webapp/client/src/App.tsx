import { useState } from "react";
import Dashboard from "@/pages/Dashboard";
import Learn from "@/pages/Learn";
import Quiz from "@/pages/Quiz";
import Translate from "@/pages/Translate";
import Chat from "@/pages/Chat";
import Camera from "@/pages/Camera";
import About from "@/pages/About";

type Tab = "home" | "learn" | "camera" | "translate" | "quiz" | "chat" | "about";

const TABS: { id: Tab; label: string; icon: string; color: string }[] = [
  { id: "home",      label: "Home",        icon: "🏠", color: "#A78BFA" },
  { id: "learn",     label: "Learn",       icon: "📚", color: "#7C5CFC" },
  { id: "camera",    label: "Camera",      icon: "📷", color: "#22D3EE" },
  { id: "translate", label: "Translate",   icon: "🔄", color: "#F06292" },
  { id: "quiz",      label: "Quiz",        icon: "🧩", color: "#FBBF24" },
  { id: "chat",      label: "AI Tutor",    icon: "🤖", color: "#34D399" },
  { id: "about",     label: "About",       icon: "ℹ️",  color: "#A78BFA" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const activeColor = TABS.find(t => t.id === activeTab)?.color ?? "#7C5CFC";

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0B0C1A", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <header style={{ background: "#0F1128", borderBottom: `2px solid ${activeColor}` }}>
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-white text-sm"
              style={{ background: "linear-gradient(135deg, #7C5CFC, #F06292)" }}
            >
              🤟
            </div>
            <div>
              <h1 className="text-xl font-black leading-tight">
                <span style={{ background: "linear-gradient(135deg, #7C5CFC, #F06292)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  ISL AI
                </span>
              </h1>
              <p className="text-xs font-mono text-[#4A4870]">Indian Sign Language · AI Powered</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold font-mono"
              style={{ background: "rgba(52,211,153,0.1)", color: "#34D399", border: "1px solid #34D39966" }}
            >
              ● AI ONLINE
            </span>
            <span
              className="px-3 py-1 rounded-full text-xs font-bold font-mono"
              style={{ background: "rgba(124,92,252,0.1)", color: "#A78BFA", border: "1px solid #7C5CFC66" }}
            >
              ● 6 LANGUAGES
            </span>
          </div>
        </div>

        <nav style={{ background: "#12142A", borderTop: "1px solid #2E3160" }}>
          <div className="flex overflow-x-auto">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-2 px-4 py-3 text-sm font-semibold whitespace-nowrap transition-all relative"
                style={{
                  color: activeTab === tab.id ? tab.color : "#4A4870",
                  background: activeTab === tab.id ? `${tab.color}15` : "transparent",
                  borderBottom: activeTab === tab.id ? `2px solid ${tab.color}` : "2px solid transparent",
                }}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="flex-1 overflow-y-auto" style={{ background: "#0B0C1A" }}>
        {activeTab === "home"      && <Dashboard onNavigate={(t) => setActiveTab(t)} />}
        {activeTab === "learn"     && <Learn />}
        {activeTab === "camera"    && <Camera />}
        {activeTab === "translate" && <Translate />}
        {activeTab === "quiz"      && <Quiz />}
        {activeTab === "chat"      && <Chat />}
        {activeTab === "about"     && <About />}
      </main>
    </div>
  );
}
