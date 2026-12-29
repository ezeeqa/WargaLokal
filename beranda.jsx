import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Compass,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  X,
  Zap,
} from "lucide-react";
import NavbarDashboard from "../components/NavbarDashboard";

const faktor = [
  { kode: "INS", nama: "Innovation Strategy", keterangan: "Strategi dan inovasi" },
  { kode: "OV", nama: "Organizational Vision", keterangan: "Arah dan visi organisasi" },
  { kode: "LDI", nama: "Leadership & Development", keterangan: "Kepemimpinan dan pengembangan" },
  { kode: "WEQ", nama: "Work Environment Quality", keterangan: "Kualitas lingkungan kerja" },
  { kode: "OPS", nama: "Operational Performance", keterangan: "Kinerja operasional" },
  { kode: "ECT", nama: "External Collaboration & Technology", keterangan: "Kolaborasi dan teknologi" },
];

const rekomendasi = [
  { nomor: "01", judul: "Strategi Usaha", deskripsi: "Tentukan prioritas dan susun langkah pertumbuhan yang lebih terarah.", icon: Target },
  { nomor: "02", judul: "Pengelolaan Tim", deskripsi: "Bangun komunikasi, kolaborasi, dan pembagian peran yang efektif.", icon: Users },
  { nomor: "03", judul: "Efisiensi Operasional", deskripsi: "Temukan peluang perbaikan proses untuk mendukung produktivitas.", icon: Zap },
  { nomor: "04", judul: "Inovasi & Teknologi", deskripsi: "Manfaatkan ide baru dan teknologi untuk membuka peluang usaha.", icon: Lightbulb },
];

function readJSON(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function getScore(hasil) {
  for (const value of [hasil?.average, hasil?.avg, hasil?.score]) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
  }
  return null;
}

export default function Beranda() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const user = readJSON("user");
  const profile = readJSON("profileData");
  const nama = user?.username || user?.name || profile?.nama || "Pengguna";
  const profileComplete = localStorage.getItem("profileComplete") === "true";
  const hasil = readJSON("hasilAnalisis");
  const skor = getScore(hasil);
  const hasilFaktor = Array.isArray(hasil?.factors) ? hasil.factors : [];

  const handleStart = () => {
    if (profileComplete) navigate("/asesmen");
    else setShowModal(true);
  };

  const statistik = [
    { label: "Faktor Organisasi", value: "06", detail: "Dimensi penilaian", icon: Compass },
    { label: "Area Rekomendasi", value: "04", detail: "Fokus pengembangan", icon: Lightbulb },
    { label: "Status Asesmen", value: hasil ? "Tersedia" : "Belum ada", detail: hasil ? "Hasil tersimpan" : "Belum melakukan penilaian", icon: ClipboardList },
    { label: "Skor Asesmen", value: skor === null ? "—" : `${Math.round(skor)}%`, detail: skor === null ? "Menunggu hasil" : "Dari hasil tersimpan", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-[#F4F8F3] text-[#20372A]">
      <NavbarDashboard />

      <main className="mx-auto max-w-7xl px-5 pb-10 pt-10 sm:px-8 lg:px-12">
        <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#176B45]">
              <span className="h-2 w-2 rounded-full bg-[#2E8B57]" />
              WargaLokal / Dashboard
            </div>
            <h1 className="text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">
              Halo, <span className="text-[#176B45]">{nama}!</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#647568] sm:text-base">
              Selamat datang kembali. Kenali kondisi usaha dan temukan peluang untuk terus berkembang.
            </p>
          </div>
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-2xl bg-[#176B45] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#176B45]/15 transition hover:-translate-y-0.5 hover:bg-[#145A3A] hover:shadow-md sm:self-auto"
          >
            Mulai Asesmen <ArrowUpRight size={17} />
          </button>
        </header>

        <section className="relative isolate overflow-hidden rounded-[28px] border border-[#2E8B57]/20 bg-[#176B45] shadow-[0_18px_50px_-28px_rgba(23,107,69,0.42)]">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#176B45] via-[#2E8B57] to-[#145A3A]" />
          <div className="pointer-events-none absolute -right-32 -top-40 h-[430px] w-[430px] rounded-full border-[75px] border-white/15" />
          <div className="pointer-events-none absolute -bottom-44 right-16 h-80 w-80 rounded-full border-[65px] border-[#A7C957]/15" />

          <div className="relative grid items-center gap-8 px-7 py-10 sm:px-11 sm:py-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 lg:px-14 lg:py-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.13em] text-white backdrop-blur-sm">
                <Sparkles size={14} /> Platform Analisis UMKM
              </span>
              <h2 className="mt-6 max-w-2xl text-3xl font-extrabold leading-[1.13] tracking-[-0.045em] sm:text-4xl lg:text-[44px]">
                Pahami usaha hari ini.
                <span className="mt-1 block text-[#C7E59A]">Tumbuh lebih baik esok.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
                Evaluasi enam faktor penting dalam organisasi, pahami kekuatan usaha, dan temukan rekomendasi yang relevan untuk langkah berikutnya.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleStart}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#176B45] shadow-sm transition hover:bg-[#EAF4EC]"
                >
                  Mulai Penilaian <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/rekomendasi")}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Lihat Rekomendasi <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            <div className="hidden lg:flex lg:justify-end">
              <div className="relative w-full max-w-[300px] rounded-[24px] border border-white/70 bg-white/95 p-6 text-[#20372A] shadow-[0_18px_50px_-25px_rgba(10,53,31,0.28)] backdrop-blur-sm">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF4EC] text-[#176B45]"><BarChart3 size={23} /></div>
                  <span className="rounded-full bg-[#EAF4EC] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#176B45]">Overview</span>
                </div>
                <p className="text-xs font-medium text-[#647568]">Kesehatan Organisasi</p>
                <p className="mt-2 text-3xl font-extrabold tracking-tight">{skor === null ? "Siap dinilai" : `${Math.round(skor)}%`}</p>
                <div className="mt-5 space-y-3">
                  {[72, 53, 86].map((width, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-[#A7C957]" />
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EAF4EC]">
                        <div className="h-full rounded-full bg-[#2E8B57]" style={{ width: `${width}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-[11px] leading-5 text-[#829187]">Ilustrasi dimensi analisis WargaLokal</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Ringkasan dashboard">
          {statistik.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-[20px] border border-[#DCE8DD] bg-white p-5 shadow-[0_8px_28px_-22px_rgba(23,107,69,0.22)] transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-semibold text-[#647568]">{item.label}</p>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#176B45]"><Icon size={18} /></span>
                </div>
                <p className="mt-3 text-[28px] font-extrabold tracking-tight">{item.value}</p>
                <p className="mt-1 text-xs text-[#829187]">{item.detail}</p>
              </div>
            );
          })}
        </section>

        <section className="mt-12">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2E8B57]">Area Evaluasi</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Enam Faktor Kesehatan Organisasi</h2>
              <p className="mt-2 text-sm leading-6 text-[#647568]">Kenali aspek yang menjadi dasar penilaian kondisi usaha.</p>
            </div>
            <button type="button" onClick={() => navigate("/hasil")} className="inline-flex items-center gap-1 self-start text-sm font-semibold text-[#176B45] transition hover:text-[#145A3A]">
              Lihat Hasil <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {faktor.map((item, index) => {
              const saved = hasilFaktor.find((f) => f?.kode === item.kode || f?.code === item.kode || f?.name === item.nama);
              const nilai = typeof saved?.score === "number" && Number.isFinite(saved.score) ? Math.max(0, Math.min(100, saved.score)) : null;
              return (
                <div key={item.kode} className="rounded-[20px] border border-[#DCE8DD] bg-white p-5 transition hover:border-[#A7C957] hover:shadow-[0_10px_28px_-20px_rgba(23,107,69,0.22)]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EAF4EC] text-sm font-extrabold text-[#176B45]">{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <p className="text-sm font-bold">{item.nama}</p>
                        <p className="mt-1 text-xs text-[#829187]">{item.kode} · {item.keterangan}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between text-xs">
                    <span className="font-medium text-[#829187]">Progres penilaian</span>
                    <span className="font-semibold text-[#176B45]">{nilai === null ? "Belum dinilai" : `${Math.round(nilai)}%`}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EAF4EC]">
                    <div className="h-full rounded-full bg-[#2E8B57] transition-all" style={{ width: `${nilai ?? 0}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2E8B57]">Langkah Berikutnya</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Rekomendasi Pengembangan</h2>
              <p className="mt-2 text-sm leading-6 text-[#647568]">Ide pengembangan umum yang bisa menjadi titik awal untuk usaha Anda.</p>
            </div>
            <button type="button" onClick={() => navigate("/rekomendasi")} className="inline-flex items-center gap-1 self-start text-sm font-semibold text-[#176B45] transition hover:text-[#145A3A]">
              Semua Rekomendasi <ArrowRight size={16} />
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rekomendasi.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.nomor} className="group flex flex-col rounded-[20px] border border-[#DCE8DD] bg-white p-6 transition hover:-translate-y-1 hover:border-[#A7C957] hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF4EC] text-[#176B45]"><Icon size={21} /></span>
                    <span className="text-xs font-bold tracking-wider text-[#A0AEA3]">{item.nomor}</span>
                  </div>
                  <h3 className="mt-6 text-base font-bold">{item.judul}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[#647568]">{item.deskripsi}</p>
                  <button type="button" onClick={() => navigate("/rekomendasi")} className="mt-5 inline-flex items-center gap-1 self-start text-xs font-bold text-[#176B45] transition group-hover:gap-2">
                    Pelajari lebih lanjut <ChevronRight size={15} />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-12 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[24px] border border-[#DCE8DD] bg-[#EAF4EC] px-7 py-8 sm:px-9 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#176B45] sm:flex"><ShieldCheck size={24} /></div>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">Siap membawa usaha ke tahap berikutnya?</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#5F7063]">Mulai asesmen untuk memahami kondisi organisasi dan merencanakan pengembangan dengan lebih percaya diri.</p>
            </div>
          </div>
          <button type="button" onClick={handleStart} className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#176B45] shadow-sm transition hover:bg-[#EAF4EC]">
            Mulai Sekarang <ArrowRight size={16} />
          </button>
        </section>

        <footer className="mt-12 border-t border-[#DCE8DD] py-6 text-center text-xs text-[#829187]">
          © 2026 WargaLokal · Platform Analitik Kesehatan Organisasi UMKM
        </footer>
      </main>

      {showModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#12251A]/60 px-4" role="dialog" aria-modal="true" aria-labelledby="profile-modal-title">
          <div className="relative w-full max-w-md rounded-[24px] bg-white p-8 shadow-2xl">
            <button type="button" aria-label="Tutup" onClick={() => setShowModal(false)} className="absolute right-5 top-5 rounded-lg p-1.5 text-[#829187] hover:bg-[#F4F8F3]"><X size={20} /></button>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4EC] text-[#176B45]"><CheckCircle2 size={24} /></div>
            <h2 id="profile-modal-title" className="text-xl font-extrabold tracking-tight">Lengkapi profil usaha dahulu</h2>
            <p className="mt-3 text-sm leading-7 text-[#647568]">Sebelum memulai asesmen, lengkapi informasi profil UMKM agar proses penilaian dapat dilanjutkan.</p>
            <button type="button" onClick={() => navigate("/profil")} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#176B45] py-3.5 text-sm font-semibold text-white transition hover:bg-[#145A3A]">Lengkapi Profil <ArrowRight size={16} /></button>
            <button type="button" onClick={() => setShowModal(false)} className="mt-3 w-full rounded-xl py-3 text-sm font-medium text-[#647568] hover:bg-[#F4F8F3]">Nanti Saja</button>
          </div>
        </div>
      )}
    </div>
  );
}
