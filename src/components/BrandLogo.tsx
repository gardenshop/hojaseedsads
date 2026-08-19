import {Img} from 'remotion';

export const BrandLogo: React.FC<{src: string; size?: number}> = ({src, size = 180}) => (
  <Img src={src} style={{width: size, height: size, objectFit: 'contain'}} />
);
