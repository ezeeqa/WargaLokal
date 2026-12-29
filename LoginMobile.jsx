import { Link } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

export default function LoginMobile({
  form,
  setForm,
  showPassword,
  setShowPassword,
  handleLogin,
  loading,
  errorMessage,
}) {
  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#F4F8F3] via-[#EAF4EC] to-[#B9D9C1] px-6 py-12">
      {/* DEKORASI BACKGROUND */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#A7C957]/20 blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col">
        {/* LOGO WargaLokal */}
        <Link
          to="/"
          className="text-center text-4xl font-extrabold tracking-tight"
        >
          <span className="text-[#20372A]">Warga</span>
          <span className="text-[#176B45]">Lokal</span>
          <span className="text-[#A7C957]">.</span>
        </Link>

        <p className="mt-3 text-center text-sm text-[#647568]">
          Platform Analisis dan Pengembangan UMKM
        </p>

        {/* KARTU LOGIN */}
        <div className="mt-10 rounded-[28px] border border-[#DCE8DD] bg-white p-7 shadow-xl">
          {/* JUDUL */}
          <div className="mb-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF4EC] px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#2E8B57]" />
              <span className="text-[11px] font-bold tracking-wide text-[#176B45]">
                SELAMAT DATANG KEMBALI
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#20372A]">
              Masuk ke <span className="text-[#176B45]">Akunmu.</span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#647568]">
              Yuk, lanjutkan perjalanan pengembangan usahamu
              bersama WargaLokal.
            </p>
          </div>

          {/* PESAN ERROR */}
          {errorMessage && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {errorMessage}
            </div>
          )}

          {/* FORM LOGIN */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
            className="space-y-5"
          >
            {/* EMAIL */}
            <div>
              <label
                htmlFor="mobile-login-email"
                className="text-xs font-bold tracking-wide text-[#315B40]"
              >
                EMAIL
              </label>

              <div className="mt-2 flex items-center rounded-xl border border-[#DCE8DD] bg-[#F4F8F3] transition-all focus-within:border-[#2E8B57] focus-within:ring-2 focus-within:ring-[#2E8B57]/20">
                <Mail
                  size={19}
                  className="ml-4 shrink-0 text-[#2E8B57]"
                />

                <input
                  id="mobile-login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Masukkan email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    handleChange("email", e.target.value)
                  }
                  className="w-full bg-transparent px-3 py-4 text-sm text-[#20372A] outline-none placeholder:text-[#9AA99D]"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label
                htmlFor="mobile-login-password"
                className="text-xs font-bold tracking-wide text-[#315B40]"
              >
                KATA SANDI
              </label>

              <div className="mt-2 flex items-center rounded-xl border border-[#DCE8DD] bg-[#F4F8F3] transition-all focus-within:border-[#2E8B57] focus-within:ring-2 focus-within:ring-[#2E8B57]/20">
                <Lock
                  size={19}
                  className="ml-4 shrink-0 text-[#2E8B57]"
                />

                <input
                  id="mobile-login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Masukkan kata sandi"
                  required
                  value={form.password}
                  onChange={(e) =>
                    handleChange("password", e.target.value)
                  }
                  className="min-w-0 flex-1 bg-transparent px-3 py-4 text-sm text-[#20372A] outline-none placeholder:text-[#9AA99D]"
                />

                {/* TOMBOL LIHAT PASSWORD */}
                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  className="mr-4 shrink-0 text-[#647568] transition hover:text-[#176B45]"
                  aria-label={
                    showPassword
                      ? "Sembunyikan kata sandi"
                      : "Tampilkan kata sandi"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* TOMBOL MASUK */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#176B45] py-4 font-extrabold text-white shadow-md transition-all hover:bg-[#125638] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                "Sedang Masuk..."
              ) : (
                <>
                  Masuk
                  <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          {/* LINK REGISTRASI */}
          <p className="mt-8 text-center text-sm text-[#647568]">
            Belum punya akun?{" "}
            <Link
              to="/registrasi"
              className="font-bold text-[#176B45] transition hover:text-[#125638]"
            >
              Daftar di sini
            </Link>
          </p>
        </div>

        {/* FOOTER */}
        <p className="mt-8 text-center text-xs text-[#647568]">
          © 2026 WargaLokal Analytics
        </p>
      </div>
    </div>
  );
}
