import {Composition} from 'remotion';
import {TestComposition} from './compositions/TestComposition';
import {HojaFirstAd} from './compositions/HojaFirstAd';
import {HojaWinterAdV02} from './compositions/HojaWinterAdV02';
import {HojaWinterTransformation90} from './compositions/HojaWinterTransformation90';
import {TOTAL_DURATION} from './data/timeline';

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
      <Composition
        id="HojaWinterAdV02-Vertical"
        component={HojaWinterAdV02}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{layout: 'vertical'}}
      />
      <Composition
        id="HojaWinterAdV02-Portrait"
        component={HojaWinterAdV02}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1350}
        defaultProps={{layout: 'portrait'}}
      />
      <Composition
        id="HojaWinterAdV02-Square"
        component={HojaWinterAdV02}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={{layout: 'square'}}
      />
      <Composition
        id="HojaWinterTransformation90"
        component={HojaWinterTransformation90}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{reviewMode: false}}
      />
      <Composition
        id="HojaWinterTransformation90-Review"
        component={HojaWinterTransformation90}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{reviewMode: true}}
      />
    </>
  );
};
