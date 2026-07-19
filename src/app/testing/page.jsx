"use client";

import Link from "next/link";
import { getSlowTest, getErrorTest, getEmptyTest } from "@/lib/api";
import { useApiDemo } from "@/hooks/useApiDemo";
import { LoadingState, ErrorState, EmptyState } from "@/components/StatusStates";

function DemoCard({ title, description, hook, renderSuccess }) {
  const { isLoading, error, data, hasRun, run } = hook;
  const isEmpty = hasRun && !isLoading && !error && (!data || (Array.isArray(data) && data.length === 0));

  return (
    <div className="rounded-2xl border border-pink-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-pink-900">{title}</h2>
      <p className="mt-1 text-sm text-pink-900/60">{description}</p>

      <button
        onClick={run}
        disabled={isLoading}
        className="mt-4 rounded-full bg-pink-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-pink-700 disabled:opacity-50"
      >
        {isLoading ? "Memanggil API..." : "Jalankan Test"}
      </button>

      <div className="mt-4">
        {isLoading ? (
          <LoadingState label="Menunggu response..." />
        ) : error ? (
          <ErrorState message={error} onRetry={run} />
        ) : isEmpty ? (
          <EmptyState message="API mengembalikan data kosong." />
        ) : hasRun ? (
          renderSuccess ? renderSuccess(data) : (
            <pre className="overflow-x-auto rounded-xl bg-pink-50 p-3 text-xs text-pink-900">
              {JSON.stringify(data, null, 2)}
            </pre>
          )
        ) : (
          <p className="rounded-xl border border-dashed border-pink-200 p-4 text-center text-xs text-pink-900/50">
            Belum dijalankan.
          </p>
        )}
      </div>
    </div>
  );
}

export default function TestingPage() {
  const slow = useApiDemo(getSlowTest);
  const errorDemo = useApiDemo(getErrorTest);
  const empty = useApiDemo(getEmptyTest);

  return (
    <main className="min-h-screen bg-pink-50/50 px-6 py-10 sm:px-10">
      <Link href="/" className="text-sm font-semibold text-pink-700 hover:underline">
        ← Kembali ke katalog
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-pink-900">API State Testing</h1>
      <p className="mt-1 max-w-xl text-sm text-pink-900/60">
        Halaman ini memakai endpoint <code>/api/testing/*</code> untuk sengaja memicu
        loading, error, dan empty state supaya bisa didemokan tanpa menunggu kondisi asli terjadi.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <DemoCard
          title="Slow Endpoint"
          description="Memanggil /api/testing/slow — untuk memastikan LoadingState benar-benar muncul."
          hook={slow}
        />
        <DemoCard
          title="Error Endpoint"
          description="Memanggil /api/testing/error — untuk memastikan ErrorState + tombol retry berfungsi."
          hook={errorDemo}
        />
        <DemoCard
          title="Empty Endpoint"
          description="Memanggil /api/testing/empty — untuk memastikan EmptyState muncul saat data kosong."
          hook={empty}
        />
      </div>
    </main>
  );
}
