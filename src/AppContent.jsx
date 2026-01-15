import { useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import Header from "./components/Header";
import TrendingBar from "./components/TrendingBar";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import ArticlePage from "./pages/ArticlePage";
import SearchResults from "./pages/SearchResults";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";
import NewsletterModal from "./components/NewsletterModal";
import Toast from "./components/Toast";

import {
  setSelectedArticle,
  setSelectedCategory,
  selectAllArticles,
  selectSelectedArticle,
  selectSelectedCategory,
  selectTrendingArticles,
} from "./store/slices/articlesSlice";
import {
  selectCurrentUser,
  selectAuthModalOpen,
  selectAuthTab,
  setAuthModalOpen,
  setAuthTab,
  signIn,
  signUp,
  logout,
} from "./store/slices/authSlice";
import {
  selectCurrentPage,
  selectMobileMenuOpen,
  selectNewsletterModalOpen,
  selectToast,
  setCurrentPage,
  setMobileMenuOpen,
  setNewsletterModalOpen,
  showToast,
  hideToast,
} from "./store/slices/uiSlice";
import {
  toggleBookmark,
  selectBookmarkedArticles,
} from "./store/slices/bookmarksSlice";
import {
  setSearchQuery,
  performSearch,
  clearSearch,
  selectSearchQuery,
  selectSearchResults,
  selectIsSearching,
} from "./store/slices/searchSlice";

export default function AppContent() {
  const dispatch = useDispatch();

  // Selectors
  const articles = useSelector(selectAllArticles);
  const selectedArticle = useSelector(selectSelectedArticle);
  const selectedCategory = useSelector(selectSelectedCategory);
  const trendingArticles = useSelector(selectTrendingArticles);
  const currentUser = useSelector(selectCurrentUser);
  const authModalOpen = useSelector(selectAuthModalOpen);
  const authTab = useSelector(selectAuthTab);
  const currentPage = useSelector(selectCurrentPage);
  const mobileMenuOpen = useSelector(selectMobileMenuOpen);
  const newsletterModalOpen = useSelector(selectNewsletterModalOpen);
  const toast = useSelector(selectToast);
  const bookmarks = useSelector(selectBookmarkedArticles);
  const searchQuery = useSelector(selectSearchQuery);
  const searchResults = useSelector(selectSearchResults);
  const isSearching = useSelector(selectIsSearching);
  const authError = useSelector((state) => state.auth.error);

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        dispatch(hideToast());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, dispatch]);

  // Handlers
  const handleSearch = useCallback(() => {
    if (!searchQuery.trim()) {
      dispatch(
        showToast({ message: "Please enter a search term", type: "error" })
      );
      return;
    }
    dispatch(performSearch({ query: searchQuery, articles }));
    dispatch(setCurrentPage("home"));
  }, [searchQuery, articles, dispatch]);

  const handleClearSearch = useCallback(() => {
    dispatch(clearSearch());
  }, [dispatch]);

  const handleToggleBookmark = useCallback(
    (articleId) => {
      dispatch(toggleBookmark(articleId));
      const isBookmarked = bookmarks.includes(articleId);
      dispatch(
        showToast({
          message: isBookmarked
            ? "Removed from bookmarks"
            : "Added to bookmarks",
          type: "success",
        })
      );
    },
    [bookmarks, dispatch]
  );

  const handleAuth = {
    signIn: useCallback(
      (email, password) => {
        dispatch(signIn({ email, password }));
        if (!authError) {
          dispatch(showToast({ message: "Welcome back!", type: "success" }));
        } else {
          dispatch(showToast({ message: authError, type: "error" }));
        }
      },
      [dispatch, authError]
    ),

    signUp: useCallback(
      (name, email, password) => {
        dispatch(signUp({ name, email, password }));
        if (!authError) {
          dispatch(
            showToast({
              message: "Account created successfully!",
              type: "success",
            })
          );
        } else {
          dispatch(showToast({ message: authError, type: "error" }));
        }
      },
      [dispatch, authError]
    ),

    logout: useCallback(() => {
      dispatch(logout());
      dispatch(
        showToast({ message: "Logged out successfully", type: "success" })
      );
    }, [dispatch]),
  };

  const handleNewsletter = useCallback(
    (email) => {
      const subscriptions = JSON.parse(
        localStorage.getItem("subscriptions") || "[]"
      );
      if (!subscriptions.includes(email)) {
        subscriptions.push(email);
        localStorage.setItem("subscriptions", JSON.stringify(subscriptions));
      }
      dispatch(
        showToast({
          message: "Successfully subscribed to newsletter!",
          type: "success",
        })
      );
      dispatch(setNewsletterModalOpen(false));
    },
    [dispatch]
  );

  const shareArticle = useCallback(
    (article) => {
      if (navigator.share) {
        navigator.share({
          title: article.title,
          text: article.excerpt,
          url: window.location.href,
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        dispatch(
          showToast({ message: "Link copied to clipboard!", type: "success" })
        );
      }
    },
    [dispatch]
  );

  const navigateTo = useCallback(
    (page, category = null) => {
      dispatch(setCurrentPage(page));
      dispatch(setSelectedCategory(category));
      dispatch(clearSearch());
      dispatch(setMobileMenuOpen(false));
    },
    [dispatch]
  );

  const handleArticleClick = useCallback(
    (article) => {
      dispatch(setSelectedArticle(article));
      dispatch(setCurrentPage("article"));
    },
    [dispatch]
  );

  const getCategoryArticles = useCallback(
    (category) => {
      return articles.filter((a) => a.category === category);
    },
    [articles]
  );

  return (
    <div className="min-h-screen bg-[#f5f1e8]">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={(query) => dispatch(setSearchQuery(query))}
        handleSearch={handleSearch}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={(open) => dispatch(setMobileMenuOpen(open))}
        currentUser={currentUser}
        setAuthModalOpen={(open) => dispatch(setAuthModalOpen(open))}
        handleLogout={handleAuth.logout}
        navigateTo={navigateTo}
      />

      <TrendingBar
        articles={trendingArticles}
        onArticleClick={handleArticleClick}
      />

      <main className="max-w-6xl mx-auto px-5 py-10">
        {currentPage === "home" && !isSearching && (
          <HomePage
            articles={articles}
            bookmarks={bookmarks}
            toggleBookmark={handleToggleBookmark}
            setSelectedArticle={(article) =>
              dispatch(setSelectedArticle(article))
            }
            setCurrentPage={(page) => dispatch(setCurrentPage(page))}
            shareArticle={shareArticle}
          />
        )}

        {currentPage === "home" && isSearching && (
          <SearchResults
            results={searchResults}
            query={searchQuery}
            clearSearch={handleClearSearch}
            bookmarks={bookmarks}
            toggleBookmark={handleToggleBookmark}
            setSelectedArticle={(article) =>
              dispatch(setSelectedArticle(article))
            }
            setCurrentPage={(page) => dispatch(setCurrentPage(page))}
            shareArticle={shareArticle}
          />
        )}

        {currentPage === "category" && (
          <CategoryPage
            category={selectedCategory}
            articles={getCategoryArticles(selectedCategory)}
            bookmarks={bookmarks}
            toggleBookmark={handleToggleBookmark}
            setSelectedArticle={(article) =>
              dispatch(setSelectedArticle(article))
            }
            setCurrentPage={(page) => dispatch(setCurrentPage(page))}
            shareArticle={shareArticle}
          />
        )}

        {currentPage === "article" && selectedArticle && (
          <ArticlePage
            article={selectedArticle}
            bookmarks={bookmarks}
            toggleBookmark={handleToggleBookmark}
            setCurrentPage={(page) => dispatch(setCurrentPage(page))}
            shareArticle={shareArticle}
          />
        )}
      </main>

      <Footer
        onCategoryClick={(cat) => navigateTo("category", cat)}
        onNewsletterClick={() => dispatch(setNewsletterModalOpen(true))}
      />

      {authModalOpen && (
        <AuthModal
          authTab={authTab}
          setAuthTab={(tab) => dispatch(setAuthTab(tab))}
          onSignIn={handleAuth.signIn}
          onSignUp={handleAuth.signUp}
          onClose={() => dispatch(setAuthModalOpen(false))}
        />
      )}

      {newsletterModalOpen && (
        <NewsletterModal
          onSubscribe={handleNewsletter}
          onClose={() => dispatch(setNewsletterModalOpen(false))}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
