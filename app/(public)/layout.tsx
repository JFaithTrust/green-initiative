import Navbar from "@/components/layout/navbar";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex min-h-screen flex-col bg-slate-950 text-white">
      <Navbar />
      {children}
      <footer className="relative mt-12 border-t border-white/10 bg-slate-950/90 px-6 py-8 text-sm text-slate-200/80 backdrop-blur">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-4 top-0 h-32 w-32 rounded-full bg-emerald-500/15 blur-3xl" />
          <div className="absolute right-4 bottom-0 h-32 w-32 rounded-full bg-cyan-400/15 blur-3xl" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
          <p className="text-base font-semibold text-white">Yashil Tashabbuslar</p>
          <p className="text-xs uppercase tracking-[0.18em] text-emerald-200/80">Qo&apos;llab-quvvatlash jamg&apos;armasi</p>
          <p className="text-xs text-slate-300/80">&copy; {new Date().getFullYear()} Yashil Tashabbus. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
