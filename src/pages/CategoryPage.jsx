import ArticleCard from "../components/ArticleCard";
import { getCategoryIcon } from "../utils/helpers";

export default function CategoryPage({
  category,
  articles,
  bookmarks,
  toggleBookmark,
  setSelectedArticle,
  setCurrentPage,
  shareArticle,
}) {
  const iconElement = getCategoryIcon(category);

  if (!category) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl text-[#3e2723] mb-4 font-serif">
          Category Not Found
        </h2>
        <p className="text-[#5d4037]">
          Please select a category from the navigation.
        </p>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="text-center py-20">
        {iconElement}
        <h2 className="text-3xl text-[#3e2723] mb-4 font-serif flex items-center justify-center gap-3">
          {iconElement}
          {category}
        </h2>
        <p className="text-[#5d4037]">No articles found in this category.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 pb-4 border-b-2 border-[#3e2723]">
        <h2 className="text-4xl text-[#3e2723] uppercase tracking-wider font-serif flex items-center gap-3">
          {iconElement}
          {category}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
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
    </div>
  );
}
