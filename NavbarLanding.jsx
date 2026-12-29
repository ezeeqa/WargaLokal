
import { Link, useLocation } from "react-router-dom";

export default function NavbarLanding() {
  const location = useLocation();

  const menus = [
    { name: "Beranda", path: "/" },
    { name: "Asesmen", path: "/asesmen" },
    { name: "Perbandingan", path: "/perbandingan" },
    { name: "Rekomendasi", path: "/rekomendasi" },
    { name: "Eksplorasi", path: "/eksplorasi" },
  ];

  return (
    <nav className="w-full bg-white border-b border-brand-border shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between gap-6">

        {/* LOGO WargaLokal */}
        <Link
          to="/"
          className="font-extrabold text-2xl tracking-tight whitespace-nowrap"
        >
          <span className="text-slate-900">Warga</span>
          <span className="text-brand">Lokal</span>
          <span className="text-brand-accent">.</span>
        </Link>

        {/* MENU NAVIGASI */}
        <div className="hidden md:flex items-center gap-5 lg:gap-8">
          {menus.map((menu) => {
            const isActive = location.pathname === menu.path;

            return (
              <Link
                key={menu.name}
                to={menu.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-brand font-semibold"
                    : "text-slate-600 hover:text-brand"
                }`}
              >
                {menu.name}
              </Link>
            );
          })}
        </div>

        {/* LOGIN DAN DAFTAR */}
        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="text-[#333333] font-semibold text-sm hover:text-[#2E8B57] transition-colors"
          >
            Masuk
          </Link>

          <Link
            to="/registrasi"
            className="bg-brand hover:bg-brand-dark text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all"
          >
            Daftar
          </Link>

        </div>
      </div>
    </nav>
  );
}
