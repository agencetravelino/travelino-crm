import { Composition } from "remotion";
import { TravelinoAgenciesReel } from "./TravelinoAgenciesReel";
import { TravelinoAgenciesReelFast } from "./TravelinoAgenciesReelFast";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TravelinoAgenciesReel"
        component={TravelinoAgenciesReel}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TravelinoAgenciesReelFast"
        component={TravelinoAgenciesReelFast}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
