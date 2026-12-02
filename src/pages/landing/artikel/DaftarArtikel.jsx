import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronDown, X } from "lucide-react";
import ArticleCard from "../../../components/landing/ArticleCard";
import { useArtikel } from "../../../hooks/landing/useArtikel";

const CATEGORIES = ["Semua"];

export default function DaftarArtikel() {
    const [searchParams, setSearchParams] = useSearchParams();
    const searchQuery = searchParams.get("search") || "";

    const [selectedCategory, setSelectedCategory] = useState("Semua");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    const { articles } = useArtikel({
        category: selectedCategory,
        search: searchQuery,
    });

    // Tutup dropdown otomatis jika klik di luar area tombol
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleClearSearch = () => {
        searchParams.delete("search");
        setSearchParams(searchParams);
    };

    return (
        <main className="min-h-[calc(100vh-68px)] w-full bg-[#FFFBF6]">
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                {/* Header: Judul & Dropdown Kategori */}
                <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Daftar Artikel
                        </h1>
                        <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-500">
                            Temukan berbagai tips dan informasi seputar penyimpanan dan
                            perawatan barang.
                        </p>
                    </div>

                    {/* Dropdown Kategori */}
                    <div className="relative self-start sm:self-center" ref={dropdownRef}>
                        <button
                            type="button"
                            onClick={() => setIsDropdownOpen((prev) => !prev)}
                            className="flex min-w-[145px] items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-orange-300"
                        >
                            <span>
                                {selectedCategory === "Semua" ? "Kategori" : selectedCategory}
                            </span>
                            <ChevronDown
                                className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {isDropdownOpen && (
                            <div className="absolute right-0 z-20 mt-2 w-48 overflow-hidden rounded-xl border border-gray-100 bg-white py-1.5 shadow-lg">
                                {CATEGORIES.map((category) => (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() => {
                                            setSelectedCategory(category);
                                            setIsDropdownOpen(false);
                                        }}
                                        className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition-colors ${selectedCategory === category
                                                ? "bg-orange-50 font-semibold text-[#FF8D28]"
                                                : "text-slate-700 hover:bg-gray-50"
                                            }`}
                                    >
                                        <span>
                                            {category === "Semua" ? "Semua Kategori" : category}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Info Filter Pencarian Aktif (muncul jika user mencari lewat search bar) */}
                {searchQuery && (
                    <div className="mb-6 flex items-center gap-2 text-sm text-slate-600">
                        <span>
                            Menampilkan hasil pencarian untuk{" "}
                            <strong className="text-slate-900">"{searchQuery}"</strong>
                        </span>
                        <button
                            type="button"
                            onClick={handleClearSearch}
                            className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700 hover:bg-orange-200"
                        >
                            Hapus
                            <X className="h-3 w-3" />
                        </button>
                    </div>
                )}

                {/* Grid Daftar Artikel */}
                {articles.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {articles.map((article) => (
                            <ArticleCard key={article.id} article={article} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
                        <p className="text-base font-semibold text-slate-800">
                            Artikel tidak ditemukan
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                            Coba ubah kata kunci pencarian atau pilih kategori lainnya.
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}