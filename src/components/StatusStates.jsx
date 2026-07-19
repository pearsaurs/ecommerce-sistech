// Loading / error / empty states, rendered one at a time by the page.

export function LoadingState({ label = "Memuat produk..." }) {
  return (
    <div className="flex w-full flex-col items-center justify-center py-20 text-slate-400">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute h-full w-full animate-ping rounded-full bg-pink-100 opacity-75"></div>
        <div className="relative h-12 w-12 animate-pulse rounded-full bg-pink-500 shadow-lg shadow-pink-200"></div>
      </div>
      <p className="mt-6 text-sm font-medium animate-pulse">{label}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex w-full flex-col items-center justify-center rounded-3xl bg-white p-12 text-center shadow-xl shadow-slate-200/40 ring-1 ring-slate-100 mt-8 mb-16 max-w-2xl mx-auto">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-rose-50 shadow-inner">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-rose-500">
          <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
          <path d="m15 9-6 6"/>
          <path d="m9 9 6 6"/>
        </svg>
      </div>
      <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Waduh, koneksi terputus!</h3>
      <p className="mb-8 text-slate-500 max-w-md text-sm leading-relaxed">
        Server API pusat sedang tidak dapat dihubungi. Pastikan koneksimu stabil atau tunggu beberapa saat hingga server kembali aktif.
        <br/><br/>
        <span className="font-mono text-xs bg-slate-100 p-2 rounded text-slate-600 break-all border border-slate-200">Error: {message}</span>
      </p>
      
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-full bg-slate-900 px-8 py-3 text-sm font-bold text-white shadow-md transition hover:bg-slate-800 hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
        >
          Muat Ulang Halaman
        </button>
      )}
    </div>
  );
}

export function EmptyState({ message = "Produk tidak ditemukan.", onReset }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-pink-300 bg-white/60 py-20 text-center">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-pink-300">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <p className="max-w-sm text-sm text-pink-900/60">{message}</p>
      {onReset && (
        <button
          onClick={onReset}
          className="mt-2 rounded-full border border-pink-500 px-5 py-2 text-sm font-semibold text-pink-600 transition hover:bg-pink-500 hover:text-white"
        >
          Reset filter
        </button>
      )}
    </div>
  );
}
