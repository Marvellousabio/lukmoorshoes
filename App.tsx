
import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { PRODUCTS, REVIEWS, BLOG_POSTS } from './constants';
import { Product, CartItem } from './types';
import { getStylistAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showNewsletter, setShowNewsletter] = useState(false);
  const [stylistQuery, setStylistQuery] = useState('');
  const [stylistResponse, setStylistResponse] = useState('');
  const [isStylistLoading, setIsStylistLoading] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');

  // Newsletter popup trigger
  useEffect(() => {
    const timer = setTimeout(() => setShowNewsletter(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = (product: Product, size: number, engraving?: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          item.id === product.id && item.selectedSize === size 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
        );
      }
      return [...prev, { ...product, selectedSize: size, quantity: 1, engraving }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string, size: number) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const updateCartQuantity = (id: string, size: number, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id && item.selectedSize === size 
      ? { ...item, quantity: Math.max(1, item.quantity + delta) } 
      : item
    ));
  };

  const handleAskStylist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stylistQuery.trim()) return;
    setIsStylistLoading(true);
    const advice = await getStylistAdvice(stylistQuery);
    setStylistResponse(advice || "");
    setIsStylistLoading(false);
  };

  // Sections
  const HeroSection = () => (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.pexels.com/photos/3913028/pexels-photo-3913028.jpeg" className="w-full h-full object-cover" alt="Luxury Craftsmanship" />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative text-center text-white space-y-8 px-6">
        <h2 className="text-xs font-bold uppercase tracking-[0.4em] animate-pulse">Lagos, Nigeria • Worldwide Delivery</h2>
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-none">THE ARCHITECTURE<br/>OF FOOTWEAR</h1>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => setCurrentPage('shop')} className="bg-white text-lukmoore-charcoal px-10 py-4 uppercase tracking-[0.2em] font-bold text-xs hover:bg-lukmoore-tan transition-all">Shop Collection</button>
          <button onClick={() => setCurrentPage('bespoke')} className="bg-transparent border border-white text-white px-10 py-4 uppercase tracking-[0.2em] font-bold text-xs hover:bg-white hover:text-lukmoore-charcoal transition-all">Bespoke Service</button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-[10px] uppercase tracking-widest">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 w-full h-1/2 bg-white animate-bounce" />
        </div>
      </div>
    </section>
  );

  const ProductCard = ({ product }: { product: Product }) => (
    <div className="group cursor-pointer" onClick={() => { setSelectedProduct(product); setCurrentPage('product'); }}>
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100 mb-4">
        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
          {product.construction}
        </div>
        {product.stock < 3 && (
          <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest animate-pulse">
            Only {product.stock} left
          </div>
        )}
      </div>
      <h3 className="font-bold uppercase text-sm tracking-wider group-hover:underline">{product.name}</h3>
      <p className="text-zinc-500 text-xs mt-1">₦{product.price.toLocaleString()}</p>
    </div>
  );

  const ShopPage = () => (
    <div className="pt-32 pb-20 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h1 className="text-5xl font-bold uppercase tracking-tighter">Collections</h1>
          <p className="text-zinc-500 mt-4 max-w-lg">Explore our curated selection of handmade footwear, from timeless Oxfords to contemporary Chelsea boots.</p>
        </div>
        <div className="flex gap-4 text-xs font-bold uppercase tracking-widest">
          <button className="border-b border-lukmoore-charcoal pb-1">All</button>
          <button className="text-zinc-400 hover:text-lukmoore-charcoal transition-colors">Loafers</button>
          <button className="text-zinc-400 hover:text-lukmoore-charcoal transition-colors">Oxfords</button>
          <button className="text-zinc-400 hover:text-lukmoore-charcoal transition-colors">Boots</button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );

  const ProductDetailPage = () => {
    if (!selectedProduct) return null;
    const [selectedSize, setSelectedSize] = useState<number | null>(null);
    const [engraving, setEngraving] = useState('');
    const [activeImage, setActiveImage] = useState(0);

    return (
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-zinc-100 overflow-hidden">
              <img src={selectedProduct.images[activeImage]} className="w-full h-full object-cover" alt={selectedProduct.name} />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {selectedProduct.images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImage(idx)} 
                  className={`aspect-square overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-lukmoore-brown' : 'border-transparent'}`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400 mb-2">{selectedProduct.category}</h2>
            <h1 className="text-5xl font-bold uppercase tracking-tighter mb-4">{selectedProduct.name}</h1>
            <p className="text-2xl font-light mb-8 italic">₦{selectedProduct.price.toLocaleString()}</p>
            
            <div className="space-y-8 mb-10">
              <p className="text-zinc-600 leading-relaxed text-sm">{selectedProduct.description}</p>
              
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest">Select Size (EU)</h4>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-lukmoore-brown underline">Size Guide</button>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {selectedProduct.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-sm font-medium transition-all ${selectedSize === size ? 'bg-lukmoore-charcoal text-white' : 'border border-zinc-200 hover:border-zinc-900'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-4">Personalization (Optional)</h4>
                <input 
                  type="text" 
                  maxLength={10}
                  value={engraving}
                  onChange={(e) => setEngraving(e.target.value)}
                  placeholder="Custom Initials (e.g., JD)" 
                  className="w-full border-b border-zinc-200 py-2 text-sm focus:border-lukmoore-charcoal outline-none bg-transparent"
                />
              </div>
            </div>

            <button 
              disabled={!selectedSize}
              onClick={() => selectedSize && addToCart(selectedProduct, selectedSize, engraving)}
              className="w-full bg-lukmoore-charcoal text-white py-5 uppercase tracking-[0.2em] font-bold text-xs hover:bg-zinc-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Bag
            </button>

            <div className="mt-12 space-y-6 pt-12 border-t border-zinc-100">
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 flex-shrink-0 mt-1">✨</div>
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-widest mb-1">Craftsmanship</h5>
                  <p className="text-xs text-zinc-500 leading-relaxed">{selectedProduct.craftsmanship}</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 flex-shrink-0 mt-1">🚚</div>
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-widest mb-1">Global Shipping</h5>
                  <p className="text-xs text-zinc-500 leading-relaxed">2-3 days in Lagos. 7-10 days international. Tracked & Insured.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const AtelierPage = () => (
    <div className="pt-32 pb-20 px-6 md:px-10 max-w-7xl mx-auto space-y-24">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold uppercase tracking-tighter mb-6">THE ATELIER</h1>
        <p className="text-zinc-500 italic">"Quality is not an act, it is a habit." - Our journey from raw leather to the finest footwear.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <img src="https://images.pexels.com/photos/25381178/pexels-photo-25381178.jpeg" className="w-full rounded-sm" />
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">The Material Selection</h2>
          <p className="text-zinc-600 leading-relaxed">We source 100% genuine calfskin and suede from premium tanneries across Nigeria and Italy. Every hide is inspected for grain consistency and durability.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6 order-2 md:order-1">
          <h2 className="text-3xl font-bold">The Art of the Stitch</h2>
          <p className="text-zinc-600 leading-relaxed">Our master artisans utilize Goodyear Welt and Blake Stitch techniques, ensuring that your shoes aren't just fashionable, but resolable and built for life.</p>
        </div>
        <img src="https://images.pexels.com/photos/4194590/pexels-photo-4194590.jpeg" className="w-full rounded-sm order-1 md:order-2" />
      </div>
    </div>
  );

  const BespokePage = () => (
    <div className="pt-32 pb-20 px-6 md:px-10 max-w-7xl mx-auto flex flex-col items-center">
      <div className="text-center max-w-2xl mb-16">
        <h1 className="text-5xl font-bold uppercase tracking-tighter mb-6">BESPOKE SERVICE</h1>
        <p className="text-zinc-500">Uniquely yours. Our master cobblers will craft a pair according to your exact measurements and aesthetic preferences.</p>
      </div>
      
      <form className="w-full max-w-xl bg-white p-10 shadow-lg space-y-8">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Full Name</label>
            <input type="text" className="w-full border-b border-zinc-200 py-2 focus:border-lukmoore-charcoal outline-none bg-transparent" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Email Address</label>
            <input type="email" className="w-full border-b border-zinc-200 py-2 focus:border-lukmoore-charcoal outline-none bg-transparent" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Service Required</label>
          <select className="w-full border-b border-zinc-200 py-2 focus:border-lukmoore-charcoal outline-none bg-transparent">
            <option>Complete Custom Creation</option>
            <option>Orthopedic Customization</option>
            <option>Exotic Material Request</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Tell us your vision</label>
          <textarea className="w-full border-b border-zinc-200 py-2 focus:border-lukmoore-charcoal outline-none bg-transparent h-32"></textarea>
        </div>
        <button className="w-full bg-lukmoore-charcoal text-white py-4 uppercase tracking-[0.2em] font-bold text-xs hover:bg-zinc-800 transition-all">
          Book Consultation
        </button>
      </form>
    </div>
  );

  const TrackOrderPage = () => (
    <div className="pt-32 pb-20 px-6 md:px-10 max-w-7xl mx-auto flex flex-col items-center">
      <div className="text-center max-w-xl mb-16">
        <h1 className="text-5xl font-bold uppercase tracking-tighter mb-6">TRACK MY PAIR</h1>
        <p className="text-zinc-500 italic">Enter your order ID to see the journey of your shoes from our workshop to your doorstep.</p>
      </div>
      <div className="w-full max-w-md flex gap-2">
        <input 
          type="text" 
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value)}
          placeholder="LUK-123456" 
          className="flex-1 border border-zinc-200 p-4 focus:border-lukmoore-charcoal outline-none uppercase tracking-widest"
        />
        <button className="bg-lukmoore-charcoal text-white px-8 font-bold uppercase text-xs tracking-widest">Track</button>
      </div>
      {trackingNumber.length > 5 && (
        <div className="mt-12 w-full max-w-xl space-y-8 animate-fade-in">
          <div className="flex justify-between items-center bg-zinc-50 p-6 rounded-sm">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center">✓</div>
              <div>
                <h4 className="font-bold text-sm">Craftsmanship Complete</h4>
                <p className="text-[10px] text-zinc-400 uppercase">Oct 14, 2024 • 14:20</p>
              </div>
            </div>
            <span className="text-[10px] font-bold uppercase bg-green-100 text-green-700 px-2 py-1">In Transit</span>
          </div>
          {/* Tracking visualization steps */}
          <div className="relative pl-8 space-y-12 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-zinc-200">
            <div className="relative">
              <div className="absolute -left-[11px] top-1 w-6 h-6 bg-lukmoore-charcoal rounded-full border-4 border-white shadow-sm" />
              <h5 className="font-bold text-sm">Arrived at Lagos Hub</h5>
              <p className="text-xs text-zinc-400">Processing for dispatch</p>
            </div>
            <div className="relative opacity-30">
              <div className="absolute -left-[11px] top-1 w-6 h-6 bg-zinc-300 rounded-full border-4 border-white shadow-sm" />
              <h5 className="font-bold text-sm">Out for Delivery</h5>
              <p className="text-xs text-zinc-400">Your pair is with the driver</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
        onCartOpen={() => setIsCartOpen(true)}
        onNavigate={setCurrentPage}
      />
      
      <main>
        {currentPage === 'home' && (
          <>
            <HeroSection />
            
            {/* Featured Collection */}
            <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-lukmoore-brown mb-2">Heritage Selection</h2>
                  <h3 className="text-4xl font-bold uppercase tracking-tighter">Bestsellers</h3>
                </div>
                <button onClick={() => setCurrentPage('shop')} className="text-xs font-bold uppercase tracking-widest border-b border-lukmoore-charcoal pb-1 hover:text-lukmoore-brown hover:border-lukmoore-brown transition-all">View All</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </section>

            {/* Brand Ethos */}
            <section className="py-24 bg-lukmoore-charcoal text-white text-center px-6">
              <div className="max-w-3xl mx-auto space-y-10">
                <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-lukmoore-tan">Made in Lagos</h2>
                <p className="text-2xl md:text-4xl serif italic leading-relaxed">
                  "Each pair is a conversation between the artisan and the leather, a process that takes over 140 hours of dedicated labor."
                </p>
                <button onClick={() => setCurrentPage('atelier')} className="text-xs font-bold uppercase tracking-[0.3em] border-b border-white pb-1 hover:text-lukmoore-tan hover:border-lukmoore-tan transition-all">Discover Our Process</button>
              </div>
            </section>

            {/* Social Proof */}
            <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
              <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-center mb-16 text-zinc-400">As seen on</h2>
              <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40 hover:grayscale-0 transition-all">
                <span className="text-2xl font-bold tracking-tighter serif">VOGUE</span>
                <span className="text-2xl font-bold tracking-tighter serif">GQ</span>
                <span className="text-2xl font-bold tracking-tighter serif">PUNCH</span>
                <span className="text-2xl font-bold tracking-tighter serif">ARRISE</span>
              </div>
            </section>
          </>
        )}

        {currentPage === 'shop' && <ShopPage />}
        {currentPage === 'product' && <ProductDetailPage />}
        {currentPage === 'atelier' && <AtelierPage />}
        {currentPage === 'bespoke' && <BespokePage />}
        {currentPage === 'track' && <TrackOrderPage />}
        
        {/* Universal Sections like Blog/Journal */}
        {(currentPage === 'home' || currentPage === 'blog') && (
          <section className="py-24 bg-zinc-50 px-6 md:px-10">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold uppercase tracking-tighter mb-12">The Journal</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {BLOG_POSTS.map(post => (
                  <div key={post.id} className="group cursor-pointer">
                    <div className="aspect-video overflow-hidden mb-6">
                      <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">{post.date} • {post.author}</p>
                    <h3 className="text-2xl font-bold mb-3 group-hover:underline">{post.title}</h3>
                    <p className="text-sm text-zinc-500 line-clamp-2">{post.excerpt}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateCartQuantity}
      />

      {/* Floating AI Stylist Button & Modal */}
      <div className="fixed bottom-10 left-10 z-40">
        <button 
          onClick={() => {
            const el = document.getElementById('stylist-modal');
            if (el) el.classList.toggle('hidden');
          }}
          className="bg-lukmoore-navy text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
          <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">Ask Stylist</span>
        </button>
        <div id="stylist-modal" className="hidden absolute bottom-20 left-0 w-80 bg-white shadow-2xl rounded-lg p-6 animate-fade-in border border-zinc-100">
          <h4 className="font-bold uppercase text-xs tracking-widest mb-4 flex justify-between items-center">
            AI Stylist
            <button onClick={() => document.getElementById('stylist-modal')?.classList.add('hidden')}>&times;</button>
          </h4>
          <div className="max-h-60 overflow-y-auto mb-4 text-xs space-y-4">
            {stylistResponse ? (
              <div className="bg-zinc-50 p-3 rounded italic leading-relaxed">
                {stylistResponse}
              </div>
            ) : (
              <p className="text-zinc-500">"What shoe should I wear for a Lagos wedding?"</p>
            )}
            {isStylistLoading && <p className="animate-pulse">Stylist is thinking...</p>}
          </div>
          <form onSubmit={handleAskStylist} className="flex gap-2">
            <input 
              type="text" 
              value={stylistQuery}
              onChange={(e) => setStylistQuery(e.target.value)}
              placeholder="Ask anything..." 
              className="flex-1 text-xs border-b border-zinc-200 py-2 outline-none focus:border-lukmoore-navy" 
            />
            <button type="submit" className="text-lukmoore-navy font-bold text-xs uppercase">Ask</button>
          </form>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/2348000000000" 
        target="_blank" 
        className="fixed bottom-10 right-10 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.544.918 3.327 1.403 5.14 1.405 5.564 0 10.088-4.525 10.091-10.089.001-2.696-1.048-5.231-2.955-7.139-1.906-1.907-4.441-2.954-7.135-2.955-5.565 0-10.09 4.525-10.092 10.09-.001 1.884.52 3.719 1.507 5.333l-1.027 3.748 3.837-.1.434.257z"/></svg>
      </a>

      {/* Newsletter Popup */}
      {showNewsletter && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-white max-w-2xl w-full flex overflow-hidden rounded-sm relative">
            <button onClick={() => setShowNewsletter(false)} className="absolute top-4 right-4 text-2xl">&times;</button>
            <div className="hidden md:block w-1/2">
              <img src="https://images.pexels.com/photos/19166246/pexels-photo-19166246.jpeg" className="w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-1/2 p-10 flex flex-col justify-center space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-lukmoore-brown">Private Invitation</h4>
              <h2 className="text-3xl font-bold uppercase tracking-tighter">10% OFF YOUR FIRST PAIR</h2>
              <p className="text-xs text-zinc-500 leading-relaxed">Join our inner circle for exclusive access to new collection drops, private sales, and sartorial guides.</p>
              <div className="space-y-4">
                <input type="email" placeholder="Email address" className="w-full border-b border-zinc-200 py-2 outline-none focus:border-lukmoore-charcoal text-sm" />
                <button className="w-full bg-lukmoore-charcoal text-white py-4 uppercase tracking-[0.2em] font-bold text-xs">Unlock Offer</button>
              </div>
              <p className="text-[10px] text-zinc-400 text-center uppercase tracking-widest">No spam. Only craft.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
