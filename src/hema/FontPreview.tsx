import { AbsoluteFill } from "remotion";
import { C, fontFamily } from "./theme";

const lines: { t: string; w: number; s: number; c: string }[] = [
  { t: "الامتحانات قربت!", w: 900, s: 104, c: C.white },
  { t: "ما تخليش الوقت يفوتك..", w: 900, s: 80, c: C.teal },
  { t: "استعدادك اليوم، تفوقك بكرا", w: 800, s: 72, c: C.orange },
  { t: "بنراجعوا، نفهموا، ونقوّوا مستوانا", w: 700, s: 56, c: C.white },
  { t: "جهّز روحك وادخل امتحاناتك بثقة!", w: 500, s: 48, c: "rgba(255,255,255,0.75)" },
];

export const FontPreview: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at 50% 35%, #12204A 0%, ${C.bg} 70%)`,
      fontFamily,
      alignItems: "center",
      justifyContent: "center",
      gap: 34,
      padding: 70,
    }}
  >
    <div style={{ color: "rgba(255,255,255,0.5)", fontWeight: 700, fontSize: 34, letterSpacing: 6 }}>
      NOTO SANS ARABIC
    </div>
    {lines.map((l, i) => (
      <div key={i} dir="rtl" lang="ar" style={{ color: l.c, fontWeight: l.w, fontSize: l.s, textAlign: "center", lineHeight: 1.3 }}>
        {l.t}
      </div>
    ))}
    <div style={{ display: "flex", gap: 40, marginTop: 20 }}>
      {[500, 700, 800, 900].map((w) => (
        <div key={w} style={{ textAlign: "center" }}>
          <div dir="rtl" style={{ color: C.white, fontWeight: w, fontSize: 64 }}>أبجد</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontWeight: 500, fontSize: 26 }}>{w}</div>
        </div>
      ))}
    </div>
    <div style={{ color: C.white, fontWeight: 900, fontSize: 84, letterSpacing: 4, marginTop: 10 }}>
      BE <span style={{ color: C.orange }}>CENTER</span>
    </div>
  </AbsoluteFill>
);
