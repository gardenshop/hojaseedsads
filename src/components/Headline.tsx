type HeadlineProps = {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
};

export const Headline: React.FC<HeadlineProps> = ({title, subtitle, align = 'left'}) => (
  <div style={{color: '#fff', textAlign: align, textShadow: '0 3px 18px rgba(0,0,0,0.5)', maxWidth: 850}}>
    <div style={{fontFamily: 'Georgia, serif', fontSize: 82, lineHeight: 0.98, fontWeight: 700}}>{title}</div>
    {subtitle ? <div style={{fontFamily: 'Arial, sans-serif', fontSize: 30, marginTop: 24, letterSpacing: 1}}>{subtitle}</div> : null}
  </div>
);
