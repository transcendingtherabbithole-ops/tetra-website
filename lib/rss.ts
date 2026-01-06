
import 'server-only';

const FEED = process.env.PODCAST_RSS_URL!;
let cache: { at: number, items: any[] } | null = null;
const DAY = 24 * 60 * 60 * 1000;

export async function fetchEpisodes(force=false) {
  if (!force && cache && (Date.now() - cache.at) < 7*DAY) return cache.items;
  const res = await fetch(FEED, { next: { revalidate: 0 } });
  if (!res.ok) throw new Error('Failed to fetch RSS');
  const xml = await res.text();
  const items = parsePodcastXML(xml);
  cache = { at: Date.now(), items };
  return items;
}

export function parsePodcastXML(xml: string) {
  const items: any[] = [];
  const itemBlocks = xml.split(/<item>/).slice(1);
  for (const block of itemBlocks) {
    const get = (tag:string) => (block.match(new RegExp(`<${tag}>([\s\S]*?)</${tag}>`))||[])[1]?.trim() || '';
    const title = get('title').replace(/<!\[CDATA\[|\]\]>/g,'');
    const link = get('link');
    const pubDate = get('pubDate');
    const description = get('description');
    const enclosure = (block.match(/<enclosure[^>]*url="([^"]+)"/)||[])[1] || '';
    const duration = (block.match(/<itunes:duration>([\s\S]*?)<\/itunes:duration>/)||[])[1] || '';
    const yt = (description.match(/https?:\/\/(?:www\.)?youtube\.com\/[\S]+/i) || link.match(/https?:\/\/(?:www\.)?youtube\.com\/[\S]+/i) || [])[0] || '';
    const iso = new Date(pubDate || Date.now()).toISOString();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
    items.push({ slug, title, date: iso, audioUrl: enclosure, duration, summary: stripHTML(description).slice(0,280), showNotes: description, youtubeUrl: yt });
  }
  return items;
}

function stripHTML(s: string){ return s.replace(/<[^>]+>/g,''); }
