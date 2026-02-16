
import React, { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartOpen, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100 px-6 py-4 flex justify-between items-center transition-all">
      <div className="flex items-center gap-8">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
        <div className="hidden lg:flex gap-6 text-sm font-medium tracking-widest uppercase text-zinc-600">
          <button onClick={() => onNavigate('shop')} className="hover:text-zinc-900 transition-colors">Shop</button>
          <button onClick={() => onNavigate('atelier')} className="hover:text-zinc-900 transition-colors">Atelier</button>
          <button onClick={() => onNavigate('bespoke')} className="hover:text-zinc-900 transition-colors">Bespoke</button>
        </div>
      </div>

      <div onClick={() => onNavigate('home')} className="cursor-pointer">
        <h1 className="text-3xl font-bold tracking-tighter uppercase text-lukmoore-charcoal">Lukmoore</h1>
      </div>

      <div className="flex items-center gap-6">
        <button onClick={() => onNavigate('track')} className="hidden sm:block text-xs font-bold tracking-widest uppercase border-b border-transparent hover:border-zinc-900 transition-all">Track Order</button>
        <button onClick={onCartOpen} className="relative p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-lukmoore-brown text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[60] p-10 flex flex-col gap-10 lg:hidden">
          <button onClick={() => setIsMobileMenuOpen(false)} className="self-end text-3xl">&times;</button>
          <div className="flex flex-col gap-8 text-2xl serif">
            <button onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}>Home</button>
            <button onClick={() => { onNavigate('shop'); setIsMobileMenuOpen(false); }}>Shop All</button>
            <button onClick={() => { onNavigate('atelier'); setIsMobileMenuOpen(false); }}>The Atelier</button>
            <button onClick={() => { onNavigate('bespoke'); setIsMobileMenuOpen(false); }}>Bespoke Service</button>
            <button onClick={() => { onNavigate('reviews'); setIsMobileMenuOpen(false); }}>Reviews</button>
            <button onClick={() => { onNavigate('blog'); setIsMobileMenuOpen(false); }}>Journal</button>
          </div>
        </div>
      )}
    </nav>
  );
};
