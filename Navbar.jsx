
import { Link, useLocation } from "react-router-dom";
import { Settings } from "lucide-react";

export default function Navbar({ active }) {
  const location = useLocation();

  const isAuthPage = [
    "/",
    "/login",
    "/register",
    "/registrasi",
  ].includes(location.pathname);

  const currentUser = (() => {
    try {
      const data = localStorage.getItem("user");
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  })();

  const displayName =
    currentUser?.username || currentUser?.name || "User";

  const avatarLetter = displayName.charAt(0).toUpperCase();

  const menus = [
    { name: "Beranda", path: "/beranda" },
    { name: "Asesmen", path: "/asesmen" },
    { name: "Perbandingan", path: "/perbandingan" },
    { name: "Rekomendasi", path: "/rekomendasi" },
    { name: "Eksplorasi", path: "/eksplorasi" },
  ];

  return (
    <nav className="w-full bg-white border-b border-[#F5E6C8] shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between gap-6">

        {/* LOGO WargaLokal */}
        <Link
          to="/"
          className="font-extrabold text-2xl tracking-tight whitespace-nowrap"
        >
          <span className="text-[#171717]">Peta</span>
          <span className="text-[#2E8B57]">Usaha</span>
          <span className="text-[#A7C957]">.</span>
        </Link>

        {/* MENU NAVIGASI */}
        <div className="hidden md:flex items-center gap-5 lg:gap-8">
          {menus.map((menu) => {
            const isActive =
              location.pathname === menu.path ||
              active === menu.name;

            return (
              <Link
                key={menu.name}
                to={menu.path}
                className={`text-sm font-semibold transition-colors pb-1 border-b-2 ${
                  isActive
                    ? "text-[#2E8B57] border-[#A7C957]"
                    : "text-[#666666] border-transparent hover:text-[#2E8B57]"
                }`}
              >
                {menu.name}
              </Link>
            );
          })}
        </div>

        {/* LOGIN DAN DAFTAR */}
        {isAuthPage ? (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-[#333333] font-semibold text-sm hover:text-[#2E8B57] transition-colors"
            >
              Masuk
            </Link>

            <Link
              to="/registrasi"
              className="bg-[#A7C957] hover:bg-[#F59E0B] text-[#171717] font-bold px-5 py-2.5 rounded-xl text-sm transition-all shadow-sm"
            >
              Daftar
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-3">

            {/* PENGATURAN */}
            <Link
              to="/settings"
              aria-label="Pengaturan"
              className="text-[#777777] hover:text-[#2E8B57] transition-colors"
            >
              <Settings size={20} />
            </Link>

            {/* PROFIL */}
            <Link
              to="/profile"
              className="flex items-center gap-3 bg-[#FFF8E6] border border-[#F5E6C8] px-3 py-1.5 rounded-full hover:bg-[#FFF0C2] transition-colors"
            >
              <span className="text-sm font-semibold text-[#171717] hidden lg:block">
                {displayName}
              </span>

              <div className="w-9 h-9 rounded-full bg-[#A7C957] text-[#171717] flex items-center justify-center text-sm font-extrabold">
                {avatarLetter}
              </div>
            </Link>

          </div>
        )}
      </div>
    </nav>
  );
}
