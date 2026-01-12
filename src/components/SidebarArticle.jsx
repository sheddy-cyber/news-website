import { User } from "lucide-react";

export default function SidebarArticle({
  article,
  setSelectedArticle,
  setCurrentPage,
}) {
  return (
    <div className="bg-[#faf8f3] border border-[#d7ccc8] p-5 transition-shadow hover:shadow-lg">
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-36 object-cover mb-4 cursor-pointer"
        onClick={() => {
          setSelectedArticle(article);
          setCurrentPage("article");
        }}
      />

      <span className="inline-block bg-[#3e2723] text-[#f5f1e8] px-3 py-1 text-xs uppercase tracking-wider mb-3 font-sans">
        {article.category}
      </span>

      <h3
        className="text-lg leading-tight mb-2 text-[#3e2723] cursor-pointer hover:underline"
        onClick={() => {
          setSelectedArticle(article);
          setCurrentPage("article");
        }}
      >
        {article.title}
      </h3>

      <div className="flex items-center gap-1 text-xs text-[#5d4037] italic">
        <User size={14} />
        {article.author}
      </div>
    </div>
  );
}
