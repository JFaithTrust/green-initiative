import Link from "next/link";

const StartNowSection = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 py-20 px-6 md:px-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-12 top-0 h-64 w-64 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-cyan-400/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-100 shadow-[0_0_0_1px_rgba(16,185,129,0.3)]">
              Boshlash uchun 3 qadam
            </p>
            <h2 className="text-3xl font-semibold text-white md:text-[36px]">Bugun boshlang, ariza elektron.</h2>
            <p className="max-w-2xl text-sm text-slate-200/80">
              Ro&apos;yxatdan o&apos;ting, ariza topshiring va monitoringga ulaning. Jarayon to&apos;liq raqamli, har bir bosqichda qo&apos;llab-quvvatlash mavjud.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {["Ro'yxatdan o'ting", "Ariza yuboring", "Monitoringga ulaning"].map((step, idx) => (
            <div
              key={step}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur transition duration-200 hover:-translate-y-1"
            >
              <div className="absolute inset-0 translate-y-8 scale-110 bg-linear-to-br from-emerald-400/12 via-white/5 to-cyan-300/12 opacity-0 blur-2xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
              <div className="relative flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200/30 bg-emerald-400/10 text-[13px] font-semibold text-emerald-50 shadow-sm">
                  {idx + 1}
                </span>
              </div>
              <p className="relative mt-4 text-lg font-semibold text-white">{step}</p>
              <p className="relative mt-2 text-sm text-slate-200/80">
                {idx === 0 && "Profil yarating, tashkilot yoki jismoniy shaxs sifatida shaxsiy kabinetni faollashtiring."}
                {idx === 1 && "Loyiha tavsifi, byudjet va talab qilingan grant miqdorini kiriting, hujjatlarni biriktiring."}
                {idx === 2 && "Tasdiqdan so'ng shartnomani elektron imzolang va dashboardda natijalarni kuzating."}
              </p>
              <div className="pointer-events-none absolute -left-10 -bottom-10 h-24 w-24 rounded-full bg-emerald-100/20 blur-2xl transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-2" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-emerald-200/20 blur-2xl transition duration-300 group-hover:translate-x-2 group-hover:-translate-y-1" />
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-6 py-7 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur sm:px-8 sm:py-9">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-emerald-500/10 via-white/10 to-emerald-500/10" />
          <div className="relative flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200/80">Yo&apos;riqnomasiz qiyinmi?</p>
              <p className="text-2xl font-semibold text-white">Operator bilan 10 daqiqalik qo&apos;llab-quvvatlash oling.</p>
              <p className="text-sm text-slate-200/80">Hujjatlar, ariza shakli va monitoring bo&apos;yicha savollarga tezkor javob.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="tel:+998781234567"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500/90 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(16,185,129,0.4)] transition hover:bg-emerald-500"
              >
                +998 (78) 123-45-67
              </Link>
              <Link
                href="mailto:info@yashiltashabbus.uz"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-emerald-50 transition hover:border-white/40"
              >
                info@yashiltashabbus.uz
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StartNowSection;