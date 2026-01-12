import FeaturedArticle from "../components/FeaturedArticle";
import SidebarArticle from "../components/SidebarArticle";
import ArticleCard from "../components/ArticleCard";
import { getCategoryIcon } from "../utils/helpers";

export default function HomePage({
  articles,
  bookmarks,
  toggleBookmark,
  setSelectedArticle,
  setCurrentPage,
  shareArticle,
}) {
  const featured = articles[0];
  const sidebar = articles.slice(1, 4);
  const categories = ["World", "Technology", "Business", "Health", "Sports"];

  return (
    <>
      {/* Featured and Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        <div className="lg:col-span-2">
          <FeaturedArticle
            article={featured}
            bookmarks={bookmarks}
            toggleBookmark={toggleBookmark}
            setSelectedArticle={setSelectedArticle}
            setCurrentPage={setCurrentPage}
            shareArticle={shareArticle}
          />
        </div>

        <div className="space-y-5">
          {sidebar.map((article) => (
            <SidebarArticle
              key={article.id}
              article={article}
              setSelectedArticle={setSelectedArticle}
              setCurrentPage={setCurrentPage}
            />
          ))}
        </div>
      </div>

      {/* Category Sections */}
      {categories.map((category) => {
        const categoryArticles = articles
          .filter((a) => a.category === category)
          .slice(0, 3);
        if (categoryArticles.length === 0) return null;

        const Icon = getCategoryIcon(category);

        return (
          <div
            key={category}
            className="mb-12 pt-8 border-t-2 border-[#3e2723]"
          >
            <h2 className="text-3xl text-[#3e2723] mb-6 uppercase tracking-wider pb-2 border-b border-[#d7ccc8] flex items-center gap-3">
              <Icon size={28} />
              {category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryArticles.map((article) => (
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
      })}
    </>
  );
}
