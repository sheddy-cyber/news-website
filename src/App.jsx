import { useState } from "react";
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
import { newsData } from "./data/newsData";
import "./styles/globals.css";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState("signin");
  const [newsletterModalOpen, setNewsletterModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    const user = localStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
  });
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem("bookmarks");
    return saved ? JSON.parse(saved) : [];
  });
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      showToast("Please enter a search term", "error");
      return;
    }

    const results = newsData.articles.filter(
      (article) =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setSearchResults(results);
    setIsSearching(true);
    setCurrentPage("home");
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setIsSearching(false);
  };

  const toggleBookmark = (articleId) => {
    let newBookmarks;
    if (bookmarks.includes(articleId)) {
      newBookmarks = bookmarks.filter((id) => id !== articleId);
      showToast("Removed from bookmarks");
    } else {
      newBookmarks = [...bookmarks, articleId];
      showToast("Added to bookmarks");
    }
    setBookmarks(newBookmarks);
    localStorage.setItem("bookmarks", JSON.stringify(newBookmarks));
  };

  const handleAuth = {
    signIn: (email, password) => {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        setCurrentUser(user);
        localStorage.setItem("currentUser", JSON.stringify(user));
        setAuthModalOpen(false);
        showToast("Welcome back!");
        return true;
      }
      showToast("Invalid credentials", "error");
      return false;
    },
    signUp: (name, email, password) => {
      const users = JSON.parse(localStorage.getItem("users") || "[]");

      if (users.find((u) => u.email === email)) {
        showToast("Email already registered", "error");
        return false;
      }

      const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        createdAt: new Date().toISOString(),
      };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      setCurrentUser(newUser);
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      setAuthModalOpen(false);
      showToast("Account created successfully!");
      return true;
    },
    logout: () => {
      setCurrentUser(null);
      localStorage.removeItem("currentUser");
      showToast("Logged out successfully");
    },
  };

  const handleNewsletter = (email) => {
    const subscriptions = JSON.parse(
      localStorage.getItem("subscriptions") || "[]"
    );
    if (!subscriptions.includes(email)) {
      subscriptions.push(email);
      localStorage.setItem("subscriptions", JSON.stringify(subscriptions));
    }
    showToast("Successfully subscribed to newsletter!");
    setNewsletterModalOpen(false);
  };

  const shareArticle = (article) => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast("Link copied to clipboard!");
    }
  };

  const navigateTo = (page, category = null) => {
    setCurrentPage(page);
    setSelectedCategory(category);
    clearSearch();
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f5f1e8]">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        handleSearch={handleSearch}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        currentUser={currentUser}
        setAuthModalOpen={setAuthModalOpen}
        handleLogout={handleAuth.logout}
        navigateTo={navigateTo}
      />

      <TrendingBar
        articles={newsData.articles.filter((a) => a.trending).slice(0, 5)}
        onArticleClick={(article) => {
          setSelectedArticle(article);
          setCurrentPage("article");
        }}
      />

      <main className="max-w-6xl mx-auto px-5 py-10">
        {currentPage === "home" && !isSearching && (
          <HomePage
            articles={newsData.articles}
            bookmarks={bookmarks}
            toggleBookmark={toggleBookmark}
            setSelectedArticle={setSelectedArticle}
            setCurrentPage={setCurrentPage}
            shareArticle={shareArticle}
          />
        )}

        {currentPage === "home" && isSearching && (
          <SearchResults
            results={searchResults}
            query={searchQuery}
            clearSearch={clearSearch}
            bookmarks={bookmarks}
            toggleBookmark={toggleBookmark}
            setSelectedArticle={setSelectedArticle}
            setCurrentPage={setCurrentPage}
            shareArticle={shareArticle}
          />
        )}

        {currentPage === "category" && (
          <CategoryPage
            category={selectedCategory}
            articles={newsData.articles.filter(
              (a) => a.category === selectedCategory
            )}
            bookmarks={bookmarks}
            toggleBookmark={toggleBookmark}
            setSelectedArticle={setSelectedArticle}
            setCurrentPage={setCurrentPage}
            shareArticle={shareArticle}
          />
        )}

        {currentPage === "article" && selectedArticle && (
          <ArticlePage
            article={selectedArticle}
            bookmarks={bookmarks}
            toggleBookmark={toggleBookmark}
            setCurrentPage={setCurrentPage}
            shareArticle={shareArticle}
          />
        )}
      </main>

      <Footer
        onCategoryClick={(cat) => navigateTo("category", cat)}
        onNewsletterClick={() => setNewsletterModalOpen(true)}
      />

      {authModalOpen && (
        <AuthModal
          authTab={authTab}
          setAuthTab={setAuthTab}
          onSignIn={handleAuth.signIn}
          onSignUp={handleAuth.signUp}
          onClose={() => setAuthModalOpen(false)}
        />
      )}

      {newsletterModalOpen && (
        <NewsletterModal
          onSubscribe={handleNewsletter}
          onClose={() => setNewsletterModalOpen(false)}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
