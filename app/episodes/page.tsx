
import { fetchEpisodes } from '@/lib/rss';
import EpisodeSearch from '@/components/EpisodeSearch';

export const metadata = { title: 'Episodes — TTRH' };

export default async function EpisodesPage() {
  const episodes = await fetchEpisodes();
  return (
    <div className="grid" style={{gap:'1rem'}}>
      <h1>Episodes</h1>
      <EpisodeSearch episodes={episodes} />
    </div>
  );
}
