import { User, Clock, Eye, Bookmark, Share2 } from "lucide-react";
import { formatDate, formatViews } from "../utils/helpers";

export default function ArticleCard({
  article,
  bookmarks,
  toggleBookmark,
  setSelectedArticle,
  setCurrentPage,
  shareArticle,
}) {
  const isBookmarked = bookmarks.includes(article.id);

  return (
    <div className="bg-[#faf8f3] border border-[#d7ccc8] rounded transition-shadow hover:shadow-lg overflow-hidden">
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-48 object-cover cursor-pointer"
        onClick={() => {
          setSelectedArticle(article);
          setCurrentPage("article");
        }}
      />
      <div className="p-5">
        <span className="inline-block bg-[#3e2723] text-[#f5f1e8] px-3 py-1 text-xs uppercase tracking-wider mb-3 font-sans">
          {article.category}
        </span>

        <h3
          className="text-xl leading-tight mb-2 cursor-pointer hover:underline text-[#3e2723]"
          onClick={() => {
            setSelectedArticle(article);
            setCurrentPage("article");
          }}
        >
          {article.title}
        </h3>

        <div className="flex items-center gap-3 text-xs text-[#5d4037] italic mb-3 flex-wrap">
          <span className="flex items-center gap-1">
            <User size={14} />
            {article.author}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={14} />
            {formatDate(article.date)}
          </span>
          {article.views && (
            <span className="flex items-center gap-1">
              <Eye size={14} />
              {formatViews(article.views)}
            </span>
          )}
        </div>

        <p className="text-sm mb-4 text-[#2c1810]">{article.excerpt}</p>

        <div className="flex gap-2 mb-3">
          <button
            onClick={() => toggleBookmark(article.id)}
            className={`flex items-center gap-1 px-3 py-2 text-xs border rounded transition-all ${
              isBookmarked
                ? "bg-[#3e2723] text-[#f5f1e8] border-[#3e2723]"
                : "bg-transparent text-[#2c1810] border-[#d7ccc8] hover:bg-[#f5f1e8] hover:border-[#5d4037]"
            }`}
          >
            <Bookmark size={16} />
            {isBookmarked ? "Saved" : "Save"}
          </button>

          <button
            onClick={() => shareArticle(article)}
            className="flex items-center gap-1 px-3 py-2 text-xs border border-[#d7ccc8] bg-transparent text-[#2c1810] rounded hover:bg-[#f5f1e8] hover:border-[#5d4037] transition-all"
          >
            <Share2 size={16} />
            Share
          </button>
        </div>

        <button
          onClick={() => {
            setSelectedArticle(article);
            setCurrentPage("article");
          }}
          className="inline-block px-6 py-2 bg-[#3e2723] text-[#f5f1e8] text-sm uppercase tracking-wider font-sans rounded hover:bg-[#5d4037] transition-colors"
        >
          Read More
        </button>
      </div>
    </div>
  );
}
