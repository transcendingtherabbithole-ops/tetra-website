
'use client';
export default function ShareButtons({ title }: { title: string }) {
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const encoded = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const links = [
    { label:'X', href:`https://twitter.com/intent/tweet?url=${encoded}&text=${text}` },
    { label:'Facebook', href:`https://www.facebook.com/sharer/sharer.php?u=${encoded}` },
    { label:'Threads', href:`https://www.threads.net/intent/post?text=${text}%20${encoded}` },
    { label:'Copy', href:'#copy' }
  ];

  function copy() {
    navigator.clipboard.writeText(url).then(()=> alert('Link copied!'));
  }

  return (
    <div style={{display:'flex',gap:'.5rem',flexWrap:'wrap'}}>
      {links.map(l => l.label==='Copy'
        ? <button key={l.label} onClick={copy} className="btn-outline">{l.label}</button>
        : <a key={l.label} href={l.href} target="_blank" className="btn-outline">{l.label}</a>
      )}
    </div>
  );
}
