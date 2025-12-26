const structure = [
  {
    title: "Boshqaruv kengashi",
    focus: "Strategik ustuvorliklar va nazorat",
    description:
      "Yo'nalishlarni belgilaydi, resurslar taqsimotini tasdiqlaydi va natijalar ustidan muntazam monitoring olib boradi.",
  },
  {
    title: "Ekspert komissiyasi",
    focus: "Ilmiy-texnik baholash",
    description:
      "Loyihalarning ilmiy asoslari, ekologik ta'siri va texnologik tayyorgarligini baholaydi hamda tavsiyalar beradi.",
  },
  {
    title: "Ijroiya apparati",
    focus: "Amalga oshirish va koordinatsiya",
    description:
      "Kunlik operatsiyalar, hamkorlar bilan ishlash, jarayonlarni boshqarish va hisobotlarni tayyorlashni olib boradi.",
  },
];

const StructureSection = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 px-6 md:px-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-64 w-[120%] -translate-x-1/2 bg-linear-to-r from-emerald-500/5 via-white/5 to-cyan-400/5 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-72 w-72 rotate-12 rounded-full bg-emerald-400/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl space-y-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">Tuzilma va rollar</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Harakatning boshqaruv modeli</h2>
            <p className="mt-3 max-w-3xl text-slate-200/80">
              Har bir bo&apos;linma o&apos;z vazifasini aniq biladi va umumiy maqsadga xizmat qiladi. Bu tezkor va shaffof boshqaruvni ta&apos;minlaydi.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-emerald-100 backdrop-blur">
            Dinamik boshqaruv + ekspertiza + ijro
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {structure.map((item, idx) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-linear-to-b from-white/10 via-slate-900/60 to-slate-950 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
            >
              <div className="absolute -left-10 top-0 h-48 w-48 rotate-12 bg-emerald-500/20 blur-[80px] transition group-hover:scale-110" />
              <div className="relative flex items-center gap-3 text-emerald-100/80">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-sm font-semibold">
                  {idx + 1}
                </span>
                <span className="text-xs uppercase tracking-[0.2em]">Bo&apos;linma</span>
              </div>
              <h3 className="relative mt-4 text-xl font-semibold text-white">{item.title}</h3>
              <p className="relative mt-2 text-sm text-emerald-100/80">{item.focus}</p>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-100/80">{item.description}</p>
              <div className="relative mt-6 flex items-center gap-2 text-xs text-emerald-100/80">
                <span className="h-px flex-1 bg-linear-to-r from-white/30 via-emerald-400/50 to-transparent" />
                Shaffoflik va javobgarlik
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StructureSection;