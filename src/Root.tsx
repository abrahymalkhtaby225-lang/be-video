import { Composition } from "remotion";
import { BeCenterIntro } from "./BeCenterIntro";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BeCenterIntro"
      component={BeCenterIntro}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
