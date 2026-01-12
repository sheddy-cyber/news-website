import {
  User,
  Clock,
  Eye,
  Bookmark,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Link as LinkIcon,
  ArrowLeft,
} from "lucide-react";
import { formatDate, formatViews } from "../utils/helpers";

export default function ArticlePage({
  article,
  bookmarks,
  toggleBookmark,
  setCurrentPage,
  shareArticle,
}) {
  const isBookmarked = bookmarks.includes(article.id);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  return (
    <div className="max-w-4xl mx-auto bg-[#faf8f3] p-8 md:p-12 border border-[#d7ccc8] shadow-md rounded">
      {/* Article Header */}
      <div className="mb-8 pb-8 border-b-2 border-[#d7ccc8]">
        <span className="inline-block bg-[#3e2723] text-[#f5f1e8] px-3 py-1 text-xs uppercase tracking-wider mb-4 font-sans">
          {article.category}
        </span>

        <h1 className="text-4xl md:text-5xl leading-tight mb-5 text-[#3e2723] font-serif">
          {article.title}
        </h1>

        <div className="flex items-center gap-4 text-sm text-[#5d4037] italic mb-5 flex-wrap">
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

        <div className="flex gap-2">
          <button
            onClick={() => toggleBookmark(article.id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm border rounded transition-all ${
              isBookmarked
                ? "bg-[#3e2723] text-[#f5f1e8] border-[#3e2723]"
                : "bg-transparent text-[#2c1810] border-[#d7ccc8] hover:bg-[#f5f1e8] hover:border-[#5d4037]"
            }`}
          >
            <Bookmark size={16} />
            {isBookmarked ? "Bookmarked" : "Bookmark"}
          </button>

          <button
            onClick={() => shareArticle(article)}
            className="flex items-center gap-2 px-4 py-2 text-sm border border-[#d7ccc8] bg-transparent text-[#2c1810] rounded hover:bg-[#f5f1e8] hover:border-[#5d4037] transition-all"
          >
            <Share2 size={16} />
            Share
          </button>
        </div>
      </div>

      {/* Article Image */}
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-96 object-cover my-8 border border-[#d7ccc8] rounded"
      />

      {/* Article Body */}
      <div className="text-lg leading-relaxed">
        {article.content.split("\n\n").map((paragraph, index) => (
          <p key={index} className="mb-5 text-justify">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Share Section */}
      <div className="my-10 p-8 bg-[#f5f1e8] rounded text-center">
        <h3 className="text-xl mb-5 text-[#3e2723] flex items-center justify-center gap-2 font-serif">
          <Share2 size={20} />
          Share This Article
        </h3>
        <div className="flex gap-3 justify-center flex-wrap">
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2 bg-[#3e2723] text-[#f5f1e8] rounded text-sm hover:bg-[#5d4037] transition-colors"
          >
            <Facebook size={18} />
            Facebook
          </a>
          <a
            href={`https://twitter.com/intent/tweet?url=${
              window.location.href
            }&text=${encodeURIComponent(article.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2 bg-[#3e2723] text-[#f5f1e8] rounded text-sm hover:bg-[#5d4037] transition-colors"
          >
            <Twitter size={18} />
            Twitter
          </a>
          <a
            href={`https://www.linkedin.com/shareArticle?mini=true&url=${
              window.location.href
            }&title=${encodeURIComponent(article.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2 bg-[#3e2723] text-[#f5f1e8] rounded text-sm hover:bg-[#5d4037] transition-colors"
          >
            <Linkedin size={18} />
            LinkedIn
          </a>
          <button
            onClick={copyLink}
            className="flex items-center gap-2 px-5 py-2 bg-[#3e2723] text-[#f5f1e8] rounded text-sm hover:bg-[#5d4037] transition-colors"
          >
            <LinkIcon size={18} />
            Copy Link
          </button>
        </div>
      </div>

      {/* Back Link */}
      <button
        onClick={() => setCurrentPage("home")}
        className="flex items-center gap-2 mt-10 text-[#5d4037] text-sm uppercase tracking-wider hover:underline"
      >
        <ArrowLeft size={16} />
        Back to Homepage
      </button>
    </div>
  );
}
