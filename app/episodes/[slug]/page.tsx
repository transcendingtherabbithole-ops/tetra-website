
import { notFound } from 'next/navigation';
import { fetchEpisodes } from '@/lib/rss';
import ShareButtons from '@/components/ShareButtons';

export async function generateStaticParams() {
  const episodes = await fetchEpisodes();
  return episodes.map((e:any)=> ({ slug: e.slug }));
}

export default async function EpisodePage({ params }: { params: { slug: string } }) {
  const episodes = await fetchEpisodes();
  const episode = episodes.find((e:any)=> e.slug===params.slug);
  if(!episode) return notFound();
  return (
    <article className="grid" style={{gap:'1rem'}}>
      <a href="/episodes" className="muted">← Back to episodes</a>
      <h1>{episode.title}</h1>
      <div className="muted">{new Date(episode.date).toLocaleDateString()} • {episode.duration || '—'}</div>

      {episode.youtubeUrl ? (
        <div className="card" style={{padding:'0',overflow:'hidden'}}>
          <div style={{position:'relative',paddingBottom:'56.25%',height:0}}>
            <iframe src={episode.youtubeUrl.replace('watch?v=','embed/')} title="YouTube"
              style={{position:'absolute',inset:0,width:'100%',height:'100%'}}
              allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      ) : null}

      {episode.audioUrl ? (
        <div className="card" style={{padding:'1rem'}}>
          <audio controls style={{width:'100%'}} src={episode.audioUrl}></audio>
        </div>
      ) : null}

      <ShareButtons title={episode.title} />

      {episode.summary && <p className="muted">{episode.summary}</p>}
      {episode.showNotes && (
        <div className="card" style={{padding:'1rem'}} dangerouslySetInnerHTML={{ __html: episode.showNotes }} />
      )}

      {/* JSON-LD */}
      <script type="application/ld+json" suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "PodcastEpisode",
          "name": episode.title,
          "datePublished": episode.date,
          "url": `https://example.com/episodes/${episode.slug}`,
          "partOfSeries": { "@type": "PodcastSeries", "name": "Transcending The Rabbit Hole", "url": "https://example.com/" },
          "associatedMedia": episode.audioUrl ? { "@type": "MediaObject", "contentUrl": episode.audioUrl } : undefined
        }) }} />
    </article>
  );
}
