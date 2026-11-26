import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import logo from "../../assets/logo/logo.svg";

export default function Navbar() {
    const [searchQuery, setSearchQuery] = useState("");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
        navigate(`/artikel?search=${encodeURIComponent(searchQuery.trim())}`);
        setIsMobileMenuOpen(false);
        }
    };

    const navLinkClass = ({ isActive }) =>
        `py-1 text-sm transition-colors ${
        isActive
            ? "border-b-2 border-[#FF8D29] font-semibold text-slate-900"
            : "font-medium text-slate-600 hover:text-slate-900"
        }`;

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            {/* Kiri: Logo & Menu Navigasi */}
            <div className="flex items-center gap-18">
            <Link to="/" className="flex items-center gap-2.5">
                <img
                src={logo}
                alt="Logo AmanSimpan"
                className="h-8 w-auto shrink-0 object-contain"
                />
            </Link>

            {/* Nav Links Desktop */}
            <nav className="hidden items-center gap-7 md:flex">
                <NavLink to="/" end className={navLinkClass}>
                Beranda
                </NavLink>
                <NavLink to="/artikel" className={navLinkClass}>
                Artikel
                </NavLink>
            </nav>
            </div>

            {/*Search Bar & Auth Buttons (Desktop) */}
            <div className="hidden items-center gap-3 md:flex">
            <form onSubmit={handleSearch} className="relative w-64 lg:w-80">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari artikel..."
                className="w-full rounded-sm border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 placeholder:text-gray-400 focus:[#FF8D29] focus:outline-none focus:ring-1 focus:ring-[#FF8D29]"
                />
            </form>

            <Link
                to="/login"
                className="rounded-sm border border-[#FF8D29] px-5 py-3 text-sm font-medium text-[#FF8D29] transition-colors hover:bg-orange-50"
            >
                Login
            </Link>
            <Link
                to="/registrasi"
                className="rounded-sm bg-[#FF8D29] px-5 py-3 text-sm font-medium text-white transition-colors hover:[#FF8D29]"
            >
                Registrasi
            </Link>
            </div>

            {/* Tombol Hamburger (Mobile) */}
            <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-gray-100 md:hidden"
            aria-label="Toggle Menu"
            >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}''
            </button>
        </div>

        {/* Dropdown Menu Mobile */}
        {isMobileMenuOpen && (
            <div className="border-t border-gray-100 bg-white px-4 py-4 md:hidden">
            <form onSubmit={handleSearch} className="relative mb-4">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari artikel..."
                className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-4 text-sm text-slate-700 focus:border-orange-500 focus:outline-none"
                />
            </form>

            <nav className="flex flex-col gap-3 border-b border-gray-100 pb-4">
                <NavLink
                to="/"
                end
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                    `text-sm ${isActive ? "font-semibold text-[#FF8D29]" : "text-slate-600"}`
                }
                >
                Beranda
                </NavLink>
                <NavLink
                to="/artikel"
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                    `text-sm ${isActive ? "font-semibold text-[#FF8D29]" : "text-slate-600"}`
                }
                >
                Artikel
                </NavLink>
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-lg border border-[#FF8D29] py-2 text-center text-sm font-medium text-[#FF8D29]"
                >
                Login
                </Link>
                <Link
                to="/registrasi"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-lg bg-[#FF8D29] py-2 text-center text-sm font-medium text-white"
                >
                Registrasi
                </Link>
            </div>
            </div>
        )}
        </header>
    );
}