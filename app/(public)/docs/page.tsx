import Link from "next/link";

const docs = [
  {
    title: "Jamg'arma nizomi",
    desc: "Jamg'arma boshqaruvi, maqsadlari va shaffoflik tamoyillari bo'yicha asosiy hujjat.",
    tag: "PDF",
    size: "1.8 MB",
    updated: "12.12.2025",
  },
  {
    title: "Tanlovlar to'g'risida nizom",
    desc: "Tanlov e'lon qilish, ariza qabul qilish va baholash bosqichlari haqida tartib.",
    tag: "PDF",
    size: "1.4 MB",
    updated: "05.12.2025",
  },
  {
    title: "Loyihalarni baholash mezonlari",
    desc: "Ilmiy asos, ekologik ta'sir, iqtisodiy samaradorlik va jamoatchilikka foyda mezonlari.",
    tag: "PDF",
    size: "1.1 MB",
    updated: "18.11.2025",
  },
  {
    title: "Green Spark tanlovi shartnomasi",
    desc: "Grant ajratish shartlari, majburiyatlar va monitoring bo'yicha tip shartnoma.",
    tag: "DOCX",
    size: "0.9 MB",
    updated: "02.12.2025",
  },
  {
    title: "Moliyaviy hisobot shakli",
    desc: "Har chorak uchun mablag' sarfi va ko'rsatkichlar bo'yicha standart forma.",
    tag: "XLSX",
    size: "0.6 MB",
    updated: "25.11.2025",
  },
  {
    title: "Stipendiya dasturi qoidalari",
    desc: "Stipendiya oluvchilar uchun talablar, monitoring va natijalar hisobi tartibi.",
    tag: "PDF",
    size: "1.0 MB",
    updated: "08.12.2025",
  },
];

const DocsPage = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 py-16 px-6 md:px-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-12 h-72 w-72 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-cyan-400/15 blur-[140px]" />
        <div className="absolute inset-x-8 bottom-10 h-28 rounded-3xl bg-linear-to-r from-emerald-500/10 via-white/5 to-cyan-400/10 blur-2xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200/80">Rasmiy hujjatlar</p>
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">Jamg&apos;arma hujjatlari va shartlari</h1>
            <p className="max-w-3xl text-sm text-slate-200/80">
              Tanlovlar, shartnomalar va hisobotlar uchun zarur bo&apos;lgan barcha reglamentlar bir joyda. Hujjatlar PDF/DOC/XLS formatlarda yuklab olish uchun tayyor.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {docs.map((doc, idx) => (
            <div
              key={doc.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur"
            >
              <div className="absolute inset-0 translate-y-6 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
              <div className="relative flex items-center justify-between">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-400/10 px-3 py-1 text-[12px] font-semibold text-emerald-50">
                  {doc.tag}
                </div>
                <span className="text-xs font-semibold text-emerald-100/80">{`#${(idx + 1).toString().padStart(2, "0")}`}</span>
              </div>
              <h2 className="relative mt-4 text-xl font-semibold text-white">{doc.title}</h2>
              <p className="relative mt-2 text-sm text-slate-200/80">{doc.desc}</p>
              <div className="relative mt-4 flex items-center justify-between text-xs font-semibold text-emerald-100/80">
                <span>{doc.size}</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/30 bg-emerald-400/10 px-2 py-1 text-emerald-50">
                  Yangilandi: {doc.updated}
                </span>
              </div>
              <div className="relative mt-5 flex items-center gap-3">
                <Link
                  href="#"
                  className="inline-flex items-center justify-center rounded-full bg-emerald-500/90 px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(16,185,129,0.4)] transition hover:bg-emerald-500"
                >
                  Ko&apos;rish
                </Link>
                <Link
                  href="#"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-emerald-50 transition hover:border-white/40 hover:bg-white/10"
                >
                  Yuklab olish
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DocsPage;
