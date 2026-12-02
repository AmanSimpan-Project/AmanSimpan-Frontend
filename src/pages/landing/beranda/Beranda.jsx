import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import bendaImg from "../../../assets/image/benda.svg";
import ArticleCard from "../../../components/landing/ArticleCard";
import { useArtikel } from "../../../hooks/landing/useArtikel";

export default function Beranda() {
    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();
    const { articles } = useArtikel({ limit: 3 });

    const handleHeroSearch = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
        navigate(`/artikel?search=${encodeURIComponent(keyword.trim())}`);
        }
    };

    return (
        <main className="w-full">
        {/* Hero Section */}
        <section className="w-full bg-gradient-to-r from-[#FFFFFF] from-[#FDEBE3] to-[#FF8D28]/35">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8">
            {/* Kolom Kiri: Teks & Search Bar */}
            <div className="lg:col-span-6">
                {/* Badge Selamat Datang */}
                <div className="mb-8 inline-flex items-center gap-2.5 rounded-full bg-[#FB930080] px-8 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF8D29]" />
                        <span className="text-xl font-medium text-black">
                            Selamat Datang di AmanSimpan
                        </span>
                </div>

                {/* Judul Utama */}
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-black sm:text-4xl lg:text-[42px] lg:leading-[1.2]">
                Informasi <span className="text-[#FF8D29]">Penyimpanan</span>
                <br />
                dan <span className="text-[#FF8D29]">Perawatan</span> Barang
                </h1>

                {/* Deskripsi */}
                <p className="mt-4 max-w-sm text-base leading-relaxed text-black sm:text-xl">
                Temukan tips dan pengalaman terbaik untuk menyimpan dan merawat
                berbagai jenis barang dengan aman dan awet.
                </p>

                {/* Input Pencarian Hero */}
                <form
                onSubmit={handleHeroSearch}
                className="mt-8 flex max-w-md items-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
                    <input
                        type="text"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        placeholder="Cari artikel atau kategori..."
                        className="w-full bg-transparent px-3.5 py-2 text-sm text-slate-700 placeholder:text-gray-400 focus:outline-none"
                    />
                    <button
                        type="submit"
                        aria-label="Cari artikel"
                        className="flex h-10 w-15 shrink-0 items-center justify-center rounded-lg bg-[#FF8D29] text-white transition-colors hover:bg-orange-600"
                    >
                        <Search className="h-4 w-4" />
                    </button>
                </form>
            </div>

            {/* gambar sebelahh kanan */}
            <div className="flex justify-center lg:col-span-6 lg:justify-end">
                <img
                src={bendaImg}
                alt="Ilustrasi Penyimpanan dan Perawatan Barang AmanSimpan"
                className="w-full max-w-md object-contain drop-shadow-sm lg:max-w-lg"
                />
            </div>
            </div>
        </section>

        {/* Artikel */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Artikel Terbaru
            </h2>
            <Link
                to="/artikel"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors hover:text-[#FF8D29]"
            >
                Lihat Semua
                <ArrowRight className="h-4 w-4" />
            </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
            ))}
            </div>
        </section>
        </main>
    );
}