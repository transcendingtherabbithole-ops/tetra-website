
import './globals.css';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Transcending The Rabbit Hole',
  description: 'Podcast + Community',
  openGraph: {
    title: 'Transcending The Rabbit Hole',
    description: 'Podcast + Community',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container">
            <nav className="nav">
              <Link href="/"><Image src="/logo.svg" alt="TTRH" width={220} height={40}/></Link>
              <Link href="/episodes">Episodes</Link>
              <Link href="/live">Live</Link>
              <Link href="/start-here">Start Here</Link>
              <Link href="/community">Community</Link>
              <Link href="/events">Events</Link>
              <Link href="/shop">Shop</Link>
              <Link href="/sponsors">Sponsors</Link>
              <Link href="/about">About</Link>
              <div style={{marginLeft:'auto'}} />
              <Link className="btn" href="/join">Join</Link>
            </nav>
          </div>
        </header>
        <main className="container" style={{padding:'1.25rem 1rem 3rem'}}>{children}</main>
        <footer className="footer">
          <div className="container">
            <div>© {new Date().getFullYear()} Transcending The Rabbit Hole</div>
            <div style={{marginTop:'.75rem'}}>
              <div className="social-row">
                <a href="https://www.tiktok.com/@transcendingtherabbithole" target="_blank" className="icon-btn" aria-label="TikTok">
                  <svg viewBox="0 0 256 256" width="24" height="24"><path fill="#25F4EE" d="M208 88a88 88 0 0 1-52-17v60a68 68 0 1 1-68-68 68 68 0 0 1 12 .99v36.7A32 32 0 1 0 120 164V24h40a56 56 0 0 0 56 56z"/><path fill="#FE2C55" d="M196 77a88 88 0 0 1-40-53h24a56 56 0 0 0 16 25 56 56 0 0 0 19 12v24a88 88 0 0 1-19-8z"/><path fill="#000" d="M120 64v100a36 36 0 1 1-36-36 36 36 0 0 1 12 2V92.3a68 68 0 1 0 44 64.7V24h16a88 88 0 0 0 60 56v16a104 104 0 0 1-60-22v60a84 84 0 1 1-84-84 84 84 0 0 1 12 .86z"/></svg>
                </a>
                <a href="https://www.facebook.com/share/15oj5NiBUp/?mibextid=wwXIfr" target="_blank" className="icon-btn" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" width="24" height="24"><path fill="#1877F2" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.36c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.49 0-1.953.928-1.953 1.88v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg>
                </a>
                <a href="https://www.instagram.com/transcendingtherabbithole" target="_blank" className="icon-btn" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" width="24" height="24"><defs><radialGradient id="ig" cx="0.3" cy="1" r="1.2"><stop offset="0%" stopColor="#feda75"/><stop offset="50%" stopColor="#d62976"/><stop offset="100%" stopColor="#4f5bd5"/></radialGradient></defs><path fill="url(#ig)" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z"/><circle cx="17.5" cy="6.5" r="1.5" fill="#fff"/><circle cx="12" cy="12" r="3.5" fill="none" stroke="#fff" strokeWidth="2"/></svg>
                </a>
                <a href="https://www.threads.net/@transcendingtherabbithole" target="_blank" className="icon-btn" aria-label="Threads">
                  <svg viewBox="0 0 24 24" width="24" height="24"><path fill="#000" d="M12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1z"/><path fill="#fff" d="M12 6.5c2.9 0 4.9 1.5 5.4 4.2h-2c-.4-1.5-1.5-2.3-3.3-2.3-1.9 0-3.1 1.2-3.1 2.7s1 2.5 2.7 2.6l1.7.1c.8.1 1.3.5 1.3 1.2 0 .9-1 1.5-2.5 1.5-1.6 0-2.8-.7-3.2-1.9l-1.9.7c.7 1.9 2.6 3.1 5 3.1 3 0 4.9-1.4 4.9-3.6 0-1.8-1.1-2.9-3-3l-1.6-.1c-1-.1-1.5-.5-1.5-1.1 0-.8.8-1.2 2-1.2z"/></svg>
                </a>
                <a href="https://youtube.com/@transcendingtherabbithole" target="_blank" className="icon-btn" aria-label="YouTube">
                  <svg viewBox="0 0 24 24" width="24" height="24"><path fill="#FF0000" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.5 12 3.5 12 3.5s-7.6 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.6 9.4.6 9.4.6s7.6 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z"/><path fill="#fff" d="M9.75 15.02v-6l6 3z"/></svg>
                </a>
              </div>
            
    <hr />
    <div style={{marginTop:'1rem'}}>
      <div className="muted" style={{marginBottom:'.5rem'}}>Get episode updates</div>
      {/* @ts-ignore */}
      <iframe srcdoc="<form style='display:flex;gap:8px;flex-wrap:wrap'><input type=text disabled placeholder='Mailing list coming soon' style='padding:.6rem .8rem;border-radius:.5rem;border:1px solid #ffffff26;background:#0b0f14;color:#fff;min-width:260px'><button disabled style='background:#9b87f5;color:#000;padding:.6rem 1rem;border-radius:.6rem;border:0;font-weight:600;opacity:.6'>Subscribe</button></form>" style={{width:'100%',border:'0',height:'50px'}} />
    </div>
  </div>
</footer>
      </body>
    </html>
  );
}
