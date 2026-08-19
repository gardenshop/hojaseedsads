import {Composition} from 'remotion';
import {TestComposition} from './compositions/TestComposition';
import {HojaFirstAd} from './compositions/HojaFirstAd';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TestComposition"
        component={TestComposition}
        durationInFrames={60}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HojaFirstAd"
        component={HojaFirstAd}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
