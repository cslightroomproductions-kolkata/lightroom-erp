import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="rounded-xl bg-white p-10 shadow-lg w-96">
        <h1 className="text-3xl font-bold">
          Lightroom ERP
        </h1>

        <p className="mt-3 text-slate-500">
          Login module coming next.
        </p>

        <Link
          href="/"
          className="mt-8 block rounded-lg bg-blue-700 py-3 text-center font-semibold text-white"
        >
          Enter Dashboard
        </Link>
      </div>
    </main>
  );
}