import {
  Search,
  Menu,
  X,
  User,
  Bell,
  Home,
  Globe,
  Cpu,
  Briefcase,
  Heart,
  Trophy,
} from "lucide-react";
import { getCurrentDate, getCategoryIcon } from "../utils/helpers";

export default function Header({
  searchQuery,
  setSearchQuery,
  handleSearch,
  mobileMenuOpen,
  setMobileMenuOpen,
  currentUser,
  setAuthModalOpen,
  handleLogout,
  navigateTo,
}) {
  const categories = ["World", "Technology", "Business", "Health", "Sports"];

  return (
    <header className="bg-[#faf8f3] border-b-2 border-[#3e2723] shadow-sm">
      {/* Top Bar */}
      <div className="bg-[#3e2723] text-[#f5f1e8] py-1.5">
        <div className="max-w-6xl mx-auto px-5 flex justify-between items-center text-xs font-sans">
          <span>{getCurrentDate()}</span>
          <div className="flex gap-2">
            <button className="p-1 hover:opacity-80 relative">
              <Bell size={18} />
              <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold">
                3
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Masthead */}
      <div className="text-center py-5 px-5 border-b border-[#d7ccc8]">
        <h1 className="text-5xl font-normal tracking-[3px] text-[#3e2723] uppercase mb-1 font-serif">
          The Watchtower
        </h1>
        <p className="text-sm italic text-[#5d4037]">Truth in Every Edition</p>
      </div>

      {/* Search */}
      <div className="bg-[#faf8f3] py-3 border-b border-[#d7ccc8]">
        <div className="max-w-3xl mx-auto px-5 flex gap-2">
          <Search className="text-[#5d4037]" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Search articles, topics, authors..."
            className="flex-1 px-4 py-2 border-2 border-[#d7ccc8] bg-white text-sm font-sans rounded focus:outline-none focus:border-[#5d4037]"
          />
          <button
            onClick={handleSearch}
            className="px-5 py-2 bg-[#3e2723] text-[#f5f1e8] text-sm uppercase tracking-wider font-sans rounded hover:bg-[#5d4037] transition-colors"
          >
            Search
          </button>
        </div>
      </div>

      {/* Navigation - Sticky */}
      <nav className="bg-[#5d4037] sticky top-0 z-50">
        <div className="flex justify-between items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-4 text-[#f5f1e8]"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <ul
            className={`${
              mobileMenuOpen ? "flex" : "hidden"
            } md:flex flex-col md:flex-row w-full md:w-auto md:justify-center`}
          >
            <li>
              <button
                onClick={() => navigateTo("home")}
                className="flex items-center gap-2 px-4 py-3 text-[#f5f1e8] text-xs uppercase tracking-wider border-r border-white/20 hover:bg-[#3e2723] transition-colors w-full md:w-auto"
              >
                <Home size={16} /> Home
              </button>
            </li>
            {categories.map((cat) => {
              const Icon = getCategoryIcon(cat);
              return (
                <li key={cat}>
                  <button
                    onClick={() => navigateTo("category", cat)}
                    className="flex items-center gap-2 px-4 py-3 text-[#f5f1e8] text-xs uppercase tracking-wider border-r border-white/20 hover:bg-[#3e2723] transition-colors w-full md:w-auto"
                  >
                    <Icon size={16} /> {cat}
                  </button>
                </li>
              );
            })}
            <li>
              <button
                onClick={() =>
                  currentUser
                    ? confirm("Log out?") && handleLogout()
                    : setAuthModalOpen(true)
                }
                className="flex items-center gap-2 px-4 py-3 text-[#f5f1e8] text-xs uppercase tracking-wider bg-white/10 hover:bg-[#3e2723] transition-colors w-full md:w-auto"
              >
                <User size={16} /> {currentUser ? currentUser.name : "Sign In"}
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
