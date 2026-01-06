
import Link from 'next/link';

export const metadata = { title: 'Start Here — TTRH' };

export default function StartHere(){
  return (
    <div className="grid" style={{gap:'1rem'}}>
      <section className="hero">
        <h1>Start Here</h1>
        <p className="muted" style={{maxWidth:'60ch',marginTop:'.5rem'}}>
          New to Transcending The Rabbit Hole? Here’s how to get the most from the show and community.
        </p>
      </section>

      <section className="card" style={{padding:'1rem'}}>
        <h2>1) Listen</h2>
        <p>Head to <Link href="/episodes">Episodes</Link> to browse by title or use the search box. Each episode page includes a YouTube embed (when available), an audio player, and full show notes.</p>
      </section>

      <section className="card" style={{padding:'1rem'}}>
        <h2>2) Join Live</h2>
        <p>When we go live, everything happens on our <Link href="/live">Live</Link> page with on‑site chat. We keep the experience clean and moderated so everyone can participate respectfully.</p>
      </section>

      <section className="card" style={{padding:'1rem'}}>
        <h2>3) Become a Member</h2>
        <p>Support the show and unlock bonus content, live access, and more. See <Link href="/join">Membership</Link> for tier details. Stripe checkout is coming soon.</p>
      </section>
    </div>
  );
}
