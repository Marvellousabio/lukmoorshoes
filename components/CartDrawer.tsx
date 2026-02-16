
import React from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string, size: number) => void;
  onUpdateQuantity: (id: string, size: number, delta: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl flex flex-col transform transition-transform duration-300">
        <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
          <h2 className="text-xl font-bold uppercase tracking-widest">Shopping Bag</h2>
          <button onClick={onClose} className="text-2xl hover:text-zinc-500">&times;</button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-20 text-zinc-400 italic">
              Your bag is currently empty.
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                <img src={item.images[0]} alt={item.name} className="w-24 h-24 object-cover rounded-sm" />
                <div className="flex-1">
                  <h3 className="font-bold text-sm uppercase">{item.name}</h3>
                  <p className="text-xs text-zinc-500">Size: {item.selectedSize}</p>
                  <p className="text-xs text-zinc-500">Construction: {item.construction}</p>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center gap-3 border border-zinc-200 px-2 py-1">
                      <button onClick={() => onUpdateQuantity(item.id, item.selectedSize, -1)} disabled={item.quantity <= 1} className="text-zinc-500">-</button>
                      <span className="text-sm">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, item.selectedSize, 1)} className="text-zinc-500">+</button>
                    </div>
                    <p className="font-medium text-sm">₦{item.price.toLocaleString()}</p>
                  </div>
                </div>
                <button onClick={() => onRemove(item.id, item.selectedSize)} className="text-zinc-300 hover:text-red-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-zinc-100 space-y-4">
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>₦{total.toLocaleString()}</span>
          </div>
          <p className="text-[10px] text-zinc-400 uppercase tracking-widest text-center">Taxes and shipping calculated at checkout</p>
          <button className="w-full bg-lukmoore-charcoal text-white py-4 uppercase tracking-[0.2em] font-bold text-xs hover:bg-zinc-800 transition-colors">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};
