import Link from "next/link";

export default function Topbar() {
  return (
    <header className="fixed top-0 left-64 right-0 h-14 border-b border-slate-200 bg-white z-10">
      <div className="flex h-full items-center justify-between px-6">
        <div className="text-xl font-bold text-slate-900">RoboChess</div>
        <Link
          href="/auth/login"
          className="rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 transition-colors"
        >
          Login
        </Link>
      </div>
    </header>
  );
}

