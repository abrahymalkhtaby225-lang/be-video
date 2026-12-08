import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, Caption, clamp, fontFamily, headFont, Glass, Icon, LogoMark, Scene, SlamWords, usePop, Word } from "./theme";

// Scene boundaries (frames @30fps), matched to the original voiceover.
export const T = { s1: 0, s2: 112, s3: 240, s4: 420, s5: 570, s6: 660, end: 738 };

const rel = (from: number) => (words: Word[]) => words.map((w) => ({ ...w, at: w.at - from }));

const Top: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 250 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    {children}
  </div>
);

/* ---------------- Scene 1: الامتحانات قربت! ---------------- */
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const r = rel(T.s1);
  const head = r([
    { w: "الامتحانات", at: 2 },
    { w: "قربت!", at: 24, hl: "orange" },
  ]);
  const cap = r([
    { w: "والوقت", at: 45 },
    { w: "توا", at: 60 },
    { w: "وقت", at: 67 },
    { w: "الجد", at: 75, hl: "teal" },
    { w: "والاستعداد!", at: 90 },
  ]);
  const card = usePop(10);
  const count = Math.round(interpolate(frame, [12, 62], [30, 3], { ...clamp, easing: Easing.out(Easing.quad) }));
  const ring = interpolate(frame, [12, 62], [0, 0.9], { ...clamp, easing: Easing.out(Easing.quad) });
  const shake = frame > 24 && frame < 70 ? Math.sin(frame * 1.6) * 14 * Math.exp(-(frame - 24) / 30) : 0;
  const R = 120;
  const circ = 2 * Math.PI * R;
  const chips = [
    { t: "مراجعة", at: 62 },
    { t: "تمارين", at: 69 },
    { t: "استعداد", at: 76 },
  ];
  const badge = usePop(75);
  return (
    <Scene duration={T.s2 - T.s1} hits={[2, 24, 75]}>
      <Top>
        <SlamWords words={head} size={104} />
      </Top>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Glass
          style={{
            width: 880,
            padding: "44px 56px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${card}) rotate(${(1 - card) * -8}deg)`,
            opacity: card,
          }}
        >
          <svg width={300} height={300} viewBox="0 0 300 300">
            <circle cx={150} cy={150} r={R} stroke="rgba(255,255,255,0.1)" strokeWidth={22} fill="none" />
            <circle
              cx={150}
              cy={150}
              r={R}
              stroke="url(#g1)"
              strokeWidth={22}
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - ring)}
              transform="rotate(-90 150 150)"
            />
            <defs>
              <linearGradient id="g1" x1="0" x2="1">
                <stop offset="0" stopColor={C.teal} />
                <stop offset="1" stopColor={C.orange} />
              </linearGradient>
            </defs>
            <text
              x={150}
              y={150}
              textAnchor="middle"
              dominantBaseline="central"
              fill={count <= 5 ? C.orange : C.white}
              style={{ fontFamily: headFont, fontWeight: 900, fontSize: 120 }}
            >
              {count}
            </text>
          </svg>
          <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: 22,
                  background: `${C.orange}22`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `rotate(${shake}deg)`,
                }}
              >
                <Icon name="alarm" size={46} color={C.orange} />
              </div>
              <div style={{ color: C.white, fontWeight: 900, fontFamily: headFont, fontSize: 40, whiteSpace: "nowrap" }}>موعد الامتحانات</div>
            </div>
            <div style={{ color: C.muted, fontWeight: 500, fontSize: 34 }}>العد التنازلي بدأ</div>
            <div style={{ color: C.teal, fontWeight: 700, fontSize: 40 }}>يوم متبقي</div>
          </div>
        </Glass>
      </div>
      <div dir="rtl" style={{ position: "absolute", top: 1010, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
        {chips.map((c, i) => (
          <Chip key={i} label={c.t} at={c.at} />
        ))}
      </div>
      <div style={{ position: "absolute", top: 1180, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            padding: "16px 46px",
            borderRadius: 60,
            background: C.orange,
            color: C.bg,
            fontWeight: 900, fontFamily: headFont,
            fontSize: 46,
            transform: `scale(${badge}) rotate(${(1 - badge) * 20}deg)`,
            boxShadow: `0 0 60px ${C.orange}99`,
          }}
        >
          وقت الجد 🔥
        </div>
      </div>
      <Caption words={cap} outAt={T.s2 - T.s1 - 10} />
    </Scene>
  );
};

const Chip: React.FC<{ label: string; at: number }> = ({ label, at }) => {
  const s = usePop(at);
  const frame = useCurrentFrame();
  const tick = interpolate(frame, [at + 4, at + 12], [0, 1], clamp);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "18px 30px",
        borderRadius: 26,
        background: C.glass,
        border: `1.5px solid ${tick > 0.5 ? C.teal : C.glassBorder}`,
        transform: `scale(${s}) translateY(${(1 - s) * 60}px)`,
        opacity: s,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: interpolate(tick, [0, 1], [0, 1]) > 0.5 ? C.teal : "rgba(255,255,255,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${1 + Math.sin(tick * Math.PI) * 0.3})`,
        }}
      >
        <Icon name="check" size={30} color={C.bg} stroke={3.2} />
      </div>
      <div style={{ color: C.white, fontWeight: 700, fontSize: 40 }}>{label}</div>
    </div>
  );
};

/* ---------------- Scene 2: في الإنجليزي والرياضيات ---------------- */
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const r = rel(T.s2);
  const head = r([
    { w: "في", at: 118 },
    { w: "الإنجليزي", at: 124, hl: "teal" },
    { w: "والرياضيات", at: 146, hl: "orange" },
  ]);
  const cap = r([
    { w: "من", at: 172 },
    { w: "الصف", at: 177 },
    { w: "الخامس", at: 187, hl: "teal" },
    { w: "إلى", at: 195 },
    { w: "الصف", at: 202 },
    { w: "الثامن", at: 210, hl: "teal" },
  ]);
  const grades = [
    { n: 5, at: 187 - T.s2 },
    { n: 6, at: 200 - T.s2 },
    { n: 7, at: 206 - T.s2 },
    { n: 8, at: 212 - T.s2 },
  ];
  const line = interpolate(frame, [190 - T.s2, 214 - T.s2], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const pill = usePop(216 - T.s2);
  return (
    <Scene duration={T.s3 - T.s2} hits={[124 - T.s2, 146 - T.s2, 210 - T.s2]}>
      <Top top={230}>
        <SlamWords words={head} size={99} maxWidth={900} />
      </Top>
      <div dir="rtl" style={{ position: "absolute", top: 610, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40, perspective: 1400 }}>
        <SubjectCard at={124 - T.s2} badge="Aa" badgeBg={C.white} badgeColor={C.bg} title="الإنجليزي" sample="She reads books." tag="English" tagBg={C.teal} />
        <SubjectCard at={146 - T.s2} badge="x²" badgeBg={`${C.orange}26`} badgeColor={C.orange} title="الرياضيات" sample="2x + 5 = 13" tag="Math" tagBg={C.orange} />
      </div>
      {/* grade path 5 → 8 (right to left) */}
      <div style={{ position: "absolute", top: 1150, left: 170, right: 170, height: 130 }}>
        <div style={{ position: "absolute", top: 63, left: 60, right: 60, height: 6, background: "rgba(255,255,255,0.12)", borderRadius: 6 }} />
        <div
          style={{
            position: "absolute",
            top: 63,
            right: 60,
            width: `calc((100% - 120px) * ${line})`,
            height: 6,
            background: `linear-gradient(270deg, ${C.teal}, ${C.orange})`,
            borderRadius: 6,
            boxShadow: `0 0 20px ${C.teal}`,
          }}
        />
        <div dir="rtl" style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {grades.map((g) => (
            <GradeDot key={g.n} n={g.n} at={g.at} />
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            padding: "12px 36px",
            borderRadius: 40,
            border: `1.5px solid ${C.teal}`,
            background: `${C.teal}1f`,
            color: C.teal,
            fontWeight: 700,
            fontSize: 36,
            transform: `scale(${pill})`,
          }}
        >
          من الخامس إلى الثامن
        </div>
      </div>
      <Caption words={cap} outAt={T.s3 - T.s2 - 12} />
    </Scene>
  );
};

const SubjectCard: React.FC<{
  at: number;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  title: string;
  sample: string;
  tag: string;
  tagBg: string;
}> = ({ at, badge, badgeBg, badgeColor, title, sample, tag, tagBg }) => {
  const s = usePop(at, { damping: 14, stiffness: 120, mass: 0.8 });
  const frame = useCurrentFrame();
  const bob = Math.sin((frame - at) / 14) * 8;
  return (
    <Glass
      style={{
        width: 400,
        height: 430,
        padding: 40,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        opacity: s,
        transform: `rotateY(${(1 - s) * 95}deg) translateY(${bob}px)`,
      }}
    >
      <div
        style={{
          width: 120,
          height: 120,
          borderRadius: 32,
          background: badgeBg,
          color: badgeColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 900, fontFamily: headFont,
          fontSize: 64,
        }}
      >
        {badge}
      </div>
      <div style={{ color: C.white, fontWeight: 900, fontFamily: headFont, fontSize: 58 }}>{title}</div>
      <div dir="ltr" style={{ color: C.muted, fontWeight: 500, fontSize: 30 }}>
        {sample}
      </div>
      <div style={{ marginTop: "auto", padding: "8px 26px", borderRadius: 30, background: tagBg, color: C.bg, fontWeight: 900, fontFamily: headFont, fontSize: 28 }}>
        {tag}
      </div>
    </Glass>
  );
};

const GradeDot: React.FC<{ n: number; at: number }> = ({ n, at }) => {
  const s = usePop(at, { damping: 9, stiffness: 220, mass: 0.6 });
  const frame = useCurrentFrame();
  const on = frame >= at;
  return (
    <div
      style={{
        width: 128,
        height: 128,
        borderRadius: 128,
        background: on ? C.teal : "rgba(255,255,255,0.06)",
        border: `3px solid ${on ? C.teal : C.glassBorder}`,
        color: on ? C.bg : C.muted,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 900, fontFamily: headFont,
        fontSize: 60,
        transform: `scale(${on ? 0.75 + s * 0.25 : 0.8})`,
        boxShadow: on ? `0 0 ${50 * s}px ${C.teal}` : "none",
        zIndex: 1,
      }}
    >
      {n}
    </div>
  );
};

/* ---------------- Scene 3: مع مركز BE ---------------- */
export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const r = rel(T.s3);
  const head = r([
    { w: "مع", at: 244 },
    { w: "مركز", at: 250 },
    { w: "BE", at: 258, hl: "teal" },
  ]);
  const cap = r([
    { w: "بنراجعوا،", at: 277 },
    { w: "نفهموا،", at: 300 },
    { w: "ونقوّوا", at: 322 },
    { w: "مستوانا", at: 337, hl: "teal" },
    { w: "قبل", at: 352 },
    { w: "الامتحانات", at: 360 },
  ]);
  const logo = usePop(258 - T.s3, { damping: 10, stiffness: 160, mass: 0.8 });
  const nodes = [
    { label: "بنراجعوا", icon: "book" as const, x: 850, at: 277 - T.s3, col: C.teal },
    { label: "نفهموا", icon: "bulb" as const, x: 540, at: 300 - T.s3, col: C.orange },
    { label: "نقوّوا", icon: "trend" as const, x: 230, at: 322 - T.s3, col: C.teal },
  ];
  const pct = Math.round(interpolate(frame, [337 - T.s3, 400 - T.s3], [0, 91], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const prog = usePop(330 - T.s3, { damping: 200, stiffness: 100, mass: 1 });
  const LOGO_Y = 660;
  const NODE_Y = 940;
  return (
    <Scene duration={T.s4 - T.s3} hits={[258 - T.s3, 277 - T.s3, 300 - T.s3, 322 - T.s3]}>
      <Top>
        <SlamWords words={head} size={109} />
      </Top>
      {/* connectors */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {nodes.map((n, i) => {
          const d = interpolate(frame, [n.at - 10, n.at], [0, 1], clamp);
          const len = Math.hypot(n.x - 540, NODE_Y - LOGO_Y);
          return (
            <g key={i}>
              <line
                x1={540}
                y1={LOGO_Y + 90}
                x2={n.x}
                y2={NODE_Y - 10}
                stroke={n.col}
                strokeWidth={5}
                strokeDasharray={len}
                strokeDashoffset={len * (1 - d)}
                strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 10px ${n.col})` }}
              />
              {d > 0 && d < 1 ? (
                <circle cx={540 + (n.x - 540) * d} cy={LOGO_Y + 90 + (NODE_Y - 10 - LOGO_Y - 90) * d} r={12} fill={C.white} />
              ) : null}
            </g>
          );
        })}
      </svg>
      {/* pulsing logo */}
      <div style={{ position: "absolute", left: 540 - 100, top: LOGO_Y - 100, width: 200, height: 200 }}>
        {[0, 1, 2].map((k) => {
          const p = ((frame - 258 + T.s3 + k * 15) % 45) / 45;
          return frame > 258 - T.s3 ? (
            <div
              key={k}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 52,
                border: `3px solid ${C.teal}`,
                transform: `scale(${1 + p * 0.9})`,
                opacity: (1 - p) * 0.6,
              }}
            />
          ) : null;
        })}
        <div style={{ transform: `scale(${logo}) rotate(${(1 - logo) * -180}deg)`, boxShadow: `0 0 90px ${C.teal}88`, borderRadius: 52 }}>
          <LogoMark size={200} />
        </div>
      </div>
      {nodes.map((n, i) => (
        <Node key={i} {...n} y={NODE_Y} />
      ))}
      {/* progress */}
      <div style={{ position: "absolute", top: 1215, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Glass style={{ width: 860, padding: "34px 44px", boxSizing: "border-box", opacity: prog, transform: `translateY(${(1 - prog) * 80}px)` }}>
          <div dir="rtl" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ color: C.white, fontWeight: 700, fontSize: 40 }}>مستواك قبل الامتحانات</div>
            <div style={{ color: pct > 80 ? C.orange : C.teal, fontWeight: 900, fontFamily: headFont, fontSize: 64 }}>{pct}%</div>
          </div>
          <div style={{ marginTop: 22, height: 22, borderRadius: 22, background: "rgba(255,255,255,0.1)", overflow: "hidden", direction: "rtl" }}>
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                borderRadius: 22,
                background: `linear-gradient(270deg, ${C.teal}, ${C.orange})`,
                boxShadow: `0 0 30px ${C.teal}`,
              }}
            />
          </div>
        </Glass>
      </div>
      <Caption words={cap} outAt={T.s4 - T.s3 - 12} />
    </Scene>
  );
};

const Node: React.FC<{ label: string; icon: "book" | "bulb" | "trend"; x: number; y: number; at: number; col: string }> = ({
  label,
  icon,
  x,
  y,
  at,
  col,
}) => {
  const s = usePop(at, { damping: 10, stiffness: 200, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left: x - 135, top: y, width: 270, display: "flex", justifyContent: "center" }}>
      <Glass
        style={{
          width: 250,
          padding: "28px 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          borderRadius: 34,
          border: `2px solid ${col}88`,
          transform: `scale(${s}) translateY(${(1 - s) * 50}px)`,
          opacity: s,
        }}
      >
        <div style={{ width: 84, height: 84, borderRadius: 24, background: `${col}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name={icon} size={50} color={col} />
        </div>
        <div style={{ color: C.white, fontWeight: 900, fontFamily: headFont, fontSize: 44 }}>{label}</div>
      </Glass>
    </div>
  );
};

/* ---------------- Scene 4: ما تخليش الوقت يفوتك.. ---------------- */
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const r = rel(T.s4);
  const head = r([
    { w: "ما", at: 421 },
    { w: "تخليش", at: 428 },
    { w: "الوقت", at: 436, hl: "teal" },
    { w: "يفوتك..", at: 448, hl: "orange" },
  ]);
  const cap = r([
    { w: "جهّز", at: 480 },
    { w: "روحك", at: 495 },
    { w: "وادخل", at: 510 },
    { w: "امتحاناتك", at: 523 },
    { w: "بثقة!", at: 532, hl: "teal" },
  ]);
  const timerIn = usePop(440 - T.s4);
  const secs = Math.max(0, 57 - Math.floor(Math.max(0, frame - (440 - T.s4)) / 8));
  const tickPulse = 1 + 0.06 * Math.exp(-((frame - (440 - T.s4)) % 8) / 2);
  const paper = usePop(458 - T.s4, { damping: 15, stiffness: 120, mass: 0.9 });
  const items = [
    { t: "مراجعة الدروس", at: 480 - T.s4 },
    { t: "حل التمارين", at: 495 - T.s4 },
    { t: "فهم القواعد", at: 510 - T.s4 },
    { t: "ثقة كاملة", at: 523 - T.s4 },
  ];
  const clickAt = 532 - T.s4;
  const cursorP = interpolate(frame, [clickAt - 20, clickAt - 2], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const clicked = frame >= clickAt;
  const press = interpolate(frame, [clickAt - 2, clickAt, clickAt + 6], [1, 0.92, 1], clamp);
  const ripple = interpolate(frame, [clickAt, clickAt + 18], [0, 1], clamp);
  return (
    <Scene duration={T.s5 - T.s4} hits={[436 - T.s4, 448 - T.s4, clickAt]}>
      <Top top={230}>
        <SlamWords words={head} size={102} maxWidth={940} />
      </Top>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Glass style={{ padding: "22px 40px", display: "flex", alignItems: "center", gap: 30, transform: `scale(${timerIn * tickPulse})`, opacity: timerIn, borderRadius: 30 }}>
          <Icon name="alarm" size={56} color={C.orange} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <div style={{ color: C.muted, fontSize: 26, fontWeight: 500 }}>الوقت المتبقي</div>
            <div style={{ color: secs < 50 ? C.orange : C.white, fontSize: 68, fontWeight: 900, fontFamily: headFont, lineHeight: 1.1 }}>
              00:{String(secs).padStart(2, "0")}
            </div>
          </div>
        </Glass>
      </div>
      <div style={{ position: "absolute", top: 800, left: 0, right: 0, display: "flex", justifyContent: "center", perspective: 1600 }}>
        <Glass
          style={{
            width: 820,
            padding: "40px 48px",
            boxSizing: "border-box",
            opacity: paper,
            transform: `rotateX(${(1 - paper) * 70}deg) translateY(${(1 - paper) * 120}px)`,
          }}
        >
          <div dir="rtl" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Icon name="doc" size={50} color={C.white} />
              <div style={{ color: C.white, fontWeight: 900, fontFamily: headFont, fontSize: 46 }}>ورقة الامتحان</div>
            </div>
            <div
              style={{
                padding: "6px 22px",
                borderRadius: 20,
                background: clicked ? C.teal : "rgba(255,255,255,0.12)",
                color: clicked ? C.bg : C.white,
                fontWeight: 700,
                fontSize: 26,
              }}
            >
              جاهز
            </div>
          </div>
          <div dir="rtl" style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 18 }}>
            {items.map((it, i) => (
              <CheckRow key={i} label={it.t} at={it.at} />
            ))}
          </div>
          <div style={{ position: "relative", marginTop: 34 }}>
            <div
              style={{
                height: 104,
                borderRadius: 26,
                background: clicked ? `linear-gradient(90deg, ${C.teal}, #22b892)` : C.white,
                color: C.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                fontWeight: 900, fontFamily: headFont,
                fontSize: 46,
                transform: `scale(${press})`,
                boxShadow: clicked ? `0 0 70px ${C.teal}aa` : "none",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {clicked ? <Icon name="check" size={46} color={C.bg} stroke={3.4} /> : null}
              {clicked ? "يلا بثقة!" : "ادخل امتحانك"}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: 900,
                  height: 900,
                  marginLeft: -450,
                  marginTop: -450,
                  borderRadius: 900,
                  background: C.white,
                  transform: `scale(${ripple})`,
                  opacity: (1 - ripple) * 0.5,
                }}
              />
            </div>
            {/* cursor */}
            <div
              style={{
                position: "absolute",
                left: interpolate(cursorP, [0, 1], [780, 420]),
                top: interpolate(cursorP, [0, 1], [260, 52]),
                opacity: interpolate(frame, [clickAt - 22, clickAt - 16, clickAt + 20, clickAt + 26], [0, 1, 1, 0], clamp),
                transform: `scale(${press})`,
              }}
            >
              <svg width={54} height={54} viewBox="0 0 24 24">
                <path d="M5 3l14 8-6 1.5L10 19z" fill={C.white} stroke={C.bg} strokeWidth={1.4} strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </Glass>
      </div>
      <Caption words={cap} outAt={T.s5 - T.s4 - 12} />
    </Scene>
  );
};

const CheckRow: React.FC<{ label: string; at: number }> = ({ label, at }) => {
  const frame = useCurrentFrame();
  const on = interpolate(frame, [at, at + 6], [0, 1], clamp);
  const pop = usePop(at, { damping: 8, stiffness: 260, mass: 0.5 });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          border: `2.5px solid ${on > 0 ? C.teal : C.glassBorder}`,
          background: on > 0.5 ? C.teal : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${on > 0 ? 0.7 + pop * 0.3 : 1})`,
        }}
      >
        {on > 0.3 ? <Icon name="check" size={34} color={C.bg} stroke={3.4} /> : null}
      </div>
      <div style={{ color: on > 0 ? C.white : C.muted, fontWeight: 700, fontSize: 38 }}>{label}</div>
      <div style={{ flex: 1, height: 4, borderRadius: 4, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
        <div style={{ width: `${on * 100}%`, height: "100%", background: C.teal, marginRight: 0 }} />
      </div>
    </div>
  );
};

/* ---------------- Scene 5: استعدادك اليوم، تفوقك بكرا ---------------- */
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const r = rel(T.s5);
  const head = r([
    { w: "استعدادك", at: 590 },
    { w: "اليوم،", at: 606 },
    { w: "تفوقك", at: 624, hl: "teal" },
    { w: "بكرا", at: 638, hl: "orange" },
  ]);
  const card = usePop(596 - T.s5, { damping: 15, stiffness: 110, mass: 0.9 });
  // right (اليوم) → left (بكرا): growing bars
  const bars = [0.28, 0.42, 0.58, 0.76, 1];
  const arrow = interpolate(frame, [624 - T.s5, 650 - T.s5], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const W = 720;
  const H = 430;
  const pts = bars.map((b, i) => ({ x: W - (i + 0.5) * (W / bars.length), y: H - b * H - 30 }));
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  return (
    <Scene duration={T.s6 - T.s5} hits={[590 - T.s5, 624 - T.s5, 638 - T.s5]}>
      <Top top={260}>
        <SlamWords words={head} size={102} maxWidth={900} />
      </Top>
      <div style={{ position: "absolute", top: 720, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Glass style={{ width: 860, padding: "40px 70px 36px", boxSizing: "border-box", opacity: card, transform: `translateY(${(1 - card) * 140}px) scale(${0.9 + card * 0.1})` }}>
          <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 30 }}>
            <div style={{ width: 68, height: 68, borderRadius: 20, background: `${C.teal}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="chart" size={42} color={C.teal} />
            </div>
            <div style={{ color: C.white, fontWeight: 900, fontFamily: headFont, fontSize: 48 }}>مستواك</div>
            <div dir="ltr" style={{ marginRight: "auto", color: C.orange, fontWeight: 900, fontFamily: headFont, fontSize: 44 }}>
              +{Math.round(interpolate(frame, [610 - T.s5, 650 - T.s5], [0, 72], clamp))}%
            </div>
          </div>
          <div style={{ position: "relative", width: W, height: H }}>
            {bars.map((b, i) => {
              const at = 606 - T.s5 + i * 6;
              const g = interpolate(frame, [at, at + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
              const last = i === bars.length - 1;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: i * (W / bars.length) + 22,
                    width: W / bars.length - 44,
                    height: b * (H - 60) * g,
                    borderRadius: 18,
                    background: last ? `linear-gradient(0deg, ${C.teal}, #7CF2D2)` : `rgba(255,255,255,${0.16 + i * 0.07})`,
                    boxShadow: last ? `0 0 60px ${C.teal}` : "none",
                  }}
                />
              );
            })}
            <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
              <path
                d={path}
                fill="none"
                stroke={C.orange}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - arrow}
                style={{ filter: `drop-shadow(0 0 12px ${C.orange})` }}
              />
              {arrow > 0.98 ? <circle cx={pts[pts.length - 1].x} cy={pts[pts.length - 1].y} r={16} fill={C.orange} /> : null}
            </svg>
          </div>
          <div dir="rtl" style={{ display: "flex", justifyContent: "space-between", marginTop: 18, color: C.muted, fontWeight: 700, fontSize: 32 }}>
            <span>اليوم</span>
            <span style={{ color: C.teal }}>بكرا</span>
          </div>
        </Glass>
      </div>
    </Scene>
  );
};

/* ---------------- Scene 6: Outro ---------------- */
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const logo = usePop(4, { damping: 11, stiffness: 140, mass: 0.9 });
  const shock = interpolate(frame, [6, 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const title = usePop(16);
  const bar = usePop(22);
  const full = "BE CENTER";
  const typed = Math.floor(interpolate(frame, [28, 58], [0, full.length], clamp));
  const caret = Math.floor(frame / 8) % 2 === 0;
  const shine = interpolate(frame, [40, 62], [-260, 520], clamp);
  return (
    <AbsoluteFill style={{ fontFamily, alignItems: "center" }}>
      <div
        style={{
          position: "absolute",
          top: 700 - 200,
          left: 540 - 200,
          width: 400,
          height: 400,
          borderRadius: 400,
          border: `6px solid ${C.orange}`,
          transform: `scale(${0.4 + shock * 3})`,
          opacity: 1 - shock,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 700 - 130,
          left: 540 - 130,
          transform: `scale(${interpolate(logo, [0, 1], [3.2, 1])})`,
          opacity: interpolate(frame, [0, 6], [0, 1], clamp),
          borderRadius: 68,
          overflow: "hidden",
          boxShadow: `0 30px 120px ${C.teal}55`,
        }}
      >
        <LogoMark size={260} />
        <div
          style={{
            position: "absolute",
            top: -50,
            left: shine,
            width: 70,
            height: 400,
            transform: "rotate(20deg)",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)",
          }}
        />
      </div>
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 900,
          color: C.white,
          fontWeight: 900, fontFamily: headFont,
          fontSize: 66,
          opacity: title,
          transform: `translateY(${(1 - title) * 40}px)`,
        }}
      >
        مركز <span style={{ color: C.orange }}>BE</span> للغات والتقويات
      </div>
      <div
        style={{
          position: "absolute",
          top: 1050,
          width: 760,
          height: 120,
          borderRadius: 120,
          background: C.white,
          display: "flex",
          alignItems: "center",
          padding: "0 44px",
          gap: 22,
          boxSizing: "border-box",
          transform: `scaleX(${bar})`,
          opacity: bar,
          boxShadow: `0 0 80px ${C.orange}55`,
        }}
      >
        <Icon name="search" size={50} color={C.navy} stroke={2.8} />
        <div style={{ color: C.navy, fontWeight: 900, fontFamily: headFont, fontSize: 56, letterSpacing: 2 }}>
          {full.slice(0, 3) === full.slice(0, typed).slice(0, 3) && typed > 3 ? (
            <>
              BE <span style={{ color: C.orange }}>{full.slice(3, typed)}</span>
            </>
          ) : (
            full.slice(0, typed)
          )}
          <span style={{ opacity: caret ? 1 : 0, color: C.orange }}>|</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
