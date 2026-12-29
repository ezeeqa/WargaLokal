
import { useLocation, useNavigate } from "react-router-dom";
import NavbarDashboard from "../components/NavbarDashboard";
import { Radar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function DetailUMKM() {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state;

  // STATUS BERDASARKAN SKOR
  const getStatus = (value) => {
    const score = Number(value) || 0;

    if (score >= 85) {
      return {
        label: "Sangat Baik",
        color: "bg-[#EAF4EC] text-[#176B45]",
      };
    }

    if (score >= 70) {
      return {
        label: "Baik",
        color: "bg-[#EAF4EC] text-[#315C42]",
      };
    }

    return {
      label: "Perlu Perbaikan",
      color: "bg-amber-50 text-[#315C42]",
    };
  };

  // JIKA HALAMAN DIBUKA TANPA DATA
  if (!data) {
    return (
      <div className="min-h-screen bg-[#F4F8F3]">
        <NavbarDashboard />

        <main className="flex min-h-[75vh] items-center justify-center px-4">
          <div className="w-full max-w-md rounded-2xl border border-[#DCE8DD] bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF4EC] text-2xl">
              !
            </div>

            <h1 className="text-2xl font-bold text-[#20372A]">
              Data UMKM Tidak Ditemukan
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#718174]">
              Silakan kembali ke halaman Eksplorasi dan pilih
              UMKM yang ingin dilihat.
            </p>

            <button
              onClick={() => navigate("/eksplorasi")}
              className="mt-6 rounded-xl bg-[#176B45] px-6 py-3 font-semibold text-[#20372A] transition hover:bg-[#125638]"
            >
              Kembali ke Eksplorasi
            </button>
          </div>
        </main>
      </div>
    );
  }

  // FAKTOR YANG MEMILIKI SKOR
  const faktorData = (Array.isArray(data.factors)
    ? data.factors
    : []
  ).filter((f) => Number(f.score) > 0);

  // URUTKAN FAKTOR
  const sorted = [...faktorData].sort(
    (a, b) => Number(b.score) - Number(a.score)
  );

  const highest = sorted[0];
  const lowest = sorted[sorted.length - 1];

  // INFORMASI USAHA
  const informasiUsaha = [
    data.kategori,
    data.jenis_usaha,
    data.posisi || data.role,
    data.lama_usaha
      ? `${data.lama_usaha} Tahun`
      : null,
  ].filter(Boolean);

  // DATA GRAFIK RADAR
  const radarData = {
    labels: faktorData.map((f) => f.name),
    datasets: [
      {
        label: data.nama_usaha || "UMKM",
        data: faktorData.map((f) => Number(f.score)),
        backgroundColor: "rgba(23, 107, 69, 0.18)",
        borderColor: "#176B45",
        pointBackgroundColor: "#78A95A",
        pointBorderColor: "#ffffff",
        pointHoverBackgroundColor: "#ffffff",
        pointHoverBorderColor: "#176B45",
        borderWidth: 2.5,
        pointRadius: 4,
        pointHoverRadius: 6,
        fill: true,
      },
    ],
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#20372A",
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
        padding: 12,
      },
    },
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: {
          stepSize: 20,
          backdropColor: "transparent",
          color: "#718174",
          font: {
            size: 11,
          },
        },
        grid: {
          color: "#DCE8DD",
        },
        angleLines: {
          color: "#DCE8DD",
        },
        pointLabels: {
          color: "#315C42",
          font: {
            size: 11,
          },
        },
      },
    },
  };

  const totalScore = Number(data.total_score) || 0;
  const statusUtama = getStatus(totalScore);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F8F3] text-[#20372A]">
      <NavbarDashboard />

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:px-8 lg:px-12">
        {/* TOMBOL KEMBALI */}
        <button
          onClick={() => navigate("/eksplorasi")}
          className="mb-7 inline-flex items-center gap-2 font-semibold text-[#176B45] transition hover:text-[#125638]"
        >
          <span className="text-xl">←</span>
          Kembali ke Eksplorasi
        </button>

        {/* INFORMASI UTAMA UMKM */}
        <section className="rounded-2xl border border-[#DCE8DD] bg-white p-5 shadow-sm sm:p-7 lg:p-9">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#176B45]">
                Detail UMKM
              </p>

              <h1 className="break-words text-3xl font-bold text-[#20372A] md:text-4xl">
                {data.nama_usaha || "Nama UMKM"}
              </h1>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#718174] sm:text-base">
                Detail kesehatan organisasi UMKM berdasarkan
                hasil asesmen terakhir.
              </p>

              {/* INFORMASI USAHA */}
              {informasiUsaha.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {informasiUsaha.map((info, index) => (
                    <span
                      key={index}
                      className="rounded-full border border-[#DCE8DD] bg-[#F4F8F3] px-4 py-2 text-sm font-medium text-[#315C42]"
                    >
                      {info}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* STATUS */}
            <span
              className={`inline-flex w-fit shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold ${statusUtama.color}`}
            >
              {data.status || statusUtama.label}
            </span>
          </div>

          {/* RINGKASAN SKOR */}
          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* TOTAL SKOR */}
            <div className="rounded-2xl border border-[#DCE8DD] bg-[#EAF4EC] p-6">
              <p className="text-sm font-medium text-[#718174]">
                Total Skor
              </p>

              <div className="mt-3 flex items-baseline gap-1">
                <h2 className="text-4xl font-bold text-[#176B45]">
                  {totalScore.toFixed(2)}
                </h2>

                <span className="text-sm text-[#718174]">
                  /100
                </span>
              </div>
            </div>

            {/* FAKTOR TERTINGGI */}
            <div className="rounded-2xl border border-[#DCE8DD] bg-[#EAF4EC] p-6">
              <p className="text-sm font-medium text-[#718174]">
                Faktor Tertinggi
              </p>

              <h2 className="mt-3 break-words text-xl font-bold text-[#176B45]">
                {highest?.name || "-"}
              </h2>

              {highest && (
                <p className="mt-2 text-sm text-[#718174]">
                  Skor: {Number(highest.score).toFixed(2)}
                </p>
              )}
            </div>

            {/* FAKTOR TERENDAH */}
            <div className="rounded-2xl border border-[#DCE8DD] bg-[#EAF4EC] p-6">
              <p className="text-sm font-medium text-[#718174]">
                Faktor Terendah
              </p>

              <h2 className="mt-3 break-words text-xl font-bold text-[#527A42]">
                {lowest?.name || "-"}
              </h2>

              {lowest && (
                <p className="mt-2 text-sm text-[#718174]">
                  Skor: {Number(lowest.score).toFixed(2)}
                </p>
              )}
            </div>
          </div>

          {/* GRAFIK RADAR */}
          <div className="mt-10 border-t border-[#DCE8DD] pt-9">
            <h2 className="text-xl font-bold text-[#20372A]">
              Visualisasi Faktor Strategis
            </h2>

            <p className="mt-2 text-sm text-[#718174]">
              Gambaran skor setiap faktor kesehatan organisasi.
            </p>

            {faktorData.length >= 3 ? (
              <div className="mx-auto mt-7 h-[320px] w-full max-w-[680px] sm:h-[400px] lg:h-[460px]">
                <Radar
                  data={radarData}
                  options={radarOptions}
                />
              </div>
            ) : (
              <div className="mt-7 rounded-xl bg-[#F4F8F3] p-6 text-center text-sm text-[#718174]">
                Data faktor belum cukup untuk menampilkan
                grafik radar.
              </div>
            )}
          </div>
        </section>

        {/* DAFTAR FAKTOR */}
        <section className="mt-9">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-[#20372A]">
              Ringkasan Faktor Organisasi
            </h2>

            <p className="mt-2 text-sm text-[#718174]">
              Rincian nilai setiap faktor yang telah dinilai.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {faktorData.map((item, index) => {
              const status = getStatus(item.score);
              const score = Number(item.score) || 0;

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#DCE8DD] bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <p className="min-h-[40px] break-words text-sm font-semibold text-[#665a4d]">
                    {item.name}
                  </p>

                  <div className="mt-3 flex items-baseline gap-1">
                    <h3 className="text-3xl font-bold text-[#176B45]">
                      {score.toFixed(2)}
                    </h3>

                    <span className="text-sm text-[#958b80]">
                      /100
                    </span>
                  </div>

                  {/* PROGRESS BAR */}
                  <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-[#E8EFE8]">
                    <div
                      className="h-full rounded-full bg-[#176B45] transition-all"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, score)
                        )}%`,
                      }}
                    />
                  </div>

                  <div className="mt-5">
                    <span
                      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${status.color}`}
                    >
                      {status.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* TABEL ANALISIS */}
        <section className="mt-10 overflow-hidden rounded-2xl border border-[#DCE8DD] bg-white shadow-sm">
          <div className="border-b border-[#DCE8DD] px-5 py-6 sm:px-7">
            <h2 className="text-xl font-bold text-[#20372A]">
              Detail Analisis Faktor
            </h2>

            <p className="mt-2 text-sm text-[#718174]">
              Hasil penilaian dan kondisi setiap faktor organisasi.
            </p>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead className="bg-[#EAF4EC] text-[#315C42]">
                <tr>
                  <th className="px-5 py-5 text-left">
                    Faktor
                  </th>

                  <th className="px-5 py-5 text-center">
                    Skor
                  </th>

                  <th className="px-5 py-5 text-center">
                    Status
                  </th>

                  <th className="px-5 py-5 text-center">
                    Insight
                  </th>
                </tr>
              </thead>

              <tbody>
                {faktorData.map((item, index) => {
                  const status = getStatus(item.score);
                  const score = Number(item.score) || 0;

                  return (
                    <tr
                      key={index}
                      className="border-t border-[#E6EEE6] transition hover:bg-[#F4F8F3]"
                    >
                      <td className="px-5 py-5 font-semibold text-[#29221b]">
                        {item.name}
                      </td>

                      <td className="px-5 py-5 text-center font-bold text-[#176B45]">
                        {score.toFixed(2)}
                      </td>

                      <td className="px-5 py-5 text-center">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${status.color}`}
                        >
                          {status.label}
                        </span>
                      </td>

                      <td className="px-5 py-5 text-center text-[#776b5f]">
                        {score >= 85
                          ? "Performa sangat baik"
                          : score >= 70
                          ? "Performa cukup baik"
                          : "Membutuhkan peningkatan"}
                      </td>
                    </tr>
                  );
                })}

                {faktorData.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-10 text-center text-[#958b80]"
                    >
                      Belum ada data faktor untuk ditampilkan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* TOMBOL BAWAH */}
        <div className="mt-9 flex justify-center">
          <button
            onClick={() => navigate("/eksplorasi")}
            className="rounded-xl bg-[#176B45] px-8 py-3.5 font-bold text-[#20372A] shadow-sm transition hover:bg-[#125638]"
          >
            ← Kembali ke Eksplorasi
          </button>
        </div>
      </main>
    </div>
  );
}
