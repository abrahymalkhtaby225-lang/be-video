import { Composition } from "remotion";
import { BeCenterIntro } from "./BeCenterIntro";
import { BeHema, BE_HEMA_DURATION } from "./hema/BeHema";
import { FontPreview } from "./hema/FontPreview";

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition
      id="BeCenterIntro"
      component={BeCenterIntro}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="BeHema"
      component={BeHema}
      durationInFrames={BE_HEMA_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="FontPreview"
      component={FontPreview}
      durationInFrames={1}
      fps={30}
      width={1080}
      height={1600}
    />
    </>
  );
};
