
'use client';
import { useMemo, useState } from 'react';

export default function EpisodeSearch({ episodes }: { episodes: any[] }) {
  const [q, setQ] = useState('');
  const filtered = useMemo(()=> {
    const s = q.toLowerCase();
    return episodes.filter((e:any)=> e.title.toLowerCase().includes(s) || (e.summary||'').toLowerCase().includes(s));
  }, [q, episodes]);

  return (
    <div style={{display:'grid',gap:'1rem'}}>
      <input className="input" placeholder="Search episodes (title or summary)..." value={q} onChange={e=>setQ(e.target.value)} />
      <div className="grid" style={{gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'1rem'}}>
        {filtered.map((e:any)=> (
          <a key={e.slug} href={`/episodes/${e.slug}`} className="card" style={{padding:'1rem',display:'block'}}>
            <div className="muted" style={{fontSize:'.85rem'}}>{new Date(e.date).toLocaleDateString()}</div>
            <h3 style={{marginTop:'.25rem'}}>{e.title}</h3>
            {e.summary && <p className="muted" style={{marginTop:'.25rem'}}>{e.summary}</p>}
          </a>
        ))}
        {!filtered.length && <div className="muted">No matches yet. Try a different search.</div>}
      </div>
    </div>
  );
}
