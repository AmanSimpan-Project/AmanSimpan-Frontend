import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "../components/landing/Navbar";
import Beranda from "../pages/landing/beranda/Beranda";
import DaftarArtikel from "../pages/landing/artikel/DaftarArtikel";
import DetailArtikel from "../pages/landing/artikel/DetailArtikel";
import Footer from "../components/globalComponent/Footer";

function LandingLayout() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
}

export default function LandingRoutes() {
    return (
        <Routes>
            <Route element={<LandingLayout />}>
                <Route path="/" element={<Beranda />} />
                <Route path="/artikel" element={<DaftarArtikel />} />
                <Route path="/artikel/:slug" element={<DetailArtikel />} />
            </Route>
        </Routes>
    );
}