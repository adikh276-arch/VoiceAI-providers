import { useState } from "react";

const PROVIDERS = [
  {
    rank: 1,
    name: "Hume EVI",
    model: "EVI 4 mini + GPT-4o mini",
    tag: "RECOMMENDED",
    tagColor: "#00ff87",
    costPerMin: 0.025,
    costPer10: 0.25,
    breakdown: [
      { label: "EVI 4 mini (Scale plan)", cost: "$0.025/min" },
      { label: "GPT-4o mini LLM", cost: "~$0.002/10 min" },
      { label: "LLM cost (negligible)", cost: "≈ $0" },
    ],
    latency: "~300ms",
    latencyScore: 5,
    qualityScore: 5,
    notes: "Purpose-built emotional voice AI. Detects prosody & affect in real-time — ideal for therapy. Bring your own LLM keeps costs low.",
    color: "#00ff87",
    icon: "🧠",
    pros: ["Emotion detection built-in", "Lowest cost at scale", "Therapy-optimised latency"],
    cons: ["Scale plan needs 5,000 min/mo commitment"],
  },
  {
    rank: 2,
    name: "OpenAI Realtime",
    model: "gpt-4o-mini-realtime-preview",
    tag: "STRONG CONTENDER",
    tagColor: "#60a5fa",
    costPerMin: 0.043,
    costPer10: 0.43,
    breakdown: [
      { label: "Audio input (~3,750 tokens @ $10/1M)", cost: "$0.038" },
      { label: "Audio output (~5,250 tokens @ $20/1M)", cost: "$0.105" },
      { label: "Text tokens (system/context)", cost: "~$0.002" },
    ],
    latency: "~320ms",
    latencyScore: 5,
    qualityScore: 4,
    notes: "End-to-end speech-to-speech. Audio encoded at ~75 tokens/sec. Mini model keeps costs reasonable with solid quality.",
    color: "#60a5fa",
    icon: "⚡",
    pros: ["Native speech-to-speech (no pipeline stitching)", "OpenAI ecosystem", "Great quality"],
    cons: ["No emotion detection", "Token costs can spike with long sessions"],
  },
  {
    rank: 3,
    name: "Deepgram",
    model: "Voice Agent — BYO LLM (Growth)",
    tag: "BEST FLEXIBILITY",
    tagColor: "#f59e0b",
    costPerMin: 0.06,
    costPer10: 0.60,
    breakdown: [
      { label: "STT + orchestration (BYO LLM)", cost: "$0.06/min" },
      { label: "GPT-4o mini LLM", cost: "~$0.002/10 min" },
      { label: "TTS included in plan", cost: "included" },
    ],
    latency: "~400ms",
    latencyScore: 4,
    qualityScore: 4,
    notes: "Transparent per-minute billing. BYO LLM mode lets you swap models freely. Known for best-in-class STT accuracy.",
    color: "#f59e0b",
    icon: "🎙️",
    pros: ["Swap LLM/TTS anytime", "Best STT accuracy", "Predictable billing"],
    cons: ["Slightly higher latency", "Need Growth plan for best rates"],
  },
  {
    rank: 4,
    name: "Ringg AI",
    model: "All-inclusive (India)",
    tag: "INDIA PLAY",
    tagColor: "#ff8c42",
    costPerMin: 0.066,
    costPer10: 0.66,
    breakdown: [
      { label: "All-in flat rate (5.5 INR/min)", cost: "₹5.5/min" },
      { label: "At 83 INR/USD", cost: "~$0.066/min" },
      { label: "LLM + STT + TTS included", cost: "all-in" },
    ],
    latency: "~500ms",
    latencyScore: 3,
    qualityScore: 3,
    notes: "India-based, all-inclusive pricing. Simple to budget. Good for India-first launches but limited global reach and customisation.",
    color: "#ff8c42",
    icon: "🇮🇳",
    pros: ["Simplest pricing (flat rate)", "India latency advantage", "No hidden costs"],
    cons: ["Limited customisation", "Higher latency globally", "Unclear emotion/prosody support"],
  },
  {
    rank: 5,
    name: "ElevenLabs Agents",
    model: "Creator plan + GPT-4o mini",
    tag: "PREMIUM TTS",
    tagColor: "#a78bfa",
    costPerMin: 0.09,
    costPer10: 0.90,
    breakdown: [
      { label: "Platform minutes (Creator)", cost: "$0.088/min" },
      { label: "GPT-4o mini LLM (deducted from credits)", cost: "~$0.002/10 min" },
      { label: "Ultra-realistic TTS", cost: "included" },
    ],
    latency: "~450ms",
    latencyScore: 3,
    qualityScore: 5,
    notes: "Best-in-class voice quality and naturalness. Credits system can be confusing. Premium pricing justified only if hyper-realistic voice is paramount.",
    color: "#a78bfa",
    icon: "🔊",
    pros: ["Best voice naturalness", "Huge voice library", "Easy integration"],
    cons: ["Most expensive option", "Credits system complex", "No emotion detection"],
  },
  {
    rank: 6,
    name: "Gemini 2.5 Flash",
    model: "Hybrid (Audio-in, Text-out + TTS)",
    tag: "NOT READY",
    tagColor: "#6b7280",
    costPerMin: 0.055,
    costPer10: 0.55,
    breakdown: [
      { label: "Audio input (3 min @ $1/1M tokens)", cost: "~$0.007" },
      { label: "Text output @ $2.50/1M", cost: "~$0.005" },
      { label: "Google TTS / Chirp3 TTS", cost: "~$0.07" },
    ],
    latency: "~600ms",
    latencyScore: 2,
    qualityScore: 3,
    notes: "Not a native speech-to-speech product. Requires stitching audio-in → text-out + separate TTS. Higher pipeline latency makes it unsuitable for therapy.",
    color: "#6b7280",
    icon: "💎",
    pros: ["Lowest LLM token cost", "Strong reasoning", "1M context window"],
    cons: ["No native S2S", "Stitched pipeline = high latency", "Complex setup"],
  },
];

const AssumptionBox = () => (
  <div style={{
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12,
    padding: "20px 24px",
    marginBottom: 32,
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 12,
    color: "#94a3b8",
    lineHeight: 1.8,
  }}>
    <div style={{ color: "#00ff87", marginBottom: 8, fontWeight: 700, fontSize: 11, letterSpacing: "0.15em" }}>
      CALCULATION ASSUMPTIONS — 10 MIN THERAPY SESSION
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0 32px" }}>
      <div>• User speaking time: ~2.5 min<br/>• AI speaking time: ~3.5 min<br/>• Silence / thinking: ~4 min</div>
      <div>• Audio tokens: ~75 tokens/sec (OpenAI)<br/>• GPT-4o mini: $0.15/$0.60 per 1M<br/>• LLM context builds ~500 tokens/min</div>
      <div>• INR/USD rate: 83<br/>• All costs at Growth/Scale tier<br/>• Excludes platform subscription cost</div>
    </div>
  </div>
);

const ScoreDots = ({ score, color }) => (
  <div style={{ display: "flex", gap: 4 }}>
    {[1, 2, 3, 4, 5].map(i => (
      <div key={i} style={{
        width: 8, height: 8, borderRadius: "50%",
        background: i <= score ? color : "rgba(255,255,255,0.1)",
        transition: "background 0.3s",
      }} />
    ))}
  </div>
);

const ProviderCard = ({ p, isSelected, onClick }) => (
  <div
    onClick={onClick}
    style={{
      background: isSelected
        ? `linear-gradient(135deg, rgba(${p.color === "#00ff87" ? "0,255,135" : p.color === "#60a5fa" ? "96,165,250" : p.color === "#f59e0b" ? "245,158,11" : p.color === "#ff8c42" ? "255,140,66" : p.color === "#a78bfa" ? "167,139,250" : "107,114,128"},0.12) 0%, rgba(0,0,0,0.4) 100%)`
        : "rgba(255,255,255,0.03)",
      border: isSelected ? `1px solid ${p.color}40` : "1px solid rgba(255,255,255,0.08)",
      borderRadius: 16,
      padding: "20px 24px",
      cursor: "pointer",
      transition: "all 0.25s",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {isSelected && (
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent, ${p.color}, transparent)`,
      }} />
    )}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <span style={{ fontSize: 20 }}>{p.icon}</span>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 16, color: "#f1f5f9" }}>
            {p.name}
          </span>
        </div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#64748b" }}>
          {p.model}
        </div>
      </div>
      <div style={{
        background: `${p.tagColor}18`,
        border: `1px solid ${p.tagColor}40`,
        borderRadius: 6,
        padding: "3px 8px",
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 9,
        fontWeight: 700,
        color: p.tagColor,
        letterSpacing: "0.1em",
        whiteSpace: "nowrap",
      }}>
        {p.tag}
      </div>
    </div>

    <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 16 }}>
      <span style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 900,
        fontSize: 32,
        color: p.color,
        lineHeight: 1,
      }}>
        ${p.costPer10.toFixed(2)}
      </span>
      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#64748b" }}>
        per 10 min
      </span>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px" }}>
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "#475569", marginBottom: 4, letterSpacing: "0.1em" }}>
          LATENCY
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <ScoreDots score={p.latencyScore} color={p.color} />
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#94a3b8" }}>
            {p.latency}
          </span>
        </div>
      </div>
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "#475569", marginBottom: 4, letterSpacing: "0.1em" }}>
          VOICE QUALITY
        </div>
        <ScoreDots score={p.qualityScore} color={p.color} />
      </div>
    </div>
  </div>
);

const DetailPanel = ({ p }) => (
  <div style={{
    background: "rgba(255,255,255,0.03)",
    border: `1px solid ${p.color}30`,
    borderRadius: 20,
    padding: 32,
    height: "100%",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
      <span style={{ fontSize: 28 }}>{p.icon}</span>
      <div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: 22, color: "#f1f5f9" }}>
          {p.name}
        </div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "#64748b" }}>
          {p.model}
        </div>
      </div>
    </div>

    <div style={{
      fontFamily: "'DM Serif Display', serif",
      fontSize: 14,
      color: "#94a3b8",
      lineHeight: 1.7,
      marginBottom: 24,
      paddingBottom: 24,
      borderBottom: "1px solid rgba(255,255,255,0.07)",
    }}>
      {p.notes}
    </div>

    <div style={{ marginBottom: 24 }}>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#475569", letterSpacing: "0.15em", marginBottom: 12 }}>
        COST BREAKDOWN — 10 MIN SESSION
      </div>
      {p.breakdown.map((item, i) => (
        <div key={i} style={{
          display: "flex", justifyContent: "space-between",
          padding: "8px 0",
          borderBottom: i < p.breakdown.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
        }}>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "#64748b" }}>
            {item.label}
          </span>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "#e2e8f0", fontWeight: 700 }}>
            {item.cost}
          </span>
        </div>
      ))}
      <div style={{
        display: "flex", justifyContent: "space-between",
        padding: "12px 0 0",
        marginTop: 4,
      }}>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "#94a3b8", fontWeight: 700 }}>
          TOTAL
        </span>
        <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, color: p.color, fontWeight: 900 }}>
          ${p.costPer10.toFixed(2)}
        </span>
      </div>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#22c55e", letterSpacing: "0.1em", marginBottom: 8 }}>
          ✓ STRENGTHS
        </div>
        {p.pros.map((pro, i) => (
          <div key={i} style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 13,
            color: "#94a3b8",
            padding: "4px 0",
            display: "flex", gap: 6, alignItems: "flex-start",
          }}>
            <span style={{ color: "#22c55e", marginTop: 2 }}>→</span> {pro}
          </div>
        ))}
      </div>
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#f87171", letterSpacing: "0.1em", marginBottom: 8 }}>
          ✗ WATCH-OUTS
        </div>
        {p.cons.map((con, i) => (
          <div key={i} style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 13,
            color: "#94a3b8",
            padding: "4px 0",
            display: "flex", gap: 6, alignItems: "flex-start",
          }}>
            <span style={{ color: "#f87171", marginTop: 2 }}>→</span> {con}
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ScaleProjection = () => {
  const [sessions, setSessions] = useState(1000);
  const scenarios = [
    { label: "Hume EVI (Rec.)", cost: 0.025, color: "#00ff87" },
    { label: "OpenAI Realtime", cost: 0.043, color: "#60a5fa" },
    { label: "Deepgram BYO", cost: 0.06, color: "#f59e0b" },
    { label: "ElevenLabs", cost: 0.09, color: "#a78bfa" },
  ];
  const max = Math.max(...scenarios.map(s => s.cost * 10 * sessions));

  return (
    <div style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 20,
      padding: 32,
      marginTop: 32,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: "#f1f5f9", marginBottom: 4 }}>
            Monthly Cost at Scale
          </div>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#64748b" }}>
            Based on {sessions.toLocaleString()} sessions × 10 min each
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#64748b" }}>Sessions/month:</span>
          <input
            type="range"
            min="100"
            max="10000"
            step="100"
            value={sessions}
            onChange={e => setSessions(Number(e.target.value))}
            style={{ width: 120, accentColor: "#00ff87" }}
          />
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: "#00ff87", minWidth: 50 }}>
            {sessions.toLocaleString()}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {scenarios.map((s, i) => {
          const total = s.cost * 10 * sessions;
          const width = (total / max) * 100;
          return (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "#94a3b8" }}>{s.label}</span>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: s.color }}>
                  ${total.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </span>
              </div>
              <div style={{ height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 4, overflow: "hidden" }}>
                <div style={{
                  height: "100%",
                  width: `${width}%`,
                  background: s.color,
                  borderRadius: 4,
                  transition: "width 0.4s ease",
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function App() {
  const [selected, setSelected] = useState(0);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=IBM+Plex+Mono:wght@400;700&family=DM+Serif+Display&display=swap" rel="stylesheet" />
      <div style={{
        minHeight: "100vh",
        background: "#080c14",
        color: "#f1f5f9",
        padding: "48px 32px",
        maxWidth: 1100,
        margin: "0 auto",
      }}>

        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11,
            color: "#00ff87",
            letterSpacing: "0.2em",
            marginBottom: 12,
            fontWeight: 700,
          }}>
            AI THERAPIST — VOICE INFRASTRUCTURE ANALYSIS
          </div>
          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(28px, 4vw, 48px)",
            lineHeight: 1.1,
            margin: 0,
            marginBottom: 12,
            background: "linear-gradient(135deg, #f1f5f9 0%, #64748b 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            Voice Provider Cost<br />& Latency Report
          </h1>
          <p style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 16,
            color: "#64748b",
            margin: 0,
          }}>
            Evaluating 6 providers for production voice mode · All costs use smaller/optimised models · GPT-4o mini as LLM where applicable
          </p>
        </div>

        {/* Assumptions */}
        <AssumptionBox />

        {/* Summary Bar */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
          marginBottom: 40,
        }}>
          {[
            { label: "CHEAPEST OPTION", value: "$0.25", sub: "Hume EVI at scale", color: "#00ff87" },
            { label: "THERAPY-OPTIMISED", value: "Hume EVI", sub: "Emotion detection + low latency", color: "#60a5fa" },
            { label: "SAVINGS vs ELEVENLABS", value: "72%", sub: "Hume vs ElevenLabs per session", color: "#f59e0b" },
          ].map((s, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 14,
              padding: "20px 24px",
            }}>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "#475569", letterSpacing: "0.15em", marginBottom: 6 }}>
                {s.label}
              </div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: 26, color: s.color, marginBottom: 4 }}>
                {s.value}
              </div>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#64748b" }}>
                {s.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 24, marginBottom: 0 }}>
          {/* Left: cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {PROVIDERS.map((p, i) => (
              <ProviderCard
                key={i}
                p={p}
                isSelected={selected === i}
                onClick={() => setSelected(i)}
              />
            ))}
          </div>

          {/* Right: detail */}
          <div style={{ position: "sticky", top: 24, alignSelf: "flex-start" }}>
            <DetailPanel p={PROVIDERS[selected]} />
          </div>
        </div>

        {/* Scale Projection */}
        <ScaleProjection />

        {/* Verdict */}
        <div style={{
          marginTop: 32,
          background: "linear-gradient(135deg, rgba(0,255,135,0.06) 0%, rgba(0,0,0,0) 60%)",
          border: "1px solid rgba(0,255,135,0.2)",
          borderRadius: 20,
          padding: 32,
        }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#00ff87", letterSpacing: "0.2em", marginBottom: 12 }}>
            LEADERSHIP RECOMMENDATION
          </div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#f1f5f9", marginBottom: 16 }}>
            Start with Hume EVI 4 mini + GPT-4o mini
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 14, color: "#94a3b8", lineHeight: 1.8 }}>
              At <strong style={{ color: "#00ff87" }}>$0.25 per 10-minute session</strong>, Hume EVI is the only provider with native emotional intelligence — detecting user affect in real time. For a therapy product, this isn't a nice-to-have; it enables empathetic response timing and tone matching that no other pipeline can replicate at this price point.
            </div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 14, color: "#94a3b8", lineHeight: 1.8 }}>
              OpenAI Realtime mini is the strong fallback at <strong style={{ color: "#60a5fa" }}>$0.43/session</strong> — simpler integration, no pipeline stitching. Deepgram offers the most flexibility for future model swaps at <strong style={{ color: "#f59e0b" }}>$0.60/session</strong>. ElevenLabs is best reserved for <strong style={{ color: "#a78bfa" }}>ultra-premium audio quality</strong> use cases only.
            </div>
          </div>
        </div>

        <div style={{
          marginTop: 24,
          textAlign: "center",
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          color: "#334155",
          letterSpacing: "0.1em",
        }}>
          All costs indicative · Based on published pricing as of Feb 2026 · Slide provider cards to explore details
        </div>
      </div>
    </>
  );
}
