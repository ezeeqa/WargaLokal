
export default function Features() {
  const features = [
    {
      number: "01",
      title: "Asesmen Kondisi Usaha",
      description:
        "Kenali kondisi organisasi UMKM melalui penilaian terstruktur untuk memahami kekuatan dan area yang perlu dikembangkan.",
      icon: "clipboard",
    },
    {
      number: "02",
      title: "Analisis Enam Faktor",
      description:
        "Pahami hasil penilaian berdasarkan enam faktor strategis yang membantu menggambarkan kondisi organisasi usaha.",
      icon: "chart",
    },
    {
      number: "03",
      title: "Visualisasi Hasil",
      description:
        "Lihat ringkasan penilaian melalui tampilan data yang jelas, sehingga hasil analisis lebih mudah dipahami.",
      icon: "layers",
    },
    {
      number: "04",
      title: "Rekomendasi Pengembangan",
      description:
        "Temukan saran dan langkah pengembangan yang dapat menjadi panduan dalam merencanakan pertumbuhan usaha.",
      icon: "target",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFCF4] via-white to-[#FFF9E9] px-6 md:px-12 lg:px-20 py-20 md:py-24">

      {/* DEKORASI BACKGROUND */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-yellow-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-orange-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* JUDUL SECTION */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="inline-block px-5 py-2 bg-[#FFF3CE] border border-[#FFD66B] text-[#A85B00] rounded-full text-xs font-semibold tracking-widest">
            ✦ FITUR WargaLokal
          </span>

          <h2 className="mt-6 text-3xl md:text-4xl font-bold text-[#171717] tracking-tight">
            Pahami Usaha Anda
            <span className="text-brand"> Lebih Mendalam</span>
          </h2>

          <p className="mt-5 text-[#666666] leading-relaxed">
            WargaLokal membantu pelaku UMKM mengevaluasi kondisi
            organisasi, memahami hasil analisis, dan merencanakan
            langkah pengembangan usaha secara lebih terarah.
          </p>

        </div>

        {/* GRID FITUR */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">

          {features.map((feature) => (
            <div
              key={feature.number}
              className="group relative bg-white border border-brand-border rounded-2xl p-8 shadow-sm hover:border-[#A7C957] hover:shadow-xl hover:shadow-yellow-100/60 hover:-translate-y-1 transition-all duration-300"
            >

              {/* NOMOR DAN PANAH */}
              <div className="flex items-center justify-between mb-8">

                <div className="w-12 h-12 rounded-xl bg-[#FFF1C2] text-[#B76A00] flex items-center justify-center font-bold text-lg group-hover:bg-brand group-hover:text-[#171717] transition-colors duration-300">
                  {feature.number}
                </div>

                <span className="text-[#D6A64B] text-xl group-hover:text-[#2E8B57] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                  ↗
                </span>

              </div>

              {/* JUDUL */}
              <h3 className="text-xl font-bold text-[#171717]">
                {feature.title}
              </h3>

              {/* DESKRIPSI */}
              <p className="mt-3 text-sm md:text-base text-[#666666] leading-relaxed">
                {feature.description}
              </p>

              {/* AKSEN BAWAH */}
              <div className="mt-8 w-12 h-1 rounded-full bg-brand group-hover:bg-[#2E8B57] group-hover:w-24 transition-all duration-300" />

            </div>
          ))}

        </div>

        {/* INFORMASI BAWAH */}
        <div className="mt-14 text-center">
          <p className="text-sm text-[#777777]">
            Dari penilaian hingga rekomendasi,
            semua dirancang untuk membantu Anda memahami usaha dengan lebih baik.
          </p>
        </div>

      </div>
    </section>
  );
}
