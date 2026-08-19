import {AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BrandLogo} from '../components/BrandLogo';
import {CTA} from '../components/CTA';
import {Headline} from '../components/Headline';
import {NaturalImage} from '../components/NaturalImage';
import {SafeArea} from '../components/SafeArea';

const vegetableImage = staticFile('web-assets/original/vegetable-seeds.webp');
const flowerImage = staticFile('web-assets/original/flower-seeds.webp');
const logoImage = staticFile('web-assets/original/hoja-seeds-logo.png');

const Fade: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, 108, 120], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

export const HojaFirstAd: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#162418'}}>
    <Sequence from={0} durationInFrames={90}>
      <Fade>
        <NaturalImage src={vegetableImage} zoom={1.03} />
        <SafeArea>
          <div style={{marginTop: 240}}><Headline title="Grow Fresh at Home" subtitle="Start with quality seeds" /></div>
        </SafeArea>
      </Fade>
    </Sequence>
    <Sequence from={90} durationInFrames={120}>
      <Fade>
        <NaturalImage src={vegetableImage} zoom={1.04} />
        <SafeArea>
          <div style={{marginTop: 145}}><Headline title="Quality Seeds for Your Garden" align="center" /></div>
        </SafeArea>
      </Fade>
    </Sequence>
    <Sequence from={210} durationInFrames={120}>
      <Fade>
        <NaturalImage src={flowerImage} zoom={1.04} />
        <SafeArea>
          <div style={{marginTop: 240}}><Headline title="Sow. Grow. Harvest." align="center" /></div>
        </SafeArea>
      </Fade>
    </Sequence>
    <Sequence from={330} durationInFrames={120}>
      <Fade>
        <NaturalImage src={flowerImage} zoom={1.02} />
        <AbsoluteFill style={{backgroundColor: 'rgba(12,27,15,0.5)'}} />
        <SafeArea>
          <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', marginTop: 130}}>
            <BrandLogo src={logoImage} size={230} />
            <div style={{fontFamily: 'Georgia, serif', fontSize: 68, color: '#fff', fontWeight: 700, marginTop: 44, textAlign: 'center'}}>Start Your Garden Today</div>
            <div style={{marginTop: 60}}><CTA label="Shop Now" website="www.hojaseeds.pk" /></div>
          </div>
        </SafeArea>
      </Fade>
    </Sequence>
  </AbsoluteFill>
);
