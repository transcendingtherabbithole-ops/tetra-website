
import HostCard from '@/components/HostCard';
import { SocialIcons } from '@/components/SocialIcons';

export const metadata = { title: 'About — TTRH' };

export default function AboutPage(){
  return (
    <div className="grid" style={{gap:'1rem'}}>
      <section className="hero">
        <h1>About Transcending The Rabbit Hole</h1>
        <p className="muted" style={{maxWidth:'60ch',marginTop:'.5rem'}}>
          We explore esoteric knowledge, spirituality, and the mysteries of existence—metaphysics,
          paranormal phenomena, ancient origins, and the unseen forces shaping reality. Our mission is
          to bring seekers together, foster curiosity, and grow a supportive community.
        </p>
      </section>

      <section className="grid grid-3">
        <HostCard name="Brandy Anderson" role="Mystic • Author of “Through the Veil”"
          bio="Mystical guide and intuitive teacher, bringing clarity to the unseen spiritual dimensions."
          img="/hosts/brandy.jpg" />
        <HostCard name="Annelise Bess" role="Singer • Healer • Community Leader"
          bio="Leader of Awakening Allies (3,000+ members), focused on conscious awakening and connection."
          img="/hosts/annelise.jpg" />
        <HostCard name="Parker Bess" role="Explorer of esoteric truths • Co-creator of TTRH"
          bio="Bringing curiosity and analytical insight to guide others into the unknown."
          img="/hosts/parker.jpg" />
      </section>

      <section className="card" style={{padding:'1rem'}}>
        <h2>Follow Transcending The Rabbit Hole</h2>
        <div style={{marginTop:'.5rem'}}><SocialIcons /></div>
      </section>
    </div>
  );
}
