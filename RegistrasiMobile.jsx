import { Link } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

export default function RegistrasiMobile({
  form,
  setForm,
  showPassword,
  setShowPassword,
  handleRegister,
  agreeTerms,
  setAgreeTerms,
  loading,
}) {
  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const inputStyle =
    "w-full rounded-xl border border-[#DCE8DD] bg-[#F4F8F3] py-4 pl-12 pr-4 text-[#20372A] placeholder:text-[#9AA99D] outline-none transition-all focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20";

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F4F8F3] via-[#EAF4EC] to-[#B9D9C1] pt-12">
      {/* FORM CONTAINER */}
      <div className="min-h-[calc(100vh-3rem)] rounded-t-[36px] bg-white px-7 pb-12 pt-8 shadow-xl">
        {/* TOMBOL KEMBALI */}
        <Link
          to="/"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#176B45] transition-colors hover:bg-[#DCEBDD]"
          aria-label="Kembali ke beranda"
        >
          <ArrowLeft size={22} />
        </Link>

        {/* JUDUL */}
        <div className="mt-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCE8DD] bg-[#EAF4EC] px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#2E8B57]" />
            <span className="text-[11px] font-bold tracking-wide text-[#176B45]">
              SELAMAT DATANG DI WARGALOKAL
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-[#20372A]">
            Bikin <span className="text-[#176B45]">Akun.</span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[#647568]">
            Daftar sekarang dan mulai kenali kondisi usahamu
            bersama WargaLokal.
          </p>
        </div>

        {/* FORM */}
        <form
          className="mt-8 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleRegister();
          }}
        >
          {/* NAMA LENGKAP */}
          <div className="relative">
            <User
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2E8B57]"
            />

            <input
              type="text"
              placeholder="Nama Lengkap"
              autoComplete="name"
              required
              value={form.name}
              onChange={(e) =>
                handleChange("name", e.target.value)
              }
              className={inputStyle}
            />
          </div>

          {/* EMAIL */}
          <div className="relative">
            <Mail
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2E8B57]"
            />

            <input
              type="email"
              placeholder="Email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(e) =>
                handleChange("email", e.target.value)
              }
              className={inputStyle}
            />
          </div>

          {/* NOMOR WHATSAPP */}
          <div className="relative">
            <Phone
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2E8B57]"
            />

            <input
              type="tel"
              placeholder="Nomor WhatsApp"
              autoComplete="tel"
              required
              value={form.phone}
              onChange={(e) =>
                handleChange("phone", e.target.value)
              }
              className={inputStyle}
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <Lock
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2E8B57]"
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Kata Sandi (minimal 6 karakter)"
              autoComplete="new-password"
              minLength={6}
              required
              value={form.password}
              onChange={(e) =>
                handleChange("password", e.target.value)
              }
              className={`${inputStyle} pr-12`}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword((prev) => !prev)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#647568] transition hover:text-[#176B45]"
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

          {/* PERSETUJUAN */}
          <label className="flex cursor-pointer items-start gap-3 pt-2">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) =>
                setAgreeTerms(e.target.checked)
              }
              className="mt-1 h-4 w-4 shrink-0 accent-[#176B45]"
            />

            <span className="text-xs leading-relaxed text-[#647568]">
              Saya menyetujui{" "}
              <Link
                to="/syarat-ketentuan"
                className="font-semibold text-[#176B45] hover:text-[#125638]"
              >
                Syarat & Ketentuan
              </Link>{" "}
              dan{" "}
              <Link
                to="/privasi"
                className="font-semibold text-[#176B45] hover:text-[#125638]"
              >
                Kebijakan Privasi
              </Link>
              .
            </span>
          </label>

          {/* TOMBOL DAFTAR */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#176B45] py-4 font-extrabold text-white shadow-md transition-all hover:bg-[#125638] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Sedang Mendaftar..." : "Daftar Sekarang"}
          </button>

          {/* LINK LOGIN */}
          <p className="pt-3 text-center text-sm text-[#647568]">
            Sudah punya akun?{" "}
            <Link
              to="/login"
              className="font-bold text-[#176B45] transition hover:text-[#125638]"
            >
              Masuk di sini
            </Link>
          </p>
        </form>

        {/* FOOTER */}
        <p className="mt-12 text-center text-xs text-[#829184]">
          © 2026 WargaLokal Analytics
        </p>
      </div>
    </div>
  );
}
