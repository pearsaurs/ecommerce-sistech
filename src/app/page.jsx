"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useProducts } from "@/hooks/useProducts";
import { filterProducts } from "@/lib/filterProducts";
import SearchFilterBar from "@/components/SearchFilterBar";
import ProductGrid from "@/components/ProductGrid";
import { LoadingState, ErrorState, EmptyState } from "@/components/StatusStates";
import StatsBanner from "@/components/StatsBanner";

export default function HomePage() {
  const { products, isLoading, error, retry } = useProducts();

  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const categories = useMemo(() => {
    const unique = new Set(
      products.map((p) => (typeof p.category === "string" ? p.category : p.category?.name)).filter(Boolean)
    );
    return Array.from(unique);
  }, [products]);

  const visibleProducts = useMemo(
    () => filterProducts(products, { searchTerm, category, sortBy }),
    [products, searchTerm, category, sortBy]
  );

  const bestSellers = useMemo(() => {
    return [...products]
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 4);
  }, [products]);

  const resetFilters = () => {
    setSearchTerm("");
    setCategory("");
    setSortBy("default");
  };

  return (
    <main className="min-h-screen">
      <header className="relative overflow-hidden bg-white px-6 py-16 sm:px-10 lg:py-24 border-b border-slate-100">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-50/40 via-white to-white"></div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2 lg:items-center">
          
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:leading-[1.1]">
              Semua yang Kamu Cari, <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-500">Ada di MARKETIN.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Jelajahi produk pilihan dari UMKM terpercaya dengan pengalaman belanja yang cepat, nyaman, dan mendukung pertumbuhan ekonomi lokal.
            </p>
            <div className="mt-8 flex justify-center gap-4 lg:justify-start">
              <button 
                onClick={() => document.getElementById('semua-produk').scrollIntoView({ behavior: 'smooth' })}
                className="rounded-full bg-pink-600 px-8 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-pink-700 hover:shadow-md active:scale-95"
              >
                Mulai Belanja Sekarang
              </button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none flex justify-center">
            {/* Simple elegant illustration placeholder instead of the dark banner */}
            <div className="aspect-square w-full max-w-sm overflow-hidden rounded-3xl bg-gradient-to-tr from-pink-50 to-white p-8 shadow-xl shadow-pink-100/50 ring-1 ring-slate-100 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/logo.png" 
                alt="Logo MARKETIN" 
                className="w-64 h-64 object-contain animate-[bounce_3s_ease-in-out_infinite] drop-shadow-2xl"
              />
            </div>
          </div>
          
        </div>
      </header>

      <StatsBanner />

      <section className="mx-auto max-w-7xl px-6 pt-4 sm:px-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-slate-900">Jelajahi Kategori</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          <button
            onClick={() => setCategory("")}
            className={`group flex flex-col items-center justify-center gap-3 rounded-2xl border p-4 transition-all hover:-translate-y-1 hover:shadow-lg ${
              category === ""
                ? "border-pink-500 bg-pink-50 shadow-pink-100"
                : "border-slate-100 bg-white shadow-sm hover:border-slate-200"
            }`}
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${category === "" ? "bg-pink-500 text-white" : "bg-slate-50 text-slate-500 group-hover:bg-pink-100 group-hover:text-pink-600"}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            </div>
            <span className={`text-xs font-bold ${category === "" ? "text-pink-700" : "text-slate-600"}`}>Semua</span>
          </button>

          {categories.slice(0, 5).map((c, idx) => {
            const value = typeof c === "string" ? c : c.name;
            const icons = [
              <svg key="1" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>,
              <svg key="2" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>,
              <svg key="3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
              <svg key="4" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>,
              <svg key="5" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4"/><path d="M8 10v4"/><path d="M15 13h.01"/><path d="M18 11h.01"/></svg>
            ];
            const icon = icons[idx % icons.length];

            return (
              <button
                key={value}
                onClick={() => setCategory(value)}
                className={`group flex flex-col items-center justify-center gap-3 rounded-2xl border p-4 transition-all hover:-translate-y-1 hover:shadow-lg ${
                  category === value
                    ? "border-pink-500 bg-pink-50 shadow-pink-100"
                    : "border-slate-100 bg-white shadow-sm hover:border-slate-200"
                }`}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${category === value ? "bg-pink-500 text-white" : "bg-slate-50 text-slate-500 group-hover:bg-pink-100 group-hover:text-pink-600"}`}>
                  {icon}
                </div>
                <span className={`text-xs font-bold ${category === value ? "text-pink-700" : "text-slate-600"} line-clamp-1`}>{value}</span>
              </button>
            );
          })}
        </div>
      </section>

      {!searchTerm && category === "" && bestSellers.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pt-12 pb-4 sm:px-10">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-100 text-rose-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">Produk Terlaris</h2>
          </div>
          <ProductGrid products={bestSellers} />
        </section>
      )}

      <section id="semua-produk" className="mx-auto max-w-7xl px-6 py-12 sm:px-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Semua Produk</h2>
            <p className="mt-1 text-sm text-slate-500">Temukan barang impianmu dari ribuan pilihan.</p>
          </div>
        </div>
        <SearchFilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <div className="mt-8">
          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState message={error} onRetry={retry} />
          ) : visibleProducts.length === 0 ? (
            <EmptyState onReset={resetFilters} />
          ) : (
            <ProductGrid products={visibleProducts} />
          )}
        </div>
      </section>
    </main>
  );
}
