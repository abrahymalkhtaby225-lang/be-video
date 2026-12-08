import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { C, clamp, fontFamily, headFont, LogoMark } from "./theme";

/** Persistent animated backdrop: drifting orbs, moving dot grid, particles, vignette. */
export const Background: React.FC<{ outroAt: number }> = ({ outroAt }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const orbA = { x: 540 + Math.sin(t * 0.6) * 260, y: 600 + Math.cos(t * 0.45) * 200 };
  const orbB = { x: 540 + Math.cos(t * 0.5) * 300, y: 1350 + Math.sin(t * 0.7) * 220 };
  const outro = interpolate(frame, [outroAt - 6, outroAt + 18], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(900px circle at ${orbA.x}px ${orbA.y}px, ${C.teal}33, transparent 60%),
             radial-gradient(800px circle at ${orbB.x}px ${orbB.y}px, ${C.orange}26, transparent 60%),
             linear-gradient(180deg, #0A1230 0%, ${C.bg} 55%, #050814 100%)`,
        }}
      />
      {/* moving dot grid */}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.13) 1.6px, transparent 1.6px)",
          backgroundSize: "44px 44px",
          backgroundPosition: `0px ${(frame * 0.8) % 44}px`,
          maskImage: "radial-gradient(circle at 50% 45%, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 45%, black 20%, transparent 75%)",
        }}
      />
      {/* floating particles */}
      {new Array(36).fill(0).map((_, i) => {
        const x = random(`x${i}`) * 1080;
        const speed = 0.6 + random(`s${i}`) * 1.6;
        const y = (1920 + 40 - ((frame * speed + random(`y${i}`) * 1960) % 1960)) - 20;
        const size = 2 + random(`r${i}`) * 5;
        const col = random(`c${i}`) > 0.7 ? C.orange : C.teal;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.sin(frame / 20 + i) * 12,
              top: y,
              width: size,
              height: size,
              borderRadius: size,
              background: col,
              opacity: 0.25 + random(`o${i}`) * 0.45,
              boxShadow: `0 0 ${size * 4}px ${col}`,
            }}
          />
        );
      })}
      {/* outro navy wash */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 42%, #16265A 0%, ${C.navy} 45%, #050A1C 100%)`,
          opacity: outro,
        }}
      />
      <AbsoluteFill
        style={{ background: "radial-gradient(circle at 50% 50%, transparent 55%, rgba(0,0,0,0.65) 100%)" }}
      />
    </AbsoluteFill>
  );
};

/** Brand bar at the top. */
export const Header: React.FC<{ hideAt: number }> = ({ hideAt }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [2, 14], [0, 1], clamp);
  const exit = interpolate(frame, [hideAt - 8, hideAt], [0, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        top: 90,
        left: 70,
        display: "flex",
        alignItems: "center",
        gap: 18,
        opacity: enter * (1 - exit),
        transform: `translateY(${(1 - enter) * -30}px)`,
        fontFamily,
      }}
    >
      <LogoMark size={64} />
      <div style={{ color: C.white, fontWeight: 900, fontFamily: headFont, fontSize: 30, letterSpacing: 2 }}>
        BE <span style={{ color: C.orange }}>CENTER</span>
      </div>
    </div>
  );
};

/** Flash + light streak on each scene cut. */
export const CutFlash: React.FC<{ cuts: number[] }> = ({ cuts }) => {
  const frame = useCurrentFrame();
  const near = cuts.find((c) => frame >= c - 6 && frame <= c + 10);
  if (near === undefined) return null;
  const o = interpolate(frame, [near - 6, near, near + 10], [0, 0.55, 0], clamp);
  const sweep = interpolate(frame, [near - 6, near + 10], [-600, 1700], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${C.white}, ${C.teal}55 50%, transparent 80%)`, opacity: o }} />
      <div
        style={{
          position: "absolute",
          top: -400,
          left: sweep,
          width: 220,
          height: 2800,
          transform: "rotate(18deg)",
          background: `linear-gradient(90deg, transparent, ${C.white}aa, transparent)`,
          opacity: o * 1.4,
        }}
      />
    </AbsoluteFill>
  );
};
