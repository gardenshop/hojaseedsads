import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {PlantTransformation} from '../components/PlantTransformation';
import {Category, HOJA_LOGO, HOJA_MIX_COLLECTION} from '../data/winter-products';
import {
  CATEGORY_GAP,
  ENDING_FRAMES,
  ENDING_START,
  OPENING_FRAMES,
  PRODUCTS_START,
  PRODUCT_STREAM,
  TOTAL_DURATION,
} from '../data/timeline';

const COLORS = {
  cream: '#fff8e8',
  lime: '#d8ef79',
  deep: '#102719',
  yellow: '#f4ca43',
};

// Real photographs used as each chapter's continuous-motion backdrop.
// Video environments were tried first but repeated OffthreadVideo mount
// cycles across a 90-second timeline exhausted the renderer's browser
// process; a slow Ken Burns pan across real photography keeps every
// background genuine while rendering reliably. See docs/ASSET_MANIFEST.md.
const CATEGORY_BACKDROP: Record<Category, string> = {
  'Leafy Greens': 'plants/kale.jpg',
  'Roots and Bulbs': 'plants/beetroot.jpg',
  Brassicas: 'plants/cabbage-green.jpg',
  'Peas and Pods': 'plants/peas.jpg',
  'Chillies and Peppers': 'plants/chilli.jpg',
  'Eggplants and Tomato': 'plants/tomato.jpg',
  'Herbs and Specialty Greens': 'plants/swiss-chard.jpg',
  'Premium and Exotic Winter Collection': 'plants/artichoke.jpg',
  'Edible Winter Flowers': 'plants/nasturtium.jpg',
};

type CategoryBlock = {
  category: Category;
  from: number;
  duration: number;
  products: typeof PRODUCT_STREAM;
};

function buildCategoryBlocks(): CategoryBlock[] {
  const blocks: CategoryBlock[] = [];
  PRODUCT_STREAM.forEach((product) => {
    let block = blocks[blocks.length - 1];
    if (!block || block.category !== product.category) {
      block = {category: product.category, from: product.from, duration: 0, products: []};
      blocks.push(block);
    }
    block.products.push(product);
    block.duration = product.from + product.duration - block.from + (product.isLastInCategory ? CATEGORY_GAP : 0);
  });
  return blocks;
}

const CATEGORY_BLOCKS = buildCategoryBlocks();

const CategoryEnvironment: React.FC<{category: Category; duration: number}> = ({category, duration}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, duration], [1.04, 1.24], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const drift = interpolate(frame, [0, duration], [-16, 16], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.deep, overflow: 'hidden'}}>
      <Img
        src={staticFile(CATEGORY_BACKDROP[category])}
        style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.55) blur(1.5px)', transform: `scale(${scale}) translateX(${drift}px)`}}
      />
    </AbsoluteFill>
  );
};

const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const wipe = interpolate(frame, [0, 30, 55, 90], [0, 45, 100, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const zoom = interpolate(frame, [0, 90], [1.05, 1.2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const titleOpacity = interpolate(frame, [50, 60, 82, 90], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const subOpacity = interpolate(frame, [66, 74], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const logoOpacity = interpolate(frame, [72, 82], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.deep, overflow: 'hidden'}}>
      <AbsoluteFill>
        <Img
          src={staticFile('plants/seedling-soil.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: `circle(${Math.max(6, wipe - 15)}% at 50% 82%)`}}>
        <Img
          src={staticFile('plants/tomato.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,22,13,0.1) 30%, rgba(8,22,13,0.68) 100%)'}} />

      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '0 90px', textAlign: 'center'}}>
        <div
          style={{
            opacity: titleOpacity,
            color: COLORS.cream,
            fontFamily: 'Arial, Helvetica, sans-serif',
            fontWeight: 900,
            fontSize: 96,
            letterSpacing: -3,
            lineHeight: 0.96,
            textShadow: '0 6px 26px rgba(0,0,0,0.6)',
          }}
        >
          THIS WINTER
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 280}}>
        <div
          style={{
            opacity: subOpacity,
            color: COLORS.yellow,
            fontFamily: 'Arial, Helvetica, sans-serif',
            fontWeight: 900,
            fontSize: 62,
            letterSpacing: -1.5,
            textAlign: 'center',
          }}
        >
          GROW IT AT HOME
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 120}}>
        <div style={{opacity: logoOpacity, display: 'flex', alignItems: 'center', gap: 16}}>
          <Img src={staticFile(HOJA_LOGO)} style={{width: 84, height: 84, objectFit: 'contain'}} />
          <div style={{color: COLORS.cream, fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 800, fontSize: 30, letterSpacing: 3}}>
            HOJA SEEDS
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Final abundance montage -- real photography only. An earlier version used
// a licensed video clip here, but OffthreadVideo decoding at the tail of a
// long single-process render repeatedly hung the compositor (see git log);
// a rapid-cut still-photo montage with Ken Burns motion is just as "alive"
// per Section 16 and renders reliably.
const MONTAGE_STILLS = ['plants/cauliflower.jpg', 'plants/chilli.jpg', 'plants/tomato.jpg', 'plants/calendula.jpg', 'plants/nasturtium.jpg'];

const MontageStill: React.FC<{src: string}> = ({src}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 27], [1.08, 1.22], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})`}} />
    </AbsoluteFill>
  );
};

const EndingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const textIn = interpolate(frame, [10, 22], [40, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const textOpacity = interpolate(frame, [10, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ctaOpacity = interpolate(frame, [46, 58], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cards: {src: string; rotate: number; delay: number}[] = [
    {src: 'web-assets/original/vegetable-seeds.webp', rotate: -6, delay: 0},
    {src: 'web-assets/original/flower-seeds.webp', rotate: 3, delay: 4},
    {src: HOJA_MIX_COLLECTION, rotate: 8, delay: 8},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.deep, overflow: 'hidden'}}>
      {MONTAGE_STILLS.map((src, i) => (
        <Sequence key={src} from={i * 27} durationInFrames={27}>
          <MontageStill src={src} />
        </Sequence>
      ))}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,22,13,0.2) 20%, rgba(8,22,13,0.8) 100%)'}} />

      <div style={{position: 'absolute', left: 66, top: 150, width: 480, height: 400}}>
        {cards.map((card) => {
          const cardIn = interpolate(frame, [card.delay, card.delay + 12], [40, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const cardOpacity = interpolate(frame, [card.delay, card.delay + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const idx = cards.indexOf(card);
          return (
            <div
              key={card.src}
              style={{
                position: 'absolute',
                left: idx * 118,
                top: idx * 40,
                width: 280,
                height: 230,
                borderRadius: 22,
                overflow: 'hidden',
                border: '4px solid rgba(255,248,232,0.92)',
                boxShadow: '0 22px 52px rgba(0,0,0,0.42)',
                opacity: cardOpacity,
                transform: `translateY(${cardIn}px) rotate(${card.rotate}deg)`,
              }}
            >
              <Img src={staticFile(card.src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          );
        })}
      </div>

      <AbsoluteFill style={{justifyContent: 'flex-end', paddingLeft: 76, paddingRight: 150, paddingBottom: 250, boxSizing: 'border-box'}}>
        <div style={{opacity: textOpacity, transform: `translateY(${textIn}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18}}>
            <Img src={staticFile(HOJA_LOGO)} style={{width: 74, height: 74, objectFit: 'contain'}} />
          </div>
          <div
            style={{
              color: COLORS.cream,
              fontFamily: 'Arial, Helvetica, sans-serif',
              fontWeight: 900,
              fontSize: 70,
              letterSpacing: -2,
              lineHeight: 0.98,
              textShadow: '0 5px 22px rgba(0,0,0,0.5)',
            }}
          >
            Grow Your<br />Winter Garden
          </div>
          <div style={{marginTop: 18, color: COLORS.yellow, fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 700, fontSize: 24, letterSpacing: 2}}>
            VEGETABLES • HERBS • FLOWERS
          </div>
          <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 20, opacity: ctaOpacity}}>
            <div style={{backgroundColor: COLORS.yellow, color: COLORS.deep, borderRadius: 999, padding: '13px 26px', fontSize: 22, fontWeight: 900}}>
              SHOP NOW
            </div>
            <div style={{color: COLORS.cream, fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 700, fontSize: 22}}>
              www.hojaseeds.pk
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const HojaWinterTransformation90: React.FC<{reviewMode?: boolean}> = ({reviewMode = false}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const musicVolume = interpolate(frame, [0, 24, durationInFrames - 40, durationInFrames - 1], [0, 0.68, 0.68, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.deep}}>
      <Sequence from={0} durationInFrames={OPENING_FRAMES}>
        <OpeningScene />
      </Sequence>

      <Sequence from={PRODUCTS_START} durationInFrames={ENDING_START - PRODUCTS_START} premountFor={30}>
        <AbsoluteFill>
          {CATEGORY_BLOCKS.map((block) => (
            <Sequence key={block.category} from={block.from} durationInFrames={block.duration} premountFor={30}>
              <AbsoluteFill>
                <CategoryEnvironment category={block.category} duration={block.duration} />
                {block.products.map((product) => (
                  <Sequence key={product.id} from={product.from - block.from} durationInFrames={product.duration}>
                    <PlantTransformation product={product} index={product.id - 1} total={69} reviewMode={reviewMode} />
                  </Sequence>
                ))}
              </AbsoluteFill>
            </Sequence>
          ))}
        </AbsoluteFill>
      </Sequence>

      <Sequence from={ENDING_START} durationInFrames={ENDING_FRAMES}>
        <EndingScene />
      </Sequence>

      <Audio src={staticFile('audio/v02/upbeat-acoustic.mp3')} volume={musicVolume} loop />
    </AbsoluteFill>
  );
};

export {TOTAL_DURATION};
