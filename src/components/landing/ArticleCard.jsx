import { Link } from "react-router-dom";
import { Calendar, User } from "lucide-react";

export default function ArticleCard({ article }) {
    const { slug, title, category, date, author, image } = article;

    return (
        <Link
        to={`/artikel/${slug}`}
        className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white"
        >
        {/* Thumbnail + Badge Kategori */}
        <div className="relative h-44 w-full overflow-hidden bg-gray-100 sm:h-48">
            <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-lg bg-[#FF8D28] px-3 py-1 text-xs font-medium text-white shadow-sm">
            {category}
            </span>
        </div>

        {/* Konten Card */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
            <h3 className="line-clamp-2 text-base font-bold leading-snug text-slate-900">
            {title}
            </h3>

            <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 shrink-0" />
                {date}
            </span>
            <span className="inline-flex items-center gap-1.5 truncate">
                <User className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{author}</span>
            </span>
            </div>
        </div>
        </Link>
    );
}