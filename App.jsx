
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/landing";
import Login from "./pages/login";
import Registrasi from "./pages/registrasi";
import Beranda from "./pages/beranda";
import Profil from "./pages/profile";
import Asesmen from "./pages/asesmen";
import Hasil from "./pages/hasil";
import ProfilSelesai from "./pages/profilSelesai";
import Settings from "./pages/settings";
import EditProfile from "./pages/EditProfil";
import Perbandingan from "./pages/perbandingan";
import Rekomendasi from "./pages/rekomendasi";
import Eksplorasi from "./pages/eksplorasi";
import DetailUMKM from "./pages/detailumkm";
import Privasi from "./pages/Privasi";
import SyaratKetentuan from "./pages/SyaratKetentuan";
import Kontak from "./pages/Kontak";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman Publik */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registrasi" element={<Registrasi />} />

        {/* Dashboard WargaLokal */}
        <Route path="/beranda" element={<Beranda />} />
        <Route path="/asesmen" element={<Asesmen />} />
        <Route path="/hasil" element={<Hasil />} />
        <Route path="/rekomendasi" element={<Rekomendasi />} />
        <Route path="/perbandingan" element={<Perbandingan />} />
        <Route path="/eksplorasi" element={<Eksplorasi />} />
        <Route path="/detailumkm" element={<DetailUMKM />} />

        {/* Profil Pengguna */}
        <Route path="/profile" element={<Profil />} />
        <Route path="/profil" element={<EditProfile />} />
        <Route path="/profil-selesai" element={<ProfilSelesai />} />
        <Route path="/settings" element={<Settings />} />

        {/* Informasi */}
        <Route path="/privasi" element={<Privasi />} />
        <Route path="/syarat-ketentuan" element={<SyaratKetentuan />} />
        <Route path="/kontak" element={<Kontak />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
