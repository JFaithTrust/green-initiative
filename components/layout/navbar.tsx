"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import { IconArrowRightToArc, IconUser } from "@tabler/icons-react";

const LeafIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    className="h-5 w-5"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3c4.418 0 8 3.582 8 8 0 4.418-3.582 8-8 8-3.256 0-6.043-1.951-7.298-4.763a1 1 0 0 1 .322-1.213l4.558-3.293a2 2 0 0 1 2.295-.03l1.95 1.3a1 1 0 0 0 1.112-.01l2.126-1.455a1 1 0 0 0 .098-1.57C16.452 6.613 14.48 5 12 5a7.97 7.97 0 0 0-4.631 1.488l-.76.55"
    />
  </svg>
);

const navLinks = [
  { label: "Bosh sahifa", href: "/" },
  { label: "Jamg'arma haqida", href: "/about" },
  { label: "Hujjatlar", href: "/docs" },
  { label: "Yangiliklar", href: "/news" },
  { label: "Tanlovlar", href: "/programs" },
];

const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur supports-backdrop-filter:bg-slate-950/70">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 h-32 w-32 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute right-10 top-4 h-28 w-28 rounded-full bg-cyan-400/20 blur-[100px]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/90 text-white shadow-[0_10px_30px_rgba(16,185,129,0.35)]">
            <LeafIcon />
          </div>
          <div className="leading-tight">
            <p className="text-[20px] font-semibold text-white">Yashil Tashabbuslar</p>
            <p className="text-xs text-emerald-100/80">Qo&apos;llab-quvvatlash jamg&apos;armasi</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 text-sm font-medium lg:flex">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? "rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
                    : "px-3 py-2 text-emerald-100/80 transition hover:text-white hover:bg-white/5 hover:rounded-xl"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/auth/login">
            <Button variant="ghost" className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-emerald-50 hover:border-white/20 hover:bg-white/10 gap-2">
              <IconArrowRightToArc />
              Kirish
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button className="gap-2 rounded-xl bg-emerald-500/90 px-4 py-2 text-white shadow-[0_10px_40px_rgba(16,185,129,0.4)] transition hover:bg-emerald-500">
              <IconUser />
              Ro&apos;yxatdan o&apos;tish
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;