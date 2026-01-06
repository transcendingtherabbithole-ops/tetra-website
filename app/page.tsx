
import Link from 'next/link';
import { SocialIcons } from '@/components/SocialIcons';
import EpisodesList from '@/components/EpisodesList';

export default async function HomePage() {
  return (
    <div className="grid" style={{gap:'1.25rem'}}>
      <section className="hero">
        <h1>Transcending The Rabbit Hole</h1>
        <p className="muted" style={{maxWidth:'46ch',marginTop:'.5rem'}}>
          Deep dives into consciousness, spirituality, UFOs, and the mysteries between.
        </p>
        <div style={{display:'flex',gap:'.75rem',marginTop:'1rem'}}>
          <Link className="btn" href="/episodes">Listen now</Link>
          <Link className="btn-outline" href="/join">Join the community</Link>
        </div>
        <div style={{marginTop:'1rem'}}><SocialIcons /></div>
      </section>

      <section>
        <h2>Latest Episodes</h2>
        <EpisodesList limit={6} />
      </section>
    </div>
  );
}
