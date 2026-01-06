
import Image from 'next/image';

export default function HostCard({ name, role, bio, img }:{name:string; role:string; bio:string; img:string}){
  return (
    <div className="card" style={{overflow:'hidden'}}>
      <div style={{position:'relative',height:'220px'}}>
        <Image src={img} alt={name} fill style={{objectFit:'cover'}} />
      </div>
      <div style={{padding:'1rem'}}>
        <h3>{name}</h3>
        <div className="muted" style={{fontSize:'.9rem'}}>{role}</div>
        <p style={{marginTop:'.5rem'}}>{bio}</p>
      </div>
    </div>
  );
}
