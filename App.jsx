import React, { useMemo, useState } from "react";
import { Search, ShoppingBag, ArrowUpRight, ArrowRight, Menu, X, Plus, Minus, Check, SlidersHorizontal, Heart, Truck, ShieldCheck, RotateCcw } from "lucide-react";

const products = [
  {id:1,name:"AeroSound Headphones",category:"Audio",price:89,old:119,tag:"BESTSELLER",tone:"sand",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"Orbit Wireless Speaker",category:"Audio",price:64,old:null,tag:"NEW ARRIVAL",tone:"lavender",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"Studio Mechanical Keyboard",category:"Desk",price:109,old:139,tag:"−20%",tone:"mint",image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"Arc Smartwatch",category:"Wearables",price:129,old:null,tag:"JUST IN",tone:"blue",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"},
  {id:5,name:"Pulse Portable Charger",category:"Accessories",price:39,old:49,tag:"−20%",tone:"peach",image:"https://images.unsplash.com/photo-1609592424845-6b8b8e9c2c7f?auto=format&fit=crop&w=900&q=85"},
  {id:6,name:"Halo Ambient Light",category:"Desk",price:52,old:null,tag:"EDITOR'S PICK",tone:"cream",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85"},
  {id:7,name:"Track Wireless Earbuds",category:"Audio",price:74,old:null,tag:"POPULAR",tone:"gray",image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85"},
  {id:8,name:"Magnetic Desk Stand",category:"Accessories",price:29,old:null,tag:"LOW STOCK",tone:"stone",image:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=85"}
];

const categories = ["All products","Audio","Desk","Wearables","Accessories"];

function App(){
  const [category,setCategory] = useState("All products");
  const [query,setQuery] = useState("");
  const [searchOpen,setSearchOpen] = useState(false);
  const [cart,setCart] = useState([]);
  const [cartOpen,setCartOpen] = useState(false);
  const [menuOpen,setMenuOpen] = useState(false);
  const [sort,setSort] = useState("featured");
  const [notice,setNotice] = useState("");
  const [email,setEmail] = useState("");
  const [subscribed,setSubscribed] = useState(false);

  const visible = useMemo(()=>{
    let list = products.filter(p=>(category==="All products" || p.category===category) && p.name.toLowerCase().includes(query.toLowerCase()));
    if(sort==="low") list=[...list].sort((a,b)=>a.price-b.price);
    if(sort==="high") list=[...list].sort((a,b)=>b.price-a.price);
    return list;
  },[category,query,sort]);
  const count = cart.reduce((n,item)=>n+item.qty,0);
  const total = cart.reduce((n,item)=>n+item.price*item.qty,0);
  const add = (p)=>{setCart(old=>{const found=old.find(x=>x.id===p.id);return found?old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...old,{...p,qty:1}]});setNotice(`${p.name} added to bag`);setTimeout(()=>setNotice(""),2200)};
  const changeQty=(id,delta)=>setCart(old=>old.map(x=>x.id===id?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0));

  return <div className="site">
    <div className="announcement">A little upgrade goes a long way. <span>Free shipping on orders over $75</span></div>
    <header className="header">
      <button className="icon-btn mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
      <a className="logo" href="#"><span className="logo-mark">f.</span> FORMA</a>
      <nav className={menuOpen?"nav nav-open":"nav"}>
        <a href="#shop" onClick={()=>setMenuOpen(false)}>Shop all</a><a href="#collections" onClick={()=>setMenuOpen(false)}>Collections</a><a href="#about" onClick={()=>setMenuOpen(false)}>Our approach</a>
      </nav>
      <div className="header-actions">
        <button className="icon-btn" onClick={()=>setSearchOpen(!searchOpen)} aria-label="Search"><Search size={19}/></button>
        <button className="bag-btn" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/><span>Bag</span><b>{count}</b></button>
      </div>
    </header>
    {searchOpen&&<div className="search-panel"><Search size={18}/><input autoFocus placeholder="Search considered essentials..." value={query} onChange={e=>{setQuery(e.target.value);document.getElementById("shop")?.scrollIntoView({behavior:"smooth"})}}/><button onClick={()=>{setQuery("");setSearchOpen(false)}}><X size={18}/></button></div>}
    <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span className="dot"/> TECHNOLOGY, CONSIDERED.</div><h1>Good design.<br/><em>Better everyday.</em></h1><p>Thoughtful tech for the way you live, work, and switch off. Less noise. More of what matters.</p><div className="hero-actions"><a className="btn dark" href="#shop">Explore the collection <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Why FORMA <ArrowRight size={15}/></a></div><div className="hero-foot"><div className="avatar-stack"><i>F</i><i>+</i><i>∞</i></div><span>Small upgrades. Everyday impact.</span></div></div>
        <div className="hero-visual"><div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1300&q=90" alt="Minimal premium wireless headphones"/><div className="image-label"><span>01 / THE EVERYDAY EDIT</span><b>Sound, without the noise.</b></div></div><div className="floating-note"><span>CURATED FOR YOU</span><strong>Only the<br/>good stuff.</strong><ArrowUpRight size={19}/></div><div className="hero-index">EST. 2026 <span>·</span> DHAKA / EVERYWHERE</div></div>
      </section>
      <section className="trust-row"><div><Truck/><span><b>Thoughtful delivery</b><small>Tracked to your door</small></span></div><div><ShieldCheck/><span><b>Secure checkout</b><small>Your details stay protected</small></span></div><div><RotateCcw/><span><b>Easy returns</b><small>14-day return window</small></span></div><div><Heart/><span><b>Curated quality</b><small>Picked with intention</small></span></div></section>
      <section className="shop-section" id="shop">
        <div className="section-heading"><div><div className="eyebrow">THE GOOD THINGS</div><h2>Find your <em>everyday.</em></h2><p>Useful objects. Beautifully uncomplicated.</p></div><a href="#shop" className="text-link desktop-link">View all products <ArrowUpRight size={16}/></a></div>
        <div className="shop-toolbar"><div className="category-tabs">{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="sort-control"><SlidersHorizontal size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
        <div className="product-grid">{visible.map(p=><article className="product-card" key={p.id}><div className={`product-image ${p.tone}`}><img src={p.image} alt={p.name} loading="lazy"/><span className="product-tag">{p.tag}</span><button className="quick-add" onClick={()=>add(p)}><Plus size={16}/> Quick add</button></div><div className="product-meta"><div><h3>{p.name}</h3><span>{p.category}</span></div><div className="price">${p.price}{p.old&&<del>${p.old}</del>}</div></div></article>)}</div>
        {visible.length===0&&<div className="empty">No products found. Try another search.</div>}
      </section>
      <section className="editorial" id="collections"><div className="editorial-image"><img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85" alt="A considered workspace"/></div><div className="editorial-copy"><div className="eyebrow">THE DESK RESET / VOL. 01</div><h2>Make room<br/>for <em>good ideas.</em></h2><p>A calmer desk can change the way a whole day feels. Start with a few pieces that work as hard as you do.</p><a className="btn dark" href="#shop" onClick={()=>setCategory("Desk")}>Shop desk essentials <ArrowUpRight size={17}/></a></div></section>
      <section className="values" id="about"><div className="eyebrow">A DIFFERENT KIND OF TECH STORE</div><h2>Less, but <em>better.</em></h2><div className="values-grid"><div><span>01</span><h3>Curated, not crowded.</h3><p>We keep the selection focused, so finding something useful feels simple.</p></div><div><span>02</span><h3>Made for real life.</h3><p>Everyday essentials that earn their place on your desk, in your bag, and at home.</p></div><div><span>03</span><h3>Good from the start.</h3><p>Clear product details and straightforward support, before and after checkout.</p></div></div></section>
      <section className="newsletter"><div><div className="eyebrow">THE FORMA NOTE</div><h2>A little good<br/><em>in your inbox.</em></h2><p>New finds, useful ideas, and first access to the good stuff. No noise.</p></div><form onSubmit={e=>{e.preventDefault();if(email.includes("@"))setSubscribed(true)}}>{subscribed?<div className="success"><Check/> You're on the list. Thanks for joining.</div>:<><label htmlFor="email">YOUR EMAIL ADDRESS</label><div className="email-line"><input id="email" type="email" required placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)}/><button aria-label="Subscribe"><ArrowUpRight/></button></div><small>By subscribing, you agree to receive occasional updates.</small></>}</form></section>
    </main>
    <footer><a className="logo" href="#"><span className="logo-mark">f.</span> FORMA</a><span>Technology, considered. © 2026 FORMA.</span><div><a href="#shop">Shop</a><a href="#about">About</a><a href="mailto:hello@forma.example">Contact</a></div></footer>
    {notice&&<div className="toast"><Check size={16}/>{notice}</div>}
    {cartOpen&&<div className="overlay" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your bag <span>({count})</span></h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length===0?<div className="cart-empty"><ShoppingBag size={32}/><h3>Your bag is taking a breather.</h3><p>Find something that makes everyday better.</p><button className="btn dark" onClick={()=>setCartOpen(false)}>Explore products</button></div>:<><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><b>{item.name}</b><span>${item.price}</span><div className="qty"><button onClick={()=>changeQty(item.id,-1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>changeQty(item.id,1)}><Plus size={13}/></button></div></div><button className="remove" onClick={()=>setCart(old=>old.filter(x=>x.id!==item.id))}>Remove</button></div>)}</div><div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><b>${total.toFixed(2)}</b></div><small>Shipping and taxes calculated at checkout.</small><button className="btn dark checkout" onClick={()=>setNotice("Checkout is a demo — connect a payment provider to accept orders.")}>Continue to checkout <ArrowRight size={17}/></button><p>Secure checkout · Easy returns</p></div></>}</aside></div>}
  </div>
}
export default App;