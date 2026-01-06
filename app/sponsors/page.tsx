
export const metadata = { title: 'Sponsors — TTRH' };

export default function SponsorsPage(){
  return (
    <div className="grid" style={{gap:'1rem'}}>
      <h1>Partners & Sponsors</h1>
      <section className="card" style={{padding:'1rem'}}>
        <h2>Why sponsor TTRH?</h2>
        <p className="muted">Reach a dedicated audience interested in consciousness, spirituality, and the unexplained.</p>
      </section>
      <section className="card" style={{padding:'1rem'}}>
        <h2>Rates</h2>
        <ul>
          <li><strong>Pre-roll (30s):</strong> $200/episode</li>
          <li><strong>Mid-roll (60s):</strong> $350/episode</li>
          <li><strong>Episode Sponsorship:</strong> $600/episode (includes mentions, links, and socials)</li>
        </ul>
      </section>
      <section className="card" style={{padding:'1rem'}}>
        <h2>Media Kit</h2>
        <p>Download our one-pager:</p>
        <a className="btn" href="/media-kit.pdf" target="_blank">Download Media Kit (PDF)</a>
      </section>
      <section className="card" style={{padding:'1rem'}}>
        <h2>Contact</h2>
        <p>Email: <a href="mailto:transcendingtherabbithole@gmail.com">transcendingtherabbithole@gmail.com</a></p>
      </section>
    </div>
  );
}
