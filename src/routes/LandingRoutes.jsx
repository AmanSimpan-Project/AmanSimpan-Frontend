import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "../components/landing/Navbar";
import Beranda from "../pages/landing/beranda/Beranda";

function LandingLayout() {
    return (
        <div className="min-h-screen bg-white">
        <Navbar />
        <Outlet />
        </div>
    );
    }

    export default function LandingRoutes() {
    return (
        <Routes>
        <Route element={<LandingLayout />}>
            <Route path="/" element={<Beranda />} />
        </Route>
        </Routes>
    );
}