import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
export default function Navbar(){const {count}=useCart();const [open,setOpen]=useState(false);
 const links=[['Home','/'],['Shop','/shop'],['About','/about'],['Contact','/contact']];
 return <header className="nav-wrap"><div className="top-note">A little handmade happiness, delivered to your door ♡</div><nav className="nav container">
 <Link to="/" className="brand"><span className="brand-mark">S</span><span>Srijanvaya<small>HANDMADE WITH LOVE ♡</small></span></Link>
 <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
 <div className={`nav-links ${open?'show':''}`}>{links.map(([n,p])=><NavLink key={p} to={p} onClick={()=>setOpen(false)}>{n}</NavLink>)}</div>
 <div className="nav-actions"><a href={import.meta.env.VITE_INSTAGRAM_URL||'https://instagram.com'} target="_blank" rel="noreferrer" aria-label="Instagram"><span style={{ fontSize: '19px' }}>📷</span></a><Link className="cart-link" to="/cart" aria-label="Shopping bag"><ShoppingBag size={20}/><span>{count}</span></Link></div>
 </nav></header>;
}
