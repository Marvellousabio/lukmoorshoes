
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-lukmoore-charcoal text-white py-16 px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-6 tracking-tighter uppercase">Lukmoore</h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6">
            Lagos-based luxury footwear brand dedicated to the art of traditional shoemaking. Crafted in Nigeria, worn worldwide.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-lukmoore-tan transition-colors">Instagram</a>
            <a href="#" className="hover:text-lukmoore-tan transition-colors">Twitter</a>
            <a href="#" className="hover:text-lukmoore-tan transition-colors">WhatsApp</a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Collections</h4>
          <ul className="space-y-4 text-zinc-400 text-sm">
            <li><a href="#" className="hover:text-white">The Loafer Series</a></li>
            <li><a href="#" className="hover:text-white">Black Tie Essentials</a></li>
            <li><a href="#" className="hover:text-white">The Weekend Edit</a></li>
            <li><a href="#" className="hover:text-white">Bespoke Options</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Client Service</h4>
          <ul className="space-y-4 text-zinc-400 text-sm">
            <li><a href="#" className="hover:text-white">Track My Order</a></li>
            <li><a href="#" className="hover:text-white">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white">Sizing Guide</a></li>
            <li><a href="#" className="hover:text-white">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Newsletter</h4>
          <p className="text-zinc-400 text-xs mb-4">Subscribe for 10% off your first luxury pair.</p>
          <div className="flex border-b border-zinc-700 pb-2">
            <input type="email" placeholder="Email address" className="bg-transparent text-sm w-full outline-none" />
            <button className="text-xs font-bold uppercase tracking-widest">Join</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-zinc-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-zinc-500 uppercase tracking-widest">
        <p>&copy; 2024 Lukmoore Luxury Shoes. All Rights Reserved.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <p>Privacy Policy</p>
          <p>Terms of Service</p>
          <p>Made in Lagos</p>
        </div>
      </div>
    </footer>
  );
};
