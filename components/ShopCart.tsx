
'use client';
import { useState } from 'react';

export default function ShopCart(){
  const [cart, setCart] = useState<{slug:string;title:string;price:number;qty:number}[]>([]);
  function add(item:any){ 
    setCart(prev=>{
      const i = prev.findIndex(p=>p.slug===item.slug);
      if(i>-1){ const copy=[...prev]; copy[i].qty++; return copy; }
      return [...prev, { ...item, qty:1 }];
    });
  }
  const total = cart.reduce((s,i)=> s + i.price*i.qty, 0);
  return (
    <div className="card" style={{padding:'1rem'}}>
      <h3>Cart</h3>
      {cart.length===0 ? <div className="muted">Your cart is empty.</div> :
        <ul>{cart.map(i=> <li key={i.slug}>{i.title} × {i.qty} — ${i.price*i.qty}</li>)}</ul>
      }
      <div style={{marginTop:'.5rem'}}>Total: <strong>${total.toFixed(2)}</strong></div>
      <button className="btn" disabled title="Stripe coming soon" style={{marginTop:'.5rem'}}>Checkout</button>
      <p className="muted" style={{marginTop:'.25rem'}}>Stripe checkout will be enabled once connected.</p>
    </div>
  );
}
