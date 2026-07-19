export default function SearchFilterBar({
  searchTerm,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center bg-white p-2 rounded-xl shadow-sm ring-1 ring-slate-200">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Cari produk..."
        className="w-full flex-1 rounded-lg border-none px-4 py-2.5 text-sm text-slate-700 bg-slate-50 outline-none focus:bg-white focus:ring-2 focus:ring-slate-900 transition"
      />

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="rounded-lg border-none bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none focus:bg-white focus:ring-2 focus:ring-slate-900 cursor-pointer transition"
      >
        <option value="">Semua Kategori</option>
        {categories.map((c) => {
          const value = typeof c === "string" ? c : c.name;
          return (
            <option key={value} value={value}>
              {value}
            </option>
          );
        })}
      </select>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="rounded-lg border-none bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none focus:bg-white focus:ring-2 focus:ring-slate-900 cursor-pointer transition"
      >
        <option value="default">Urutkan</option>
        <option value="price-asc">Harga Terendah</option>
        <option value="price-desc">Harga Tertinggi</option>
        <option value="name-asc">Nama A-Z</option>
      </select>
    </div>
  );
}
