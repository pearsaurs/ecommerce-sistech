import Link from "next/link";
import { useCart } from "@/context/CartContext";

function formatRupiah(value) {
  if (typeof value !== "number") return value;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProductCard({ product }) {
  const { id, name, title, price, imageUrl, stock, rating, category, discountPercentage, store } = product;
  const displayName = name || title || "Produk";
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link
      href={`/products/${id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 hover:border-pink-200"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-slate-50">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={displayName}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-pink-50/50 p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/logo.png" 
              alt="MARKETIN Placeholder" 
              className="h-full w-full object-contain opacity-40 animate-pulse drop-shadow-sm grayscale contrast-125 mix-blend-multiply"
            />
          </div>
        )}
        {typeof stock === "number" && stock <= 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-rose-500 px-2 py-1 text-[10px] font-bold uppercase text-white">
            Habis
          </span>
        )}
        {discountPercentage ? (
          <span className="absolute right-2 top-2 rounded-full bg-rose-500 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
            -{discountPercentage}%
          </span>
        ) : (
          <span className="absolute right-2 top-2 rounded-full bg-rose-500 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
            -{(Math.random() * 20 + 5).toFixed(0)}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        {category && (
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {typeof category === "string" ? category : category?.name}
          </span>
        )}
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-800 leading-snug group-hover:text-pink-600 transition-colors">{displayName}</h3>
        
        {store?.name && (
          <p className="flex items-center gap-1 text-xs text-slate-500 line-clamp-1 mt-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            {store.city || "Jakarta"}
          </p>
        )}

        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between mb-3">
            <span className="text-base font-extrabold text-slate-900">{formatRupiah(price)}</span>
            {rating && (
              <span className="flex items-center gap-1 text-[11px] font-bold text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                {rating}
              </span>
            )}
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2 text-sm font-semibold text-slate-700 transition hover:border-pink-600 hover:bg-pink-50 hover:text-pink-700 active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            Tambah
          </button>
        </div>
      </div>
    </Link>
  );
}
