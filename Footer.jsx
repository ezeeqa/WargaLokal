
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-brand-soft border-t border-[#F3E4C2] px-4 sm:px-8 lg:px-12 py-12">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">

        {/* BAGIAN KIRI */}
        <div>

          {/* LOGO WargaLokal */}
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-tight"
          >
            <span className="text-slate-900">Warga</span>
            <span className="text-[#176B45]">Lokal</span>
            <span className="text-[#A7C957]">.</span>
          </Link>

          {/* DESKRIPSI */}
          <p className="text-[#78716C] mt-3 max-w-sm text-sm leading-relaxed">
            Platform analisis bisnis terdepan untuk transformasi digital
            berkelanjutan.
          </p>

          {/* AKSEN */}
          <div className="mt-5 w-12 h-1 rounded-full bg-[#A7C957]" />

        </div>

        {/* BAGIAN KANAN */}
        <div className="flex flex-col md:items-end text-sm text-[#78716C] gap-4 w-full md:w-auto">

          {/* MENU FOOTER */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">

            <Link
              to="/privasi"
              className="hover:text-[#2E8B57] transition-colors duration-200"
            >
              Privasi
            </Link>

            <Link
              to="/syarat-ketentuan"
              className="hover:text-[#2E8B57] transition-colors duration-200"
            >
              Syarat & Ketentuan
            </Link>

            <Link
              to="/kontak"
              className="hover:text-[#2E8B57] transition-colors duration-200"
            >
              Kontak
            </Link>

          </div>

          {/* COPYRIGHT */}
          <p className="text-xs text-[#A8A29E]">
            © 2026 WargaLokal. Dukung UMKM Lokal, Tumbuh Bersama.
          </p>

        </div>
      </div>

    </footer>
  );
}
