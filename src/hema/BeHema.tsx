import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Background, Header } from "./Background";
import { OVERLAP } from "./theme";
import { S1, S2, S3, S4, S5, S6, T } from "./Scenes";

export const BE_HEMA_DURATION = T.end;

export const BeHema: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background outroAt={T.s6} />
      <Sequence name="الامتحانات قربت" from={T.s1} durationInFrames={T.s2 - T.s1 + OVERLAP}>
        <S1 />
      </Sequence>
      <Sequence name="الإنجليزي والرياضيات" from={T.s2} durationInFrames={T.s3 - T.s2 + OVERLAP}>
        <S2 />
      </Sequence>
      <Sequence name="مع مركز BE" from={T.s3} durationInFrames={T.s4 - T.s3 + OVERLAP}>
        <S3 />
      </Sequence>
      <Sequence name="ما تخليش الوقت يفوتك" from={T.s4} durationInFrames={T.s5 - T.s4 + OVERLAP}>
        <S4 />
      </Sequence>
      <Sequence name="استعدادك اليوم" from={T.s5} durationInFrames={T.s6 - T.s5 + OVERLAP}>
        <S5 />
      </Sequence>
      <Sequence name="الخاتمة" from={T.s6} durationInFrames={T.end - T.s6}>
        <S6 />
      </Sequence>
      <Header hideAt={T.s6} />
      <Audio src={staticFile("be-hema-voiceover.m4a")} />
    </AbsoluteFill>
  );
};
