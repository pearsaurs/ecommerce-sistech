"use client";

import { useStats } from "@/hooks/useStats";

export default function StatsBanner() {
  const { stats, isLoading, error } = useStats();

  if (isLoading || error || !stats) {
    return null;
  }

  const items = [
    { label: "Produk", value: stats.totalProducts + "+" },
    { label: "Toko UMKM", value: stats.totalStores + "+" },
    { label: "Kategori", value: stats.totalCategories },
    { label: "Brand", value: stats.totalBrands },
  ];

  return (
    <div className="relative z-10 -mt-10 mx-auto max-w-5xl px-6 sm:px-10 mb-8">
      <div className="rounded-2xl bg-white shadow-xl shadow-slate-200/40 ring-1 ring-slate-100 p-8">
        <div className="grid grid-cols-2 gap-8 divide-slate-100 text-center sm:grid-cols-4 sm:divide-x">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col gap-2">
              <p className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{item.value}</p>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
