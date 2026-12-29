import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  CircleUserRound,
  ClipboardCheck,
  LoaderCircle,
  Save,
  ShieldCheck,
  Sparkles,
  Store,
  UserRound,
  Users,
} from "lucide-react";

const GET_PROFILE_ENDPOINT =
  "https://wargalokal.lovestoblog.com/api-sisehat/get_profile.php";
const SAVE_PROFILE_ENDPOINT =
  "https://wargalokal.lovestoblog.com/api-sisehat/save_profile.php";

function safeParse(value) {
  try {
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function FormField({
  id,
  label,
  icon: Icon,
  value,
  onChange,
  placeholder,
  type = "text",
  min,
  hint,
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-[#34483A]"
      >
        {label}
      </label>
      <div className="flex items-center rounded-xl border border-[#DCE8DD] bg-white px-4 transition-all duration-200 focus-within:border-[#2E8B57] focus-within:ring-4 focus-within:ring-[#176B45]/10">
        <Icon
          size={18}
          aria-hidden="true"
          className="shrink-0 text-[#789080]"
        />
        <input
          id={id}
          name={id}
          type={type}
          min={min}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className="min-w-0 w-full bg-transparent px-3.5 py-3.5 text-sm text-[#24352B] outline-none placeholder:text-[#9AA99D]"
        />
      </div>
      {hint && <p className="mt-1.5 text-xs leading-5 text-[#829187]">{hint}</p>}
    </div>
  );
}

function SelectField({ id, label, icon: Icon, value, onChange, children }) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-[#34483A]"
      >
        {label}
      </label>
      <div className="flex items-center rounded-xl border border-[#DCE8DD] bg-white px-4 transition-all duration-200 focus-within:border-[#2E8B57] focus-within:ring-4 focus-within:ring-[#176B45]/10">
        <Icon
          size={18}
          aria-hidden="true"
          className="shrink-0 text-[#789080]"
        />
        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          required
          className="min-w-0 w-full cursor-pointer bg-transparent px-3.5 py-3.5 text-sm text-[#24352B] outline-none"
        >
          {children}
        </select>
      </div>
    </div>
  );
}

export default function EditProfil() {
  const navigate = useNavigate();

  const savedData = safeParse(localStorage.getItem("profileData"));
  const user = safeParse(localStorage.getItem("user"));

  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    nama: savedData?.nama || user?.username || user?.name || "",
    namaUsaha: savedData?.namaUsaha || savedData?.nama_usaha || "",
    jenisUsaha: savedData?.jenisUsaha || savedData?.jenis_usaha || "",
    kategori: savedData?.kategori || "",
    lamaUsaha: savedData?.lamaUsaha || savedData?.lama_usaha || "",
    usia: savedData?.usia || savedData?.usia_pemilik || "",
    gender: savedData?.gender || savedData?.jenis_kelamin || "Perempuan",
    role: savedData?.role || savedData?.posisi || "",
  });

  useEffect(() => {
    let isActive = true;

    const fetchProfileFromBackend = async () => {
      const currentUser = safeParse(localStorage.getItem("user"));
      if (!currentUser?.id_user) return;

      setIsLoadingProfile(true);
      setErrorMessage("");

      try {
        const response = await fetch(
          `${GET_PROFILE_ENDPOINT}?id_user=${encodeURIComponent(currentUser.id_user)}`,
          { headers: { Accept: "application/json" } }
        );

        const responseText = await response.text();
        let result;
        try {
          result = JSON.parse(responseText);
        } catch {
          throw new Error("Respons server bukan JSON yang valid saat mengambil profil.");
        }

        // Akun baru mungkin belum memiliki baris profil. Form tetap bisa diisi.
        if (result?.status === "error") {
          console.info("Profil belum tersedia; formulir siap diisi.");
          return;
        }

        if (!response.ok) {
          throw new Error(result?.message || `Server merespons HTTP ${response.status}.`);
        }

        const profile = result?.data || result?.profileData || result?.profile;
        if (!profile || !isActive) return;

        const mappedProfile = {
          nama:
            profile.nama ||
            profile.name ||
            currentUser.username ||
            currentUser.name ||
            savedData?.nama ||
            "",
          namaUsaha:
            profile.namaUsaha || profile.nama_usaha || savedData?.namaUsaha || "",
          jenisUsaha:
            profile.jenisUsaha || profile.jenis_usaha || savedData?.jenisUsaha || "",
          kategori: profile.kategori || savedData?.kategori || "",
          lamaUsaha:
            profile.lamaUsaha || profile.lama_usaha || savedData?.lamaUsaha || "",
          usia:
            profile.usia || profile.usia_pemilik || savedData?.usia || "",
          gender:
            profile.gender || profile.jenis_kelamin || savedData?.gender || "Perempuan",
          role: profile.role || profile.posisi || savedData?.role || "",
        };

        setFormData(mappedProfile);
        localStorage.setItem("profileData", JSON.stringify(mappedProfile));

        const complete = Boolean(
          mappedProfile.namaUsaha &&
            mappedProfile.jenisUsaha &&
            mappedProfile.kategori &&
            mappedProfile.lamaUsaha &&
            mappedProfile.usia &&
            mappedProfile.role
        );
        localStorage.setItem("profileComplete", complete ? "true" : "false");
      } catch (error) {
        console.error("Gagal mengambil profil WargaLokal:", error);
        if (isActive) {
          setErrorMessage(error.message || "Profil gagal dimuat dari server.");
        }
      } finally {
        if (isActive) setIsLoadingProfile(false);
      }
    };

    fetchProfileFromBackend();
    return () => {
      isActive = false;
    };
    // Profil dimuat sekali ketika halaman dibuka.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrorMessage("");
  };

  const handleRole = (role) => {
    setFormData((previous) => ({ ...previous, role }));
    setErrorMessage("");
  };

  const isFormComplete = Boolean(
    formData.nama.trim() &&
      formData.namaUsaha.trim() &&
      formData.jenisUsaha.trim() &&
      formData.kategori &&
      formData.lamaUsaha &&
      formData.usia &&
      formData.role
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSaving) return;

    const requiredFields = [
      [formData.nama.trim(), "Nama pengguna wajib diisi."],
      [formData.namaUsaha.trim(), "Nama usaha wajib diisi."],
      [formData.jenisUsaha.trim(), "Jenis usaha wajib diisi."],
      [formData.kategori, "Kategori usaha wajib dipilih."],
      [formData.lamaUsaha, "Lama usaha wajib diisi."],
      [formData.usia, "Usia wajib diisi."],
      [formData.role, "Pilih posisi dalam usaha terlebih dahulu."],
    ];
    const missingField = requiredFields.find(([value]) => !value);

    if (missingField) {
      setErrorMessage(missingField[1]);
      return;
    }

    const currentUser = safeParse(localStorage.getItem("user"));
    if (!currentUser?.id_user) {
      setErrorMessage(
        "ID pengguna tidak tersedia. Silakan keluar dan masuk kembali menggunakan akun WargaLokal."
      );
      return;
    }

    const parsedDuration = Number.parseInt(formData.lamaUsaha, 10);
    const parsedAge = Number.parseInt(formData.usia, 10);
    if (!Number.isFinite(parsedDuration) || parsedDuration < 0) {
      setErrorMessage("Lama usaha harus berupa angka 0 atau lebih.");
      return;
    }
    if (!Number.isFinite(parsedAge) || parsedAge < 1) {
      setErrorMessage("Usia harus berupa angka yang valid.");
      return;
    }

    setIsSaving(true);
    setErrorMessage("");

    try {
      const response = await fetch(SAVE_PROFILE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          id_user: currentUser.id_user,
          nama: formData.nama.trim(),
          nama_usaha: formData.namaUsaha.trim(),
          kategori: formData.kategori,
          jenis_usaha: formData.jenisUsaha.trim(),
          lama_usaha: parsedDuration,
          usia_pemilik: parsedAge,
          posisi: formData.role,
          jenis_kelamin: formData.gender,
        }),
      });

      const responseText = await response.text();
      let result;
      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error("Respons server bukan JSON yang valid. Periksa save_profile.php.");
      }

      if (!response.ok || result?.status !== "success" || result?.success === false) {
        throw new Error(
          result?.message || `Profil gagal disimpan (HTTP ${response.status}).`
        );
      }

      const profileToSave = {
        ...formData,
        nama: formData.nama.trim(),
        namaUsaha: formData.namaUsaha.trim(),
        jenisUsaha: formData.jenisUsaha.trim(),
        lamaUsaha: String(parsedDuration),
        usia: String(parsedAge),
      };

      localStorage.setItem("profileData", JSON.stringify(profileToSave));
      localStorage.setItem("profileComplete", isFormComplete ? "true" : "false");

      window.alert(result.message || "Profil WargaLokal berhasil disimpan.");
      navigate("/beranda");
    } catch (error) {
      console.error("Gagal menyimpan profil WargaLokal:", error);
      setErrorMessage(error.message || "Terjadi kesalahan saat menyimpan profil.");
    } finally {
      setIsSaving(false);
    }
  };

  const selectClassName =
    "min-w-0 w-full cursor-pointer bg-transparent px-3.5 py-3.5 text-sm text-[#24352B] outline-none";

  return (
    <div className="min-h-screen bg-[#F4F8F3] text-[#24352B] lg:grid lg:grid-cols-[0.82fr_1.18fr]">
      {/* PANEL BRAND WARGALOKAL */}
      <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#176B45] via-[#2E8B57] to-[#145A3A] px-7 py-8 text-white sm:px-10 lg:sticky lg:top-0 lg:h-screen lg:px-12 lg:py-12 xl:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border-[44px] border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 -left-28 h-96 w-96 rounded-full bg-[#A7C957]/15 blur-2xl"
        />
        <div className="relative z-10">
          <button
            type="button"
            onClick={() => navigate("/beranda")}
            className="inline-flex items-center gap-3 text-left"
            aria-label="Kembali ke Beranda WargaLokal"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <Store size={24} aria-hidden="true" />
            </span>
            <span className="text-2xl font-extrabold tracking-tight">
              Warga<span className="text-[#C7E59A]">Lokal</span>.
            </span>
          </button>
          <p className="mt-3 text-sm font-medium tracking-wide text-white/75">
            Dukung Lokal, Tumbuh Bersama.
          </p>
        </div>

        <div className="relative z-10 my-12 max-w-xl lg:my-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-[0.12em] text-white backdrop-blur-sm">
            <Sparkles size={14} aria-hidden="true" />
            PROFIL PENGEMBANGAN UMKM
          </span>
          <h1 className="mt-7 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl xl:text-5xl">
            Kenali Usaha Anda.
            <br />
            <span className="text-[#C7E59A]">Kembangkan Potensinya.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/85">
            Lengkapi informasi usaha agar WargaLokal dapat membantu Anda memahami
            kondisi bisnis dan menentukan langkah pengembangan yang lebih terarah.
          </p>
          <div className="mt-9 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                <Building2 size={18} aria-hidden="true" />
              </div>
              <p className="text-sm font-bold">Informasi Usaha</p>
              <p className="mt-1 text-xs leading-5 text-white/70">
                Catat identitas dan bidang usaha Anda.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                <ClipboardCheck size={18} aria-hidden="true" />
              </div>
              <p className="text-sm font-bold">Asesmen Terarah</p>
              <p className="mt-1 text-xs leading-5 text-white/70">
                Siapkan profil untuk proses penilaian.
              </p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs leading-5 text-white/65">
          © 2026 WargaLokal. Dukung UMKM Lokal, Tumbuh Bersama.
        </p>
      </aside>

      {/* FORM PROFIL */}
      <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-12 xl:px-16">
        <div className="mx-auto max-w-3xl">
          <button
            type="button"
            onClick={() => navigate("/beranda")}
            className="mb-8 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#617466] transition-colors hover:text-[#176B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45]"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Kembali ke Beranda
          </button>

          <header className="mb-8">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2E8B57]">
              <span className="h-2 w-2 rounded-full bg-[#A7C957]" />
              WargaLokal / Profil UMKM
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#20372A] sm:text-4xl">
              Lengkapi Profil Usaha.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#718174] sm:text-base">
              Isi informasi usaha Anda untuk melanjutkan penilaian dan mendapatkan
              rekomendasi pengembangan yang lebih relevan.
            </p>
          </header>

          <section className="overflow-hidden rounded-[24px] border border-[#DCE8DD] bg-white shadow-[0_16px_45px_-34px_rgba(23,107,69,0.28)]">
            <div className="flex flex-col justify-between gap-3 border-b border-[#E7EFE8] bg-[#F8FBF7] px-5 py-5 sm:flex-row sm:items-center sm:px-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF4EC] text-[#176B45]">
                  <Building2 size={21} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[#24352B]">Informasi UMKM</h3>
                  <p className="mt-0.5 text-xs text-[#829187]">Lengkapi data dasar usaha Anda.</p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#DCE8DD] bg-white px-3 py-1.5 text-xs font-semibold text-[#617466]">
                <ShieldCheck size={14} aria-hidden="true" className="text-[#2E8B57]" />
                Data akun
              </span>
            </div>

            <form onSubmit={handleSubmit} className="p-5 sm:p-8">
              {isLoadingProfile && (
                <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#DCE8DD] bg-[#F4F8F3] px-4 py-3 text-sm text-[#456B53]">
                  <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
                  Memuat profil dari server...
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                >
                  <span className="mt-0.5 font-bold">!</span>
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="mb-6">
                <h4 className="text-sm font-bold text-[#24352B]">Data Pemilik</h4>
                <p className="mt-1 text-xs leading-5 text-[#829187]">
                  Informasi dasar orang yang mengelola usaha.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                <FormField
                  id="nama"
                  label="Nama Pengguna"
                  icon={UserRound}
                  value={formData.nama}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                  autoComplete="name"
                />
                <FormField
                  id="usia"
                  label="Usia Pemilik (tahun)"
                  icon={CalendarDays}
                  type="number"
                  min="1"
                  value={formData.usia}
                  onChange={handleChange}
                  placeholder="Contoh: 25"
                  hint="Masukkan usia dalam angka."
                />
                <SelectField
                  id="gender"
                  label="Jenis Kelamin"
                  icon={CircleUserRound}
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="Perempuan">Perempuan</option>
                  <option value="Laki-laki">Laki-laki</option>
                </SelectField>
              </div>

              <div className="mb-6 mt-9 border-t border-[#E7EFE8] pt-7">
                <h4 className="text-sm font-bold text-[#24352B]">Informasi Usaha</h4>
                <p className="mt-1 text-xs leading-5 text-[#829187]">
                  Ceritakan identitas dan karakteristik UMKM Anda.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                <FormField
                  id="namaUsaha"
                  label="Nama Usaha"
                  icon={Store}
                  value={formData.namaUsaha}
                  onChange={handleChange}
                  placeholder="Contoh: Kedai Lokal"
                />
                <FormField
                  id="jenisUsaha"
                  label="Jenis Usaha"
                  icon={BriefcaseBusiness}
                  value={formData.jenisUsaha}
                  onChange={handleChange}
                  placeholder="Contoh: Kedai kopi"
                />
                <SelectField
                  id="kategori"
                  label="Kategori Usaha"
                  icon={ClipboardCheck}
                  value={formData.kategori}
                  onChange={handleChange}
                >
                  <option value="">Pilih kategori usaha</option>
                  {[
                    "Kuliner",
                    "Fashion",
                    "Retail",
                    "Jasa",
                    "Kerajinan",
                    "Teknologi",
                    "Lainnya",
                  ].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </SelectField>
                <FormField
                  id="lamaUsaha"
                  label="Lama Usaha (tahun)"
                  icon={CalendarDays}
                  type="number"
                  min="0"
                  value={formData.lamaUsaha}
                  onChange={handleChange}
                  placeholder="Contoh: 2"
                  hint="Usaha yang baru dimulai dapat diisi 0."
                />
              </div>

              <div className="mt-9 border-t border-[#E7EFE8] pt-7">
                <div className="mb-4">
                  <h4 className="text-sm font-bold text-[#24352B]">Posisi dalam Usaha</h4>
                  <p className="mt-1 text-xs leading-5 text-[#829187]">
                    Pilih peran Anda saat ini dalam kegiatan usaha.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {["Pemilik", "Karyawan"].map((role) => {
                    const selected = formData.role === role;
                    const RoleIcon = role === "Pemilik" ? Store : Users;
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => handleRole(role)}
                        aria-pressed={selected}
                        className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#176B45]/15 ${
                          selected
                            ? "border-[#176B45] bg-[#EAF4EC] shadow-sm"
                            : "border-[#DCE8DD] bg-white hover:border-[#A7C957] hover:bg-[#F8FBF7]"
                        }`}
                      >
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                            selected
                              ? "bg-[#176B45] text-white"
                              : "bg-[#F1F6F0] text-[#66816D]"
                          }`}
                        >
                          <RoleIcon size={20} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-[#24352B]">{role}</span>
                          <span className="mt-0.5 block text-xs text-[#829187]">
                            {role === "Pemilik"
                              ? "Saya memiliki atau mengelola usaha."
                              : "Saya bekerja dalam usaha ini."}
                          </span>
                        </span>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#176B45] bg-[#176B45] text-white"
                              : "border-[#C8D5CA] bg-white"
                          }`}
                        >
                          {selected && <CheckCircle2 size={15} aria-hidden="true" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-[#DCE8DD] bg-[#F8FBF7] p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#2E8B57]" aria-hidden="true" />
                  <p className="text-xs leading-6 text-[#617466]">
                    Informasi profil digunakan untuk membantu proses asesmen dan
                    memberikan rekomendasi pengembangan usaha yang lebih sesuai.
                    Data dinyatakan tersimpan setelah server mengonfirmasi keberhasilan.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[#E7EFE8] pt-6 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => navigate("/beranda")}
                  disabled={isSaving}
                  className="rounded-xl border border-[#DCE8DD] bg-white px-6 py-3.5 text-sm font-semibold text-[#526557] transition hover:border-[#A7C957] hover:bg-[#F8FBF7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSaving || isLoadingProfile}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176B45] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#176B45]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#145A3A] hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#176B45]/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {isSaving ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
                      Menyimpan profil...
                    </>
                  ) : (
                    <>
                      <Save size={17} aria-hidden="true" />
                      Simpan Profil
                      <ArrowRight size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>

          <p className="mt-6 text-center text-xs text-[#91A095]">
            © 2026 WargaLokal · Dukung Lokal, Tumbuh Bersama.
          </p>
        </div>
      </main>
    </div>
  );
}
