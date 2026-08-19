import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type WinterAdLayout = 'vertical' | 'portrait' | 'square';

type Shot = {
  from: number;
  duration: number;
  src: string;
  trimBefore?: number;
  position: Record<WinterAdLayout, string>;
};

const SHOTS: Shot[] = [
  {from: 0, duration: 18, src: 'stock/v02/seed-tray-pexels.mp4', trimBefore: 24, position: {vertical: '50% 50%', portrait: '50% 50%', square: '50% 50%'}},
  {from: 18, duration: 18, src: 'stock/v02/seedling-germination.mp4', trimBefore: 48, position: {vertical: '50% 64%', portrait: '50% 62%', square: '50% 58%'}},
  {from: 36, duration: 27, src: 'stock/v02/hands-potting.mp4', trimBefore: 24, position: {vertical: '44% 50%', portrait: '48% 50%', square: '50% 50%'}},
  {from: 63, duration: 36, src: 'stock/v02/watering-plant.mp4', trimBefore: 36, position: {vertical: '58% 50%', portrait: '56% 50%', square: '50% 50%'}},
  {from: 99, duration: 27, src: 'stock/v02/fresh-carrots.mp4', trimBefore: 30, position: {vertical: '50% 55%', portrait: '50% 54%', square: '50% 52%'}},
  {from: 126, duration: 27, src: 'stock/v02/leafy-vegetables.mp4', trimBefore: 18, position: {vertical: '50% 50%', portrait: '50% 50%', square: '50% 50%'}},
  {from: 153, duration: 27, src: 'stock/v02/carrot-growth.mp4', trimBefore: 54, position: {vertical: '50% 54%', portrait: '50% 52%', square: '50% 50%'}},
  {from: 180, duration: 33, src: 'stock/v02/colorful-tulips.mp4', trimBefore: 48, position: {vertical: '54% 50%', portrait: '52% 50%', square: '50% 50%'}},
  {from: 213, duration: 33, src: 'stock/v02/flower-garden.mp4', trimBefore: 150, position: {vertical: '42% 50%', portrait: '48% 50%', square: '50% 50%'}},
  {from: 246, duration: 30, src: 'stock/v02/fresh-mint.mp4', trimBefore: 60, position: {vertical: '50% 50%', portrait: '50% 50%', square: '50% 50%'}},
  {from: 276, duration: 30, src: 'stock/v02/parsley-leaves.mp4', trimBefore: 18, position: {vertical: '48% 50%', portrait: '50% 50%', square: '50% 50%'}},
  {from: 306, duration: 21, src: 'stock/v02/seed-tray-pexels.mp4', trimBefore: 120, position: {vertical: '50% 50%', portrait: '50% 50%', square: '50% 50%'}},
  {from: 327, duration: 21, src: 'stock/v02/seedling-germination.mp4', trimBefore: 210, position: {vertical: '50% 64%', portrait: '50% 60%', square: '50% 58%'}},
  {from: 348, duration: 21, src: 'stock/v02/vegetable-harvest.mp4', trimBefore: 42, position: {vertical: '52% 50%', portrait: '52% 50%', square: '50% 50%'}},
  {from: 369, duration: 81, src: 'stock/v02/flower-garden.mp4', trimBefore: 480, position: {vertical: '58% 50%', portrait: '54% 50%', square: '50% 50%'}},
];

const COLORS = {
  cream: '#fff8e8',
  lime: '#d8ef79',
  deep: '#102719',
  yellow: '#f4ca43',
};

const VideoShot: React.FC<{shot: Shot; layout: WinterAdLayout}> = ({shot, layout}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, shot.duration], [1.02, 1.075], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.deep, overflow: 'hidden'}}>
      <OffthreadVideo
        muted
        src={staticFile(shot.src)}
        trimBefore={shot.trimBefore}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: shot.position[layout],
          transform: `scale(${scale})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(8,22,13,0.08) 20%, rgba(8,22,13,0.18) 58%, rgba(8,22,13,0.72) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

const TypeReveal: React.FC<{
  children: React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'accent';
  size?: number;
  subline?: string;
}> = ({children, align = 'left', tone = 'light', size = 82, subline}) => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, 5], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(frame, [0, 5], [26, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        color: tone === 'accent' ? COLORS.lime : COLORS.cream,
        fontFamily: 'Arial, Helvetica, sans-serif',
        fontSize: size,
        fontWeight: 900,
        letterSpacing: -2,
        lineHeight: 0.94,
        textAlign: align,
        textShadow: '0 5px 24px rgba(0,0,0,0.54)',
        clipPath: `inset(0 ${100 - reveal}% 0 0)`,
        transform: `translateY(${y}px)`,
      }}
    >
      {children}
      {subline ? (
        <div style={{fontSize: size * 0.3, letterSpacing: 2.2, lineHeight: 1.25, marginTop: 18, fontWeight: 700}}>
          {subline}
        </div>
      ) : null}
    </div>
  );
};

const TextLayer: React.FC<{
  layout: WinterAdLayout;
  children: React.ReactNode;
  position?: 'top' | 'middle' | 'bottom';
}> = ({layout, children, position = 'bottom'}) => {
  const top = position === 'top' ? (layout === 'vertical' ? 250 : 105) : undefined;
  const bottom = position === 'bottom' ? (layout === 'vertical' ? 300 : layout === 'portrait' ? 145 : 105) : undefined;

  return (
    <AbsoluteFill
      style={{
        justifyContent: position === 'middle' ? 'center' : position === 'bottom' ? 'flex-end' : 'flex-start',
        paddingLeft: layout === 'vertical' ? 82 : 72,
        paddingRight: layout === 'vertical' ? 180 : 72,
        paddingTop: top,
        paddingBottom: bottom,
        boxSizing: 'border-box',
      }}
    >
      <div>{children}</div>
    </AbsoluteFill>
  );
};

const CategoryLabel: React.FC<{layout: WinterAdLayout; title: string; detail?: string}> = ({layout, title, detail}) => (
  <TextLayer layout={layout} position="bottom">
    <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18}}>
      <div style={{width: 54, height: 6, backgroundColor: COLORS.yellow}} />
      <div style={{font: '700 22px Arial, sans-serif', letterSpacing: 4, color: COLORS.yellow}}>HOJA SEEDS</div>
    </div>
    <TypeReveal size={layout === 'square' ? 68 : 80} subline={detail}>
      {title}
    </TypeReveal>
  </TextLayer>
);

const CollectionOverlay: React.FC<{
  layout: WinterAdLayout;
  src: string;
  side?: 'left' | 'right';
}> = ({layout, src, side = 'right'}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 10], [side === 'right' ? 260 : -260, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const width = layout === 'vertical' ? 330 : 300;

  return (
    <div
      style={{
        position: 'absolute',
        top: layout === 'vertical' ? 290 : 120,
        [side]: layout === 'vertical' ? 76 : 62,
        width,
        height: width * 0.82,
        overflow: 'hidden',
        borderRadius: '36px 8px 36px 8px',
        border: '4px solid rgba(255,248,232,0.86)',
        boxShadow: '0 24px 60px rgba(0,0,0,0.42)',
        transform: `translateX(${enter}px) rotate(${side === 'right' ? 2.5 : -2.5}deg)`,
      }}
    >
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
  );
};

const CTAFrame: React.FC<{layout: WinterAdLayout}> = ({layout}) => {
  const frame = useCurrentFrame();
  const isSquare = layout === 'square';
  const productsY = interpolate(frame, [0, 14], [54, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textY = interpolate(frame, [10, 24], [38, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(frame, [6, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cards = [
    {src: 'web-assets/original/vegetable-seeds.webp', rotate: -5},
    {src: 'web-assets/original/flower-seeds.webp', rotate: 3},
    {src: 'web-assets/original/mix-seeds.webp', rotate: 7},
  ];

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(8,27,16,0.9), rgba(8,27,16,0.42))'}} />
      <div
        style={{
          position: 'absolute',
          left: 70,
          top: isSquare ? 90 : layout === 'vertical' ? 260 : 130,
          width: isSquare ? 410 : 500,
          height: isSquare ? 350 : 480,
          transform: `translateY(${productsY}px)`,
        }}
      >
        {cards.map((card, index) => (
          <div
            key={card.src}
            style={{
              position: 'absolute',
              left: index * (isSquare ? 108 : 128),
              top: index * (isSquare ? 38 : 44),
              width: isSquare ? 250 : 300,
              height: isSquare ? 205 : 245,
              borderRadius: 24,
              overflow: 'hidden',
              border: '4px solid rgba(255,248,232,0.92)',
              boxShadow: '0 24px 56px rgba(0,0,0,0.42)',
              transform: `rotate(${card.rotate}deg)`,
            }}
          >
            <Img src={staticFile(card.src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </div>
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          left: isSquare ? 535 : 76,
          right: layout === 'vertical' ? 170 : 66,
          bottom: isSquare ? 90 : layout === 'vertical' ? 300 : 115,
          opacity,
          transform: `translateY(${textY}px)`,
          fontFamily: 'Arial, Helvetica, sans-serif',
          color: COLORS.cream,
          textShadow: '0 4px 22px rgba(0,0,0,0.45)',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 20}}>
          <Img src={staticFile('web-assets/original/hoja-seeds-logo.png')} style={{width: 112, height: 112, objectFit: 'contain'}} />
          <div style={{fontSize: 20, fontWeight: 800, letterSpacing: 4, color: COLORS.yellow}}>WINTER GARDEN</div>
        </div>
        <div style={{fontSize: isSquare ? 62 : 78, fontWeight: 900, letterSpacing: -2.5, lineHeight: 0.95}}>
          Grow Your<br />Winter Garden
        </div>
        <div style={{fontSize: isSquare ? 20 : 23, fontWeight: 700, letterSpacing: 2, marginTop: 22}}>
          VEGETABLES  •  FLOWERS  •  HERBS
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 28}}>
          <div style={{backgroundColor: COLORS.yellow, color: COLORS.deep, borderRadius: 999, padding: '14px 27px', fontSize: 23, fontWeight: 900}}>
            SHOP NOW
          </div>
          <div style={{fontSize: isSquare ? 20 : 24, fontWeight: 700}}>www.hojaseeds.pk</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const HojaWinterAdV02: React.FC<{layout: WinterAdLayout}> = ({layout}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const musicVolume = interpolate(frame, [0, 12, durationInFrames - 24, durationInFrames - 1], [0, 0.72, 0.72, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleSize = layout === 'square' ? 68 : 82;

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.deep}}>
      {SHOTS.map((shot) => (
        <Sequence key={`${shot.from}-${shot.src}`} from={shot.from} durationInFrames={shot.duration} premountFor={30}>
          <VideoShot shot={shot} layout={layout} />
        </Sequence>
      ))}

      <Sequence from={0} durationInFrames={18}>
        <TextLayer layout={layout} position="bottom">
          <TypeReveal size={titleSize * 0.62}>This Winter...</TypeReveal>
        </TextLayer>
      </Sequence>
      <Sequence from={18} durationInFrames={18}>
        <TextLayer layout={layout} position="bottom">
          <TypeReveal size={titleSize}>Grow Something Fresh</TypeReveal>
        </TextLayer>
      </Sequence>
      <Sequence from={43} durationInFrames={48}>
        <TextLayer layout={layout} position="bottom">
          <TypeReveal size={titleSize * 0.86} tone="accent">Right at Home</TypeReveal>
        </TextLayer>
      </Sequence>

      <Sequence from={99} durationInFrames={81}>
        <CategoryLabel layout={layout} title="WINTER VEGETABLES" />
      </Sequence>
      <Sequence from={150} durationInFrames={30}>
        <CollectionOverlay layout={layout} src="web-assets/original/vegetable-seeds.webp" />
      </Sequence>

      <Sequence from={180} durationInFrames={66}>
        <CategoryLabel layout={layout} title="COLOUR YOUR GARDEN" detail="FLOWER SEEDS" />
      </Sequence>
      <Sequence from={216} durationInFrames={30}>
        <CollectionOverlay layout={layout} src="web-assets/original/flower-seeds.webp" />
      </Sequence>

      <Sequence from={246} durationInFrames={60}>
        <CategoryLabel layout={layout} title="FRESH HERBS" detail="JUST STEPS FROM YOUR KITCHEN" />
      </Sequence>

      <Sequence from={306} durationInFrames={21}>
        <TextLayer layout={layout} position="middle">
          <TypeReveal align="center" size={titleSize * 1.1}>Sow.</TypeReveal>
        </TextLayer>
      </Sequence>
      <Sequence from={327} durationInFrames={21}>
        <TextLayer layout={layout} position="middle">
          <TypeReveal align="center" tone="accent" size={titleSize * 1.1}>Grow.</TypeReveal>
        </TextLayer>
      </Sequence>
      <Sequence from={348} durationInFrames={21}>
        <TextLayer layout={layout} position="middle">
          <TypeReveal align="center" size={titleSize * 1.1}>Harvest.</TypeReveal>
        </TextLayer>
      </Sequence>

      <Sequence from={369} durationInFrames={81}>
        <CTAFrame layout={layout} />
      </Sequence>

      <Audio src={staticFile('audio/v02/upbeat-acoustic.mp3')} volume={musicVolume} />
    </AbsoluteFill>
  );
};
