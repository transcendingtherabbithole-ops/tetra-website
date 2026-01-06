
export const metadata = { title: 'Live — TTRH' };
const provider = process.env.NEXT_PUBLIC_LIVE_PROVIDER || 'youtube';
const YT_VIDEO_ID = process.env.NEXT_PUBLIC_YT_LIVE_VIDEO_ID || '';
const YT_CHANNEL = process.env.NEXT_PUBLIC_YT_CHANNEL_ID || '';
const YT_CHAT_ID = process.env.NEXT_PUBLIC_YT_LIVE_CHAT_ID || '';

export default function LivePage() {
  const src = YT_VIDEO_ID
    ? `https://www.youtube.com/embed/${YT_VIDEO_ID}?autoplay=0&modestbranding=1&rel=0`
    : (YT_CHANNEL ? `https://www.youtube.com/embed/live_stream?channel=${YT_CHANNEL}&autoplay=0&modestbranding=1&rel=0` : '');
  return (
    <div className="grid" style={{gap:'1rem'}}>
      <h1>We&apos;re Live</h1>
      <div className="grid" style={{gridTemplateColumns:'1fr 360px',gap:'1rem'}}>
        <div className="card" style={{overflow:'hidden'}}>
          {provider==='youtube' && src ? (
            <div style={{position:'relative',paddingBottom:'56.25%',height:0}}>
              <iframe src={src} title="YouTube Live" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}
                allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen></iframe>
            </div>
          ) : <div style={{padding:'1rem'}}>Configure your YouTube IDs in <code>.env.local</code>.</div>}
        </div>
        <div className="card" style={{overflow:'hidden'}}>
          {YT_CHAT_ID ? (
            <iframe src={`https://www.youtube.com/live_chat?v=${YT_CHAT_ID}&embed_domain=${typeof window!=='undefined' ? window.location.hostname : ''}`}
              style={{width:'100%',height:'100%'}} title="Live Chat"></iframe>
          ) : <div style={{padding:'1rem'}}>Set <code>NEXT_PUBLIC_YT_LIVE_CHAT_ID</code> to show chat here.</div>}
        </div>
      </div>
    </div>
  );
}
