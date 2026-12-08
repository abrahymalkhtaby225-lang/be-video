import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadHead } from "@remotion/google-fonts/Alexandria";
import { loadFont as loadBody } from "@remotion/google-fonts/IBMPlexSansArabic";

// Headlines, numbers and titles: Alexandria (bold geometric Arabic display face)
export const { fontFamily: headFont } = loadHead("normal", {
  weights: ["700", "800", "900"],
  subsets: ["arabic", "latin"],
});
// Captions and small UI text: IBM Plex Sans Arabic
export const { fontFamily } = loadBody("normal", {
  weights: ["500", "700"],
  subsets: ["arabic", "latin"],
});

export const C = {
  bg: "#060A18",
  navy: "#0C1633",
  teal: "#2ED3A8",
  orange: "#F7A21B",
  white: "#FFFFFF",
  muted: "rgba(255,255,255,0.55)",
  glass: "rgba(255,255,255,0.06)",
  glassBorder: "rgba(255,255,255,0.14)",
};

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** Spring that starts at frame `at` (relative to the current Sequence). */
export const usePop = (at: number, config = { damping: 13, stiffness: 170, mass: 0.7 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - at, fps, config });
};

/** Camera "punch": a short zoom kick at each hit frame. */
export const usePunch = (hits: number[], strength = 0.035) => {
  const frame = useCurrentFrame();
  return hits.reduce((acc, t) => {
    if (frame < t) return acc;
    return acc + strength * Math.exp(-(frame - t) / 5);
  }, 0);
};

export type Word = { w: string; at: number; hl?: "teal" | "orange" };

/** Arabic word-by-word slam-in headline. Animates whole words so letters stay joined. */
export const SlamWords: React.FC<{
  words: Word[];
  size: number;
  color?: string;
  lineHeight?: number;
  maxWidth?: number;
}> = ({ words, size, color = C.white, lineHeight = 1.35, maxWidth = 960 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: size * 0.28,
        maxWidth,
        fontSize: size,
        fontWeight: 900,
        lineHeight,
        color,
        fontFamily: headFont,
        textShadow: "0 12px 40px rgba(0,0,0,0.55)",
      }}
    >
      {words.map((word, i) => {
        const t = frame - word.at;
        const s = spring({ frame: t, fps, config: { damping: 12, stiffness: 200, mass: 0.6 } });
        const opacity = interpolate(t, [0, 4], [0, 1], clamp);
        const blur = interpolate(t, [0, 7], [16, 0], clamp);
        const scale = interpolate(s, [0, 1], [1.9, 1]);
        const y = interpolate(s, [0, 1], [-30, 0]);
        const bar = interpolate(t, [5, 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const hlColor = word.hl === "orange" ? C.orange : C.teal;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              position: "relative",
              opacity,
              filter: `blur(${blur}px)`,
              transform: `translateY(${y}px) scale(${scale})`,
              color: word.hl ? (word.hl === "orange" ? C.orange : C.white) : color,
            }}
          >
            {word.hl ? (
              <span
                style={{
                  position: "absolute",
                  right: -size * 0.08,
                  left: -size * 0.08,
                  bottom: size * 0.16,
                  height: size * 0.36,
                  background: hlColor,
                  opacity: word.hl === "orange" ? 0.22 : 0.85,
                  borderRadius: size * 0.08,
                  transform: `scaleX(${bar})`,
                  transformOrigin: "right center",
                  zIndex: -1,
                  boxShadow: `0 0 ${size * 0.5}px ${hlColor}66`,
                }}
              />
            ) : null}
            <span style={{ position: "relative" }}>{word.w}</span>
          </span>
        );
      })}
    </div>
  );
};

/** Karaoke caption synced to the voiceover. */
export const Caption: React.FC<{ words: Word[]; outAt: number }> = ({ words, outAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - words[0].at + 4, fps, config: { damping: 200 } });
  const exit = interpolate(frame, [outAt, outAt + 8], [0, 1], clamp);
  const activeIdx = words.reduce((acc, w, i) => (frame >= w.at ? i : acc), -1);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 250 }}>
      <div
        dir="rtl"
        lang="ar"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: 30,
          maxWidth: 900,
          padding: "22px 40px",
          borderRadius: 32,
          background: "rgba(6,10,24,0.55)",
          border: `1px solid ${C.glassBorder}`,
          backdropFilter: "blur(10px)",
          fontFamily,
          fontWeight: 700,
          fontSize: 52,
          lineHeight: 1.45,
          opacity: enter * (1 - exit),
          transform: `translateY(${(1 - enter) * 40 + exit * 20}px)`,
          filter: `blur(${exit * 10}px)`,
        }}
      >
        {words.map((w, i) => {
          const t = frame - w.at;
          const shown = interpolate(t, [0, 5], [0, 1], clamp);
          const isActive = i === activeIdx;
          const color = w.hl ? (w.hl === "orange" ? C.orange : C.teal) : isActive ? C.teal : C.white;
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                opacity: interpolate(shown, [0, 1], [0.15, 1]),
                color: shown > 0.01 ? color : C.muted,
                transform: `scale(${isActive ? interpolate(t, [0, 4, 10], [1, 1.12, 1], clamp) : 1})`,
                textShadow: isActive ? `0 0 24px ${C.teal}88` : "none",
              }}
            >
              {w.w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Scene wrapper: zoom/blur in, zoom/blur out, camera punch. */
export const Scene: React.FC<{
  duration: number;
  hits?: number[];
  children: React.ReactNode;
}> = ({ duration, hits = [], children }) => {
  const frame = useCurrentFrame();
  const punch = usePunch(hits);
  const enter = interpolate(frame, [0, 9], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const exit = interpolate(frame, [duration - 9, duration], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const scale = interpolate(enter, [0, 1], [0.86, 1]) + exit * 0.25 + punch;
  return (
    <AbsoluteFill
      style={{
        opacity: enter * (1 - exit),
        filter: `blur(${(1 - enter) * 14 + exit * 18}px)`,
        transform: `scale(${scale})`,
        fontFamily,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Glass: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({
  style,
  children,
}) => (
  <div
    style={{
      background: "linear-gradient(160deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03))",
      border: `1.5px solid ${C.glassBorder}`,
      borderRadius: 40,
      boxShadow: "0 30px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.15)",
      ...style,
    }}
  >
    {children}
  </div>
);

export const LogoMark: React.FC<{ size: number; invert?: boolean }> = ({ size, invert }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.26,
      background: invert ? C.navy : C.white,
      color: invert ? C.white : C.navy,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: headFont,
      fontWeight: 900,
      fontSize: size * 0.5,
      letterSpacing: -size * 0.01,
      lineHeight: 1,
      paddingBottom: size * 0.06,
      boxSizing: "border-box",
    }}
  >
    be
  </div>
);

/** Tiny inline icons (stroke-based). */
export const Icon: React.FC<{
  name: "check" | "alarm" | "calendar" | "book" | "bulb" | "trend" | "doc" | "chart" | "search";
  size: number;
  color: string;
  stroke?: number;
}> = ({ name, size, color, stroke = 2.2 }) => {
  const p = { fill: "none", stroke: color, strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const paths: Record<string, React.ReactNode> = {
    check: <path d="M5 12.5l4.5 4.5L19 7.5" {...p} />,
    alarm: (
      <>
        <circle cx="12" cy="13" r="7" {...p} />
        <path d="M12 9.5V13l2.5 1.5M4 5.5l3-2.5M20 5.5l-3-2.5" {...p} />
      </>
    ),
    calendar: (
      <>
        <rect x="4" y="5.5" width="16" height="14" rx="3" {...p} />
        <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" {...p} />
      </>
    ),
    book: <path d="M12 7c-2-1.6-4.6-2-8-1.6v12c3.4-.4 6 0 8 1.6 2-1.6 4.6-2 8-1.6v-12c-3.4-.4-6 0-8 1.6zM12 7v12" {...p} />,
    bulb: <path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3.5z" {...p} />,
    trend: <path d="M4 17l5.5-5.5 4 4L20 9M15 9h5v5" {...p} />,
    doc: (
      <>
        <path d="M7 3.5h7l4 4v13H7z" {...p} />
        <path d="M14 3.5v4h4M9.5 12h6M9.5 15.5h6" {...p} />
      </>
    ),
    chart: <path d="M5 20V10M10 20V5M15 20v-7M20 20v-4" {...p} />,
    search: (
      <>
        <circle cx="11" cy="11" r="6" {...p} />
        <path d="M16 16l4 4" {...p} />
      </>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      {paths[name]}
    </svg>
  );
};
