
import { useEffect, useState } from "react";
import NavbarDashboard from "../components/NavbarDashboard";

const rekomendasiData = [
  {
    id: "keuangan",
    icon: "💰",
    judul: "Pengelolaan Keuangan",
    kategori: "Keuangan",
    deskripsi: "Bangun kondisi keuangan usaha yang lebih sehat.",
    tips: [
      "Pisahkan rekening pribadi dan rekening usaha.",
      "Catat pemasukan dan pengeluaran setiap hari.",
      "Buat anggaran operasional bulanan.",
      "Evaluasi keuntungan dan biaya secara rutin.",
    ],
  },
  {
    id: "pemasaran",
    icon: "📣",
    judul: "Strategi Pemasaran",
    kategori: "Pemasaran",
    deskripsi: "Perluas jangkauan pasar dan tingkatkan penjualan.",
    tips: [
      "Gunakan media sosial untuk promosi produk.",
      "Buat konten pemasaran secara konsisten.",
      "Kenali kebutuhan dan kebiasaan pelanggan.",
      "Evaluasi efektivitas strategi promosi.",
    ],
  },
  {
    id: "operasional",
    icon: "⚙️",
    judul: "Efisiensi Operasional",
    kategori: "Operasional",
    deskripsi: "Optimalkan proses kerja agar lebih produktif.",
    tips: [
      "Susun standar operasional usaha.",
      "Pantau persediaan dan kebutuhan bahan baku.",
      "Evaluasi proses kerja secara berkala.",
      "Gunakan teknologi untuk pekerjaan berulang.",
    ],
  },
  {
    id: "sdm",
    icon: "👥",
    judul: "Pengembangan SDM",
    kategori: "SDM",
    deskripsi: "Bangun tim kerja yang terampil dan solid.",
    tips: [
      "Berikan pelatihan sesuai kebutuhan karyawan.",
      "Bangun komunikasi yang terbuka.",
      "Tentukan tugas dan tanggung jawab dengan jelas.",
      "Berikan evaluasi dan apresiasi secara rutin.",
    ],
  },
];

// ID harus berasal dari sesi login yang benar, bukan ID tetap.
function ambilIdUser() {
  for (const key of ["user", "userData", "authUser", "currentUser"]) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      const id = Number(value?.id_user ?? value?.id);
      if (Number.isInteger(id) && id > 0) return id;
    } catch { /* abaikan data yang bukan JSON */ }
  }
  const id = Number(localStorage.getItem("id_user"));
  return Number.isInteger(id) && id > 0 ? id : null;
}

const getStatusColor = (score) => {
  if (score >= 80) return "bg-green-100 text-green-700";
  if (score >= 65) return "bg-[#EAF4EC] text-[#2E8B57]";
  if (score >= 50) return "bg-[#EAF4EC] text-[#176B45]";
  return "bg-red-100 text-red-700";
};

export default function Rekomendasi() {
  const [hasilApi, setHasilApi] = useState(null);
  const [memuatApi, setMemuatApi] = useState(true);
  const [errorApi, setErrorApi] = useState("");

  useEffect(() => {
    const idUser = ambilIdUser();
    if (!idUser) {
      setErrorApi("ID pengguna belum ditemukan pada sesi login. Perlu disesuaikan dengan penyimpanan login website.");
      setMemuatApi(false);
      return;
    }

    const controller = new AbortController();
    fetch(`https://wargalokal.lovestoblog.com/sisehat/api-sisehat/rekomendasi_otomatis.php?id_user=${idUser}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok || json.status !== "success") {
          throw new Error(json.message || "Gagal mengambil rekomendasi.");
        }
        return json;
      })
      .then(setHasilApi)
      .catch((error) => {
        if (error.name !== "AbortError") setErrorApi(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setMemuatApi(false);
      });
    return () => controller.abort();
  }, []);

  const [filter, setFilter] = useState("Semua");
  const [expanded, setExpanded] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [judulRencana, setJudulRencana] = useState("");
  const [deskripsiRencana, setDeskripsiRencana] = useState("");
  const [tanggalTarget, setTanggalTarget] = useState("");
  const [rencana, setRencana] = useState(() => {
    try {
      const data = JSON.parse(
        localStorage.getItem("sisehat_rencana") || "[]"
      );
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });

  const filteredData =
    filter === "Semua"
      ? rekomendasiData
      : rekomendasiData.filter(
          (item) => item.kategori === filter
        );

  const simpanRencana = (e) => {
    e.preventDefault();

    if (!judulRencana.trim() || !deskripsiRencana.trim()) {
      return;
    }

    const dataBaru = {
      id: Date.now(),
      judul: judulRencana.trim(),
      deskripsi: deskripsiRencana.trim(),
      tanggal: tanggalTarget,
      selesai: false,
    };

    const updated = [dataBaru, ...rencana];
    setRencana(updated);

    localStorage.setItem(
      "sisehat_rencana",
      JSON.stringify(updated)
    );

    setJudulRencana("");
    setDeskripsiRencana("");
    setTanggalTarget("");
    setShowForm(false);
  };

  const toggleSelesai = (id) => {
    const updated = rencana.map((item) =>
      item.id === id
        ? { ...item, selesai: !item.selesai }
        : item
    );

    setRencana(updated);
    localStorage.setItem(
      "sisehat_rencana",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F8F3] text-[#20372A]">
      <NavbarDashboard />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#176B45] via-[#2E8B57] to-[#A7C957] p-6 text-white shadow-sm sm:p-10">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-3 text-sm font-medium text-[#3F5948]">
              ✨ WargaLokal GROWTH CENTER
            </p>

            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
              Rekomendasi untuk
              <br />
              Bisnis Anda
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[#3F5948] sm:text-base">
              Temukan strategi pengembangan usaha dan
              susun langkah perbaikan untuk membantu
              bisnis Anda terus berkembang.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setShowForm(true)}
                className="rounded-xl bg-[#176B45] px-5 py-3 font-semibold text-white transition hover:bg-[#145A3A]"
              >
                + Buat Rencana Perbaikan
              </button>

              <button
                onClick={() =>
                  document
                    .getElementById("daftar-rekomendasi")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-xl border border-stone-900/30 px-5 py-3 font-medium text-[#20372A] transition hover:bg-white/30"
              >
                Lihat Rekomendasi ↓
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/20" />
          <div className="pointer-events-none absolute bottom-0 right-20 h-32 w-32 rounded-full bg-white/20" />
        </section>

        {/* RINGKASAN */}
        <section className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              label: "Kategori Rekomendasi",
              value: "4",
              icon: "💡",
            },
            {
              label: "Rencana Dibuat",
              value: rencana.length,
              icon: "📋",
            },
            {
              label: "Rencana Selesai",
              value: rencana.filter((r) => r.selesai).length,
              icon: "✅",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#DCE8DD] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#748477]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-[#20372A]">
                    {item.value}
                  </p>
                </div>
                <span className="text-3xl">{item.icon}</span>
              </div>
            </div>
          ))}
        </section>

        {/* REKOMENDASI UMUM */}
        <section id="daftar-rekomendasi" className="mt-12">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-[#20372A]">
              Jelajahi Rekomendasi
            </h2>
            <p className="mt-2 text-[#748477]">
              Pilih kategori yang sesuai dengan kebutuhan usaha.
            </p>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {[
              "Semua",
              "Keuangan",
              "Pemasaran",
              "Operasional",
              "SDM",
            ].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  filter === item
                    ? "bg-[#176B45] text-white"
                    : "border border-[#DCE8DD] bg-white text-[#3F5948] hover:bg-[#F1F7EF]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredData.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#DCE8DD] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1F7EF] text-3xl">
                    {item.icon}
                  </div>

                  <span className="rounded-full bg-[#F1F7EF] px-3 py-1 text-xs font-medium text-[#176B45]">
                    {item.kategori}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#20372A]">
                  {item.judul}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#748477]">
                  {item.deskripsi}
                </p>

                {expanded === item.id && (
                  <ul className="mt-5 space-y-3 border-t pt-4">
                    {item.tips.map((tip, index) => (
                      <li
                        key={index}
                        className="flex gap-3 text-sm text-[#647568]"
                      >
                        <span className="text-[#2E8B57]">✓</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <button
                  onClick={() =>
                    setExpanded(
                      expanded === item.id ? null : item.id
                    )
                  }
                  className="mt-5 font-semibold text-[#176B45] hover:text-white"
                >
                  {expanded === item.id
                    ? "Tutup Detail ↑"
                    : "Lihat Detail →"}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* REKOMENDASI OTOMATIS DARI BACKEND PHP */}
        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#20372A]">
              Hasil Rekomendasi Asesmen
            </h2>
            <p className="mt-2 text-[#748477]">
              Rekomendasi otomatis berdasarkan hasil asesmen terbaru dari database.
              {hasilApi?.data_asesmen && (
                <span className="block mt-1 font-medium text-[#176B45]">
                  Skor keseluruhan: {hasilApi.data_asesmen.total_score}/100
                </span>
              )}
            </p>
          </div>

          {memuatApi && (
            <div className="rounded-2xl border bg-white p-6 text-[#647568]">
              Memuat rekomendasi dari backend...
            </div>
          )}

          {!memuatApi && errorApi && (
            <div className="rounded-2xl border border-[#CFE2D1] bg-[#F1F7EF] p-6 text-[#176B45]">
              Rekomendasi otomatis belum dapat ditampilkan: {errorApi}
            </div>
          )}

          {!memuatApi && hasilApi && (
            <>
              <p className="mb-5 text-sm text-[#647568]">
                Prioritas tinggi: {hasilApi.ringkasan?.prioritas_tinggi ?? 0} ·
                Sedang: {hasilApi.ringkasan?.prioritas_sedang ?? 0} ·
                Rendah: {hasilApi.ringkasan?.prioritas_rendah ?? 0}
              </p>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {(hasilApi.rekomendasi || []).map((item) => (
                  <div
                    key={item.kode_faktor}
                    className="rounded-2xl border border-[#DCE8DD] bg-white p-6 shadow-sm"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-[#20372A]">{item.nama_faktor}</h3>
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(Number(item.skor))}`}>
                        {item.kondisi}
                      </span>
                    </div>
                    <p className="mb-2 text-sm text-[#748477]">
                      Skor: {item.skor}/100
                    </p>
                    <p className="mb-4 text-sm font-semibold text-[#176B45]">
                      Prioritas: {item.prioritas}
                    </p>
                    <p className="text-sm leading-relaxed text-[#647568]">
                      ✓ {item.rekomendasi}
                    </p>
                  </div>
                ))}
              </div>
              {(hasilApi.rekomendasi || []).length === 0 && (
                <p className="rounded-2xl border bg-white p-6 text-[#748477]">
                  Tidak ada faktor dengan skor yang dapat dinilai.
                </p>
              )}
            </>
          )}
        </section>

        {/* RENCANA TINDAK LANJUT */}
        <section className="mt-12 mb-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#20372A]">
                Rencana Tindak Lanjut
              </h2>
              <p className="mt-2 text-[#748477]">
                Kelola langkah perbaikan usaha yang ingin dilakukan.
              </p>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="rounded-xl bg-[#176B45] px-5 py-3 font-semibold text-white hover:bg-[#145A3A]"
            >
              + Tambah Rencana
            </button>
          </div>

          {rencana.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CFE2D1] bg-white p-10 text-center">
              <p className="text-4xl">📋</p>
              <h3 className="mt-4 font-bold text-[#20372A]">
                Belum Ada Rencana
              </h3>
              <p className="mt-2 text-sm text-[#748477]">
                Mulai buat rencana perbaikan untuk usaha Anda.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {rencana.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex-1">
                    <h3
                      className={`font-bold ${
                        item.selesai
                          ? "text-gray-400 line-through"
                          : "text-[#20372A]"
                      }`}
                    >
                      {item.judul}
                    </h3>

                    <p className="mt-1 text-sm text-[#748477]">
                      {item.deskripsi}
                    </p>

                    {item.tanggal && (
                      <p className="mt-2 text-xs text-gray-400">
                        Target: {item.tanggal}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => toggleSelesai(item.id)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                      item.selesai
                        ? "bg-green-100 text-green-700"
                        : "bg-[#EAF4EC] text-[#176B45]"
                    }`}
                  >
                    {item.selesai
                      ? "✓ Selesai"
                      : "Tandai Selesai"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* MODAL TAMBAH RENCANA */}
      {showForm && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4 py-6">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#20372A]">
                Buat Rencana Perbaikan
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="text-2xl text-gray-400 hover:text-[#3F5948]"
                aria-label="Tutup form"
              >
                ×
              </button>
            </div>

            <form onSubmit={simpanRencana} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#3F5948]">
                  Judul Rencana
                </label>
                <input
                  type="text"
                  required
                  value={judulRencana}
                  onChange={(e) => setJudulRencana(e.target.value)}
                  placeholder="Contoh: Membuat laporan keuangan"
                  className="w-full rounded-xl border border-[#C9D9CC] px-4 py-3 outline-none focus:border-[#2E8B57]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#3F5948]">
                  Deskripsi Rencana
                </label>
                <textarea
                  required
                  rows={4}
                  value={deskripsiRencana}
                  onChange={(e) => setDeskripsiRencana(e.target.value)}
                  placeholder="Jelaskan langkah perbaikan usaha..."
                  className="w-full rounded-xl border border-[#C9D9CC] px-4 py-3 outline-none focus:border-[#2E8B57]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#3F5948]">
                  Target Penyelesaian
                </label>
                <input
                  type="date"
                  value={tanggalTarget}
                  onChange={(e) => setTanggalTarget(e.target.value)}
                  className="w-full rounded-xl border border-[#C9D9CC] px-4 py-3 outline-none focus:border-[#2E8B57]"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 rounded-xl border px-4 py-3 font-medium text-[#647568]"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#176B45] px-4 py-3 font-semibold text-white hover:bg-[#145A3A]"
                >
                  Simpan Rencana
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
