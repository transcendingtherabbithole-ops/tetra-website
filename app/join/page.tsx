
export const metadata = { title: 'Join — TTRH' };

function Card({title,price,perks}:{title:string;price:string;perks:string[]}){
  return (
    <div className="card" style={{padding:'1rem'}}>
      <div className="badge">{price}</div>
      <h3 style={{marginTop:'.5rem'}}>{title}</h3>
      <ul style={{marginTop:'.5rem',paddingLeft:'1rem'}}>
        {perks.map((p,i)=><li key={i} style={{marginBottom:'.25rem'}}>{p}</li>)}
      </ul>
      <button className="btn" style={{marginTop:'.75rem'}} disabled title="Stripe coming soon">Join Now</button>
    </div>
  );
}

export default function JoinPage(){
  return (
    <div className="grid" style={{gap:'1rem'}}>
      <h1>Membership</h1>
      <div className="grid grid-3">
        <Card title="Tier 1 — One Host Deep Dive" price="$5/mo"
          perks={['Premium content from ONE host','Bonus videos & behind-the-scenes','Community forum access']} />
        <Card title="Tier 2 — All Access Pass" price="$12/mo"
          perks={['All hosts’ premium content','Members-only livestreams','Members-only chat during lives','Early access to episodes/clips']} />
        <Card title="Tier 3 — Inner Circle" price="$25/mo"
          perks={['Everything in All Access','Monthly private group Q&A','Special shoutouts','Merch discount (10–15%)']} />
        <Card title="Tier 4 — Rabbit Hole Guardians" price="$50/mo"
          perks={['Everything in Inner Circle','Monthly 1:1 session with chosen host','Founding Member recognition','Premium merch discount (20%)']} />
      </div>

      <section className="card" style={{padding:'1rem'}}>
        <h2>FAQ</h2>
        <p><strong>Can I cancel anytime?</strong> Yes, you’ll be able to cancel anytime from your account.</p>
        <p><strong>Do you offer annual plans?</strong> Yes—save about 20% when paying annually (coming with Stripe setup).</p>
        <p><strong>What’s the difference between tiers?</strong> Tier 1 (one host), Tier 2 (all access), Tier 3 (group Q&A), Tier 4 (monthly 1:1 + perks).</p>
      </section>
    </div>
  );
}
