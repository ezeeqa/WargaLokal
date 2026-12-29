import { useState } from "react";

export default function Kontak() {
  // WADAH BACKEND
  // Isi endpoint jika backend kontak WargaLokal sudah tersedia.
  // Contoh: const CONTACT_ENDPOINT = "https://wargalokal.lovestoblog.com/api-sisehat/contact.php";
  const CONTACT_ENDPOINT = "";

  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    pesan: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.nama.trim() === "" ||
      formData.email.trim() === "" ||
      formData.pesan.trim() === ""
    ) {
      alert("Semua kolom wajib diisi.");
      return;
    }

    try {
      setIsSending(true);

      // Simpan sementara di frontend agar form tetap berfungsi.
      const oldMessages =
        JSON.parse(localStorage.getItem("contact_messages")) || [];

      localStorage.setItem(
        "contact_messages",
        JSON.stringify([
          ...oldMessages,
          {
            ...formData,
            createdAt: new Date().toISOString(),
          },
        ])
      );

      // Backend akan dipanggil hanya jika endpoint sudah diisi.
      if (CONTACT_ENDPOINT.trim() !== "") {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const result = await response.json().catch(() => null);

        if (!response.ok || result?.success === false) {
          throw new Error(result?.message || "Gagal mengirim pesan.");
        }
      }

      setShowSuccess(true);

      setFormData({
        nama: "",
        email: "",
        pesan: "",
      });

      setTimeout(() => {
        setShowSuccess(false);
      }, 1800);
    } catch (error) {
      alert(error.message || "Terjadi kesalahan saat mengirim pesan.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F8F3] px-4 py-10 sm:px-6 md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
        {/* INFO */}
        <div className="rounded-2xl border border-[#DCE8DD] bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-4 inline-flex rounded-full bg-[#EAF4EC] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#176B45]">
            WargaLokal / Bantuan
          </div>

          <h1 className="text-2xl font-bold text-[#20372A] md:text-3xl">
            Kontak Kami
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-[#647568] sm:text-base">
            Hubungi tim WargaLokal jika Anda memiliki pertanyaan, kendala
            penggunaan aplikasi, atau membutuhkan informasi lebih lanjut.
          </p>

          <div className="mt-8 space-y-4 text-sm text-[#647568] sm:text-base">
            <div className="rounded-xl bg-[#F4F8F3] p-4">
              <p className="font-semibold text-[#176B45]">Email</p>
              <p className="mt-1">support@wargalokal.id</p>
            </div>

            <div className="rounded-xl bg-[#F4F8F3] p-4">
              <p className="font-semibold text-[#176B45]">Jam Layanan</p>
              <p className="mt-1">Senin - Jumat, 09.00 - 17.00 WIB</p>
            </div>

            <div className="rounded-xl bg-[#F4F8F3] p-4">
              <p className="font-semibold text-[#176B45]">Layanan</p>
              <p className="mt-1">
                Bantuan akun, profil UMKM, asesmen, rekomendasi, dan
                penggunaan dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div className="rounded-2xl border border-[#DCE8DD] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-[#20372A]">
            Kirim Pesan
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-[#647568]">
            Isi formulir berikut untuk menyampaikan pertanyaan atau kendala.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="nama"
                className="text-sm font-medium text-[#315B40]"
              >
                Nama
              </label>
              <input
                id="nama"
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleChange}
                placeholder="Masukkan nama Anda"
                className="mt-2 w-full rounded-lg border border-[#DCE8DD] bg-white p-3 text-[#20372A] outline-none transition placeholder:text-[#9AA99D] focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-[#315B40]"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Masukkan email Anda"
                className="mt-2 w-full rounded-lg border border-[#DCE8DD] bg-white p-3 text-[#20372A] outline-none transition placeholder:text-[#9AA99D] focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20"
              />
            </div>

            <div>
              <label
                htmlFor="pesan"
                className="text-sm font-medium text-[#315B40]"
              >
                Pesan
              </label>
              <textarea
                id="pesan"
                name="pesan"
                value={formData.pesan}
                onChange={handleChange}
                placeholder="Tulis pesan Anda"
                rows="5"
                className="mt-2 w-full resize-none rounded-lg border border-[#DCE8DD] bg-white p-3 text-[#20372A] outline-none transition placeholder:text-[#9AA99D] focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full rounded-lg bg-[#176B45] py-3 font-semibold text-white transition hover:bg-[#125638] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSending ? "Mengirim..." : "Kirim Pesan"}
            </button>
          </form>
        </div>
      </div>

      {/* POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#20372A]/40 px-4">
          <div className="w-full max-w-sm rounded-2xl border border-[#DCE8DD] bg-white p-6 text-center shadow-xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF4EC] text-2xl text-[#176B45]">
              ✓
            </div>

            <h2 className="text-lg font-semibold text-[#20372A]">
              Pesan Berhasil Dikirim
            </h2>

            <p className="mt-2 text-sm text-[#647568]">
              Terima kasih, pesan Anda sudah kami terima.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
