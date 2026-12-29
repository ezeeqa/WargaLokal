import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavbarDashboard";
import { CheckCircle, Shield, Database, BarChart3 } from "lucide-react";

export default function ProfilSelesai() {
  const navigate = useNavigate();

  // AUTO PINDAH KE ASESMEN
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/asesmen");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#F4F8F3]">
      <Navbar active="asesmen" />

      <div className="w-full flex-1 px-4 py-6 sm:px-6 md:px-8 md:py-10 lg:px-16">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
          {/* LEFT */}
          <div className="rounded-xl border border-[#DCE8DD] bg-white p-5 shadow-sm sm:p-6 md:p-10 lg:col-span-2">
            <div className="flex flex-col gap-6 sm:flex-row sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#176B45] sm:text-sm">
                  <CheckCircle size={18} className="shrink-0" />
                  <span>SISTEM SIAP</span>
                </div>

                <h1 className="mt-4 text-2xl font-bold leading-tight text-[#20372A] md:text-3xl">
                  Profil Lengkap.
                </h1>

                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#647568] sm:text-base">
                  Mengalihkan ke asesmen 6 faktor untuk memulai analisis kesehatan usaha Anda.
                </p>
              </div>

              <div className="self-start text-5xl leading-none text-[#A7C957] sm:text-6xl sm:self-center">
                ✓
              </div>
            </div>

            {/* PROGRESS */}
            <div className="mt-8 sm:mt-10">
              <div className="mb-2 flex justify-between gap-4 text-xs text-[#647568] sm:text-sm">
                <span>Sinkronisasi Basis Data...</span>
                <span className="shrink-0">85%</span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5EEE5]">
                <div className="h-2 w-[85%] rounded-full bg-[#2E8B57]" />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="min-w-0 rounded-xl bg-[#176B45] p-5 text-white shadow-sm sm:p-6">
            <BarChart3 className="mb-4" />

            <h2 className="text-lg font-semibold">
              Analisis 6 Faktor
            </h2>

            <p className="mt-3 text-sm leading-relaxed opacity-90">
              Sistem akan menampilkan visualisasi kesehatan bisnis Anda secara real-time.
            </p>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/30 pt-4 text-sm">
              <span>Keamanan Data Terjamin</span>
              <span className="shrink-0">🔒</span>
            </div>
          </div>
        </div>

        {/* INFO */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6 md:grid-cols-3">
          <div className="flex min-w-0 items-center gap-3 rounded-xl border border-[#DCE8DD] bg-white p-5 shadow-sm">
            <Database className="shrink-0 text-[#176B45]" />
            <div className="min-w-0">
              <p className="text-xs text-[#829184]">STATUS SERVER</p>
              <p className="truncate text-sm font-semibold text-[#20372A] sm:text-base">
                Optimal (12ms)
              </p>
            </div>
          </div>

          <div className="flex min-w-0 items-center gap-3 rounded-xl border border-[#DCE8DD] bg-white p-5 shadow-sm">
            <Shield className="shrink-0 text-[#176B45]" />
            <div className="min-w-0">
              <p className="text-xs text-[#829184]">ENKRIPSI</p>
              <p className="truncate text-sm font-semibold text-[#20372A] sm:text-base">
                AES-256 Aktif
              </p>
            </div>
          </div>

          <div className="flex min-w-0 items-center gap-3 rounded-xl border border-[#DCE8DD] bg-white p-5 shadow-sm">
            <CheckCircle className="shrink-0 text-[#176B45]" />
            <div className="min-w-0">
              <p className="text-xs text-[#829184]">ID USER</p>
              <p className="truncate text-sm font-semibold text-[#20372A] sm:text-base">
                AZ-88210-SZ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
