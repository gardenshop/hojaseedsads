import {AbsoluteFill} from 'remotion';

type SafeAreaProps = {
  children: React.ReactNode;
  showGuide?: boolean;
};

export const SafeArea: React.FC<SafeAreaProps> = ({children, showGuide = false}) => (
  <AbsoluteFill style={{padding: '180px 88px 210px', boxSizing: 'border-box'}}>
    {showGuide ? (
      <AbsoluteFill
        style={{
          border: '2px dashed rgba(255,255,255,0.35)',
          inset: 88,
          pointerEvents: 'none',
          zIndex: 20,
        }}
      />
    ) : null}
    {children}
  </AbsoluteFill>
);
