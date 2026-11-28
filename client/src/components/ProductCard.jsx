import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
export default function ProductCard({product}){const {add}=useCart();return <article className="product-card"><Link to={`/product/${product._id}`} className="product-image"><img src={product.image} alt={product.name}/><span className="product-tag">{product.category}</span></Link><div className="product-info"><div><Link to={`/product/${product._id}`} className="product-name">{product.name}</Link><p className="price">₹{product.price.toLocaleString('en-IN')}</p></div><button className="add-btn" onClick={()=>add(product)} aria-label={`Add ${product.name} to bag`}><Plus size={18}/></button></div></article>}
