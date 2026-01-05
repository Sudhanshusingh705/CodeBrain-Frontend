import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDarkMode } from "../context/DarkModeContext";
import AuthSection from "../components/AuthSection";
import Footer from "../components/Footer";
import ReviewSection from "../components/ReviewSection";
import blogData from "../data/blogdata";
import blogArticleData from "../data/blogarticledata";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import {
  FiTwitter,
  FiLinkedin,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import BlogCard from "../components/BlogCard"; // Import BlogCard component

// --- Helper Components for the New Design ---

const ProgressBar = () => {
  const [readingProgress, setReadingProgress] = useState(0);
  const scrollListener = () => {
    const element = document.documentElement;
    const totalHeight = element.scrollHeight - element.clientHeight;
    setReadingProgress((window.scrollY / totalHeight) * 100);
  };

  useEffect(() => {
    window.addEventListener("scroll", scrollListener);
    return () => window.removeEventListener("scroll", scrollListener);
  }, []);

  return (
    <div className="fixed top-0 left-0 z-50 w-full h-1.5">
      <div
        style={{ width: `${readingProgress}%` }}
        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-75"
      />
    </div>
  );
};

const ArticleSidebar = ({ article }) => {
  const { darkMode } = useDarkMode();
  return (
    <div className="sticky top-28 space-y-8">
      <div
        className={`p-6 rounded-2xl border ${
          darkMode
            ? "bg-gray-800/50 border-gray-700"
            : "bg-white/60 border-gray-200 backdrop-blur-sm"
        }`}
      >
        <h3 className="text-xl font-bold mb-4">About the Author</h3>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-2xl flex items-center justify-center">
            {article.authorInitials}
          </div>
          <div>
            <h4 className="font-semibold text-lg">{article.author}</h4>
            <p
              className={`text-sm ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {article.authorBio}
            </p>
          </div>
        </div>
      </div>
      <div
        className={`p-6 rounded-2xl border ${
          darkMode
            ? "bg-gray-800/50 border-gray-700"
            : "bg-white/60 border-gray-200 backdrop-blur-sm"
        }`}
      >
        <h3 className="text-xl font-bold mb-4">Share this Article</h3>
        <div className="flex space-x-3">
          <button
            className={`flex-1 py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
              darkMode
                ? "bg-gray-700 hover:bg-gray-600"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            <FiTwitter /> Twitter
          </button>
          <button
            className={`flex-1 py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
              darkMode
                ? "bg-gray-700 hover:bg-gray-600"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            <FiLinkedin /> LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Blog Carousel Component ---
const BlogCarousel = ({ title, articles, categories }) => {
  const { darkMode } = useDarkMode();
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerPage, setCardsPerPage] = useState(4);

  // Update cards per page based on screen size
  useEffect(() => {
    const updateCardsPerPage = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCardsPerPage(1); // Mobile: 1 card per page
      } else if (width < 1024) {
        setCardsPerPage(2); // Tablet: 2 cards per page
      } else {
        setCardsPerPage(3); // Desktop and Large desktop: 3 cards per page (minimum)
      }
    };

    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);
    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);

  // Calculate pagination
  const totalPages = Math.ceil(articles.length / cardsPerPage);
  const startIndex = (currentPage - 1) * cardsPerPage;
  const paginatedArticles = articles.slice(
    startIndex,
    startIndex + cardsPerPage
  );

  // Reset to page 1 when articles change or cards per page changes
  useEffect(() => {
    setCurrentPage(1);
  }, [articles, cardsPerPage]);

  const goToPage = (page) => {
    setCurrentPage(page);
    // Smooth scroll to top of section
    document.getElementById("all-posts-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const PaginationButton = ({
    page,
    isActive,
    onClick,
    disabled,
    children,
  }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-3 py-2 sm:px-4 sm:py-2 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base ${
        disabled
          ? darkMode
            ? "bg-gray-800 text-gray-600 cursor-not-allowed"
            : "bg-gray-100 text-gray-400 cursor-not-allowed"
          : isActive
          ? "bg-blue-600 text-white shadow-lg transform scale-105"
          : darkMode
          ? "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
          : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
      }`}
    >
      {children || page}
    </button>
  );

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = window.innerWidth < 640 ? 3 : 5; // Fewer pages on mobile

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(
          <PaginationButton
            key={i}
            page={i}
            isActive={currentPage === i}
            onClick={() => goToPage(i)}
          />
        );
      }
    } else {
      // Smart pagination with ellipsis
      pages.push(
        <PaginationButton
          key={1}
          page={1}
          isActive={currentPage === 1}
          onClick={() => goToPage(1)}
        />
      );

      if (currentPage > 3) {
        pages.push(
          <span key="ellipsis1" className="px-1 sm:px-2 text-gray-500 text-sm">
            ...
          </span>
        );
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        if (i !== 1 && i !== totalPages) {
          pages.push(
            <PaginationButton
              key={i}
              page={i}
              isActive={currentPage === i}
              onClick={() => goToPage(i)}
            />
          );
        }
      }

      if (currentPage < totalPages - 2) {
        pages.push(
          <span key="ellipsis2" className="px-1 sm:px-2 text-gray-500 text-sm">
            ...
          </span>
        );
      }

      if (totalPages > 1) {
        pages.push(
          <PaginationButton
            key={totalPages}
            page={totalPages}
            isActive={currentPage === totalPages}
            onClick={() => goToPage(totalPages)}
          />
        );
      }
    }

    return pages;
  };

  return (
    <section id="all-posts-section" className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
          <div>
            <h2
              className={`text-3xl sm:text-4xl font-bold ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              {title}
            </h2>
            <p
              className={`text-base sm:text-lg mt-2 ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Page {currentPage} of {totalPages} • {cardsPerPage} post
              {cardsPerPage > 1 ? "s" : ""} per page
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`text-xs sm:text-sm ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {startIndex + 1}-
              {Math.min(startIndex + cardsPerPage, articles.length)} of{" "}
              {articles.length}
            </span>
          </div>
        </div>

        {/* Single Row Articles */}
        <div
          className={`grid gap-6 mb-12 ${
            cardsPerPage === 1
              ? "grid-cols-1"
              : cardsPerPage === 2
              ? "grid-cols-1 sm:grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" // Always max 3 cards
          }`}
        >
          {paginatedArticles.map((article, index) => (
            <div
              key={article.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <BlogCard
                article={article}
                categories={categories}
                className="h-full transform transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1"
              />
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex flex-col items-center gap-4">
            {/* Mobile-first pagination */}
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <PaginationButton
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
              >
                <FiChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline ml-1">Prev</span>
              </PaginationButton>

              <div className="flex items-center gap-1">
                {renderPageNumbers()}
              </div>

              <PaginationButton
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
              >
                <span className="hidden sm:inline mr-1">Next</span>
                <FiChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </PaginationButton>
            </div>

            {/* Quick navigation for mobile */}
            <div className="sm:hidden flex items-center gap-2">
              <button
                onClick={() => goToPage(1)}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded text-xs ${
                  currentPage === 1
                    ? darkMode
                      ? "text-gray-600"
                      : "text-gray-400"
                    : darkMode
                    ? "text-blue-400 hover:text-blue-300"
                    : "text-blue-600 hover:text-blue-700"
                }`}
              >
                First
              </button>
              <span className="text-xs text-gray-500">•</span>
              <button
                onClick={() => goToPage(totalPages)}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 rounded text-xs ${
                  currentPage === totalPages
                    ? darkMode
                      ? "text-gray-600"
                      : "text-gray-400"
                    : darkMode
                    ? "text-blue-400 hover:text-blue-300"
                    : "text-blue-600 hover:text-blue-700"
                }`}
              >
                Last
              </button>
            </div>
          </div>
        )}

        {/* No articles message */}
        {articles.length === 0 && (
          <div className="text-center py-20">
            <div className="text-4xl sm:text-6xl mb-6">📚</div>
            <h3
              className={`text-xl sm:text-2xl font-bold mb-4 ${
                darkMode ? "text-gray-200" : "text-gray-800"
              }`}
            >
              No Articles Available
            </h3>
            <p
              className={`text-base sm:text-lg ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Check back later for new content!
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

// --- Main Blog Article Page Component ---

function BlogArticlePage() {
  const { id } = useParams();
  const { darkMode } = useDarkMode();
  const { isAuthenticated, userRole } = useAuth();
  const articleId = parseInt(id);

  const [blogDetail, setBlogDetail] = useState(null);
  const [blogList, setBlogList] = useState([]);
  const [categories, setCategories] = useState(blogData.categories);
  const [isLoading, setIsLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const fallbackArticle = blogArticleData.articles.find((a) => a.id === articleId);
  const fallbackMeta = blogData.articles.find((a) => a.id === articleId);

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

  const estimateReadTime = (content) => {
    const text = stripHtml(content);
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.round(words / 200));
    return `${minutes} min`;
  };

  const normalizeBlogs = (data) => {
    const list = Array.isArray(data) ? data : [];
    return list.map((b) => {
      const date = b.created_at ? new Date(b.created_at) : new Date();
      const subtitleBase = stripHtml(b.content);
      const subtitle =
        subtitleBase.length > 140 ? `${subtitleBase.slice(0, 140).trim()}...` : subtitleBase;
      return {
        id: b.id,
        title: b.title,
        subtitle,
        author: b.author_name,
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
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const canModerate = userRole === "admin" || userRole === "trainer";

  const runBlogAction = async (action) => {
    if (!Number.isFinite(articleId)) return;
    setActionError("");
    setActionMessage("");
    setIsActionLoading(true);
    try {
      const res = await api.post(`/blogs/blogs/${articleId}/${action}/`, {});
      const maybeUpdated = res?.data;
      if (maybeUpdated && typeof maybeUpdated === "object" && maybeUpdated?.id) {
        setBlogDetail(maybeUpdated);
      } else {
        const refreshed = await api.get(`/blogs/blogs/${articleId}/`);
        setBlogDetail(refreshed.data || null);
      }
      const pretty =
        action === "bookmark"
          ? "Bookmark updated."
          : action === "approve"
          ? "Blog approved."
          : action === "reject"
          ? "Blog rejected."
          : action === "feature"
          ? "Blog featured."
          : "Action completed.";
      setActionMessage(pretty);
    } catch (err) {
      setActionError(
        err?.response?.data?.detail ||
          err?.response?.data?.message ||
          "Action failed."
      );
    } finally {
      setIsActionLoading(false);
    }
  };

  useEffect(() => {
    let isActive = true;
    (async () => {
      setIsLoading(true);
      try {
        const [detailRes, blogsRes, catsRes] = await Promise.allSettled([
          api.get(`/blogs/blogs/${articleId}/`),
          api.get("/blogs/blogs/"),
          api.get("/blogs/categories/"),
        ]);
        if (!isActive) return;
        if (detailRes.status === "fulfilled") setBlogDetail(detailRes.value.data || null);
        else setBlogDetail(null);

        if (blogsRes.status === "fulfilled") setBlogList(normalizeBlogs(blogsRes.value.data));
        else setBlogList([]);

        if (catsRes.status === "fulfilled") {
          const apiCategories = Array.isArray(catsRes.value.data) ? catsRes.value.data : [];
          setCategories([
            { id: "all", name: "All", icon: "◆" },
            ...apiCategories.map((c) => ({ id: c.id, name: c.name, icon: "◆" })),
          ]);
        } else {
          setCategories(blogData.categories);
        }
      } catch {
        if (isActive) {
          setBlogDetail(null);
          setBlogList([]);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      isActive = false;
    };
  }, [articleId]);

  const activeCategoryName =
    blogDetail?.category_id != null
      ? categories.find((c) => c.id === blogDetail.category_id)?.name ||
        blogDetail?.category ||
        "Uncategorized"
      : fallbackArticle?.category || "Uncategorized";

  const sidebarArticle = blogDetail
    ? {
        author: blogDetail.author_name,
        authorInitials: getInitials(blogDetail.author_name),
        authorBio: blogDetail.author_role,
      }
    : fallbackArticle;

  const allOtherArticles = blogList.length
    ? blogList.filter((b) => b.id !== articleId)
    : blogData.articles.filter((a) => a.id !== articleId);

  if (isLoading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-black"
        }`}
      >
        Loading...
      </div>
    );
  }

  if (!blogDetail && (!fallbackArticle || !fallbackMeta)) {
    return (
      <div
        className={`min-h-screen text-center flex flex-col items-center justify-center p-4 ${
          darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-black"
        }`}
      >
        <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
        <p className="text-lg mb-8">
          Sorry, we couldn't find the article you're looking for.
        </p>
        <Link
          to="/specializations"
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  const renderContent = (item, index) => {
    switch (item.type) {
      case "heading":
        return (
          <h2
            key={index}
            className={`text-3xl font-bold mt-10 mb-4 ${
              darkMode ? "text-white" : "text-black"
            }`}
          >
            {item.text}
          </h2>
        );
      case "paragraph":
        return (
          <p
            key={index}
            className={`text-lg leading-relaxed my-4 ${
              darkMode ? "text-white" : "text-black"
            }`}
          >
            {item.text}
          </p>
        );
      case "image":
        return (
          <img
            key={index}
            src={item.src}
            alt={blogDetail?.title || fallbackArticle?.title || "Article"}
            className="w-full rounded-xl my-8 shadow-lg"
          />
        );
      case "code":
        return (
          <pre
            key={index}
            className="bg-gray-800 text-white p-4 rounded-lg my-6 overflow-x-auto text-sm"
          >
            <code>{item.text}</code>
          </pre>
        );
      case "list":
        return (
          <ul
            key={index}
            className={`list-disc list-inside space-y-2 my-4 pl-4 text-lg ${
              darkMode ? "text-white" : "text-black"
            }`}
          >
            {item.items.map((li, i) => (
              <li key={i}>{li}</li>
            ))}
          </ul>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <AuthSection />
      <ProgressBar />
      <div
        className={`transition-colors duration-300 ${
          darkMode ? "bg-gray-900" : "bg-gray-50"
        }`}
      >
        {/* Custom Styles for Pagination Animation */}
        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fade-in {
            animation: fadeIn 0.6s ease-out forwards;
            opacity: 0;
          }

          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }

          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        {/* Article Hero Section */}
        <header className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-center text-white">
          <div className="absolute inset-0 bg-black">
            <img
              src={
                blogDetail?.image ||
                fallbackMeta?.image ||
                "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=700&fit=crop&auto=format"
              }
              alt={blogDetail?.title || fallbackArticle?.title || "Article"}
              className="w-full h-full object-cover opacity-50"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
          <div className="relative z-10 p-4 max-w-4xl mx-auto">
            <Link
              to="/specializations"
              className={`inline-block px-4 py-1.5 text-sm font-semibold rounded-full mb-4 transition-colors ${
                darkMode
                  ? "bg-white/10 hover:bg-white/20"
                  : "bg-black/20 hover:bg-black/30"
              } backdrop-blur-sm`}
            >
              {activeCategoryName}
            </Link>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight text-shadow">
              {blogDetail?.title || fallbackArticle?.title}
            </h1>
            <div className="text-lg opacity-90">
              <span>
                {blogDetail?.created_at
                  ? new Date(blogDetail.created_at).toLocaleDateString()
                  : fallbackArticle?.publishDate}
              </span>{" "}
              &bull;{" "}
              <span>
                {blogDetail?.content
                  ? `${estimateReadTime(blogDetail.content)} read`
                  : `${fallbackArticle?.readTime} read`}
              </span>
            </div>
            {(isAuthenticated || actionError || actionMessage) && (
              <div className="mt-6 flex flex-col items-center gap-3">
                {(actionError || actionMessage) && (
                  <div
                    className={`text-sm px-3 py-1 rounded-lg ${
                      actionError ? "bg-red-600/30" : "bg-green-600/30"
                    }`}
                  >
                    {actionError || actionMessage}
                  </div>
                )}
                {isAuthenticated && (
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      disabled={isActionLoading}
                      onClick={() => runBlogAction("bookmark")}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        isActionLoading
                          ? "bg-white/10 text-white/60"
                          : "bg-white/10 hover:bg-white/20 text-white"
                      }`}
                    >
                      Bookmark
                    </button>
                    {canModerate && (
                      <>
                        <button
                          type="button"
                          disabled={isActionLoading}
                          onClick={() => runBlogAction("approve")}
                          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                            isActionLoading
                              ? "bg-white/10 text-white/60"
                              : "bg-white/10 hover:bg-white/20 text-white"
                          }`}
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          disabled={isActionLoading}
                          onClick={() => runBlogAction("reject")}
                          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                            isActionLoading
                              ? "bg-white/10 text-white/60"
                              : "bg-white/10 hover:bg-white/20 text-white"
                          }`}
                        >
                          Reject
                        </button>
                        <button
                          type="button"
                          disabled={isActionLoading}
                          onClick={() => runBlogAction("feature")}
                          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                            isActionLoading
                              ? "bg-white/10 text-white/60"
                              : "bg-white/10 hover:bg-white/20 text-white"
                          }`}
                        >
                          Feature
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </header>

        <div className="container mx-auto px-4 py-12">
          <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <article className="lg:col-span-8 prose dark:prose-invert prose-lg max-w-none">
              {blogDetail?.content ? (
                <div className="whitespace-pre-wrap">{stripHtml(blogDetail.content)}</div>
              ) : (
                fallbackArticle?.content?.map(renderContent)
              )}
            </article>

            <aside className="hidden lg:block lg:col-span-4">
              <ArticleSidebar article={sidebarArticle} />
            </aside>
          </main>
        </div>

        {/* All Posts Section (Carousel) */}
        <section className={`py-16 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
          <BlogCarousel
            title="All Posts"
            articles={allOtherArticles}
            categories={categories}
          />
        </section>

        {/* Review Section */}
        <div className="container mx-auto px-4 py-16">
          <ReviewSection articleId={articleId} />
        </div>
      </div>
      <Footer />
    </>
  );
}

export default BlogArticlePage;
