"use client";

import { useParams, useRouter } from "next/navigation";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useCart } from "@/context/CartContext";
import { LoadingState, ErrorState, EmptyState } from "@/components/StatusStates";

function formatRupiah(value) {
  if (typeof value !== "number") return value;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { product, isLoading, error, retry } = useProductDetail(id);
  const { addToCart } = useCart();

  return (
    <main className="min-h-screen px-6 py-10 sm:px-10">
      <button
        onClick={() => router.push("/")}
        className="mb-6 text-sm font-semibold text-pink-600 hover:underline"
      >
        ← Kembali ke katalog
      </button>

      {isLoading ? (
        <LoadingState label="Memuat detail produk..." />
      ) : error ? (
        <ErrorState message={error} onRetry={retry} />
      ) : !product ? (
        <EmptyState message="Produk tidak ditemukan." />
      ) : (
        <div className="mx-auto grid max-w-4xl gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8">
          <div className="aspect-square overflow-hidden rounded-xl bg-slate-50">
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.name || product.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {product.category && (
              <span className="w-fit rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
                {typeof product.category === "string" ? product.category : product.category?.name}
              </span>
            )}
            <h1 className="text-2xl font-bold text-slate-900">{product.name || product.title}</h1>
            <p className="text-2xl font-bold text-fuchsia-700">{formatRupiah(product.price)}</p>

            {product.rating && <p className="text-sm text-amber-500">⭐ {product.rating} rating</p>}
            {typeof product.stock === "number" && (
              <p className="text-sm text-pink-900/60">Stok: {product.stock}</p>
            )}
            {product.store?.name && (
              <p className="text-sm text-pink-900/60">
                Dijual oleh <span className="font-semibold">{product.store.name}</span>
                {product.store.city ? ` · ${product.store.city}` : ""}
              </p>
            )}
            {product.brand?.name && (
              <p className="text-sm text-slate-500">Merek: {product.brand.name}</p>
            )}

            {product.description && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.description}</p>
            )}

            <button 
              onClick={() => addToCart(product)}
              className="mt-4 w-fit rounded-full bg-pink-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-pink-700"
            >
              Tambah ke Keranjang
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
