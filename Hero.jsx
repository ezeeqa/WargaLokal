
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-soft via-white to-brand-light px-6 py-24 sm:px-8 md:px-16 md:py-32">

      {/* Dekorasi background */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FFE37A] opacity-50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#FFD39A] opacity-40 blur-3xl" />

      {/* Konten utama */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">

        {/* Badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F5D77B] bg-[#FFF4CE] px-5 py-2 text-sm font-semibold text-[#A66A00]">
          ✦ PLATFORM ANALISIS UMKM
        </span>

        {/* Judul */}
        <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-[#181818] md:text-6xl">
          Kenali Kondisi Usaha,
          <br />
          <span className="text-brand">
          Tumbuh Bersama UMKM Lokal.
          </span>
        </h1>

        {/* Deskripsi */}
        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
         WargaLokal membantu pelaku UMKM mengenali kondisi usaha,
         memahami hasil asesmen, dan menentukan langkah
         pengembangan bisnis secara lebih terarah.
        </p>

        {/* Tombol */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/registrasi"
            className="inline-flex items-center gap-3 rounded-xl bg-brand px-8 py-4 font-bold text-white shadow-lg shadow-green-100 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl"
          >
            Mulai Sekarang
            <span>→</span>
          </Link>
        </div>

        {/* Informasi tambahan */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-[#78716C]">
          <span>✓ Analisis Kondisi Usaha</span>
          <span>✓ Evaluasi Kinerja</span>
          <span>✓ Rekomendasi Pengembangan</span>
        </div>

      </div>
    </section>
  );
}
