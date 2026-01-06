
import Image from 'next/image';
import products from '@/content/products.json';
import dynamic from 'next/dynamic';

const ShopCart = dynamic(()=> import('@/components/ShopCart'), { ssr:false });

export const metadata = { title: 'Shop — TTRH' };

export default function ShopPage(){
  return (
    <div className="grid" style={{gap:'1rem'}}>
      <h1>Shop</h1>
      <div className="grid" style={{gridTemplateColumns:'2fr 1fr',gap:'1rem'}}>
        <div className="grid" style={{gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'1rem'}}>
          {products.map((p:any)=> (
            <div key={p.slug} className="card" style={{overflow:'hidden'}}>
              <div style={{position:'relative',height:'200px'}}>
                <Image src={p.image} alt={p.title} fill style={{objectFit:'cover'}} />
              </div>
              <div style={{padding:'1rem'}}>
                <h3>{p.title}</h3>
                <div className="muted">${p.price}</div>
                <p style={{marginTop:'.5rem'}}>{p.desc}</p>
                {/* Add-to-cart button is handled in ShopCart client component via events. Simplified demo */}
                <a href="#cart" className="btn">Add to cart</a>
              </div>
            </div>
          ))}
        </div>
        <div id="cart"><ShopCart /></div>
      </div>
    </div>
  );
}
