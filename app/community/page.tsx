
export const metadata = { title: 'Community — TTRH' };

const DISCOURSE_URL = process.env.NEXT_PUBLIC_DISCOURSE_URL || '';
const FB_GROUP_URL = 'https://www.facebook.com/groups/awakeningallies';

export default function CommunityPage(){
  return (
    <div className="grid" style={{gap:'1rem'}}>
      <section className="hero">
        <h1>Community</h1>
        <p className="muted" style={{maxWidth:'60ch',marginTop:'.5rem'}}>
          Join the discussion with fellow seekers of consciousness, spirituality, and the unknown.
        </p>
      </section>

      {DISCOURSE_URL ? (
        <section className="card" style={{padding:'0',overflow:'hidden'}}>
          <iframe src={DISCOURSE_URL} style={{width:'100%',height:'70vh',border:0}} title="Community Forum"></iframe>
        </section>
      ) : (
        <section className="card" style={{padding:'1rem'}}>
          <h2>Awakening Allies (Facebook Group)</h2>
          <p className="muted">We&apos;re wiring our on‑site forum. For now, jump into our Facebook community (3,000+ members):</p>
          <a className="btn" href={FB_GROUP_URL} target="_blank">Open Awakening Allies</a>
        </section>
      )}
    </div>
  );
}
