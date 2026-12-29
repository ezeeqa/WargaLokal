
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavbarDashboard from "../components/NavbarDashboard";

const API_URL = "https://wargalokal.lovestoblog.com/api-sisehat/get_umkm.php";

export default function Eksplorasi() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            `Gagal mengambil data. HTTP ${response.status}`
          );
        }

        const result = await response.json();

        console.log("API UMKM:", result);

        // Mendukung respons array maupun { data: [...] }
        const list = Array.isArray(result)
          ? result
          : Array.isArray(result.data)
          ? result.data
          : Array.isArray(result.umkm)
          ? result.umkm
          : null;

        if (!list) {
          throw new Error(
            result.message ||
              "Format data API tidak sesuai."
          );
        }

        setData(list);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Error mengambil UMKM:", err);
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => controller.abort();
  }, []);

  const filtered = data.filter((item) => {
    const keyword = search.toLowerCase().trim();

    return (
      String(item.nama_usaha || "")
        .toLowerCase()
        .includes(keyword) ||
      String(item.kategori || "")
        .toLowerCase()
        .includes(keyword)
    );
  });

  const getScore = (item) => {
    const score = Number(item.total_score);
    return Number.isFinite(score) ? score : null;
  };

  const getStatus = (item) => {
    const score = getScore(item);

    if (score === null) {
      return {
        label: "Belum Dinilai",
        className: "bg-gray-100 text-gray-600",
      };
    }

    if (score >= 85) {
      return {
        label: "Sangat Baik",
        className: "bg-green-100 text-green-700",
      };
    }

    if (score >= 70) {
      return {
        label: "Baik",
        className: "bg-lime-100 text-lime-800",
      };
    }

    return {
      label: "Perlu Perbaikan",
      className: "bg-amber-100 text-amber-800",
    };
  };

  const getHighestFactor = (item) => {
    if (!Array.isArray(item.factors)) return "-";

    const validFactors = item.factors.filter(
      (factor) =>
        factor &&
        factor.name &&
        Number.isFinite(Number(factor.score))
    );

    if (validFactors.length === 0) return "-";

    const highest = [...validFactors].sort(
      (a, b) => Number(b.score) - Number(a.score)
    )[0];

    return highest.name;
  };

  const openDetail = (item) => {
    navigate("/detailumkm", { state: item });
  };

  const openComparison = (item) => {
    navigate("/perbandingan", { state: item });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F8F3]">
      <NavbarDashboard />

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:px-8 md:py-12 lg:px-12">
        {/* HEADER */}
        <section>
          <div className="mb-3 inline-flex rounded-full bg-[#EAF4EC] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#176B45]">
            WargaLokal / Eksplorasi
          </div>

          <h1 className="text-2xl font-extrabold text-[#20372A] sm:text-3xl md:text-4xl">
            Eksplorasi Data UMKM
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[#647568] sm:text-base">
            Jelajahi data usaha dan hasil asesmen
            kesehatan organisasi UMKM.
          </p>
        </section>

        {/* SEARCH */}
        <section className="mt-8 rounded-2xl border border-[#DCE8DD] bg-white p-5 shadow-sm sm:p-6">
          <label className="mb-3 block text-sm font-semibold text-[#20372A]">
            Cari Data UMKM
          </label>

          <input
            type="text"
            placeholder="Cari nama atau kategori usaha..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[#DCE8DD] bg-white px-4 py-4 text-sm text-[#20372A] outline-none transition placeholder:text-gray-400 focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#647568]">
              {loading
                ? "Memuat data..."
                : `${filtered.length} UMKM ditemukan`}
            </p>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="text-sm font-semibold text-[#176B45] hover:underline"
              >
                Hapus Pencarian
              </button>
            )}
          </div>
        </section>

        {/* TABLE */}
        <section className="mt-8 overflow-hidden rounded-2xl border border-[#DCE8DD] bg-white shadow-sm">
          <div className="border-b border-[#DCE8DD] px-5 py-5 sm:px-6">
            <h2 className="text-lg font-bold text-[#20372A] sm:text-xl">
              Daftar UMKM
            </h2>

            <p className="mt-1 text-sm text-[#647568]">
              Informasi usaha dan hasil penilaian
              kesehatan organisasi.
            </p>
          </div>

          {/* DESKTOP HEADER */}
          <div className="hidden grid-cols-6 gap-4 border-b border-[#DCE8DD] bg-[#EAF4EC] px-6 py-5 text-sm font-bold text-[#315B40] lg:grid">
            <div>ID</div>
            <div>Nama UMKM</div>
            <div>Status</div>
            <div>Skor</div>
            <div>Faktor Tertinggi</div>
            <div className="text-center">Aksi</div>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="px-6 py-14 text-center">
              <p className="font-semibold text-[#20372A]">
                Sedang memuat data UMKM...
              </p>
              <p className="mt-2 text-sm text-[#647568]">
                Mohon tunggu sebentar.
              </p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="px-6 py-12 text-center">
              <p className="font-semibold text-red-600">
                Data UMKM gagal dimuat.
              </p>
              <p className="mt-2 break-words text-sm text-[#647568]">
                {error}
              </p>
              <p className="mt-3 text-sm text-[#647568]">
                Pastikan Apache aktif dan endpoint
                get_umkm.php tersedia.
              </p>
            </div>
          )}

          {/* EMPTY */}
          {!loading && !error && filtered.length === 0 && (
            <div className="px-6 py-14 text-center">
              <p className="font-semibold text-[#20372A]">
                Data UMKM tidak ditemukan.
              </p>

              <p className="mt-2 text-sm text-[#647568]">
                {search
                  ? "Coba gunakan kata kunci pencarian lainnya."
                  : "Belum ada data UMKM yang dikembalikan oleh database."}
              </p>
            </div>
          )}

          {/* ROWS */}
          {!loading &&
            !error &&
            filtered.map((item, index) => {
              const score = getScore(item);
              const status = getStatus(item);
              const highest = getHighestFactor(item);

              const itemKey =
                item.id ??
                item.id_usaha ??
                item.id_user ??
                index;

              return (
                <div
                  key={itemKey}
                  className="border-b border-[#E5EEE5] last:border-b-0"
                >
                  {/* MOBILE */}
                  <div className="p-5 transition hover:bg-[#F7FAF6] lg:hidden">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#829184]">
                          #{itemKey}
                        </p>

                        <h3 className="mt-2 break-words text-base font-bold text-[#20372A]">
                          {item.nama_usaha || "Nama belum tersedia"}
                        </h3>

                        <p className="mt-1 text-xs text-[#647568]">
                          {item.kategori || "Tanpa kategori"}
                          {item.role ? ` • ${item.role}` : ""}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#F1F7F0] p-4">
                      <div>
                        <p className="text-xs text-[#647568]">
                          Skor
                        </p>
                        <p className="mt-1 text-lg font-extrabold text-[#176B45]">
                          {score === null ? "-" : score}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#647568]">
                          Faktor Tertinggi
                        </p>
                        <p className="mt-1 break-words text-sm font-semibold text-[#20372A]">
                          {highest}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => openDetail(item)}
                        className="rounded-xl bg-[#2E8B57] px-4 py-3 text-sm font-bold text-[#20372A] transition hover:bg-[#176B45]"
                      >
                        Lihat Detail
                      </button>

                      <button
                        type="button"
                        onClick={() => openComparison(item)}
                        className="rounded-xl border border-[#2E8B57] bg-white px-4 py-3 text-sm font-bold text-[#176B45] transition hover:bg-[#EAF4EC]"
                      >
                        Bandingkan
                      </button>
                    </div>
                  </div>

                  {/* DESKTOP */}
                  <div className="hidden grid-cols-6 items-center gap-4 px-6 py-5 text-sm transition hover:bg-[#F7FAF6] lg:grid">
                    <div className="font-semibold text-[#647568]">
                      #{itemKey}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-bold text-[#20372A]">
                        {item.nama_usaha || "Nama belum tersedia"}
                      </p>

                      <p className="mt-1 truncate text-xs text-[#647568]">
                        {item.kategori || "Tanpa kategori"}
                        {item.role ? ` • ${item.role}` : ""}
                      </p>
                    </div>

                    <div>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    <div className="font-extrabold text-[#176B45]">
                      {score === null ? "-" : score}
                    </div>

                    <div className="min-w-0 truncate text-[#315B40]">
                      {highest}
                    </div>

                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => openDetail(item)}
                        className="rounded-lg bg-[#2E8B57] px-4 py-2 text-xs font-bold text-[#20372A] transition hover:bg-[#176B45]"
                      >
                        Detail
                      </button>

                      <button
                        type="button"
                        onClick={() => openComparison(item)}
                        className="rounded-lg border border-[#2E8B57] bg-white px-4 py-2 text-xs font-bold text-[#176B45] transition hover:bg-[#EAF4EC]"
                      >
                        Bandingkan
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
        </section>

        <p className="mt-6 text-center text-xs text-[#829184]">
          © 2026 WargaLokal • Platform Analisis Kesehatan UMKM
        </p>
      </main>
    </div>
  );
}
