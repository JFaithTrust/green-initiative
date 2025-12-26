import Link from "next/link";

const programs = [
  {
    title: "Green Spark",
    amount: "300 mln so'mgacha",
    deadline: "15 mart 2026",
    focus: "Yashil texnologiyalar startaplari",
  },
  {
    title: "Ekologik Ijtimoiy Loyihalar",
    amount: "500 mln so'mgacha",
    deadline: "1 aprel 2026",
    focus: "Jamiyatni jalb qiluvchi ekologik tashabbuslar",
  },
  {
    title: "Yashil Tashabbuslar Stipendiyasi",
    amount: "30 mln so'mgacha",
    deadline: "30 aprel 2026",
    focus: "Talabalar va tadqiqotchilar uchun stipendiya",
  },
];

const ProgramsSection = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 py-20 px-6 md:px-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 top-10 h-64 w-64 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-[120px]" />
        <div className="absolute inset-x-8 bottom-10 h-24 rounded-3xl bg-linear-to-r from-emerald-500/10 via-white/5 to-cyan-400/10 blur-2xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200/80">Ochiq tanlovlar</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Aktual grant dasturlari</h2>
            <p className="text-sm text-slate-200/80">Har bir dastur bo&apos;yicha shartlar, deadline va yo&apos;nalishlar qisqacha bayon qilindi.</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-emerald-100 shadow-[0_0_0_1px_rgba(16,185,129,0.3)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(16,185,129,0.25)]" />
            Arizalar ochiq
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {programs.map((item, idx) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur transition duration-200 hover:-translate-y-1"
            >
              <div className="absolute inset-0 translate-y-6 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
              <div className="relative flex items-center justify-between">
                <p className="rounded-full border border-emerald-200/30 bg-emerald-400/10 px-3 py-1 text-[12px] font-semibold text-emerald-100">{`#${idx + 1}`}</p>
                <span className="text-xs font-semibold text-emerald-100/80">Muddat: {item.deadline}</span>
              </div>
              <div className="relative mt-4 space-y-1">
                <p className="text-lg font-semibold text-white">{item.title}</p>
                <p className="text-sm text-slate-200/80">{item.focus}</p>
              </div>
              <div className="relative mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-emerald-100">
                <span>Grant hajmi</span>
                <span className="rounded-full border border-emerald-200/30 bg-emerald-400/10 px-3 py-1 text-emerald-50">{item.amount}</span>
              </div>
              <div className="relative mt-3 flex items-center justify-between text-xs font-semibold text-emerald-100/80">
                <span>Onlayn ariza</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/30 bg-emerald-400/10 px-2 py-1 text-emerald-50">
                  100% raqamli
                  <span aria-hidden>•</span>
                  Shaffof baholash
                </span>
              </div>
              <Link
                href="/apply"
                className="relative mt-4 inline-flex items-center justify-center rounded-full bg-emerald-500/90 px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(16,185,129,0.4)] transition hover:bg-emerald-500"
              >
                Ariza topshirish
              </Link>
              <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rotate-12 rounded-3xl bg-white/30 blur-xl transition duration-300 group-hover:translate-x-2 group-hover:-translate-y-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;