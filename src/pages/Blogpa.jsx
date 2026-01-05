import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiFilter, FiX, FiChevronDown } from "react-icons/fi";
import AuthSection from "../components/AuthSection";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";
import blogData from "../data/blogdata";
import { useDarkMode } from "../context/DarkModeContext";
import api from "../utils/api";

// --- Helper Functions ---
const parseDate = (dateString) => {
  const now = new Date();
  if (typeof dateString !== "string") return now;
  if (dateString.includes("ago")) {
    const [value, unit] = dateString.split(" ");
    const num = parseInt(value) || 1;
    if (unit.startsWith("h"))
      return new Date(now.setHours(now.getHours() - num));
    if (unit.startsWith("day"))
      return new Date(now.setDate(now.getDate() - num));
    if (unit.startsWith("week"))
      return new Date(now.setDate(now.getDate() - num * 7));
  }
  const parsed = new Date(dateString);
  return isNaN(parsed) ? now : parsed;
};

// --- Sub-Components for a Cleaner Structure ---

const FilterHeader = ({ onClear }) => {
  const { darkMode } = useDarkMode();
  return (
    <div
      className={`p-4 border-b ${
        darkMode ? "border-gray-700" : "border-gray-200"
      } flex justify-between items-center`}
    >
      <h3
        className={`text-lg font-bold ${
          darkMode ? "text-white" : "text-gray-900"
        }`}
      >
        Filter Articles
      </h3>
      <button
        onClick={onClear}
        className={`text-sm px-3 py-1 rounded-lg transition-colors ${
          darkMode
            ? "hover:bg-gray-700 text-gray-400"
            : "hover:bg-gray-100 text-gray-600"
        }`}
      >
        Clear all
      </button>
    </div>
  );
};

const SortSection = ({ activeSort, setActiveSort }) => {
  const { darkMode } = useDarkMode();
  const sortOptions = [
    { value: "Recent", label: "Latest Posts", icon: "🕒" },
    { value: "Trending", label: "Trending Now", icon: "🔥" },
    { value: "Top Rated", label: "Top Rated", icon: "⭐" },
  ];
  return (
    <div
      className={`p-4 border-b ${
        darkMode ? "border-gray-700" : "border-gray-200"
      }`}
    >
      <h4
        className={`font-semibold mb-2 ${
          darkMode ? "text-gray-200" : "text-gray-800"
        }`}
      >
        Sort by
      </h4>
      <div className="space-y-2">
        {sortOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setActiveSort(opt.value)}
            className={`w-full text-left p-2 rounded-lg flex items-center gap-3 transition-colors ${
              activeSort === opt.value
                ? "bg-blue-600 text-white"
                : darkMode
                ? "hover:bg-gray-700 text-gray-300"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            <span className="text-xl">{opt.icon}</span>
            <span className="font-semibold">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const CategorySection = ({ categories, selectedCategories, onToggle }) => {
  const { darkMode } = useDarkMode();
  return (
    <div className="p-4">
      <h4
        className={`font-semibold mb-2 ${
          darkMode ? "text-gray-200" : "text-gray-800"
        }`}
      >
        Categories
      </h4>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {categories
          .filter((c) => c.id !== "all")
          .map((cat) => (
            <label
              key={cat.id}
              className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                selectedCategories.includes(cat.id)
                  ? "bg-blue-600 text-white"
                  : darkMode
                  ? "hover:bg-gray-700 text-gray-300"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.id)}
                onChange={() => onToggle(cat.id)}
                className="hidden"
              />
              <div
                className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                  selectedCategories.includes(cat.id)
                    ? "bg-white border-white"
                    : darkMode
                    ? "border-gray-500"
                    : "border-gray-400"
                }`}
              >
                {selectedCategories.includes(cat.id) && (
                  <svg
                    className="w-3 h-3 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                  </svg>
                )}
              </div>
              <span className="font-semibold">{cat.name}</span>
            </label>
          ))}
      </div>
    </div>
  );
};

// --- Main Filter Component ---
const FilterBar = ({ categories, filters, setFilters }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { darkMode } = useDarkMode();
  const dropdownRef = useRef(null);

  const { selectedCategories, activeSort, searchTerm } = filters;
  const filterCount =
    selectedCategories.length + (activeSort !== "Recent" ? 1 : 0);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const clearAll = () => {
    setFilters({
      searchTerm: "",
      selectedCategories: [],
      activeSort: "Recent",
    });
    setShowDropdown(false);
  };

  const handleCategoryToggle = (catId) => {
    setFilters((prev) => ({
      ...prev,
      selectedCategories: prev.selectedCategories.includes(catId)
        ? prev.selectedCategories.filter((id) => id !== catId)
        : [...prev.selectedCategories, catId],
    }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto" ref={dropdownRef}>
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <FiSearch
            className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}
          />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, searchTerm: e.target.value }))
            }
            className={`w-full pl-12 pr-4 py-3 rounded-xl border-2 transition-colors text-base ${
              darkMode
                ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
            }`}
          />
        </div>
        {/* Filter Button */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 font-semibold transition-colors ${
              filterCount > 0
                ? "bg-blue-600 border-blue-500 text-white"
                : darkMode
                ? "bg-gray-800 border-gray-700 text-gray-300"
                : "bg-white border-gray-300 text-gray-700"
            }`}
          >
            <FiFilter className="w-5 h-5" />
            <span className="hidden sm:inline">Filters</span>
            {filterCount > 0 && (
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${
                  darkMode ? "bg-white/20" : "bg-black/20"
                }`}
              >
                {filterCount}
              </span>
            )}
          </button>
          {/* Dropdown Menu */}
          {showDropdown && (
            <div
              className={`absolute top-full right-0 mt-2 w-72 rounded-xl shadow-2xl border-2 overflow-hidden ${
                darkMode
                  ? "bg-gray-800/95 border-gray-700"
                  : "bg-white/95 border-gray-200"
              } backdrop-blur-xl animate-dropdown-in`}
            >
              <FilterHeader onClear={clearAll} />
              <SortSection
                activeSort={activeSort}
                setActiveSort={(val) =>
                  setFilters((prev) => ({ ...prev, activeSort: val }))
                }
              />
              <CategorySection
                categories={categories}
                selectedCategories={selectedCategories}
                onToggle={handleCategoryToggle}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main Blog Page Component ---
function BlogPage() {
  const [filters, setFilters] = useState({
    searchTerm: "",
    selectedCategories: [],
    activeSort: "Recent",
  });
  const [isVisible, setIsVisible] = useState(false);
  const { darkMode } = useDarkMode();
  const [categories, setCategories] = useState(blogData.categories);
  const [articles, setArticles] = useState(blogData.articles);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => setIsVisible(true), []);

  const getInitials = (name) => {
    const parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return "NA";
    const first = parts[0]?.[0] || "";
    const second =
      parts.length > 1 ? parts[parts.length - 1]?.[0] || "" : parts[0]?.[1] || "";
    return `${first}${second}`.toUpperCase();
  };

  const stripHtml = (html) => String(html || "").replace(/<[^>]*>/g, " ");

  useEffect(() => {
    let isActive = true;
    (async () => {
      setIsLoading(true);
      setLoadError("");
      try {
        const [catsRes, blogsRes] = await Promise.allSettled([
          api.get("/blogs/categories/"),
          api.get("/blogs/blogs/"),
        ]);
        if (!isActive) return;

        const extractList = (data) => {
          if (Array.isArray(data)) return data;
          if (data && Array.isArray(data.results)) return data.results;
          return [];
        };

        const apiBlogs =
          blogsRes.status === "fulfilled" ? extractList(blogsRes.value.data) : [];

        const mergedCategories =
          catsRes.status === "fulfilled"
            ? [
                { id: "all", name: "All", icon: "◆" },
                ...extractList(catsRes.value.data).map((c) => ({
                  id: c.id,
                  name: c.name,
                  icon: "◆",
                })),
              ]
            : blogData.categories;

        const normalizedBlogs = apiBlogs.map((b) => {
          const date = b.created_at ? new Date(b.created_at) : new Date();
          const subtitleBase = stripHtml(b.content);
          const subtitle =
            subtitleBase.length > 140
              ? `${subtitleBase.slice(0, 140).trim()}...`
              : subtitleBase;

          return {
            id: b.id,
            title: b.title || "Untitled",
            subtitle,
            author: b.author_name || "Unknown",
            authorInitials: getInitials(b.author_name),
            publishDate: b.created_at,
            date: date.toLocaleDateString(),
            category: b.category_id,
            image:
              b.image ||
              "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop&auto=format",
            views: String(b.views_count ?? "0"),
            likes: "0",
            featured: Boolean(b.is_featured),
          };
        });

        setCategories(mergedCategories);
        setArticles(normalizedBlogs);
        if (blogsRes.status === "rejected") {
          const err = blogsRes.reason;
          setLoadError(err?.response?.data?.detail || "Failed to load blog posts.");
          setArticles(blogData.articles);
        }
      } catch (err) {
        if (!isActive) return;
        setLoadError(err?.response?.data?.detail || "Failed to load blog posts.");
      } finally {
        if (isActive) setIsLoading(false);
      }
    })();

    return () => {
      isActive = false;
    };
  }, []);

  const filteredArticles = useMemo(() => {
    let processed = [...articles];
    if (filters.searchTerm.trim()) {
      processed = processed.filter(
        (art) =>
          art.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          (art.subtitle || "").toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }
    if (filters.selectedCategories.length > 0) {
      processed = processed.filter((art) =>
        filters.selectedCategories.includes(art.category)
      );
    }
    switch (filters.activeSort) {
      case "Trending":
        return processed.sort(
          (a, b) => (parseInt(b.views) || 0) - (parseInt(a.views) || 0)
        );
      case "Top Rated":
        return processed.sort(
          (a, b) => (parseInt(b.likes) || 0) - (parseInt(a.likes) || 0)
        );
      default:
        return processed.sort(
          (a, b) => parseDate(b.publishDate) - parseDate(a.publishDate)
        );
    }
  }, [articles, filters]);

  return (
    <>
      <AuthSection />
      <div
        className={`min-h-screen ${
          darkMode ? "bg-gray-900 text-gray-200" : "bg-gray-50 text-gray-800"
        }`}
      >
        {/* Hero Section */}
        <section
          className={`py-20 md:py-24 text-center ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <div className="container mx-auto px-4">
            <h1
              className={`text-5xl md:text-6xl font-extrabold mb-4 transition-transform duration-700 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Tech Insights
              </span>
            </h1>
            <p
              className={`text-lg max-w-2xl mx-auto mb-8 transition-transform duration-700 delay-200 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              } ${darkMode ? "text-gray-400" : "text-gray-600"}`}
            >
              Your source for the latest articles, tutorials, and news in the
              tech world.
            </p>
          </div>
        </section>

        {/* FIX: FilterBar is now in its own section to solve the z-index issue */}
        <div
          className={`sticky top-0 z-30 py-4 bg-opacity-80 backdrop-blur-lg -translate-y-1/2 transition-colors duration-300
           ${
             darkMode ? "bg-gray-900/80" : "bg-white"
           } bg-gray-50/80 border-b border-gray-200`}
        >
          <div className="container mx-auto px-4">
            <FilterBar
              categories={categories}
              filters={filters}
              setFilters={setFilters}
            />
          </div>
        </div>

        {/* Main Content */}
        <main className="container mx-auto px-4 pb-12 mt-10">
          {isLoading && (
            <div
              className={`mb-6 text-sm ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Loading posts...
            </div>
          )}
          {loadError && (
            <div
              className={`mb-6 text-sm ${
                darkMode ? "text-red-300" : "text-red-600"
              }`}
            >
              {loadError}
            </div>
          )}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredArticles.map((article, index) => (
                <div
                  key={article.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <BlogCard
                    article={article}
                    categories={categories}
                    isFeatured={Boolean(article.featured)}
                    className="h-full"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold mb-2">No Articles Found</h3>
              <p
                className={`max-w-md mx-auto ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Try adjusting your search or filters to find what you're looking
                for.
              </p>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </>
  );
}

export default BlogPage;
