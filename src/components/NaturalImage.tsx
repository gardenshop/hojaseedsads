import {Img, interpolate, useCurrentFrame} from 'remotion';

type NaturalImageProps = {
  src: string;
  zoom?: number;
  position?: string;
};

export const NaturalImage: React.FC<NaturalImageProps> = ({src, zoom = 1.04, position = 'center'}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 120], [1, zoom], {extrapolateRight: 'clamp'});

  return (
    <Img
      src={src}
      style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', objectPosition: position, transform: `scale(${scale})`, backgroundColor: '#1c321f'}}
    />
  );
};
