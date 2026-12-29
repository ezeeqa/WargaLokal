
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import NavbarDashboard from "../components/NavbarDashboard";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const API_BASE_URL = "https://wargalokal.lovestoblog.com/api-sisehat/api-WargaLokal";

const industryOptions = [
  { id: "kuliner", label: "UMKM Kuliner", kategori: "Kuliner" },
  { id: "fashion", label: "UMKM Fashion", kategori: "Fashion" },
  { id: "retail", label: "UMKM Retail", kategori: "Retail" },
  { id: "jasa", label: "UMKM Jasa", kategori: "Jasa" },
];

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function normalizeFactors(value) {
  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch {
      return [];
    }
  }

  if (!Array.isArray(value)) return [];

  return value
    .map((factor) => ({
      ...factor,
      name: factor.name || factor.nama || factor.code || "",
      score: Number(factor.score),
    }))
    .filter(
      (factor) =>
        factor.name &&
        Number.isFinite(factor.score)
    );
}

function normalizeScore(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

// Samakan kode faktor dari asesmen dengan kode API compare.php.
const factorAliases = {
  OV: ["ov", "organizational values", "organizational value"],
  LI: ["li", "leadership", "leadership innovation", "leadership and innovation"],
  IR: ["ir", "institutional resources", "institutional resource"],
  EP: ["ep", "economic performance"],
  OS: ["os", "operational stability"],
  QW: ["qw", "quality of work", "quality work", "workforce quality"],
};

function factorKey(factor) {
  const candidates = [factor.code, factor.name, factor.nama]
    .filter(Boolean)
    .map((value) => String(value).trim().toLowerCase());

  for (const [code, aliases] of Object.entries(factorAliases)) {
    if (candidates.some((candidate) => aliases.includes(candidate))) {
      return code;
    }
  }

  return candidates[0] || "";
}

function factorMatches(first, second) {
  return factorKey(first) === factorKey(second);
}

function formatDate(item, index) {
  const rawDate =
    item.tanggal_asesmen ||
    item.tanggal_simpan ||
    item.created_at;

  if (!rawDate) return `Asesmen ${index + 1}`;

  const date = new Date(
    typeof rawDate === "string"
      ? rawDate.replace(" ", "T")
      : rawDate
  );

  if (Number.isNaN(date.getTime())) {
    return String(rawDate);
  }

  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function Perbandingan() {
  const location = useLocation();
  const navigate = useNavigate();

  const saved = useMemo(
    () => readStorage("hasilAnalisis"),
    []
  );

  const initialFactors = useMemo(
    () =>
      normalizeFactors(
        location.state?.factors || saved?.factors
      ),
    [location.state, saved]
  );

  const initialTotal = normalizeScore(
    location.state?.total_score ??
      location.state?.total ??
      saved?.total_score ??
      saved?.total
  );

  const [assessmentHistory, setAssessmentHistory] =
    useState([]);

  const [selectedAssessment, setSelectedAssessment] =
    useState("current");

  const [currentFactors, setCurrentFactors] =
    useState(initialFactors);

  const [currentTotal, setCurrentTotal] =
    useState(initialTotal);

  const [selectedIndustry, setSelectedIndustry] =
    useState("kuliner");

  const [industryData, setIndustryData] = useState([]);
  const [industryCount, setIndustryCount] = useState(0);
  const [industryTotalAverage, setIndustryTotalAverage] = useState(null);
  const [industryLoading, setIndustryLoading] =
    useState(true);

  const [industryError, setIndustryError] = useState("");
  const [historyError, setHistoryError] = useState("");

  const selectedIndustryOption =
    industryOptions.find(
      (option) => option.id === selectedIndustry
    ) || industryOptions[0];

  // Mengambil riwayat asesmen pengguna
  useEffect(() => {
    const user = readStorage("user");

    if (!user?.id_user) return;

    const controller = new AbortController();

    async function loadHistory() {
      try {
        const response = await fetch(
          `${API_BASE_URL}/history_assessment.php?id_user=${encodeURIComponent(
            user.id_user
          )}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Riwayat asesmen gagal dimuat.");
        }

        const result = await response.json();

        const list = Array.isArray(result)
          ? result
          : Array.isArray(result?.data)
          ? result.data
          : [];

        setAssessmentHistory(list);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Gagal memuat riwayat:", error);
          setHistoryError(
            "Riwayat asesmen belum dapat dimuat."
          );
        }
      }
    }

    loadHistory();

    return () => controller.abort();
  }, []);

  // Mengambil data pembanding industri
  useEffect(() => {
    const controller = new AbortController();

    async function loadIndustry() {
      setIndustryLoading(true);
      setIndustryError("");
      setIndustryData([]);
      setIndustryCount(0);
      setIndustryTotalAverage(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/compare.php?kategori=${encodeURIComponent(
            selectedIndustryOption.kategori
          )}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            "Server tidak dapat memuat data industri."
          );
        }

        const result = await response.json();

        if (result?.status === "error") {
          throw new Error(
            result.message || "Data industri gagal dimuat."
          );
        }

        const rawFactors = Array.isArray(result)
          ? result
          : result?.factors || result?.data?.factors || [];

        const cleanFactors = normalizeFactors(rawFactors);

        setIndustryData(cleanFactors);
        setIndustryCount(Number(result?.jumlah_asesmen) || 0);
        setIndustryTotalAverage(
          result?.avg_total_score == null ? null : Number(result.avg_total_score)
        );

        if (cleanFactors.length === 0) {
          setIndustryError(
            "Data pembanding industri belum tersedia."
          );
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Gagal memuat industri:", error);
          setIndustryError(
            "Data pembanding belum dapat dimuat dari server."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIndustryLoading(false);
        }
      }
    }

    loadIndustry();

    return () => controller.abort();
  }, [selectedIndustryOption.kategori]);

  // Memasangkan faktor pengguna dengan faktor industri
  const comparisonRows = currentFactors.map((factor) => {
    const industryFactor = industryData.find((item) =>
      factorMatches(factor, item)
    );

    const industryScore = industryFactor
      ? industryFactor.score
      : null;

    return {
      ...factor,
      industryScore,
      delta:
        industryScore === null
          ? null
          : factor.score - industryScore,
    };
  });

  const matchedRows = comparisonRows.filter(
    (row) => row.industryScore !== null
  );

  const industryAverage = industryTotalAverage;

  const chartData = {
    labels: currentFactors.map((factor) => factor.name),
    datasets: [
      {
        label: "Hasil Anda",
        data: currentFactors.map((factor) => factor.score),
        backgroundColor: "rgba(23, 107, 69, 0.18)",
        borderColor: "#176B45",
        pointBackgroundColor: "#2E8B57",
        pointBorderColor: "#FFFFFF",
        pointRadius: 4,
        borderWidth: 2.5,
        fill: true,
      },
      {
        label: selectedIndustryOption.label,
        data: comparisonRows.map(
          (row) => row.industryScore
        ),
        backgroundColor: "rgba(167, 201, 87, 0.12)",
        borderColor: "#8BAE43",
        pointBackgroundColor: "#8BAE43",
        borderDash: [6, 5],
        borderWidth: 2,
        spanGaps: false,
        fill: false,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#34483A",
          usePointStyle: true,
          padding: 20,
        },
      },
    },
    scales: {
      r: {
        min: 0,
        max: 100,
        angleLines: {
          color: "#DCE8DD",
        },
        grid: {
          color: "#DCE8DD",
        },
        pointLabels: {
          color: "#43574A",
          font: {
            size: 11,
          },
        },
        ticks: {
          stepSize: 20,
          color: "#829187",
          backdropColor: "transparent",
        },
      },
    },
  };

  const handleSelectAssessment = (value) => {
    setSelectedAssessment(value);

    if (value === "current") {
      setCurrentFactors(initialFactors);
      setCurrentTotal(initialTotal);
      return;
    }

    const selected = assessmentHistory[Number(value)];

    if (!selected) return;

    setCurrentFactors(
      normalizeFactors(selected.factors)
    );

    setCurrentTotal(
      normalizeScore(
        selected.total_score ?? selected.total
      )
    );
  };

  const scoreDescription =
    currentTotal >= 85
      ? "sangat baik"
      : currentTotal >= 70
      ? "cukup stabil"
      : "masih perlu ditingkatkan";

  const comparisonDescription =
    industryAverage === null
      ? "Perbandingan dengan industri belum dapat disimpulkan karena data pembanding belum lengkap."
      : currentTotal > industryAverage
      ? "Skor keseluruhan Anda lebih tinggi daripada rata-rata skor asesmen industri yang tersedia."
      : currentTotal < industryAverage
      ? "Skor keseluruhan Anda lebih rendah daripada rata-rata skor asesmen industri yang tersedia."
      : "Skor keseluruhan Anda setara dengan rata-rata skor asesmen industri yang tersedia.";

  return (
    <div className="min-h-screen bg-[#F4F8F3] text-[#24352B] overflow-x-hidden">
      <NavbarDashboard />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* HEADER */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#176B45]">
            WARGALOKAL / ANALISIS BISNIS
          </p>

          <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight text-[#24352B]">
            Perbandingan Asesmen Bisnis
          </h1>

          <p className="mt-3 text-[#718174]">
            Bandingkan hasil penilaian usaha Anda dengan
            data pembanding industri yang tersedia.
          </p>
        </div>

        {/* FILTER */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-[#DCE8DD] bg-white p-6 shadow-[0_8px_28px_-22px_rgba(23,107,69,0.22)]">
            <label className="block mb-3 text-sm font-semibold text-[#43574A]">
              Pilih Asesmen
            </label>

            <select
              value={selectedAssessment}
              onChange={(e) =>
                handleSelectAssessment(e.target.value)
              }
              className="w-full rounded-xl border border-[#DCE8DD] bg-white px-4 py-3 text-[#24352B] outline-none focus:border-[#2E8B57] focus:ring-2 focus:ring-[#176B45]/10"
            >
              <option value="current">
                Hasil asesmen saat ini
              </option>

              {assessmentHistory.map((item, index) => (
                <option key={index} value={String(index)}>
                  {formatDate(item, index)}
                </option>
              ))}
            </select>

            {historyError && (
              <p className="mt-2 text-xs text-[#176B45]">
                {historyError}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-[#DCE8DD] bg-white p-6 shadow-[0_8px_28px_-22px_rgba(23,107,69,0.22)]">
            <label className="block mb-3 text-sm font-semibold text-[#43574A]">
              Bandingkan Industri
            </label>

            <select
              value={selectedIndustry}
              onChange={(e) =>
                setSelectedIndustry(e.target.value)
              }
              className="w-full rounded-xl border border-[#DCE8DD] bg-white px-4 py-3 text-[#24352B] outline-none focus:border-[#2E8B57] focus:ring-2 focus:ring-[#176B45]/10"
            >
              {industryOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>

            {industryLoading && (
              <p className="mt-2 text-xs text-[#718174]">
                Memuat data industri...
              </p>
            )}
          </div>
        </div>

        {/* CHART DAN WAWASAN */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 rounded-2xl border border-[#DCE8DD] bg-white p-5 sm:p-7 shadow-[0_10px_35px_-25px_rgba(23,107,69,0.24)]">
            <h2 className="text-xl font-bold text-[#24352B]">
              Visualisasi Faktor Usaha
            </h2>

            <p className="mt-2 text-sm text-[#718174]">
              Grafik radar hasil asesmen dan pembanding
              industri.
            </p>

            {currentFactors.length > 0 ? (
              <div className="mt-6 relative h-[320px] sm:h-[400px] lg:h-[450px] w-full">
                <Radar
                  data={chartData}
                  options={chartOptions}
                />
              </div>
            ) : (
              <div className="mt-6 flex h-64 items-center justify-center rounded-xl bg-[#F4F8F3] text-center text-[#718174]">
                Belum ada data asesmen untuk ditampilkan.
              </div>
            )}

            {industryError && (
              <p className="mt-4 rounded-lg bg-[#F0F7F0] px-4 py-3 text-sm text-[#145A3A]">
                {industryError}
              </p>
            )}

            <p className="mt-4 text-sm text-[#718174]">
              Pembanding:{" "}
              <span className="font-semibold text-[#176B45]">
                {selectedIndustryOption.label}
              </span>
              {industryCount > 0 && (
                <span> · {industryCount.toLocaleString("id-ID")} asesmen pembanding</span>
              )}
            </p>
          </section>

          <div className="flex flex-col gap-6">
            {/* INSIGHT */}
            <section className="rounded-2xl border border-[#DCE8DD] bg-[#EAF4EC] p-6">
              <h2 className="text-lg font-bold text-[#24352B]">
                Wawasan Perbandingan
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#43574A]">
                Hasil asesmen Anda dibandingkan dengan{" "}
                <strong>
                  {selectedIndustryOption.label}
                </strong>
                .
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#43574A]">
                {industryLoading
                  ? "Sedang mengambil data pembanding..."
                  : comparisonDescription}
              </p>
            </section>

            {/* SCORE */}
            <section className="rounded-2xl border border-[#DCE8DD] bg-white p-6 shadow-[0_8px_28px_-22px_rgba(23,107,69,0.22)]">
              <p className="text-sm font-medium text-[#718174]">
                Skor Anda
              </p>

              <div className="mt-3 flex items-end gap-1">
                <span className="text-5xl font-extrabold text-[#24352B]">
                  {currentTotal}
                </span>

                <span className="pb-1 text-lg text-[#718174]">
                  /100
                </span>
              </div>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#EAF4EC]">
                <div
                  className="h-full rounded-full bg-[#176B45] transition-all"
                  style={{
                    width: `${Math.max(
                      0,
                      Math.min(100, currentTotal)
                    )}%`,
                  }}
                />
              </div>

              <p className="mt-3 text-sm font-semibold capitalize text-[#176B45]">
                {scoreDescription}
              </p>
            </section>

            {/* KETERSEDIAAN DATA */}
            <section className="rounded-2xl border border-[#DCE8DD] bg-white p-6 shadow-[0_8px_28px_-22px_rgba(23,107,69,0.22)]">
              <h2 className="font-bold text-[#24352B]">
                Ketersediaan Data
              </h2>

              <p className="mt-3 text-sm text-[#5F7063]">
                Faktor yang memiliki pembanding:
              </p>

              <p className="mt-2 text-2xl font-bold text-[#176B45]">
                {matchedRows.length}
                <span className="text-base font-normal text-[#829187]">
                  {" "}/ {currentFactors.length}
                </span>
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[#718174]">
                Data yang belum tersedia tidak dianggap
                bernilai nol.
              </p>
            </section>
          </div>
        </div>

        {/* SUMMARY */}
        <section className="mt-6 rounded-2xl border border-[#DCE8DD] bg-[#EAF4EC] p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-[#24352B]">
            Ringkasan Analisis
          </h2>

          <p className="mt-4 leading-relaxed text-[#43574A]">
            Berdasarkan hasil asesmen, kondisi bisnis Anda
            termasuk kategori{" "}
            <strong>{scoreDescription}</strong> dengan
            skor <strong>{currentTotal}/100</strong>.
          </p>

          <p className="mt-3 leading-relaxed text-[#43574A]">
            {comparisonDescription}
          </p>

          <p className="mt-3 text-xs text-[#5F7063]">
            Catatan: perbandingan menggunakan rata-rata total_score
            dari asesmen kategori yang dipilih. Pastikan metode
            penilaian kedua kelompok sama.
          </p>
        </section>

        {/* TABLE */}
        <section className="mt-8 overflow-hidden rounded-2xl border border-[#DCE8DD] bg-white shadow-[0_10px_35px_-25px_rgba(23,107,69,0.20)]">
          <div className="border-b border-[#DCE8DD] px-6 py-5">
            <h2 className="text-xl font-bold text-[#24352B]">
              Rincian Perbandingan Per Faktor
            </h2>

            <p className="mt-2 text-sm text-[#718174]">
              Nilai selisih dihitung hanya ketika data
              industri tersedia.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-sm">
              <thead className="bg-[#F0F7F0] text-[#43574A]">
                <tr>
                  <th className="px-6 py-4 text-left font-bold">
                    Faktor
                  </th>
                  <th className="px-4 py-4 text-center font-bold">
                    Hasil Anda
                  </th>
                  <th className="px-4 py-4 text-center font-bold">
                    Industri
                  </th>
                  <th className="px-4 py-4 text-center font-bold">
                    Delta
                  </th>
                </tr>
              </thead>

              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr
                    key={`${row.code || row.name}-${index}`}
                    className="border-t border-[#E7EFE8] hover:bg-[#F0F7F0]/40"
                  >
                    <td className="px-6 py-5 font-semibold text-[#34483A]">
                      {row.name}
                    </td>

                    <td className="px-4 py-5 text-center text-[#34483A]">
                      {row.score}
                    </td>

                    <td className="px-4 py-5 text-center text-[#34483A]">
                      {row.industryScore === null
                        ? "—"
                        : row.industryScore}
                    </td>

                    <td
                      className={`px-4 py-5 text-center font-semibold ${
                        row.delta === null
                          ? "text-[#829187]"
                          : row.delta > 0
                          ? "text-green-600"
                          : row.delta < 0
                          ? "text-red-600"
                          : "text-[#5F7063]"
                      }`}
                    >
                      {row.delta === null
                        ? "—"
                        : `${
                            row.delta > 0 ? "+" : ""
                          }${row.delta.toFixed(2)}`}
                    </td>
                  </tr>
                ))}

                {comparisonRows.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-10 text-center text-[#718174]"
                    >
                      Belum ada faktor asesmen yang dapat
                      dibandingkan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* BUTTON */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() =>
              navigate("/rekomendasi", {
                state: {
                  factors: currentFactors,
                  total: currentTotal,
                },
              })
            }
            className="w-full sm:w-auto rounded-xl bg-[#176B45] px-8 py-4 font-bold text-white shadow-sm transition hover:bg-[#145A3A] active:scale-[0.98]"
          >
            Lihat Rekomendasi Perbaikan
          </button>
        </div>
      </main>
    </div>
  );
}
