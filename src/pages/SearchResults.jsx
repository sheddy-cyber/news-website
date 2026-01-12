import { X, Search } from "lucide-react";
import ArticleCard from "../components/ArticleCard";

export default function SearchResults({
  results,
  query,
  clearSearch,
  bookmarks,
  toggleBookmark,
  setSelectedArticle,
  setCurrentPage,
  shareArticle,
}) {
  return (
    <div>
      {/* Search Results Header */}
      <div className="flex justify-between items-center mb-8 pb-4 border-b-2 border-[#3e2723]">
        <h2 className="text-3xl text-[#3e2723] font-serif">
          Search Results for "{query}" ({results.length})
        </h2>
        <button
          onClick={clearSearch}
          className="flex items-center gap-2 px-4 py-2 bg-[#5d4037] text-[#f5f1e8] text-sm rounded hover:bg-[#3e2723] transition-colors"
        >
          <X size={16} />
          Clear Search
        </button>
      </div>

      {/* Results or No Results */}
      {results.length === 0 ? (
        <div className="text-center py-20">
          <Search
            size={64}
            className="mx-auto mb-6 text-[#5d4037] opacity-50"
          />
          <h3 className="text-2xl text-[#3e2723] mb-3 font-serif">
            No results found
          </h3>
          <p className="text-[#5d4037]">
            Try different keywords or browse our categories
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              bookmarks={bookmarks}
              toggleBookmark={toggleBookmark}
              setSelectedArticle={setSelectedArticle}
              setCurrentPage={setCurrentPage}
              shareArticle={shareArticle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
