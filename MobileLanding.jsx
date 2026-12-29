import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, CheckCircle2, TrendingUp } from "lucide-react";

export default function MobileLanding() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#F4F8F3] via-white to-[#EAF4EC]">
      {/* DEKORASI BACKGROUND */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#A7C957]/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 rounded-full bg-[#2E8B57]/10 blur-3xl" />

      <div className="relative z-10 flex min-h-screen flex-col px-7 py-8">
        {/* LOGO */}
        <div className="flex items-center justify-center">
          <Link
            to="/"
            className="text-3xl font-extrabold tracking-tight"
          >
            <span className="text-[#20372A]">Warga</span>
            <span className="text-[#176B45]">Lokal</span>
            <span className="text-[#A7C957]">.</span>
          </Link>
        </div>

        {/* KONTEN UTAMA */}
        <div className="flex flex-1 flex-col justify-center py-12">
          {/* BADGE */}
          <div className="mb-7 inline-flex w-fit items-center gap-2 rounded-full border border-[#DCE8DD] bg-[#EAF4EC] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#2E8B57]" />
            <span className="text-xs font-bold tracking-wide text-[#176B45]">
              PLATFORM ANALISIS UMKM
            </span>
          </div>

          {/* JUDUL */}
          <h1 className="text-[38px] font-extrabold leading-[1.16] tracking-tight text-[#20372A]">
            Kenali Kondisi
            <br />
            Usaha,
            <br />
            <span className="text-[#176B45]">
              Rencanakan
              <br />
              Pertumbuhan.
            </span>
          </h1>

          {/* DESKRIPSI */}
          <p className="mt-6 max-w-sm text-[15px] leading-7 text-[#647568]">
            WargaLokal membantu pelaku UMKM memahami kondisi
            organisasi, mengevaluasi kinerja, dan menemukan
            rekomendasi pengembangan usaha melalui analisis
            yang terarah dan mudah dipahami.
          </p>

          {/* KEUNGGULAN */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[#DCE8DD] bg-white/90 p-3 shadow-sm">
              <BarChart3
                size={23}
                className="mb-3 text-[#2E8B57]"
              />
              <p className="text-xs font-semibold leading-relaxed text-[#315B40]">
                Analisis Usaha
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE8DD] bg-white/90 p-3 shadow-sm">
              <CheckCircle2
                size={23}
                className="mb-3 text-[#2E8B57]"
              />
              <p className="text-xs font-semibold leading-relaxed text-[#315B40]">
                Asesmen Terarah
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE8DD] bg-white/90 p-3 shadow-sm">
              <TrendingUp
                size={23}
                className="mb-3 text-[#2E8B57]"
              />
              <p className="text-xs font-semibold leading-relaxed text-[#315B40]">
                Rekomendasi
              </p>
            </div>
          </div>

          {/* TOMBOL */}
          <div className="mt-10 space-y-3">
            <Link
              to="/registrasi"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#176B45] px-6 py-4 text-sm font-bold text-white shadow-md transition-all duration-300 hover:bg-[#125638] hover:shadow-lg"
            >
              Mulai Sekarang
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/login"
              className="flex w-full items-center justify-center rounded-xl border border-[#DCE8DD] bg-white px-6 py-4 text-sm font-bold text-[#315B40] transition-colors hover:bg-[#EAF4EC]"
            >
              Sudah Punya Akun? Masuk
            </Link>
          </div>
        </div>

        {/* FOOTER MOBILE */}
        <div className="pt-4 text-center">
          <p className="text-xs text-[#829184]">
            © 2026 WargaLokal Analytics
          </p>
        </div>
      </div>
    </div>
  );
}
