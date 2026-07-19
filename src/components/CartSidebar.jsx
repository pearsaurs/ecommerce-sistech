"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

function formatRupiah(value) {
  if (typeof value !== "number") return value;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function CartSidebar() {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate API network request delay
    setTimeout(() => {
      setIsCheckingOut(false);
      setIsCheckoutSuccess(true);
      clearCart();
      
      // Auto-close after 3 seconds
      setTimeout(() => {
        setIsCheckoutSuccess(false);
        setIsCartOpen(false);
      }, 3000);
    }, 1500);
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform">
        <div className="flex items-center justify-between border-b border-pink-100 p-4">
          <h2 className="text-lg font-bold text-pink-950">Keranjang Belanja</h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="rounded-full p-2 text-pink-400 hover:bg-pink-50 hover:text-pink-600 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {isCheckoutSuccess ? (
            <div className="flex h-full flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-100 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-green-500">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h3 className="mb-2 text-2xl font-extrabold text-slate-900">Pembayaran Berhasil!</h3>
              <p className="text-sm text-slate-500 max-w-[250px] mx-auto">
                Terima kasih telah berbelanja produk UMKM di MARKETIN.
              </p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-pink-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              <p className="text-sm">Keranjangmu masih kosong.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 border-b border-pink-50 pb-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-pink-50">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name || item.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-pink-200">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="line-clamp-1 text-sm font-semibold text-slate-800">{item.name || item.title}</h3>
                      <p className="text-sm font-bold text-fuchsia-700">{formatRupiah(item.price)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-lg border border-pink-100 bg-pink-50/50">
                        <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 text-pink-600 hover:text-pink-800">-</button>
                        <span className="w-8 text-center text-xs font-semibold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 text-pink-600 hover:text-pink-800">+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-xs font-semibold text-rose-500 hover:underline">Hapus</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {!isCheckoutSuccess && cartItems.length > 0 && (
          <div className="border-t border-pink-100 p-4 pb-8">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500">Total Harga</span>
              <span className="text-lg font-bold text-pink-700">{formatRupiah(totalPrice)}</span>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className={`flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold text-white transition ${
                isCheckingOut ? "bg-pink-400 cursor-not-allowed" : "bg-pink-600 hover:bg-pink-700 hover:shadow-lg active:scale-95"
              }`}
            >
              {isCheckingOut ? (
                <>
                  <svg className="h-4 w-4 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Memproses...
                </>
              ) : (
                "Checkout Sekarang"
              )}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
