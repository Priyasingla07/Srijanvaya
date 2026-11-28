import { createContext, useContext, useMemo, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({children}) {
 const [items,setItems] = useState([]);
 const add = p => setItems(old => { const found=old.find(x=>x._id===p._id); return found ? old.map(x=>x._id===p._id?{...x,qty:x.qty+1}:x) : [...old,{...p,qty:1}]; });
 const change = (id,qty) => setItems(old=>qty<1?old.filter(x=>x._id!==id):old.map(x=>x._id===id?{...x,qty}:x));
 const remove = id => setItems(old=>old.filter(x=>x._id!==id));
 const clear = () => setItems([]);
 const total = items.reduce((s,x)=>s+x.price*x.qty,0);
 const value=useMemo(()=>({items,add,change,remove,clear,total,count:items.reduce((s,x)=>s+x.qty,0)}),[items,total]);
 return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart=()=>useContext(CartContext);
