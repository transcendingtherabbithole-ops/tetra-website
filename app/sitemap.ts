
import { fetchEpisodes } from '@/lib/rss';
export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
  const episodes = await fetchEpisodes().catch(()=>[] as any[]);
  const items = [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/episodes`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    { url: `${base}/live`, lastModified: new Date() },
    { url: `${base}/join`, lastModified: new Date() },
    { url: `${base}/start-here`, lastModified: new Date() },
    ...episodes.map((e:any)=> ({ url: `${base}/episodes/${e.slug}`, lastModified: new Date(e.date) })),
  ];
  return items;
}
