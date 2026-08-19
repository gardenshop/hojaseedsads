import {Composition} from 'remotion';
import {TestComposition} from './compositions/TestComposition';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TestComposition"
      component={TestComposition}
      durationInFrames={60}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
