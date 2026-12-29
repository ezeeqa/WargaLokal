export default function Privasi() {
  return (
    <div className="min-h-screen bg-[#F4F8F3] px-4 py-10 sm:px-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#DCE8DD] bg-white p-6 shadow-sm sm:p-8 md:p-10">
        <div className="mb-4 flex justify-center">
          <span className="rounded-full bg-[#EAF4EC] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#176B45]">
            WargaLokal / Informasi
          </span>
        </div>

        <h1 className="text-center text-2xl font-bold text-[#20372A] md:text-3xl">
          Kebijakan Privasi
        </h1>

        <p className="mt-4 text-center text-sm leading-relaxed text-[#647568] sm:text-base">
          Kebijakan ini menjelaskan bagaimana WargaLokal mengelola dan melindungi
          data pengguna dalam penggunaan platform.
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#647568] sm:text-base">
          <section>
            <h2 className="mb-2 font-semibold text-[#176B45]">
              1. Data yang Dikumpulkan
            </h2>
            <p>
              WargaLokal dapat mengumpulkan data seperti informasi akun, profil
              UMKM, hasil asesmen, dan data lain yang pengguna masukkan ke dalam
              sistem untuk mendukung proses analisis bisnis.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-semibold text-[#176B45]">
              2. Penggunaan Data
            </h2>
            <p>
              Data digunakan untuk menampilkan hasil asesmen, rekomendasi,
              perbandingan performa, serta membantu pengguna memahami kondisi
              bisnisnya secara lebih terarah.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-semibold text-[#176B45]">
              3. Penyimpanan Data
            </h2>
            <p>
              Sebagian data dapat disimpan pada perangkat pengguna melalui
              browser, seperti localStorage, dan sebagian lainnya dapat disimpan
              pada server apabila fitur backend telah diaktifkan.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-semibold text-[#176B45]">
              4. Keamanan Data
            </h2>
            <p>
              WargaLokal berupaya menjaga keamanan data pengguna dengan membatasi
              penggunaan data hanya untuk kebutuhan aplikasi dan pengembangan
              layanan.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-semibold text-[#176B45]">
              5. Persetujuan Pengguna
            </h2>
            <p>
              Dengan menggunakan WargaLokal, pengguna dianggap memahami dan
              menyetujui penggunaan data sesuai kebijakan privasi ini.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
