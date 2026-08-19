type CTAProps = {website: string; label: string};

export const CTA: React.FC<CTAProps> = ({website, label}) => (
  <div style={{fontFamily: 'Arial, sans-serif', color: '#fff', textAlign: 'center'}}>
    <div style={{display: 'inline-block', backgroundColor: '#244e2c', borderRadius: 999, padding: '18px 38px', fontSize: 28, fontWeight: 700}}>{label}</div>
    <div style={{fontSize: 27, marginTop: 22, letterSpacing: 1}}>{website}</div>
  </div>
);
