import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/NotoSansArabic";

const { fontFamily } = loadFont("normal", {
  weights: ["700"],
  subsets: ["arabic", "latin"],
});

const ORANGE = "#F7A21B";

// Smooth enter (spring) + smooth exit (eased fade/slide) for a line of text
const useLineAnimation = (delay: number) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200 },
    durationInFrames: 40,
  });

  const exitStart = durationInFrames - 45 + delay / 2;
  const exit = interpolate(frame, [exitStart, exitStart + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const opacity = enter * (1 - exit);
  const translateY = interpolate(enter, [0, 1], [60, 0]) - exit * 60;
  const blur = (1 - enter) * 12 + exit * 12;
  const scale = interpolate(enter, [0, 1], [0.94, 1]) - exit * 0.04;

  return {
    opacity,
    transform: `translateY(${translateY}px) scale(${scale})`,
    filter: `blur(${blur}px)`,
  };
};

export const BeCenterIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const line1 = useLineAnimation(15);
  const line2 = useLineAnimation(35);

  // Gentle glow pulse behind the text
  const glow = interpolate(frame, [0, durationInFrames], [0.18, 0.3]);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #1c1f26 0%, #0e1014 55%, #07080a 100%)",
        justifyContent: "center",
        alignItems: "center",
        fontFamily,
        direction: "rtl",
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 55%, rgba(247,162,27,${glow}) 0%, rgba(247,162,27,0) 40%)`,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
          textAlign: "center",
          padding: "0 80px",
        }}
      >
        <div
          style={{
            color: "#FFFFFF",
            fontSize: 96,
            fontWeight: 700,
            lineHeight: 1.4,
            ...line1,
          }}
        >
          أكثر من مجرد تعليم
        </div>
        <div
          style={{
            color: ORANGE,
            fontSize: 150,
            fontWeight: 700,
            letterSpacing: 4,
            direction: "ltr",
            ...line2,
          }}
        >
          BE CENTER
        </div>
      </div>
    </AbsoluteFill>
  );
};
