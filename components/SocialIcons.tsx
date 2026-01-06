
'use client';
import Link from 'next/link';
export function SocialIcons() {
  const items = [
    { href: 'https://www.tiktok.com/@transcendingtherabbithole', label: 'TikTok', icon: 'tiktok' },
    { href: 'https://www.facebook.com/share/15oj5NiBUp/?mibextid=wwXIfr', label: 'Facebook', icon: 'facebook' },
    { href: 'https://www.instagram.com/transcendingtherabbithole', label: 'Instagram', icon: 'instagram' },
    { href: 'https://www.threads.net/@transcendingtherabbithole', label: 'Threads', icon: 'threads' },
    { href: 'https://youtube.com/@transcendingtherabbithole', label: 'YouTube', icon: 'youtube' },
  ];
  const Icon = ({ name }:{name:string}) => {
    if(name==='tiktok') return <svg viewBox="0 0 256 256" width={24} height={24}><path fill="#25F4EE" d="M208 88a88 88 0 0 1-52-17v60a68 68 0 1 1-68-68 68 68 0 0 1 12 .99v36.7A32 32 0 1 0 120 164V24h40a56 56 0 0 0 56 56z"/><path fill="#FE2C55" d="M196 77a88 88 0 0 1-40-53h24a56 56 0 0 0 16 25 56 56 0 0 0 19 12v24a88 88 0 0 1-19-8z"/><path fill="#000" d="M120 64v100a36 36 0 1 1-36-36 36 36 0 0 1 12 2V92.3a68 68 0 1 0 44 64.7V24h16a88 88 0 0 0 60 56v16a104 104 0 0 1-60-22v60a84 84 0 1 1-84-84 84 84 0 0 1 12 .86z"/></svg>;
    if(name==='facebook') return <svg viewBox="0 0 24 24" width={24} height={24}><path fill="#1877F2" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.36c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.49 0-1.953.928-1.953 1.88v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg>;
    if(name==='instagram') return <svg viewBox="0 0 24 24" width={24} height={24}><defs><radialGradient id="ig" cx="0.3" cy="1" r="1.2"><stop offset="0%" stopColor="#feda75"/><stop offset="50%" stopColor="#d62976"/><stop offset="100%" stopColor="#4f5bd5"/></radialGradient></defs><path fill="url(#ig)" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z"/><circle cx="17.5" cy="6.5" r="1.5" fill="#fff"/><circle cx="12" cy="12" r="3.5" fill="none" stroke="#fff" strokeWidth="2"/></svg>;
    if(name==='threads') return <svg viewBox="0 0 24 24" width={24} height={24}><path fill="#000" d="M12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1z"/><path fill="#fff" d="M12 6.5c2.9 0 4.9 1.5 5.4 4.2h-2c-.4-1.5-1.5-2.3-3.3-2.3-1.9 0-3.1 1.2-3.1 2.7s1 2.5 2.7 2.6l1.7.1c.8.1 1.3.5 1.3 1.2 0 .9-1 1.5-2.5 1.5-1.6 0-2.8-.7-3.2-1.9l-1.9.7c.7 1.9 2.6 3.1 5 3.1 3 0 4.9-1.4 4.9-3.6 0-1.8-1.1-2.9-3-3l-1.6-.1c-1-.1-1.5-.5-1.5-1.1 0-.8.8-1.2 2-1.2z"/></svg>;
    if(name==='youtube') return <svg viewBox="0 0 24 24" width={24} height={24}><path fill="#FF0000" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.5 12 3.5 12 3.5s-7.6 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.6 9.4.6 9.4.6s7.6 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z"/><path fill="#fff" d="M9.75 15.02v-6l6 3z"/></svg>;
    return null;
  };
  return (
    <div className="social-row">
      {items.map(i => (
        <Link key={i.label} href={i.href} target="_blank" className="icon-btn" aria-label={i.label} title={i.label}>
          <Icon name={i.icon} /><span style={{marginLeft:'.25rem'}}>{i.label}</span>
        </Link>
      ))}
    </div>
  );
}
