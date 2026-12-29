import { useState } from "react";
import NavbarDashboard from "../components/NavbarDashboard";
import { useNavigate } from "react-router-dom";

// Warna utama WargaLokal:
// Hijau utama: #176B45 | Hijau sekunder: #2E8B57
// Aksen: #A7C957 | Latar: #F4F8F3

const ownerSections = [
  {
    title: "Organizational Values",
    description: "Nilai, budaya, dan hubungan kerja di dalam usaha.",
    scale: [1, 2, 3, 4, 5],
    questions: [
      "Saya tidak ragu untuk menyampaikan kesulitan kerja kepada tim.",
      "Terdapat suasana kekeluargaan dalam lingkungan usaha.",
      "Semangat kerja dalam usaha tinggi.",
      "Kerja sama tim berjalan baik.",
      "Terdapat rasa saling percaya dalam usaha.",
      "Saya memandang usaha sebagai bentuk ibadah.",
    ],
  },
  {
    title: "Institutional Resources",
    description: "Dukungan kelembagaan, legalitas, dan sumber daya usaha.",
    scale: [1, 2, 3],
    questions: [
      "Usaha memiliki Nomor Induk Berusaha (NIB).",
      "Usaha mendapatkan bantuan pendanaan dari pemerintah.",
      "Usaha berpartisipasi dalam kegiatan pemerintah.",
      "Usaha menjalin kerja sama dengan pelaku usaha lain.",
      "Usaha memanfaatkan pemasaran digital.",
      "Usaha memiliki sumber keuangan yang jelas.",
    ],
  },
  {
    title: "Operational Stability",
    description: "Kestabilan operasional dan keberlangsungan kegiatan usaha.",
    scale: [1, 2, 3, 4, 5],
    questions: [
      "Gaji karyawan dibayarkan tepat waktu.",
      "Peralatan usaha memadai.",
      "Ketersediaan bahan baku stabil.",
      "Permintaan produk stabil.",
      "Usaha memiliki hubungan jangka panjang dengan pelanggan.",
    ],
  },
  {
    title: "Economic Performance",
    description: "Kinerja keuangan, penjualan, dan perkembangan pasar usaha.",
    scale: [1, 2, 3, 4, 5],
    questions: [
      "Jangkauan pasar usaha berkembang.",
      "Penjualan usaha meningkat.",
      "Utang usaha terkendali.",
      "Arus kas usaha berjalan baik.",
    ],
  },
];

const employeeSections = [
  {
    title: "Organizational Values",
    description: "Nilai dan hubungan kerja dalam lingkungan usaha.",
    scale: [1, 2, 3, 4, 5],
    questions: [
      "Saya merasa nyaman bekerja di lingkungan ini.",
      "Karyawan saling membantu satu sama lain.",
      "Hubungan antar rekan kerja berjalan baik.",
      "Saya merasa dihargai di tempat kerja.",
    ],
  },
  {
    title: "Quality of Workplace",
    description: "Kenyamanan, keamanan, dan beban kerja sehari-hari.",
    scale: [1, 2, 3, 4, 5],
    questions: [
      "Lingkungan kerja nyaman.",
      "Jam kerja sesuai.",
      "Risiko kecelakaan kerja rendah.",
      "Beban kerja sesuai kemampuan.",
    ],
  },
  {
    title: "Leader Involvement",
    description: "Keterlibatan pemimpin dan komunikasi dengan karyawan.",
    scale: [1, 2, 3, 4, 5],
    questions: [
      "Pemimpin bersikap adil.",
      "Pemimpin mendengarkan masukan karyawan.",
      "Pemimpin dekat dengan karyawan.",
    ],
  },
];

function readLocalStorageJSON(key, fallback = {}) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn(`Data ${key} di localStorage tidak dapat dibaca:`, error);
    return fallback;
  }
}

export default function Asesmen() {
  const navigate = useNavigate();

  const profileData = readLocalStorageJSON("profileData", {});
  const userData = readLocalStorageJSON("user", {});
  const role = profileData?.role || "Pemilik";
  const userId = userData?.id_user;
  const sections = role === "Karyawan" ? employeeSections : ownerSections;

  const [lastSavedAssessmentDate, setLastSavedAssessmentDate] = useState(
    localStorage.getItem("lastAssessmentDate") || ""
  );
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const current = sections[step];
  const totalQuestions = sections.reduce(
    (total, section) => total + section.questions.length,
    0
  );
  const answered = Object.keys(answers).length;
  const progress = Math.round((answered / totalQuestions) * 100);
  const currentAnswered = current.questions.filter(
    (_, index) => answers[`${step}-${index}`] != null
  ).length;
  const isStepComplete = currentAnswered === current.questions.length;
  const isLastStep = step === sections.length - 1;

  const handleSelect = (questionIndex, value) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [`${step}-${questionIndex}`]: value,
    }));
    setSubmitError("");
  };

  const handleNext = async () => {
    if (!isStepComplete || isSaving) return;

    if (!isLastStep) {
      setStep((previousStep) => previousStep + 1);
      setSubmitError("");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const resultFactors = sections.map((section, sectionIndex) => {
      const totalScore = section.questions.reduce((total, _, questionIndex) => {
        return total + (answers[`${sectionIndex}-${questionIndex}`] || 0);
      }, 0);

      const maxScale = Math.max(...section.scale);
      const score =
        (totalScore / (section.questions.length * maxScale)) * 100;

      return {
        name: section.title,
        score: Math.round(score),
      };
    });

    const averageScore =
      resultFactors.reduce((total, factor) => total + factor.score, 0) /
      resultFactors.length;

    setIsSaving(true);
    setSubmitError("");

    try {
      // Pertahankan endpoint backend yang digunakan project saat ini.
      const response = await fetch(
        "https://wargalokal.lovestoblog.com/api-sisehat/save_assessment.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id_user: userId,
            role,
            answers,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Server merespons dengan status ${response.status}.`);
      }

      const apiResult = await response.json();

      if (apiResult.status !== "success") {
        throw new Error(
          apiResult.message ||
            "Data asesmen belum berhasil disimpan. Silakan coba kembali."
        );
      }

      if (apiResult.tanggal_simpan) {
        localStorage.setItem("lastAssessmentDate", apiResult.tanggal_simpan);
        setLastSavedAssessmentDate(apiResult.tanggal_simpan);
      }

      const webhookPayload = {
        id_user: userId,
        role,
        answers,
        factors: resultFactors,
        total: Math.round(averageScore),
        tanggal_simpan: apiResult.tanggal_simpan || null,
      };

      try {
        const webhookResponse = await fetch(
          "https://wargalokal.lovestoblog.com/api-sisehat/asesmen-selesai",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(webhookPayload),
          }
        );

        if (!webhookResponse.ok) {
          console.warn(
            `Webhook asesmen merespons dengan status ${webhookResponse.status}.`
          );
        }
      } catch (webhookError) {
        console.warn("Gagal mengirim hasil asesmen ke webhook:", webhookError);
      }

      navigate("/hasil", {
        state: {
          factors: resultFactors,
          total: Math.round(averageScore),
          role,
        },
      });
    } catch (error) {
      console.error("Gagal menyimpan asesmen:", error);
      setSubmitError(
        error.message ||
          "Terjadi kendala saat menyimpan asesmen. Periksa koneksi backend dan coba lagi."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handlePrevious = () => {
    setStep((previousStep) => Math.max(0, previousStep - 1));
    setSubmitError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F4F8F3] text-[#24352B]">
      <NavbarDashboard />

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Page heading */}
        <header className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DCE8DD] bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#176B45]">
              <span className="h-2 w-2 rounded-full bg-[#2E8B57]" />
              WargaLokal <span className="text-[#A7B7AA]">/</span> Asesmen
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#193D2A] sm:text-4xl">
              Kenali kondisi <span className="text-[#2E8B57]">usaha Anda.</span>
            </h1>
            <p className="mt-3 text-sm leading-7 text-[#64756A] sm:text-base">
              Jawab setiap pernyataan sesuai kondisi sebenarnya untuk memahami
              kekuatan dan peluang pengembangan usaha Anda.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#CFE2D2] bg-[#EAF4EC] px-4 py-2.5 text-sm font-bold text-[#176B45]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                d="M12 3.5 14.6 8.8l5.9.9-4.25 4.15 1 5.85L12 16.9l-5.25 2.8 1-5.85L3.5 9.7l5.9-.9L12 3.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
            {role === "Karyawan" ? "Asesmen Karyawan" : "Asesmen Pemilik Usaha"}
          </div>
        </header>

        {/* Progress and section overview */}
        <section className="relative mt-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#145A3A] via-[#176B45] to-[#2E8B57] p-6 text-white shadow-[0_18px_45px_rgba(23,107,69,0.16)] sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[34px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 right-36 h-56 w-56 rounded-full bg-[#A7C957]/10 blur-2xl" />

          <div className="relative grid gap-7 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[11px] font-extrabold tracking-[0.16em] text-white/90">
                TAHAP {String(step + 1).padStart(2, "0")} DARI {String(sections.length).padStart(2, "0")}
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {current.title}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
                {current.description} Pilih jawaban yang paling sesuai dengan
                kondisi usaha Anda.
              </p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 px-6 py-5 text-center backdrop-blur-sm md:min-w-40">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/75">
                Progres asesmen
              </p>
              <p className="mt-1 text-4xl font-extrabold tracking-tight">
                {progress}%
              </p>
              <p className="mt-1 text-xs text-white/75">
                {answered} dari {totalQuestions} jawaban
              </p>
            </div>
          </div>

          <div className="relative mt-7 h-2.5 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-[#C7E58A] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="relative mt-5 grid grid-cols-4 gap-2">
            {sections.map((section, index) => {
              const isCurrent = index === step;
              const isCompleted = index < step;

              return (
                <div key={section.title} className="min-w-0">
                  <div
                    className={`mb-2 h-1.5 rounded-full transition-colors ${
                      isCompleted || isCurrent ? "bg-[#C7E58A]" : "bg-white/20"
                    }`}
                  />
                  <p
                    className={`truncate text-[10px] font-semibold sm:text-xs ${
                      isCurrent ? "text-white" : "text-white/60"
                    }`}
                    title={section.title}
                  >
                    {section.title}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Completion status */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-[#64756A]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF4EC] text-[#176B45]">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>
              <strong className="font-extrabold text-[#193D2A]">
                {currentAnswered}/{current.questions.length}
              </strong>{" "}
              pertanyaan pada bagian ini terjawab
            </span>
          </div>

          {lastSavedAssessmentDate && (
            <p className="w-fit rounded-full border border-[#DCE8DD] bg-white px-4 py-2 text-xs text-[#64756A]">
              Terakhir disimpan:{" "}
              <strong className="font-bold text-[#176B45]">
                {lastSavedAssessmentDate} WIB
              </strong>
            </p>
          )}
        </div>

        {/* Questionnaire card */}
        <section className="mt-5 overflow-hidden rounded-[26px] border border-[#DCE8DD] bg-white shadow-[0_12px_36px_rgba(26,65,42,0.06)]">
          <div className="flex flex-col justify-between gap-3 border-b border-[#E7EFE7] bg-[#F8FBF7] px-5 py-5 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#2E8B57]">
                Bagian {step + 1}
              </p>
              <h3 className="mt-1 text-xl font-extrabold tracking-tight text-[#193D2A]">
                {current.title}
              </h3>
            </div>
            <span className="w-fit rounded-full border border-[#DCE8DD] bg-white px-3.5 py-2 text-xs font-semibold text-[#64756A]">
              {current.scale.length === 3 ? "Skala 1–3" : "Skala 1–5"} · Pilih satu jawaban
            </span>
          </div>

          <div className="divide-y divide-[#EDF2ED] px-5 sm:px-8">
            {current.questions.map((question, index) => {
              const selectedAnswer = answers[`${step}-${index}`];

              return (
                <article
                  key={`${step}-${index}`}
                  className="grid gap-5 py-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center lg:gap-8"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE8DD] bg-[#F0F7F0] text-xs font-extrabold text-[#176B45]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-7 text-[#304638] sm:text-base">
                        {question}
                      </p>
                      {selectedAnswer != null && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#2E8B57]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#2E8B57]" />
                          Jawaban dipilih: {selectedAnswer}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div
                      className="grid gap-2"
                      style={{
                        gridTemplateColumns: `repeat(${current.scale.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {current.scale.map((number) => {
                        const isSelected = selectedAnswer === number;

                        return (
                          <button
                            key={number}
                            type="button"
                            onClick={() => handleSelect(index, number)}
                            aria-label={`Pertanyaan ${index + 1}, nilai ${number}`}
                            aria-pressed={isSelected}
                            className={`flex h-12 items-center justify-center rounded-xl border text-sm font-extrabold transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45] ${
                              isSelected
                                ? "border-[#176B45] bg-[#176B45] text-white shadow-[0_5px_14px_rgba(23,107,69,0.22)]"
                                : "border-[#DCE8DD] bg-white text-[#52665A] hover:border-[#2E8B57] hover:bg-[#F0F7F0] hover:text-[#176B45]"
                            }`}
                          >
                            {number}
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-2 flex justify-between gap-3 text-[10px] font-semibold uppercase tracking-wide text-[#8A9A8E] sm:text-[11px]">
                      <span>
                        {current.scale.length === 3 ? "Tidak" : "Sangat tidak setuju"}
                      </span>
                      <span className="text-right">
                        {current.scale.length === 3 ? "Ya" : "Sangat setuju"}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Save error */}
        {submitError && (
          <div
            role="alert"
            className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800"
          >
            <strong className="font-bold">Belum berhasil menyimpan asesmen.</strong>{" "}
            {submitError}
            <p className="mt-1 text-xs text-red-700">
              Jawaban yang sudah dipilih tetap tersimpan sementara di halaman ini. Periksa koneksi backend, lalu tekan tombol simpan kembali.
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            disabled={step === 0 || isSaving}
            onClick={handlePrevious}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE8DD] bg-white px-6 py-3.5 text-sm font-bold text-[#40594A] transition hover:border-[#B8D2BD] hover:bg-[#F8FBF7] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span aria-hidden="true">←</span> Sebelumnya
          </button>

          <p className="text-center text-xs font-semibold text-[#829286]">
            Bagian {step + 1} dari {sections.length}
          </p>

          <button
            type="button"
            onClick={handleNext}
            disabled={!isStepComplete || isSaving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176B45] px-7 py-3.5 text-sm font-bold text-white shadow-[0_7px_18px_rgba(23,107,69,0.18)] transition hover:-translate-y-0.5 hover:bg-[#145A3A] hover:shadow-[0_10px_22px_rgba(23,107,69,0.22)] disabled:cursor-not-allowed disabled:bg-[#CBD8CE] disabled:text-[#718176] disabled:shadow-none"
          >
            {isSaving ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Menyimpan...
              </>
            ) : isLastStep ? (
              <>Simpan & Lihat Hasil <span aria-hidden="true">→</span></>
            ) : (
              <>Selanjutnya <span aria-hidden="true">→</span></>
            )}
          </button>
        </div>

        <p className="mt-5 text-center text-xs leading-5 text-[#829286]">
          Lengkapi seluruh pertanyaan pada setiap bagian untuk melihat hasil asesmen.
        </p>
      </main>
    </div>
  );
}
