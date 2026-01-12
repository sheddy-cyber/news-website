import { TrendingUp } from 'lucide-react';

export default function TrendingBar({ articles, onArticleClick }) {
  return (
    <div className="bg-gradient-to-r from-[#3e2723] to-[#5d4037] text-[#f5f1e8] py-3">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider whitespace-nowrap font-sans">
            <TrendingUp size={18} /> Trending Now
          </div>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide">
            {articles.map(article => (
              <button
                key={article.id}
                onClick={() => onArticleClick(article)}
                className="whitespace-nowrap px-4 py-1 bg-white/10 rounded-full text-sm hover:bg-white/20 transition-colors"
              >
                {article.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}