import Link from "next/link";
import { BackgroundRippleEffect } from "../ui/background-ripple-effect";
import { Button } from "../ui/button";

const stats = [
  { label: "Loyihalar", value: "214+" },
  { label: "Ajratilgan mablag'", value: "186 mlrd" },
  { label: "Hududiy qamrov", value: "14+ viloyat" },
];

const processSteps = [
  {
    title: "Prioritet yo'nalishlar",
    desc: "Yashil energiya, qayta ishlash, ekologik ta'lim",
  },
  {
    title: "Grant hajmi",
    desc: "Loyiha turiga qarab 1 mlrd so'mgacha",
  },
  {
    title: "Shartlar",
    desc: "Elektron ariza, ochiq baholash, shaffof jadval",
  },
  {
    title: "Natija va monitoring",
    desc: "Dashboard orqali xarajatlar va ko'rsatkichlar",
  },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 py-20 px-6 md:px-12">
      <div className="absolute inset-0">
        <BackgroundRippleEffect />
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-cyan-400/15 blur-[140px]" />
        <div className="pointer-events-none absolute inset-x-10 bottom-6 h-28 rounded-3xl bg-linear-to-r from-emerald-500/10 via-white/5 to-cyan-400/10 blur-2xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center lg:gap-14">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-100 shadow-[0_0_0_1px_rgba(16,185,129,0.3)]">
            Davlat dasturi doirasida
          </span>

          <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[44px]">
            Yashil tashabbuslarni qo&apos;llab-quvvatlashning rasmiy platformasi
          </h1>

          <p className="max-w-2xl text-lg text-slate-200/85">
            Grantlar, tanlovlar va hamkorlik imkoniyatlari haqida aniq ma&apos;lumotlar. Onlayn ariza topshirish, monitoring va shaffof hisobotlar bir joyda.
          </p>

          <div className="z-10 flex flex-wrap gap-3">
            <Link href="/programs">
              <Button className="cursor-pointer bg-emerald-500/90 text-white shadow-[0_10px_40px_rgba(16,185,129,0.4)] transition hover:bg-emerald-500">
                Tanlovlarni ko&apos;rish
              </Button>
            </Link>
            <Link href="/docs">
              <Button
                variant="outline"
                className="cursor-pointer border-white/20 bg-white/5 text-emerald-50 transition hover:border-white/40 hover:bg-white/10"
              >
                Hujjatlar bo&apos;limi
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:max-w-xl">
            {stats.map((item) => (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur"
              >
                <div className="absolute inset-0 translate-y-6 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
                <div className="relative">
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                  <p className="text-sm text-slate-200/80">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="z-10 w-full max-w-xl self-center rounded-2xl border border-white/10 bg-white/5 shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur">
          <div className="space-y-4 p-6 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200/80">Jarayon bosqichlari</p>
            <div className="space-y-3">
              {processSteps.map((step, idx) => (
                <div
                  key={step.title}
                  className="group/item relative flex gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-3"
                >
                  <div className="absolute inset-0 translate-y-6 scale-110 bg-linear-to-br from-emerald-400/10 via-white/5 to-cyan-300/10 opacity-0 blur-2xl transition duration-500 group-hover/item:translate-y-0 group-hover/item:opacity-100" />
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-emerald-200/30 bg-emerald-400/10 text-[13px] font-semibold text-emerald-50 shadow-sm">
                    {idx + 1}
                  </div>
                  <div className="relative space-y-1">
                    <p className="text-sm font-semibold text-white">{step.title}</p>
                    <p className="text-xs text-slate-200/80">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden border-t rounded-xl border-white/10 bg-linear-to-r from-emerald-500/80 via-emerald-600 to-cyan-500 px-5 py-5 text-white">
            <p className="text-sm font-semibold">Amaldagi tanlov</p>
            <p className="text-lg font-semibold">&quot;Yashil maktab&quot; tashabbuslari</p>
            <p className="text-sm text-emerald-50">Arizalar 20 fevralgacha qabul qilinadi</p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.15em]">
              5 kun qoldi
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Onlayn ariza
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
