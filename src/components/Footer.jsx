export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.png" alt="Logo MARKETIN" className="h-full w-full object-cover" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">MARKETIN</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Menghubungkan UMKM dengan pembeli dari seluruh penjuru negeri. Belanja aman, cepat, dan terpercaya.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Tentang Kami</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-pink-600 transition">Profil Perusahaan</a></li>
              <li><a href="#" className="hover:text-pink-600 transition">Karir</a></li>
              <li><a href="#" className="hover:text-pink-600 transition">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Bantuan</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-pink-600 transition">Pusat Bantuan</a></li>
              <li><a href="#" className="hover:text-pink-600 transition">Cara Belanja</a></li>
              <li><a href="#" className="hover:text-pink-600 transition">Syarat & Ketentuan</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Sosial Media</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-pink-600 transition">Instagram</a></li>
              <li><a href="#" className="hover:text-pink-600 transition">Twitter</a></li>
              <li><a href="#" className="hover:text-pink-600 transition">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-100 pt-8 text-center text-sm text-slate-400">
          &copy; {new Date().getFullYear()} MARKETIN. All rights reserved. Built for SISTECH.
        </div>
      </div>
    </footer>
  );
}
