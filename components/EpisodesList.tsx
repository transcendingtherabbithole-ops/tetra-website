
import Link from 'next/link';
import { fetchEpisodes } from '@/lib/rss';

export default async function EpisodesList({ limit }: { limit?: number }) {
  const episodes = await fetchEpisodes();
  const list = limit ? episodes.slice(0, limit) : episodes;
  return (
    <div className="grid" style={{gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'1rem'}}>
      {list.map((e:any)=> (
        <Link key={e.slug} href={`/episodes/${e.slug}`} className="card" style={{padding:'1rem',display:'block'}}>
          <div className="muted" style={{fontSize:'.85rem'}}>{new Date(e.date).toLocaleDateString()}</div>
          <h3 style={{marginTop:'.25rem'}}>{e.title}</h3>
          {e.summary && <p className="muted" style={{marginTop:'.25rem'}}>{e.summary}</p>}
        </Link>
      ))}
    </div>
  );
}
