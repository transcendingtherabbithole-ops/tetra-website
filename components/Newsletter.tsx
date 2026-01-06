
'use client';
import { useState } from 'react';

export default function Newsletter({ compact=false }: { compact?: boolean }){
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string|undefined>();
  async function onSubmit(e: any){
    e.preventDefault();
    setStatus('Submitting…');
    try{
      const res = await fetch('/api/subscribe', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email }) });
      const data = await res.json();
      if(!res.ok) throw new Error(data?.error || 'Failed');
      setStatus('Thanks! Check your email ✨');
      setEmail('');
    }catch(err:any){
      setStatus('Could not subscribe yet. We will enable this after we connect Mailchimp/ConvertKit.');
    }
  }
  return (
    <form onSubmit={onSubmit} style={{display:'flex',gap:'.5rem',flexWrap:'wrap'}}>
      <input className="input" type="email" required placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} style={{minWidth:compact?'220px':'320px'}}/>
      <button className="btn" type="submit">Subscribe</button>
      {status && <div className="muted" style={{width:'100%'}}>{status}</div>}
    </form>
  );
}
