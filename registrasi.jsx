import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Store,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import RegistrasiMobile from "./RegistrasiMobile";

// Pertahankan endpoint backend yang digunakan oleh project.
const REGISTER_API =
  "https://wargalokal.lovestoblog.com/api-sisehat/register.php";

function FormField({
  id,
  label,
  icon: Icon,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  inputMode,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-[#34483A]"
      >
        {label}
      </label>

      <div className="flex items-center rounded-xl border border-[#DCE8DD] bg-white px-4 transition-all duration-200 focus-within:border-[#2E8B57] focus-within:ring-4 focus-within:ring-[#176B45]/10">
        <Icon size={19} aria-hidden="true" className="shrink-0 text-[#789080]" />
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          required
          className="min-w-0 w-full bg-transparent px-3.5 py-4 text-sm text-[#24352B] outline-none placeholder:text-[#9AA99D]"
        />
      </div>
    </div>
  );
}

export default function Registrasi() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia("(max-width: 767px)").matches
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  // Menjaga tampilan mobile/desktop tetap sesuai saat ukuran layar berubah.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const handleViewportChange = (event) => setIsMobile(event.matches);

    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      mediaQuery.removeEventListener("change", handleViewportChange);
    };
  }, []);

  const handleChange = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
    setError("");
  };

  const handleRegister = async () => {
    if (loading) return;

    setError("");

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone.trim();
    const password = form.password;

    if (!name || !email || !phone || !password) {
      setError("Harap isi semua kolom pendaftaran.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Format alamat email tidak valid.");
      return;
    }

    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }

    if (!agreeTerms) {
      setError("Setujui Syarat & Ketentuan serta Kebijakan Privasi terlebih dahulu.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(REGISTER_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName: name,
          username: name,
          email,
          whatsapp: phone,
          password,
        }),
      });

      const responseText = await response.text();
      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error(
          "Respons backend bukan JSON. Periksa file register.php."
        );
      }

      if (!response.ok || result.status !== "success") {
        setError(result.message || "Registrasi gagal. Silakan coba lagi.");
        return;
      }

      window.alert(result.message || "Registrasi berhasil! Silakan masuk.");
      navigate("/login");
    } catch (registrationError) {
      console.error("ERROR REGISTRASI:", registrationError);

      if (registrationError instanceof TypeError) {
        setError(
          "Tidak dapat menghubungi backend. Periksa Apache, alamat API, dan konfigurasi CORS."
        );
      } else {
        setError(
          registrationError.message || "Terjadi kesalahan saat registrasi."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Tampilan mobile tetap menggunakan komponen RegistrasiMobile yang sudah ada.
  if (isMobile) {
    return (
      <>
        {error && (
          <div
            role="alert"
            className="bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        <RegistrasiMobile
          form={form}
          setForm={setForm}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          handleRegister={handleRegister}
          agreeTerms={agreeTerms}
          setAgreeTerms={setAgreeTerms}
          loading={loading}
        />
      </>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F8F3] lg:grid lg:grid-cols-[0.92fr_1.08fr]">
      {/* PANEL KIRI: IDENTITAS BRAND WARGALOKAL */}
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#176B45] via-[#2E8B57] to-[#145A3A] px-10 py-10 text-white lg:flex xl:px-16 xl:py-12">
        {/* Ornamen dekoratif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 rounded-full border-[42px] border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 -left-28 h-96 w-96 rounded-full bg-[#A7C957]/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-16 top-[43%] h-28 w-28 rounded-full bg-white/5 blur-xl"
        />

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3" aria-label="WargaLokal beranda">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <Store size={23} aria-hidden="true" />
            </span>
            <span className="text-2xl font-extrabold tracking-tight">
              Warga<span className="text-[#C7E59A]">Lokal</span>
              <span className="text-white">.</span>
            </span>
          </Link>
          <p className="mt-3 text-sm font-medium tracking-wide text-white/75">
            Dukung Lokal, Tumbuh Bersama.
          </p>
        </div>

        <div className="relative z-10 my-16 max-w-xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-[0.12em] text-white backdrop-blur-sm">
            <Sparkles size={14} aria-hidden="true" />
            PLATFORM PENGEMBANGAN UMKM
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight xl:text-5xl">
            Mulai Perjalanan
            <br />
            <span className="text-[#C7E59A]">Pertumbuhan Usaha</span>
            <br />
            Bersama WargaLokal.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-white/85 xl:text-lg">
            Kenali kondisi usaha, pahami potensi, dan temukan langkah
            pengembangan bisnis melalui informasi yang lebih terarah.
          </p>

          <div className="mt-9 grid max-w-lg grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                <Store size={18} aria-hidden="true" />
              </div>
              <p className="text-sm font-bold">Kenali Usaha</p>
              <p className="mt-1 text-xs leading-5 text-white/70">
                Pahami kondisi dan potensi bisnis.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                <ShieldCheck size={18} aria-hidden="true" />
              </div>
              <p className="text-sm font-bold">Langkah Terarah</p>
              <p className="mt-1 text-xs leading-5 text-white/70">
                Gunakan hasil analisis untuk berkembang.
              </p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-white/65">
          © 2026 WargaLokal. Dukung UMKM Lokal, Tumbuh Bersama.
        </p>
      </section>

      {/* PANEL KANAN: FORM REGISTRASI */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8 lg:px-12 xl:px-20">
        <div className="w-full max-w-xl">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45] text-white">
              <Store size={21} aria-hidden="true" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-[#176B45]">
              WargaLokal.
            </span>
          </div>

          {/* NAVIGASI LOGIN / REGISTRASI */}
          <div className="mb-8 flex gap-7 border-b border-[#DCE8DD] text-sm font-semibold">
            <Link
              to="/login"
              className="border-b-2 border-transparent pb-3 text-[#829187] transition-colors hover:border-[#A7C957] hover:text-[#176B45]"
            >
              Masuk
            </Link>
            <span className="border-b-2 border-[#176B45] pb-3 text-[#176B45]">
              Daftar
            </span>
          </div>

          <div className="mb-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#2E8B57]">
              Buat akun baru
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#20372A] sm:text-4xl">
              Bergabung dengan
              <span className="block text-[#176B45]">WargaLokal.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#718174] sm:text-base">
              Buat akun untuk mulai mengenali potensi dan mengembangkan usaha
              lokal Anda.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
            >
              {error}
            </div>
          )}

          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              handleRegister();
            }}
          >
            <FormField
              id="register-name"
              label="Nama Lengkap"
              icon={User}
              type="text"
              autoComplete="name"
              placeholder="Masukkan nama lengkap"
              value={form.name}
              onChange={(event) => handleChange("name", event.target.value)}
            />

            <FormField
              id="register-email"
              label="Alamat Email"
              icon={Mail}
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="nama@email.com"
              value={form.email}
              onChange={(event) => handleChange("email", event.target.value)}
            />

            <FormField
              id="register-phone"
              label="Nomor WhatsApp"
              icon={Phone}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="Contoh: 081234567890"
              value={form.phone}
              onChange={(event) => handleChange("phone", event.target.value)}
            />

            <div>
              <label
                htmlFor="register-password"
                className="mb-2 block text-sm font-semibold text-[#34483A]"
              >
                Kata Sandi
              </label>
              <div className="flex items-center rounded-xl border border-[#DCE8DD] bg-white px-4 transition-all duration-200 focus-within:border-[#2E8B57] focus-within:ring-4 focus-within:ring-[#176B45]/10">
                <Lock size={19} aria-hidden="true" className="shrink-0 text-[#789080]" />
                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={6}
                  required
                  value={form.password}
                  onChange={(event) =>
                    handleChange("password", event.target.value)
                  }
                  placeholder="Minimal 6 karakter"
                  className="min-w-0 w-full bg-transparent px-3.5 py-4 text-sm text-[#24352B] outline-none placeholder:text-[#9AA99D]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  className="rounded-lg p-1.5 text-[#789080] transition-colors hover:bg-[#EAF4EC] hover:text-[#176B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45]"
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
              <p className="mt-2 text-xs text-[#829187]">
                Gunakan minimal 6 karakter untuk kata sandi akun Anda.
              </p>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#DCE8DD] bg-white/70 p-4 text-sm leading-6 text-[#5F7063] transition-colors hover:border-[#A7C957]">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(event) => {
                  setAgreeTerms(event.target.checked);
                  setError("");
                }}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#176B45]"
              />
              <span>
                Saya menyetujui Syarat &amp; Ketentuan serta Kebijakan Privasi
                WargaLokal.
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#176B45] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#176B45]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#145A3A] hover:shadow-xl hover:shadow-[#176B45]/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#176B45]/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? "Sedang membuat akun..." : "Buat Akun"}
              {!loading && (
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              )}
            </button>

            <p className="pt-2 text-center text-sm text-[#829187]">
              Sudah memiliki akun?{" "}
              <Link
                to="/login"
                className="font-bold text-[#176B45] transition-colors hover:text-[#145A3A] hover:underline"
              >
                Masuk di sini
              </Link>
            </p>
          </form>

          <div className="mt-9 flex items-center justify-center gap-2 text-xs text-[#91A095]">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>Informasi akun Anda digunakan untuk akses WargaLokal.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
