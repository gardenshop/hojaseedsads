import {Img} from 'remotion';

export const ProductPack: React.FC<{src: string}> = ({src}) => (
  <Img src={src} style={{width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center'}} />
);
