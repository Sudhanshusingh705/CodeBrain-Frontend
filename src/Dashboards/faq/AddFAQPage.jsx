import React, { useCallback, useEffect, useState } from "react";
import {
  FiSearch,
  FiPlus,
  FiEdit3,
  FiTrash2,
  FiEye,
  FiX,
  FiFilter,
  FiHelpCircle,
  FiList,
  FiCalendar,
  FiToggleLeft,
  FiToggleRight,
} from "react-icons/fi";
import { useTheme } from "../contexts/ThemeContext";
import { faqs as initialfaq } from "../../data/faq";
import api from "../../utils/api";

const normalizeFaqs = (data) => {
  const items = Array.isArray(data) ? data : [];
  return items
    .filter(Boolean)
    .map((faq, index) => {
      const statusRaw = faq.status ?? (faq.is_published === false ? "draft" : "published");
      const status = statusRaw === "draft" || statusRaw === "published" ? statusRaw : "published";
      return {
        id: faq.id ?? faq.pk ?? `${index}-${faq.question || faq.title || "faq"}`,
        question: faq.question || faq.title || "",
        answer: faq.answer || faq.description || "",
        category: faq.category || "General",
        status,
        createdDate: faq.createdDate || faq.created_at || faq.createdAt || null,
        updatedDate: faq.updatedDate || faq.updated_at || faq.updatedAt || null,
      };
    })
    .filter((faq) => faq.question && faq.answer);
};

/**
 * AddFAQPage Component
 *
 * A comprehensive FAQ management page with the following features:
 * - FAQ statistics dashboard (total FAQs, categories, published FAQs)
 * - FAQ search and filtering functionality
 * - FAQ listing with question, answer, category, and status
 * - Add, edit, delete, and view FAQ functionality
 * - Category management
 * - Status management (published/draft)
 */

const AddFAQPage = ({ onNavigateHome }) => {
  const { isDark } = useTheme();

  // Sample FAQ data - replace with API data
  const [faqs, setFaqs] = useState(initialfaq);
  const [loading, setLoading] = useState(true);

  // State management
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showFaqModal, setShowFaqModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [viewingFaq, setViewingFaq] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  // FAQ form data
  const [faqFormData, setFaqFormData] = useState({
    question: "",
    answer: "",
    category: "General",
    status: "published",
  });

  // Category options
  const categoryOptions = [
    "General",
    "Enrollment",
    "Payment",
    "Refunds",
    "Access",
    "Certificates",
    "Technical",
    "Account",
    "Support",
  ];

  const fetchFaqs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/site/faqs/");
      const normalized = normalizeFaqs(res.data);
      setFaqs(normalized.length > 0 ? normalized : initialfaq);
    } catch {
      setFaqs(initialfaq);
    } finally {
      setLoading(false);
    }
  }, [initialfaq]);

  useEffect(() => {
    fetchFaqs();
  }, [fetchFaqs]);

  // Calculate statistics
  const totalFaqs = faqs.length;
  const publishedFaqs = faqs.filter((faq) => faq.status === "published").length;
  const draftFaqs = faqs.filter((faq) => faq.status === "draft").length;
  const uniqueCategories = [...new Set(faqs.map((faq) => faq.category))].length;

  // Filter FAQs based on search, category, and status
  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || faq.category === selectedCategory;
    const matchesStatus =
      selectedStatus === "all" || faq.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // FAQ management functions
  const openAddFaqModal = () => {
    setIsEditMode(false);
    setEditingFaq(null);
    setFaqFormData({
      question: "",
      answer: "",
      category: "General",
      status: "published",
    });
    setShowFaqModal(true);
  };

  const openEditFaqModal = (faq) => {
    setIsEditMode(true);
    setEditingFaq(faq);
    setFaqFormData({
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
      status: faq.status,
    });
    setShowFaqModal(true);
  };

  const openViewModal = (faq) => {
    setViewingFaq(faq);
    setShowViewModal(true);
  };

  const handleFaqSubmit = async () => {
    if (
      faqFormData.question.trim() &&
      faqFormData.answer.trim() &&
      !isSubmitting
    ) {
      setIsSubmitting(true);
      setSubmitError(false);

      try {
        const payload = {
          question: faqFormData.question.trim(),
          answer: faqFormData.answer.trim(),
          category: faqFormData.category,
          status: faqFormData.status,
        };

        if (isEditMode && editingFaq?.id != null) {
          await api.put(`/site/faqs/${editingFaq.id}/`, payload);
        } else {
          await api.post("/site/faqs/", payload);
        }

        await fetchFaqs();

        setFaqFormData({
          question: "",
          answer: "",
          category: "General",
          status: "published",
        });
        setIsEditMode(false);
        setEditingFaq(null);
        setShowFaqModal(false);
      } catch {
        setSubmitError(true);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const deleteFaq = async (faqId) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      try {
        await api.delete(`/site/faqs/${faqId}/`);
        setFaqs((prev) => prev.filter((faq) => faq.id !== faqId));
      } catch {
        setSubmitError(true);
      }
    }
  };

  const toggleFaqStatus = async (faq) => {
    const newStatus = faq.status === "published" ? "draft" : "published";
    const updatedFaq = {
      ...faq,
      status: newStatus,
      updatedDate: new Date().toISOString().split("T")[0],
    };

    setFaqs((prev) =>
      prev.map((item) => (item.id === faq.id ? updatedFaq : item))
    );

    try {
      await api.patch(`/site/faqs/${faq.id}/`, { status: newStatus });
    } catch {
      setFaqs((prev) => prev.map((item) => (item.id === faq.id ? faq : item)));
      setSubmitError(true);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      General:
        "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200",
      Enrollment:
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200",
      Payment:
        "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200",
      Refunds: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200",
      Access:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200",
      Certificates:
        "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-200",
      Technical:
        "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200",
      Account:
        "bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-200",
      Support:
        "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-200",
    };
    return colors[category] || colors.General;
  };

  const getStatusColor = (status) => {
    return status === "published"
      ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200"
      : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200";
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors">
      {submitError && (
        <div className="mx-4 sm:mx-6 mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200">
          Something went wrong. Please try again.
        </div>
      )}
      {loading && (
        <div className="mx-4 sm:mx-6 mt-4 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
          Loading FAQs...
        </div>
      )}
      {/* Add/Edit FAQ Modal */}
      {showFaqModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {isEditMode ? "Edit FAQ" : "Add New FAQ"}
              </h3>
              <button
                onClick={() => {
                  setShowFaqModal(false);
                  setIsSubmitting(false);
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <FiX className="text-gray-500 dark:text-gray-400" size={20} />
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Question *
                  </label>
                  <input
                    type="text"
                    value={faqFormData.question}
                    onChange={(e) =>
                      setFaqFormData({
                        ...faqFormData,
                        question: e.target.value,
                      })
                    }
                    placeholder="Enter FAQ question"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Answer *
                  </label>
                  <textarea
                    value={faqFormData.answer}
                    onChange={(e) =>
                      setFaqFormData({ ...faqFormData, answer: e.target.value })
                    }
                    placeholder="Enter FAQ answer"
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category *
                    </label>
                    <select
                      value={faqFormData.category}
                      onChange={(e) =>
                        setFaqFormData({
                          ...faqFormData,
                          category: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      required
                    >
                      {categoryOptions.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Status
                    </label>
                    <select
                      value={faqFormData.status}
                      onChange={(e) =>
                        setFaqFormData({
                          ...faqFormData,
                          status: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowFaqModal(false);
                    setIsSubmitting(false);
                  }}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleFaqSubmit}
                  disabled={
                    !faqFormData.question.trim() ||
                    !faqFormData.answer.trim() ||
                    isSubmitting
                  }
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
                >
                  {isSubmitting
                    ? "Saving..."
                    : isEditMode
                    ? "Update FAQ"
                    : "Add FAQ"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View FAQ Modal */}
      {showViewModal && viewingFaq && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                FAQ Details
              </h3>
              <button
                onClick={() => setShowViewModal(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <FiX className="text-gray-500 dark:text-gray-400" size={20} />
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Question
                  </h4>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {viewingFaq.question}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Answer
                  </h4>
                  <p className="text-gray-900 dark:text-white leading-relaxed">
                    {viewingFaq.answer}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category
                    </h4>
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(
                        viewingFaq.category
                      )}`}
                    >
                      {viewingFaq.category}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Status
                    </h4>
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        viewingFaq.status
                      )}`}
                    >
                      {viewingFaq.status}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Created
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(viewingFaq.createdDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Last Updated
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(viewingFaq.updatedDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
            FAQ Management
          </h2>
          <button
            onClick={openAddFaqModal}
            className="flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors shadow-sm w-full sm:w-auto"
          >
            <FiPlus size={20} />
            <span>Add FAQ</span>
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Total FAQs */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 truncate">
                  Total FAQs
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {totalFaqs}
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex-shrink-0">
                <FiHelpCircle
                  className="text-blue-600 dark:text-blue-400"
                  size={20}
                />
              </div>
            </div>
          </div>

          {/* Published FAQs */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 truncate">
                  Published
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {publishedFaqs}
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-green-100 dark:bg-green-900/30 rounded-lg flex-shrink-0">
                <FiToggleRight
                  className="text-green-600 dark:text-green-400"
                  size={20}
                />
              </div>
            </div>
          </div>

          {/* Draft FAQs */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 truncate">
                  Drafts
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {draftFaqs}
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex-shrink-0">
                <FiToggleLeft
                  className="text-yellow-600 dark:text-yellow-400"
                  size={20}
                />
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 truncate">
                  Categories
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {uniqueCategories}
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex-shrink-0">
                <FiList
                  className="text-purple-600 dark:text-purple-400"
                  size={20}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="flex-1 lg:max-w-md">
              <div className="relative">
                <FiSearch
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2">
                <FiFilter
                  className="text-gray-400 dark:text-gray-500 hidden sm:block"
                  size={18}
                />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                >
                  <option value="all">All Categories</option>
                  {categoryOptions.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                >
                  <option value="all">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              FAQs ({filteredFaqs.length})
            </h3>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiHelpCircle
                  className="text-gray-400 dark:text-gray-500"
                  size={24}
                />
              </div>
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No FAQs found
              </h4>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {searchTerm ||
                selectedCategory !== "all" ||
                selectedStatus !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Start by adding your first FAQ"}
              </p>
              {!searchTerm &&
                selectedCategory === "all" &&
                selectedStatus === "all" && (
                  <button
                    onClick={openAddFaqModal}
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                  >
                    <FiPlus size={16} />
                    <span>Add your first FAQ</span>
                  </button>
                )}
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2">
                          {faq.question}
                        </h4>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(
                              faq.category
                            )}`}
                          >
                            {faq.category}
                          </span>
                          <button
                            onClick={() => toggleFaqStatus(faq)}
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full cursor-pointer hover:opacity-80 transition-opacity ${getStatusColor(
                              faq.status
                            )}`}
                            title={`Click to ${
                              faq.status === "published"
                                ? "unpublish"
                                : "publish"
                            }`}
                          >
                            {faq.status}
                          </button>
                        </div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-3 line-clamp-2">
                        {faq.answer}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>
                          Created:{" "}
                          {new Date(faq.createdDate).toLocaleDateString()}
                        </span>
                        <span>
                          Updated:{" "}
                          {new Date(faq.updatedDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 lg:flex-col lg:gap-1">
                      <button
                        onClick={() => openViewModal(faq)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors flex-1 lg:flex-none"
                        title="View FAQ"
                      >
                        <FiEye size={16} />
                      </button>
                      <button
                        onClick={() => openEditFaqModal(faq)}
                        className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors flex-1 lg:flex-none"
                        title="Edit FAQ"
                      >
                        <FiEdit3 size={16} />
                      </button>
                      <button
                        onClick={() => deleteFaq(faq.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors flex-1 lg:flex-none"
                        title="Delete FAQ"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddFAQPage;
