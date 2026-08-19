import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TimedProduct} from '../data/timeline';

const COLORS = {
  cream: '#fff8e8',
  lime: '#d8ef79',
  deep: '#102719',
  yellow: '#f4ca43',
};

/**
 * One product's seed-to-harvest beat inside a continuously moving category
 * environment. The category background video is rendered separately by the
 * parent (kept alive across the whole chapter so the environment never
 * restarts per-product); this component only draws the product's own
 * foreground evidence: a brief genuine-packet card on hero beats, a
 * seedling/mature growth-wipe (never a plain cross-fade), and its name card.
 */
export const PlantTransformation: React.FC<{
  product: TimedProduct;
  index: number;
  total: number;
  reviewMode?: boolean;
}> = ({product, index, total, reviewMode}) => {
  const frame = useCurrentFrame();
  const d = product.duration;
  const t = frame / d; // 0..1 progress through this product's beat

  const hasMature = Boolean(product.maturePlantAsset);
  const seedling = product.seedlingAsset;
  const isHero = Boolean(product.hero);

  // Growth-wipe: an expanding circular reveal standing in for a cross-fade,
  // driven from soil level so it reads as the plant filling the frame.
  const wipeStart = isHero ? 0.4 : 0.28;
  const wipeEnd = isHero ? 0.7 : 0.62;
  const wipe = interpolate(t, [wipeStart, wipeEnd], [0, 150], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous slow zoom across the whole beat (Ken Burns), so even a still
  // photo carries motion rather than sitting static like a slide.
  const zoom = interpolate(t, [0, 1], [1.06, 1.22], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const drift = interpolate(t, [0, 1], [0, -22], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const packetSlide = interpolate(t, [0, 0.15, 0.32, 0.46], [420, 40, 40, -420], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const packetOpacity = interpolate(t, [0, 0.1, 0.36, 0.46], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const nameReveal = interpolate(frame, [3, 10], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const nameY = interpolate(frame, [3, 10], [22, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const nameOut = interpolate(t, [0.86, 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      {/* Seedling layer -- visible early, then wiped away by the mature crop. */}
      {seedling ? (
        <AbsoluteFill
          style={{
            clipPath: `circle(${Math.max(0, 100 - wipe + 40)}% at 50% 78%)`,
            opacity: hasMature ? 1 : 0.001,
          }}
        >
          <Img
            src={staticFile(seedling)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(t, [0, 1], [1.15, 1.02], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
            }}
          />
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,22,13,0.05) 30%, rgba(8,22,13,0.55) 100%)'}} />
        </AbsoluteFill>
      ) : null}

      {/* Mature / harvest layer -- the emotional payoff, growth-wiping in from soil level. */}
      {hasMature ? (
        <AbsoluteFill style={{clipPath: `circle(${wipe}% at 50% 82%)`}}>
          <Img
            src={staticFile(product.maturePlantAsset as string)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${zoom}) translateY(${drift}px)`,
            }}
          />
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,22,13,0.05) 30%, rgba(8,22,13,0.62) 100%)'}} />
        </AbsoluteFill>
      ) : null}

      {/* Genuine Hoja packet card -- brief, corner-framed, hero beats only. */}
      {isHero && product.packetAsset ? (
        <div
          style={{
            position: 'absolute',
            top: 210,
            right: 70,
            width: 230,
            height: 190,
            borderRadius: '28px 6px 28px 6px',
            overflow: 'hidden',
            border: '4px solid rgba(255,248,232,0.9)',
            boxShadow: '0 20px 46px rgba(0,0,0,0.4)',
            opacity: packetOpacity,
            transform: `translateX(${packetSlide}px) rotate(2deg)`,
          }}
        >
          <Img src={staticFile(product.packetAsset)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
      ) : null}

      {/* Name card */}
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          paddingLeft: 78,
          paddingRight: 170,
          paddingBottom: isHero ? 340 : 300,
          boxSizing: 'border-box',
          opacity: nameOut,
        }}
      >
        <div>
          <div
            style={{
              color: COLORS.cream,
              fontFamily: 'Arial, Helvetica, sans-serif',
              fontSize: isHero ? 64 : 46,
              fontWeight: 900,
              letterSpacing: -1.4,
              lineHeight: 0.98,
              textShadow: '0 4px 20px rgba(0,0,0,0.55)',
              clipPath: `inset(0 ${100 - nameReveal}% 0 0)`,
              transform: `translateY(${nameY}px)`,
              textTransform: 'uppercase',
            }}
          >
            {product.name}
          </div>
          {product.urduName ? (
            <div
              style={{
                marginTop: 8,
                color: COLORS.yellow,
                fontFamily: 'Arial, Helvetica, sans-serif',
                fontSize: isHero ? 26 : 20,
                fontWeight: 700,
                letterSpacing: 1,
                textShadow: '0 3px 14px rgba(0,0,0,0.5)',
                clipPath: `inset(0 ${100 - nameReveal}% 0 0)`,
                transform: `translateY(${nameY}px)`,
              }}
            >
              {product.urduName}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>

      {reviewMode ? (
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            background: 'rgba(0,0,0,0.65)',
            color: '#fff',
            fontFamily: 'monospace',
            fontSize: 16,
            padding: '6px 10px',
            borderRadius: 6,
            lineHeight: 1.4,
          }}
        >
          #{index + 1}/{total} {product.name} [{product.category}]
          <br />
          stage: {hasMature ? 'mature ok' : 'MISSING mature'} | status: {product.assetStatus}
          {product.hero ? ' | HERO' : ''}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
