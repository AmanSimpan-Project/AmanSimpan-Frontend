import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Calendar, User, Link2, Share2, Check } from "lucide-react";
import { useDetailArtikel } from "../../../hooks/landing/useArtikel";

export default function DetailArtikel() {
    const { slug } = useParams();
    const { article, relatedArticles } = useDetailArtikel(slug);
    const [copied, setCopied] = useState(false);

    // Otomatis scroll ke atas saat pindah artikel dari sidebar
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [slug]);

    const handleCopyLink = async () => {
        try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        } catch (err) {
        console.error("Gagal menyalin tautan:", err);
        }
    };

    const handleShare = async () => {
        if (navigator.share && article) {
        try {
            await navigator.share({
            title: article.title,
            url: window.location.href,
            });
        } catch {
            // User membatalkan dialog share
        }
        } else {
        handleCopyLink();
        }
    };

    if (!article) {
        return (
        <main className="min-h-[calc(100vh-68px)] w-full bg-[#FFFBF6] px-4 py-16">
            <div className="mx-auto max-w-xl rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
            <h1 className="text-xl font-bold text-slate-900">
                Artikel tidak ditemukan
            </h1>
            <p className="mt-2 text-sm text-slate-500">
                Artikel yang kamu cari mungkin sudah dipindahkan atau dihapus.
            </p>
            <Link
                to="/artikel"
                className="mt-6 inline-block rounded-lg bg-[#FF8D28] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
            >
                Kembali ke Daftar Artikel
            </Link>
            </div>
        </main>
        );
    }

    return (
        <main className="min-h-[calc(100vh-68px)] w-full bg-[#FFFBF6]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-sm font-medium text-slate-700"
            >
            <Link to="/" className="transition-colors hover:text-[#FF8D28]">
                Beranda
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <Link to="/artikel" className="transition-colors hover:text-[#FF8D28]">
                Artikel
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <span className="max-w-[220px] truncate text-slate-900 sm:max-w-md">
                {article.title}
            </span>
            </nav>

            {/* Layout 2 Kolom */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Kolom Kiri: Konten Utama Artikel */}
            <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] lg:col-span-8">
                {/* Gambar Hero Artikel + Badge Kategori */}
                <div className="relative h-60 w-full overflow-hidden bg-gray-100 sm:h-80 md:h-96">
                <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover"
                />
                <span className="absolute bottom-4 left-5 rounded-lg bg-[#FF8D28] px-4 py-1.5 text-xs font-semibold text-white shadow-sm sm:text-sm">
                    {article.category}
                </span>
                </div>

                {/* Isi Artikel */}
                <div className="p-5 sm:p-8">
                <h1 className="text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl lg:text-[34px] lg:leading-tight">
                    {article.title}
                </h1>

                {/* Baris Metadata & Bagikan Artikel */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-5">
                    <div className="flex flex-wrap items-center gap-5 text-sm text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-[#FF8D28]/70" />
                        {article.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <User className="h-4 w-4 text-[#FF8D28]/70" />
                        {article.author}
                    </span>
                    </div>

                    <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-800 sm:text-sm">
                        Bagikan Artikel:
                    </span>
                    <button
                        type="button"
                        onClick={handleCopyLink}
                        title={copied ? "Tautan tersalin!" : "Salin tautan"}
                        aria-label="Salin tautan artikel"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-slate-600 transition-colors hover:bg-orange-100 hover:text-[#FF8D28]"
                    >
                        {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                        <Link2 className="h-3.5 w-3.5" />
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={handleShare}
                        title="Bagikan artikel"
                        aria-label="Bagikan artikel"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-slate-600 transition-colors hover:bg-orange-100 hover:text-[#FF8D28]"
                    >
                        <Share2 className="h-3.5 w-3.5" />
                    </button>
                    </div>
                </div>

                {/* Paragraf Pembuka */}
                <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base sm:leading-7">
                    {article.intro}
                </p>

                {/* Daftar Tips Bernomor */}
                <ol className="mt-5 space-y-3.5">
                    {article.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF8D28] text-xs font-bold text-white">
                        {index + 1}
                        </span>
                        <span className="text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
                        {tip}
                        </span>
                    </li>
                    ))}
                </ol>
                </div>
            </article>

            {/* Kolom Kanan: Sidebar Artikel Lainnya */}
            <aside className="rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] lg:sticky lg:top-24 lg:col-span-4">
                <h2 className="mb-5 text-lg font-bold text-slate-900">
                Artikel Lainnya
                </h2>

                <div className="flex flex-col gap-5">
                {relatedArticles.map((item) => (
                    <Link
                    key={item.id}
                    to={`/artikel/${item.slug}`}
                    className="group flex items-start gap-3.5"
                    >
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                        <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                    <div className="flex flex-col justify-between">
                        <h3 className="line-clamp-3 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#FF8D28]">
                        {item.title}
                        </h3>
                        <span className="mt-1.5 text-xs text-slate-400">
                        {item.date}
                        </span>
                    </div>
                    </Link>
                ))}
                </div>
            </aside>
            </div>
        </div>
        </main>
    );
}