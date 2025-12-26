const stats = [
  { label: "Ishtirokchilar", value: "5 200+" },
  { label: "Moliyalashtirilgan loyihalar", value: "214" },
  { label: "Faol tanlovlar", value: "6" },
];

const programs = [
  {
    title: "Green Spark",
    amount: "300 mln so'mgacha",
    deadline: "15 mart 2026",
    focus: "Yashil texnologiyalar startaplari",
  },
  {
    title: "Ekologik ijtimoiy loyihalar",
    amount: "500 mln so'mgacha",
    deadline: "1 aprel 2026",
    focus: "Jamiyatni jalb qiluvchi ekologik tashabbuslar",
  },
  {
    title: "Yashil tashabbuslar stipendiyasi",
    amount: "30 mln so'mgacha",
    deadline: "30 aprel 2026",
    focus: "Talabalar va tadqiqotchilar uchun stipendiya",
  },
];

const process = [
  { title: "E'lon va brif", desc: "Tanlov yo'nalishlari va muddatlari e'lon qilinadi, hujjatlar ro'yxati beriladi." },
  { title: "Ariza va saralash", desc: "Elektron ariza qabul qilinadi, texnik saralash va to'liq paket tekshiruvlari." },
  { title: "Ekspert baholash", desc: "Ekspert komissiyasi ilmiy-texnik, ekologik va iqtisodiy jihatdan baholaydi." },
  { title: "G'olib va monitoring", desc: "Shartnoma imzolanadi, mablag' ajratiladi, dashboard orqali monitoring." },
];

const faqs = [
  {
    q: "Kimlar ariza topshira oladi?",
    a: "Yuridik shaxslar, NNTlar va yakka tartibdagi tadbirkorlar (loyiha turi bo'yicha qo'shimcha talablar e'lon qilinadi).",
  },
  {
    q: "Hujjatlar qaysi formatda?",
    a: "PDF va DOC formatdagi loyihaviy hujjatlar, byudjet jadvali esa XLSX shablonda topshiriladi.",
  },
  {
    q: "Baholash mezonlari qanday?",
    a: "Ilmiy asos, ekologik ta'sir, iqtisodiy samaradorlik, jamoatchilik manfaatdorligi va amalga oshirish qulayligi.",
  },
  {
    q: "Mablag' qachon ajratiladi?",
    a: "G'olib e'lon qilingach, shartnoma imzolanadi va dastlabki tranş jadval asosida o'tkaziladi.",
  },
];

const ProgramsPage = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 py-16 px-6 md:px-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-12 h-72 w-72 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-cyan-400/15 blur-[140px]" />
        <div className="absolute inset-x-8 bottom-10 h-28 rounded-3xl bg-linear-to-r from-emerald-500/10 via-white/5 to-cyan-400/10 blur-2xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200/80">Tanlovlar</p>
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">Aktual grant va stipendiya dasturlari</h1>
            <p className="max-w-3xl text-sm text-slate-200/80">
              Yashil texnologiyalar, ekologik ta&apos;lim va ijtimoiy tashabbuslar uchun tanlovlar. Arizalar to&apos;liq raqamli qabul qilinadi.
            </p>
          </div>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.label}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur"
            >
              <div className="absolute inset-0 translate-y-6 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
              <div className="relative space-y-1">
                <p className="text-2xl font-bold text-white">{item.value}</p>
                <p className="text-sm text-slate-200/80">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200/80">Tanlov dasturlari</p>
              <h2 className="text-2xl font-semibold text-white">Ochilgan grant va stipendiya liniyalari</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {programs.map((item, idx) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur"
              >
                <div className="absolute inset-0 translate-y-6 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
                <div className="relative flex items-center justify-between">
                  <p className="rounded-full border border-emerald-200/30 bg-emerald-400/10 px-3 py-1 text-[12px] font-semibold text-emerald-50">{`#${idx + 1}`}</p>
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
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200/80">Tanlov qanday o&apos;tkaziladi?</p>
            <h2 className="text-2xl font-semibold text-white">4 bosqichli jarayon</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {process.map((step, idx) => (
              <div
                key={step.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur"
              >
                <div className="absolute inset-0 translate-y-6 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
                <div className="relative flex items-center gap-3 text-emerald-100/80">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200/30 bg-emerald-400/10 text-sm font-semibold">
                    {idx + 1}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em]">Bosqich</span>
                </div>
                <p className="relative mt-3 text-lg font-semibold text-white">{step.title}</p>
                <p className="relative mt-2 text-sm text-slate-200/80">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200/80">FAQ</p>
            <h2 className="text-2xl font-semibold text-white">Ko&apos;p so&apos;raladigan savollar</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((item, idx) => (
              <div
                key={item.q}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur"
              >
                <div className="absolute inset-0 translate-y-6 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
                <div className="relative flex items-center gap-2 text-xs font-semibold text-emerald-100/80">
                  <span className="rounded-full border border-emerald-200/30 bg-emerald-400/10 px-2 py-1">{`#${(idx + 1).toString().padStart(2, "0")}`}</span>
                  Savol
                </div>
                <p className="relative mt-2 text-base font-semibold text-white">{item.q}</p>
                <p className="relative mt-1 text-sm text-slate-200/80">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsPage;
