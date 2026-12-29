
export default function Stats() {
  const stats = [
    {
      value: "6",
      label: "Faktor Penilaian",
      description: "Aspek strategis organisasi",
    },
    {
      value: "4",
      label: "Kategori Rekomendasi",
      description: "Panduan pengembangan usaha",
    },
    {
      value: "UMKM",
      label: "Fokus Analisis",
      description: "Usaha mikro, kecil, dan menengah",
    },
    {
      value: "Data",
      label: "Berbasis Penilaian",
      description: "Hasil evaluasi yang terstruktur",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-brand-dark via-brand to-brand-mid px-6 py-16 md:px-12 md:py-20 lg:px-20">

      {/* DEKORASI BACKGROUND */}
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* GRID STATISTIK */}
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">

          {stats.map((stat, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-white/60 bg-white/80 px-4 py-7 text-center shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg md:px-5 md:py-9"
            >

              {/* ANGKA / NILAI */}
              <h3 className="text-3xl font-extrabold tracking-tight text-[#171717] md:text-4xl">
                {stat.value}
              </h3>

              {/* LABEL */}
              <p className="mt-3 text-sm font-bold text-[#9A5700] md:text-base">
                {stat.label}
              </p>

              {/* DESKRIPSI */}
              <p className="mt-2 text-xs leading-relaxed text-[#6B6254] md:text-sm">
                {stat.description}
              </p>

              {/* AKSEN */}
              <div className="mx-auto mt-5 h-1 w-10 rounded-full bg-[#F59E0B] transition-all duration-300 group-hover:w-16" />

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
