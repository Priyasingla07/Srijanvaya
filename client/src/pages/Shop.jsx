import { useEffect,useMemo,useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import {categories,sampleProducts} from '../data/products';
const API=import.meta.env.VITE_API_URL||'http://localhost:5000';
export default function Shop(){const [params,setParams]=useSearchParams();const [category,setCategory]=useState(params.get('category')||'All');const [products,setProducts]=useState(sampleProducts);
 useEffect(()=>{fetch(`${API}/api/products`).then(r=>r.ok?r.json():[]).then(data=>{if(data.length)setProducts(data)}).catch(()=>{});},[]);
 const shown=useMemo(()=>category==='All'?products:products.filter(p=>p.category===category),[category,products]);
 function choose(c){setCategory(c);setParams(c==='All'?{}:{category:c});}
 return <main className="container page"><div className="page-intro"><span className="eyebrow">THE HANDMADE COLLECTION</span><h1>Find your <em>favourite.</em></h1><p>One-of-a-kind little joys, made stitch by stitch.</p></div><div className="filter-row">{categories.map(c=><button key={c} onClick={()=>choose(c)} className={`filter-chip ${category===c?'active':''}`}>{c}</button>)}</div><div className="product-grid">{shown.map(p=><ProductCard key={p._id} product={p}/>)}</div>{!shown.length&&<p className="empty">No products in this category just yet. Check back soon ♡</p>}</main>}
