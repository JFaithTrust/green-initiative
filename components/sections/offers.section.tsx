import {
  Icon24Hours,
  IconClockHour1,
  IconFileTextShield,
  IconHeartHandshake,
  IconNetwork,
  IconPaperclip,
} from "@tabler/icons-react";

const offers = [
  {
    title: "Grant konsaltingi",
    desc: "Ariza tayyorlash, texnik topshiriq va byudjetni shakllantirish bo'yicha ko'mak.",
    tag: "Tezkor",
    icon: <IconClockHour1 size={16} stroke={2} className="text-emerald-100" />,
  },
  {
    title: "Metodik to'plamlar",
    desc: "Ekokuzatuv, chiqindi boshqaruvi, qayta ishlash bo'yicha tayyor yo'riqnomalar.",
    tag: "PDF/DOC",
    icon: <IconPaperclip size={16} stroke={2} className="text-emerald-100" />,
  },
  {
    title: "Hamkorlik oynasi",
    desc: "Xususiy sektor va NNTlar uchun qo'shma tashabbuslarni tezkor bog'lash.",
    tag: "Matchmaking",
    icon: (
      <IconHeartHandshake size={16} stroke={2} className="text-emerald-100" />
    ),
  },
  {
    title: "Monitoring dashboard",
    desc: "Ko'rsatkichlar, xarajatlar va jadvalni real vaqt rejimida kuzatish.",
    tag: "Live",
    icon: <Icon24Hours size={16} stroke={2} className="text-emerald-100" />,
  },
  {
    title: "Tadbir va bootcamp",
    desc: "Yashil texnologiyalar bo'yicha treninglar, demo-day va pitch sessiyalar.",
    tag: "Offline/Online",
    icon: <IconNetwork size={16} stroke={2} className="text-emerald-100" />,
  },
  {
    title: "Huquqiy ko'mak",
    desc: "Litsenziya, yer ajratish, ekologik ekspertiza jarayonlarida maslahat.",
    tag: "Yuridik",
    icon: (
      <IconFileTextShield size={16} stroke={2} className="text-emerald-100" />
    ),
  },
];

const OffersSection = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 px-6 md:px-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute right-0 top-16 h-72 w-72 rounded-full bg-cyan-400/15 blur-[110px]" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200/80">Qo&apos;shimcha xizmatlar</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">6 ta taklif — loyiha yo&apos;lingizni tezlashtiradi</h2>
            <p className="text-sm text-slate-200/80">
              Grantni yutishdan tashqari, tashabbusni ishga tushirish va boshqarish uchun qo&apos;llab-quvvatlovchi xizmatlar.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-emerald-100 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(16,185,129,0.25)]" />
            Xizmatlar onlayn/offline
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {offers.map((offer, idx) => (
            <div
              key={offer.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur transition duration-200 hover:-translate-y-1"
            >
              <div className="absolute inset-0 translate-y-8 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
              <div className="relative flex items-center justify-between">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-400/10 px-3 py-1 text-[12px] font-semibold text-emerald-100">
                  <span aria-hidden>{offer.icon}</span>
                  {offer.tag}
                </div>
                <span className="text-xs font-semibold text-emerald-100/80">{`#${idx + 1}`}</span>
              </div>
              <p className="relative mt-4 text-lg font-semibold text-white">{offer.title}</p>
              <p className="relative mt-2 text-sm text-slate-200/80">{offer.desc}</p>
              <div className="relative mt-4 flex items-center justify-between text-xs font-semibold text-emerald-100/80">
                <span>Qo&apos;llab-quvvatlash</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/30 bg-emerald-400/10 px-2 py-1 text-emerald-50">
                  Onlayn
                  <span aria-hidden>•</span>
                  Konsalting
                </span>
              </div>
              <div className="pointer-events-none absolute -left-10 -bottom-10 h-24 w-24 rounded-full bg-emerald-100/20 blur-2xl transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-2" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-emerald-200/20 blur-2xl transition duration-300 group-hover:translate-x-2 group-hover:-translate-y-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
