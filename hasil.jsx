import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import NavbarDashboard from "../components/NavbarDashboard";
import { jsPDF } from "jspdf";

import {
  Chart as ChartJS,
  RadialLinearScale,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from "chart.js";

import { Radar, Line } from "react-chartjs-2";

ChartJS.register(
  RadialLinearScale,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
);

// Menggunakan sumber ID login yang sama dengan halaman Rekomendasi.
function ambilIdUser() {
  for (const key of ["user", "userData", "authUser", "currentUser"]) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      const id = Number(value?.id_user ?? value?.id);
      if (Number.isInteger(id) && id > 0) return id;
    } catch { /* data tidak berbentuk JSON */ }
  }
  const id = Number(localStorage.getItem("id_user"));
  return Number.isInteger(id) && id > 0 ? id : null;
}

const formatSkor = (value) =>
  Number(value ?? 0).toLocaleString("id-ID", { maximumFractionDigits: 2 });

export default function Hasil() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showConfirm, setShowConfirm] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [dataTren, setDataTren] = useState(null);
  const [loadingTren, setLoadingTren] = useState(true);
  const [errorTren, setErrorTren] = useState("");

  useEffect(() => {
    const idUser = ambilIdUser();
    if (!idUser) {
      setErrorTren("ID pengguna belum ditemukan pada sesi login.");
      setLoadingTren(false);
      return;
    }

    const controller = new AbortController();
    fetch(`https://wargalokal.lovestoblog.com/sisehat/api-sisehat/tren_asesmen.php?id_user=${idUser}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        const json = await response.json();
        if (!response.ok || json.status !== "success") {
          throw new Error(json.message || "Gagal mengambil riwayat asesmen.");
        }
        return json;
      })
      .then((json) => setDataTren(json))
      .catch((error) => {
        if (error.name !== "AbortError") setErrorTren(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingTren(false);
      });

    return () => controller.abort();
  }, []);

  const grafikTren = Array.isArray(dataTren?.grafik) ? dataTren.grafik : [];
  const dataGrafikTren = {
    labels: grafikTren.map((item, index) => {
      if (!item.tanggal) return `Asesmen ${index + 1}`;
      const tanggal = new Date(String(item.tanggal).replace(" ", "T"));
      return Number.isNaN(tanggal.getTime())
        ? String(item.tanggal)
        : tanggal.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
    }),
    datasets: [{
      label: "Skor Asesmen",
      data: grafikTren.map((item) => Number(item.skor)),
      borderColor: "#176B45",
      backgroundColor: "rgba(46,139,87,0.16)",
      pointBackgroundColor: "#A7C957",
      pointRadius: 5,
      borderWidth: 3,
      tension: 0.25,
      fill: true,
    }],
  };
  const opsiGrafikTren = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { min: 0, max: 100, ticks: { stepSize: 20, color: "#718174" }, grid: { color: "#DCE8DD" } },
      x: { ticks: { color: "#718174" }, grid: { display: false } },
    },
  };


  const saved = (() => {
    try {
      return JSON.parse(localStorage.getItem("hasilAnalisis") || "null");
    } catch {
      return null;
    }
  })();
  const data = location.state?.factors || saved?.factors || [];
  const total = location.state?.total ?? saved?.total ?? 0;

  useEffect(() => {
    if (data.length) {
      const payload = {
        factors: data,
        total: total,
      };

      localStorage.setItem("hasilAnalisis", JSON.stringify(payload));
    }
  }, [data, total]);

  // 🔥 ranking
  const sorted = [...data].sort((a, b) => Number(b.score) - Number(a.score));
  const highest = sorted[0];
  const second = sorted[1];
  const third = sorted[2];
  const lowest = sorted[sorted.length - 1];

  // 🔥 chart config
  const chartData = {
    labels: data.map((d) => d.name),
    datasets: [
      {
        data: data.map((d) => Number(d.score) / 20),
        backgroundColor: "rgba(46,139,87,0.20)",
        borderColor: "#176B45",
        pointBackgroundColor: "#2E8B57",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      r: {
        min: 0,
        max: 5,
        ticks: { stepSize: 1, color: "#718174", backdropColor: "transparent" },
        angleLines: { color: "#DCE8DD" },
        grid: { color: "#DCE8DD" },
        pointLabels: { color: "#43574A", font: { size: 11 } },
      },
    },
  };

  const getStatus = (score) => {
    if (score >= 85) return "OPTIMAL";
    if (score >= 70) return "STABIL";
    return "PERLU PERHATIAN";
  };

  // 🔥 DOWNLOAD PDF
  const handleDownloadPDF = () => {
    if (!data.length) {
      alert("Data hasil asesmen belum tersedia.");
      return;
    }

    try {
      setIsDownloading(true);

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      const marginX = 16;
      let y = 18;

      const today = new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });

      const addPageIfNeeded = (neededHeight = 20) => {
        if (y + neededHeight > pageHeight - 18) {
          doc.addPage();
          y = 18;
        }
      };

      const addFooter = () => {
        const totalPages = doc.internal.getNumberOfPages();

        for (let i = 1; i <= totalPages; i++) {
          doc.setPage(i);
          doc.setFontSize(9);
          doc.setTextColor(120, 120, 120);
          doc.text(
            `WargaLokal - Halaman ${i} dari ${totalPages}`,
            pageWidth / 2,
            pageHeight - 10,
            { align: "center" }
          );
        }
      };

      // HEADER
      doc.setFillColor(23, 107, 69);
      doc.rect(0, 0, pageWidth, 34, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("Laporan Hasil Kesehatan Bisnis", marginX, 15);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(`Tanggal laporan: ${today}`, marginX, 24);

      y = 48;

      // SCORE BOX
      doc.setDrawColor(220, 220, 220);
      doc.setFillColor(234, 244, 236);
      doc.roundedRect(marginX, y, pageWidth - marginX * 2, 32, 4, 4, "FD");

      doc.setTextColor(23, 107, 69);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text("Skor Keseluruhan", marginX + 6, y + 10);

      doc.setFontSize(24);
      doc.text(`${total}/100`, marginX + 6, y + 24);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(90, 90, 90);
      doc.setFontSize(10);
      doc.text(
        "Laporan ini dibuat berdasarkan 6 metrik utama asesmen WargaLokal.",
        marginX + 55,
        y + 18
      );

      y += 45;

      // SUMMARY
      addPageIfNeeded(36);

      doc.setTextColor(23, 107, 69);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Ringkasan Wawasan", marginX, y);

      y += 8;

      doc.setTextColor(70, 70, 70);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);

      const summaryText = `Analisis menunjukkan kekuatan signifikan pada pilar ${
        highest?.name || "-"
      }. Faktor yang perlu mendapat perhatian lebih adalah ${
        lowest?.name || "-"
      }. Rekomendasi perbaikan dapat difokuskan pada faktor dengan skor terendah.`;

      const summaryLines = doc.splitTextToSize(
        summaryText,
        pageWidth - marginX * 2
      );

      doc.text(summaryLines, marginX, y);
      y += summaryLines.length * 6 + 8;

      // METRIK TERATAS
      addPageIfNeeded(40);

      doc.setTextColor(23, 107, 69);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Metrik Teratas", marginX, y);

      y += 9;

      [highest, second, third].forEach((item, index) => {
        if (!item) return;

        addPageIfNeeded(15);

        doc.setFillColor(234, 244, 236);
        doc.roundedRect(marginX, y - 5, pageWidth - marginX * 2, 12, 3, 3, "F");

        doc.setFontSize(10);
        doc.setTextColor(50, 50, 50);
        doc.setFont("helvetica", "normal");
        doc.text(`${index + 1}. ${item.name}`, marginX + 4, y + 2);

        doc.setFont("helvetica", "bold");
        doc.setTextColor(23, 107, 69);
        doc.text(`${item.score}/100`, pageWidth - marginX - 4, y + 2, {
          align: "right",
        });

        y += 15;
      });

      y += 5;

      // RINCIAN SKOR
      addPageIfNeeded(30);

      doc.setTextColor(23, 107, 69);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Rincian Skor Faktor Organisasi", marginX, y);

      y += 10;

      // TABLE HEADER
      doc.setFillColor(23, 107, 69);
      doc.rect(marginX, y, pageWidth - marginX * 2, 10, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(9);
      doc.setFont("helvetica", "bold");
      doc.text("Faktor", marginX + 4, y + 6);
      doc.text("Status", marginX + 105, y + 6);
      doc.text("Skor", pageWidth - marginX - 4, y + 6, { align: "right" });

      y += 10;

      data.forEach((item, index) => {
        addPageIfNeeded(18);

        const rowHeight = 12;
        const isEven = index % 2 === 0;

        doc.setFillColor(isEven ? 234 : 255, isEven ? 244 : 255, isEven ? 236 : 255);
        doc.rect(marginX, y, pageWidth - marginX * 2, rowHeight, "F");

        doc.setTextColor(60, 60, 60);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);

        const factorName = doc.splitTextToSize(item.name, 85);
        doc.text(factorName[0], marginX + 4, y + 7);

        doc.text(getStatus(item.score), marginX + 105, y + 7);

        doc.setFont("helvetica", "bold");
        doc.setTextColor(23, 107, 69);
        doc.text(`${item.score}/100`, pageWidth - marginX - 4, y + 7, {
          align: "right",
        });

        y += rowHeight;
      });

      y += 12;

      // CATATAN
      addPageIfNeeded(34);

      doc.setDrawColor(220, 220, 220);
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(marginX, y, pageWidth - marginX * 2, 28, 3, 3, "FD");

      doc.setTextColor(23, 107, 69);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text("Catatan", marginX + 5, y + 8);

      doc.setTextColor(90, 90, 90);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);

      const noteText =
        "Hasil laporan ini merupakan ringkasan dari data asesmen yang diisi pengguna. Gunakan laporan ini sebagai bahan evaluasi dan perbaikan usaha.";

      const noteLines = doc.splitTextToSize(noteText, pageWidth - marginX * 2 - 10);
      doc.text(noteLines, marginX + 5, y + 16);

      addFooter();

      const fileName = `laporan-WargaLokal-${new Date()
        .toISOString()
        .slice(0, 10)}.pdf`;

      doc.save(fileName);

      localStorage.setItem("lastPdfReportSavedAt", new Date().toISOString());
    } catch (error) {
      console.error(error);
      alert("Gagal membuat PDF. Coba ulangi lagi.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F8F3] text-[#24352B]">
      <NavbarDashboard />

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-11">
        {/* HEADER */}
        <header className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2E8B57]">
              WargaLokal <span className="px-1 text-[#A7C957]">/</span> Hasil Asesmen
            </p>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#20372A] sm:text-3xl lg:text-4xl">
              Hasil Kesehatan Bisnis Anda
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718174] sm:text-base">
              Ringkasan hasil penilaian berdasarkan enam metrik utama untuk membantu Anda memahami kondisi dan potensi usaha.
            </p>
          </div>

          {/* CURRENT SCORE */}
          <div className="w-full shrink-0 rounded-2xl border border-[#DCE8DD] bg-white p-5 shadow-sm sm:w-auto sm:min-w-[220px] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#829187]">Skor keseluruhan</p>
              <span className="rounded-full bg-[#EAF4EC] px-3 py-1 text-[10px] font-bold tracking-wide text-[#176B45]">
                {getStatus(total)}
              </span>
            </div>
            <div className="mt-3 flex items-end gap-2">
              <span className="text-4xl font-extrabold tracking-tight text-[#176B45]">{formatSkor(total)}</span>
              <span className="pb-1 text-sm font-medium text-[#829187]">/ 100</span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#EAF4EC]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#176B45] to-[#A7C957] transition-all"
                style={{ width: `${Math.max(0, Math.min(100, Number(total) || 0))}%` }}
              />
            </div>
          </div>
        </header>

        {/* CHART AND INSIGHTS */}
        <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="min-w-0 rounded-2xl border border-[#DCE8DD] bg-white p-5 shadow-sm sm:p-7 xl:col-span-2">
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2E8B57]">Visualisasi hasil</p>
              <h2 className="mt-2 text-xl font-extrabold text-[#20372A]">Peta Faktor Organisasi</h2>
              <p className="mt-1 text-sm text-[#829187]">Lihat sebaran skor pada setiap faktor penilaian.</p>
            </div>

            {data.length > 0 ? (
              <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[430px]">
                <Radar data={chartData} options={options} />
              </div>
            ) : (
              <div className="flex min-h-[280px] items-center justify-center rounded-2xl bg-[#F4F8F3] px-5 text-center text-sm text-[#718174]">
                Data hasil asesmen belum tersedia. Silakan lakukan asesmen terlebih dahulu.
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            {/* SUMMARY INSIGHT */}
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#176B45] via-[#237B50] to-[#2E8B57] p-6 text-white shadow-sm">
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full border-[28px] border-white/10" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">Wawasan utama</p>
                <h2 className="mt-2 text-xl font-extrabold">Ringkasan Insight</h2>
                {data.length > 0 ? (
                  <p className="mt-4 text-sm leading-7 text-white/85">
                    Faktor dengan skor tertinggi adalah <strong className="text-white">{highest?.name || "-"}</strong>, sedangkan faktor yang perlu mendapat perhatian adalah <strong className="text-white">{lowest?.name || "-"}</strong>.
                  </p>
                ) : (
                  <p className="mt-4 text-sm leading-7 text-white/85">
                    Ringkasan wawasan akan ditampilkan setelah hasil asesmen tersedia.
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  disabled={isDownloading || data.length === 0}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-3.5 text-sm font-extrabold text-[#176B45] shadow-sm transition hover:bg-[#EAF4EC] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isDownloading ? "Menyiapkan PDF..." : "Unduh Laporan PDF"}
                </button>
              </div>
            </section>

            {/* TOP METRICS */}
            <section className="rounded-2xl border border-[#DCE8DD] bg-white p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2E8B57]">Pencapaian</p>
              <h2 className="mt-2 text-lg font-extrabold text-[#20372A]">Metrik Teratas</h2>
              <div className="mt-5 space-y-5">
                {[highest, second, third].filter(Boolean).map((item, index) => (
                  <div key={`${item.name}-${index}`}>
                    <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                      <span className="min-w-0 truncate font-medium text-[#43574A]">{item.name}</span>
                      <span className="shrink-0 font-bold text-[#176B45]">{formatSkor(item.score)}/100</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#EAF4EC]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#176B45] to-[#A7C957]"
                        style={{ width: `${Math.max(0, Math.min(100, Number(item.score) || 0))}%` }}
                      />
                    </div>
                  </div>
                ))}
                {data.length === 0 && <p className="text-sm text-[#829187]">Belum ada metrik yang dapat ditampilkan.</p>}
              </div>
            </section>
          </div>
        </section>

        {/* ASSESSMENT HISTORY AND TREND */}
        <section className="mt-6 rounded-2xl border border-[#DCE8DD] bg-white p-5 shadow-sm sm:mt-8 sm:p-7">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2E8B57]">Perkembangan usaha</p>
            <h2 className="mt-2 text-xl font-extrabold text-[#20372A]">Riwayat & Tren Asesmen</h2>
            <p className="mt-1 text-sm leading-6 text-[#829187]">
              Perkembangan skor kesehatan organisasi berdasarkan asesmen yang tersimpan di database.
            </p>
          </div>

          {loadingTren ? (
            <p className="rounded-xl bg-[#F4F8F3] p-5 text-sm text-[#718174]">Memuat riwayat asesmen...</p>
          ) : errorTren ? (
            <div className="rounded-xl border border-red-100 bg-red-50 p-5 text-sm text-red-700" role="alert">
              Riwayat belum dapat ditampilkan: {errorTren}
            </div>
          ) : dataTren?.jumlah_asesmen === 0 ? (
            <p className="rounded-xl bg-[#F4F8F3] p-5 text-sm text-[#718174]">
              Belum ada asesmen tersimpan untuk pengguna ini.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "Jumlah Asesmen", value: dataTren?.jumlah_asesmen ?? 0 },
                  { label: "Skor Terbaru", value: `${formatSkor(dataTren?.tren?.skor_terbaru)}/100` },
                  { label: "Rata-rata Skor", value: `${formatSkor(dataTren?.tren?.rata_rata_skor)}/100` },
                  { label: "Arah Tren", value: dataTren?.tren?.arah_tren || "Belum cukup data" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl border border-[#DCE8DD] bg-[#F4F8F3] p-4">
                    <p className="text-xs font-medium text-[#829187]">{item.label}</p>
                    <p className="mt-2 text-xl font-extrabold text-[#176B45]">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-[#DCE8DD] p-3 sm:p-5">
                <h3 className="mb-4 font-bold text-[#20372A]">Grafik Perkembangan Skor</h3>
                <div className="h-[260px] w-full sm:h-[320px]">
                  <Line data={dataGrafikTren} options={opsiGrafikTren} />
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-[#718174]">
                {dataTren?.jumlah_asesmen < 2
                  ? "Baru ada satu asesmen. Lakukan asesmen berikutnya untuk melihat perubahan skor."
                  : `Dibandingkan asesmen sebelumnya, skor ${String(dataTren?.tren?.arah_tren || "").toLowerCase()} (${Number(dataTren?.tren?.perubahan_skor) > 0 ? "+" : ""}${formatSkor(dataTren?.tren?.perubahan_skor)} poin).`}
              </p>
            </>
          )}
        </section>

        {/* SCORE DETAIL TABLE */}
        <section className="mt-6 overflow-hidden rounded-2xl border border-[#DCE8DD] bg-white shadow-sm sm:mt-8">
          <div className="border-b border-[#DCE8DD] px-5 py-5 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2E8B57]">Detail penilaian</p>
            <h2 className="mt-2 text-xl font-extrabold text-[#20372A]">Rincian Skor Faktor Organisasi</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-[#EAF4EC] text-xs font-bold uppercase tracking-wide text-[#176B45]">
                <tr>
                  <th className="p-4 text-left">Faktor</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-center">Skor</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={`${item.name}-${index}`} className="border-t border-[#EEF3EE] text-center transition-colors hover:bg-[#F4F8F3]">
                    <td className="p-4 text-left font-semibold text-[#43574A]">{item.name}</td>
                    <td className="p-4">
                      <span className="inline-flex rounded-full bg-[#EAF4EC] px-3 py-1 text-xs font-bold text-[#176B45]">
                        {getStatus(item.score)}
                      </span>
                    </td>
                    <td className="p-4 font-extrabold text-[#176B45]">{formatSkor(item.score)}</td>
                  </tr>
                ))}
                {data.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-6 py-10 text-center text-sm text-[#829187]">
                      Belum ada rincian skor untuk ditampilkan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* PAGE ACTIONS */}
        <div className="mt-7 flex flex-col-reverse gap-3 sm:mt-8 sm:flex-row sm:justify-end sm:gap-4">
          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="w-full rounded-xl border border-red-200 bg-white px-6 py-3.5 text-sm font-bold text-red-600 transition hover:bg-red-50 sm:w-auto"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              const payload = { factors: data, total };
              localStorage.setItem("hasilAnalisis", JSON.stringify(payload));
              navigate("/perbandingan", { state: payload });
            }}
            disabled={data.length === 0}
            className="w-full rounded-xl bg-[#176B45] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#145A3A] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            Simpan Data & Lihat Perbandingan
          </button>
        </div>
      </main>

      {/* CONFIRMATION MODAL */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#14251B]/50 px-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="cancel-title">
          <div className="w-full max-w-[420px] rounded-2xl border border-[#DCE8DD] bg-white p-6 text-center shadow-2xl sm:p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF4EC] text-2xl">
              <span aria-hidden="true">⚠️</span>
            </div>
            <h2 id="cancel-title" className="mt-6 text-xl font-extrabold text-[#20372A]">
              Konfirmasi Pembatalan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#718174]">
              Apakah Anda yakin ingin kembali ke asesmen? Hasil yang telah disimpan tetap tersedia.
            </p>
            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setShowConfirm(false);
                  navigate("/asesmen");
                }}
                className="w-full rounded-xl bg-red-600 py-3.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Ya, batalkan
              </button>
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="w-full rounded-xl border border-[#DCE8DD] py-3.5 text-sm font-semibold text-[#43574A] transition hover:bg-[#F4F8F3]"
              >
                Tidak, lanjutkan melihat hasil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
