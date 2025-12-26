const purposes = [
  {
    title: "Ekologik innovatsiyalarni qo'llab-quvvatlash",
    description:
      "Yangi yechimlarni topish, pilot loyihalar va laboratoriyalarni kuchaytirish orqali yashil iqtisodiyotga o'tish jarayonini tezlashtiramiz.",
    tag: "Innovatsiya",
  },
  {
    title: "Yashil texnologiyalarni joriy etish",
    description:
      "Energiya samaradorligi, qayta tiklanuvchi manbalar va aylanma iqtisodiyot bo'yicha texnologiyalarni hududlarga tatbiq qilamiz.",
    tag: "Texnologiya",
  },
  {
    title: "Ekologik ta'limni rivojlantirish",
    description:
      "Jamiyat uchun ekologik savodxonlik dasturlari va qo'llanmalar ishlab chiqib, maktab, universitet va jamoatchilikka yetkazamiz.",
    tag: "Ta'lim",
  },
  {
    title: "Atrof-muhitni muhofaza qilish",
    description:
      "Ekotizimlar barqarorligini ta'minlash, ifloslanishning oldini olish va rekreatsiya hududlarini tiklash tashabbuslariga tayanch bo'lamiz.",
    tag: "Muhofaza",
  },
  {
    title: "Barqaror rivojlanish tamoyillarini targ'ib qilish",
    description:
      "Biznes, davlat va jamoatchilik o'rtasida hamkorlik yaratib, ijtimoiy-mas'uliyatli qarorlar va uzoq muddatli natijalarni rag'batlantiramiz.",
    tag: "Barqarorlik",
  },
];

const PurposeSection = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 py-20 px-6 md:px-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-10 h-64 w-64 rounded-full bg-emerald-500/30 blur-3xl" />
        <div className="absolute right-0 top-32 h-80 w-80 rounded-full bg-cyan-400/20 blur-[120px]" />
        <div className="absolute inset-x-10 bottom-10 h-24 rounded-3xl bg-linear-to-r from-emerald-500/10 via-white/5 to-cyan-400/10 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-6xl space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">Biz nima uchun mavjudmiz</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Maqsadlarimiz va ta&apos;sir maydoni</h2>
            <p className="mt-4 max-w-3xl text-slate-200/80">
              Yashil Tashabbus harakati barqaror kelajakni tezlashtirish uchun ilmiy, texnologik va ijtimoiy kuchlarni birlashtiradi.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {purposes.map((item, idx) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur"
            >
              <div className="absolute inset-0 translate-y-10 scale-110 bg-linear-to-br from-emerald-400/10 via-white/5 to-cyan-300/10 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
              <div className="relative flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">{String(idx + 1).padStart(2, "0")}</span>
                <span className="rounded-full border border-emerald-200/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100">
                  {item.tag}
                </span>
              </div>
              <h3 className="relative mt-4 text-xl font-semibold text-white">{item.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-100/80">{item.description}</p>
              <div className="relative mt-5 flex items-center gap-2 text-xs text-emerald-100/80">
                <span className="h-px flex-1 bg-linear-to-r from-emerald-300/40 via-white/30 to-transparent" />
                Hamkorlikka ochiq
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PurposeSection;