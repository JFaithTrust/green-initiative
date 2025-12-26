import Link from "next/link";

const featured = {
  title: "Yashil maktab tashabbuslari uchun 20 mlrd so'm yo'naltirildi",
  desc: "Jamg'arma 2026 yil dasturida ta'lim muassasalarida energiya samaradorligini oshirish va chiqindilarni kamaytirish loyihalarini moliyalashtiradi.",
  date: "25 dekabr 2025",
  tag: "Muhim",
};

const newsItems = [
  {
    title: "Green Spark tanlovida 42 ta startap saralandi",
    desc: "Qayta tiklanuvchi energiya, atrof-muhit monitoringi va chiqindini qayta ishlash yo'nalishlarida 42 ta jamoa ikkinchi bosqichga o'tdi.",
    date: "22 dekabr 2025",
    tag: "Tanlov",
  },
  {
    title: "Hududlar uchun mobil ekologik laboratoriyalar ishga tushirildi",
    desc: "Farg'ona, Navoiy va Qoraqalpog'istonda havo va suv sifatini joyida tahlil qilish imkonini beruvchi mobil laboratoriyalar safarbar etildi.",
    date: "18 dekabr 2025",
    tag: "Monitoring",
  },
  {
    title: "Stipendiya dasturida yangi yo'nalish: suvni tejash texnologiyalari",
    desc: "Talabalar uchun suv resurslarini samarali boshqarish bo'yicha tadqiqotlarga alohida kvota ajratildi.",
    date: "12 dekabr 2025",
    tag: "Stipendiya",
  },
  {
    title: "Mahalliy ishlab chiqaruvchilar bilan yashil materiallar bo'yicha memorandum",
    desc: "Qurilishda past uglerodli materiallar ishlab chiqarishni kengaytirish uchun hamkorlik memorandumi imzolandi.",
    date: "08 dekabr 2025",
    tag: "Hamkorlik",
  },
  {
    title: "'Atrof-muhitni muhofaza qilish haftaligi' volontyorlari 1200 ko'chat ekdi",
    desc: "Volontyorlar va maktab o'quvchilari ishtirokida rekreatsiya hududlari tiklanmoqda.",
    date: "01 dekabr 2025",
    tag: "Jamiyat",
  },
];

const NewsPage = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 py-16 px-6 md:px-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-12 h-72 w-72 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-cyan-400/15 blur-[140px]" />
        <div className="absolute inset-x-8 bottom-10 h-28 rounded-3xl bg-linear-to-r from-emerald-500/10 via-white/5 to-cyan-400/10 blur-2xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200/80">Yangiliklar</p>
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">Muhim e&apos;lonlar va yangiliklar</h1>
            <p className="max-w-3xl text-sm text-slate-200/80">Jamg&apos;arma faoliyati, tanlovlar natijalari, hamkorlik va monitoring yangiliklari bir sahifada.</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur">
            <div className="absolute inset-0 translate-y-8 scale-110 bg-linear-to-br from-emerald-400/14 via-white/6 to-cyan-300/14 opacity-0 blur-3xl transition duration-700 group-hover:translate-y-0 group-hover:opacity-100" />
            <div className="relative flex items-center gap-3">
              <span className="rounded-full border border-emerald-200/30 bg-emerald-400/10 px-3 py-1 text-[12px] font-semibold text-emerald-50">{featured.tag}</span>
              <span className="text-xs font-semibold text-emerald-100/80">{featured.date}</span>
            </div>
            <h2 className="relative mt-4 text-2xl font-semibold text-white sm:text-3xl">{featured.title}</h2>
            <p className="relative mt-3 text-sm leading-relaxed text-slate-200/85">{featured.desc}</p>
            <div className="relative mt-5 flex gap-3">
              <Link
                href="#"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500/90 px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(16,185,129,0.4)] transition hover:bg-emerald-500"
              >
                Batafsil
              </Link>
              <Link
                href="#"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-emerald-50 transition hover:border-white/40 hover:bg-white/10"
              >
                Arxiv
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            {newsItems.slice(0, 2).map((item, idx) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur"
              >
                <div className="absolute inset-0 translate-y-6 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-400/10 px-3 py-1 text-[12px] font-semibold text-emerald-50">{item.tag}</span>
                  <span className="text-xs font-semibold text-emerald-100/80">{item.date}</span>
                </div>
                <h3 className="relative mt-3 text-lg font-semibold text-white">{item.title}</h3>
                <p className="relative mt-2 text-sm text-slate-200/80">{item.desc}</p>
                <div className="relative mt-3 text-xs font-semibold text-emerald-100/80">{`#${(idx + 1).toString().padStart(2, "0")}`}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {newsItems.slice(2).map((item, idx) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur"
            >
              <div className="absolute inset-0 translate-y-6 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
              <div className="relative flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-400/10 px-3 py-1 text-[12px] font-semibold text-emerald-50">{item.tag}</span>
                <span className="text-xs font-semibold text-emerald-100/80">{item.date}</span>
              </div>
              <h3 className="relative mt-3 text-lg font-semibold text-white">{item.title}</h3>
              <p className="relative mt-2 text-sm text-slate-200/80">{item.desc}</p>
              <div className="relative mt-3 text-xs font-semibold text-emerald-100/80">{`#${(idx + 3).toString().padStart(2, "0")}`}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsPage;
