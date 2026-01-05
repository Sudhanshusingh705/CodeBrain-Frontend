import React, { useState } from "react";
import {
  FiSearch,
  FiPlus,
  FiStar,
  FiEdit3,
  FiTrash2,
  FiEye,
  FiX,
  FiFilter,
  FiUser,
  FiCalendar,
  FiMessageSquare,
} from "react-icons/fi";
import { useTheme } from "../contexts/ThemeContext";
import { reviews as initialReview, courseOptions } from "../../data/Review";

/**
 * ReviewPage Component
 *
 * A comprehensive review management page with the following features:
 * - Review statistics dashboard (total reviews, average rating)
 * - Review search and filtering functionality
 * - Review listing with student name, review text, and star ratings
 * - Add, edit, delete, and view review functionality
 * - Rating system with interactive stars
 */

const ReviewPage = ({ onNavigateHome }) => {
  const { isDark, toggleTheme, theme } = useTheme();

  console.log("ReviewPage - isDark:", isDark, "theme:", theme);

  // Sample review data - replace with API data
  const [reviews, setReviews] = useState(initialReview);

  // State management
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRating, setSelectedRating] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [viewingReview, setViewingReview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Review form data
  const [reviewFormData, setReviewFormData] = useState({
    studentName: "",
    studentEmail: "",
    courseName: "",
    rating: 5,
    reviewText: "",
    status: "approved",
  });

  // Calculate statistics
  const totalReviews = reviews.length;
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : 0;
  const approvedReviews = reviews.filter(
    (review) => review.status === "approved"
  ).length;
  const pendingReviews = reviews.filter(
    (review) => review.status === "pending"
  ).length;

  // Filter reviews based on search, rating, and status
  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.reviewText.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRating =
      selectedRating === "all" || review.rating.toString() === selectedRating;
    const matchesStatus =
      selectedStatus === "all" || review.status === selectedStatus;
    return matchesSearch && matchesRating && matchesStatus;
  });

  // Review management functions
  const openAddReviewModal = () => {
    setIsEditMode(false);
    setEditingReview(null);
    setReviewFormData({
      studentName: "",
      studentEmail: "",
      courseName: "",
      rating: 5,
      reviewText: "",
      status: "approved",
    });
    setShowReviewModal(true);
  };

  const openEditReviewModal = (review) => {
    setIsEditMode(true);
    setEditingReview(review);
    setReviewFormData({
      studentName: review.studentName,
      studentEmail: review.studentEmail,
      courseName: review.courseName,
      rating: review.rating,
      reviewText: review.reviewText,
      status: review.status,
    });
    setShowReviewModal(true);
  };

  const openViewModal = (review) => {
    setViewingReview(review);
    setShowViewModal(true);
  };

  const handleReviewSubmit = () => {
    if (
      reviewFormData.studentName.trim() &&
      reviewFormData.courseName.trim() &&
      reviewFormData.reviewText.trim() &&
      !isSubmitting
    ) {
      setIsSubmitting(true);

      if (isEditMode && editingReview) {
        // Update existing review
        const updatedReview = {
          ...editingReview,
          studentName: reviewFormData.studentName,
          studentEmail: reviewFormData.studentEmail,
          courseName: reviewFormData.courseName,
          rating: reviewFormData.rating,
          reviewText: reviewFormData.reviewText,
          status: reviewFormData.status,
        };

        setReviews((prev) =>
          prev.map((review) =>
            review.id === editingReview.id ? updatedReview : review
          )
        );
      } else {
        // Add new review
        const newReview = {
          id: Date.now() + Math.random(),
          studentName: reviewFormData.studentName,
          studentEmail: reviewFormData.studentEmail,
          courseName: reviewFormData.courseName,
          rating: reviewFormData.rating,
          reviewText: reviewFormData.reviewText,
          status: reviewFormData.status,
          date: new Date().toISOString().split("T")[0],
        };

        setReviews((prev) => [...prev, newReview]);
      }

      // Reset form and close modal
      setReviewFormData({
        studentName: "",
        studentEmail: "",
        courseName: "",
        rating: 5,
        reviewText: "",
        status: "approved",
      });
      setIsEditMode(false);
      setEditingReview(null);
      setShowReviewModal(false);
      setIsSubmitting(false);
    }
  };

  const deleteReview = (reviewId) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      setReviews((prev) => prev.filter((review) => review.id !== reviewId));
    }
  };

  // Star rating component
  const StarRating = ({
    rating,
    size = 16,
    interactive = false,
    onRatingChange = null,
  }) => {
    const [hoverRating, setHoverRating] = useState(0);

    const handleStarClick = (starRating) => {
      if (interactive && onRatingChange) {
        onRatingChange(starRating);
      }
    };

    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const isActive =
            star <= (interactive ? hoverRating || rating : rating);
          return (
            <button
              key={star}
              onClick={() => handleStarClick(star)}
              onMouseEnter={() => interactive && setHoverRating(star)}
              onMouseLeave={() => interactive && setHoverRating(0)}
              disabled={!interactive}
              className={`${
                interactive
                  ? "cursor-pointer hover:scale-110"
                  : "cursor-default"
              } transition-transform`}
            >
              <FiStar
                size={size}
                className={`${
                  isActive
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300 dark:text-gray-600"
                } transition-colors`}
              />
            </button>
          );
        })}
      </div>
    );
  };

  const getStatusColor = (status) => {
    return status === "approved"
      ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200"
      : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200";
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Add/Edit Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {isEditMode ? "Edit Review" : "Add New Review"}
              </h3>
              <button
                onClick={() => {
                  setShowReviewModal(false);
                  setIsSubmitting(false);
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <FiX className="text-gray-500 dark:text-gray-400" size={20} />
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      value={reviewFormData.studentName}
                      onChange={(e) =>
                        setReviewFormData({
                          ...reviewFormData,
                          studentName: e.target.value,
                        })
                      }
                      placeholder="Enter student name"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Student Email
                    </label>
                    <input
                      type="email"
                      value={reviewFormData.studentEmail}
                      onChange={(e) =>
                        setReviewFormData({
                          ...reviewFormData,
                          studentEmail: e.target.value,
                        })
                      }
                      placeholder="Enter student email"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Course *
                  </label>
                  <select
                    value={reviewFormData.courseName}
                    onChange={(e) =>
                      setReviewFormData({
                        ...reviewFormData,
                        courseName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    required
                  >
                    <option value="">Select Course</option>
                    {courseOptions.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Rating *
                  </label>
                  <StarRating
                    rating={reviewFormData.rating}
                    size={24}
                    interactive={true}
                    onRatingChange={(rating) =>
                      setReviewFormData({ ...reviewFormData, rating })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Review Text *
                  </label>
                  <textarea
                    value={reviewFormData.reviewText}
                    onChange={(e) =>
                      setReviewFormData({
                        ...reviewFormData,
                        reviewText: e.target.value,
                      })
                    }
                    placeholder="Enter review text"
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Status
                  </label>
                  <select
                    value={reviewFormData.status}
                    onChange={(e) =>
                      setReviewFormData({
                        ...reviewFormData,
                        status: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  >
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowReviewModal(false);
                    setIsSubmitting(false);
                  }}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReviewSubmit}
                  disabled={
                    !reviewFormData.studentName.trim() ||
                    !reviewFormData.courseName.trim() ||
                    !reviewFormData.reviewText.trim() ||
                    isSubmitting
                  }
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
                >
                  {isSubmitting
                    ? "Saving..."
                    : isEditMode
                    ? "Update Review"
                    : "Add Review"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Review Modal */}
      {showViewModal && viewingReview && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Review Details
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
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Student
                  </h4>
                  <p className="text-gray-900 dark:text-white">
                    {viewingReview.studentName}
                  </p>
                  {viewingReview.studentEmail && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {viewingReview.studentEmail}
                    </p>
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Course
                  </h4>
                  <p className="text-gray-900 dark:text-white">
                    {viewingReview.courseName}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Rating
                  </h4>
                  <div className="flex items-center space-x-2">
                    <StarRating rating={viewingReview.rating} size={20} />
                    <span className="text-gray-900 dark:text-white">
                      {viewingReview.rating}/5
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Review
                  </h4>
                  <p className="text-gray-900 dark:text-white leading-relaxed">
                    {viewingReview.reviewText}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Status
                    </h4>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        viewingReview.status
                      )}`}
                    >
                      {viewingReview.status}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Date
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(viewingReview.date).toLocaleDateString()}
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
            Review Management
          </h2>
          <div className="flex gap-2">
            <button
              onClick={openAddReviewModal}
              className="flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors shadow-sm w-full sm:w-auto"
            >
              <FiPlus size={20} />
              <span>Add Review</span>
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Total Reviews */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 truncate">
                  Total Reviews
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {totalReviews}
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex-shrink-0">
                <FiMessageSquare
                  className="text-blue-600 dark:text-blue-400"
                  size={20}
                />
              </div>
            </div>
          </div>

          {/* Average Rating */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 truncate">
                  Average Rating
                </p>
                <div className="flex items-center space-x-2">
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {averageRating}
                  </p>
                  <StarRating rating={Math.round(averageRating)} size={16} />
                </div>
              </div>
              <div className="p-2 sm:p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex-shrink-0">
                <FiStar
                  className="text-yellow-600 dark:text-yellow-400"
                  size={20}
                />
              </div>
            </div>
          </div>

          {/* Approved Reviews */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 truncate">
                  Approved
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {approvedReviews}
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-green-100 dark:bg-green-900/30 rounded-lg flex-shrink-0">
                <FiUser
                  className="text-green-600 dark:text-green-400"
                  size={20}
                />
              </div>
            </div>
          </div>

          {/* Pending Reviews */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 truncate">
                  Pending
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {pendingReviews}
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex-shrink-0">
                <FiCalendar
                  className="text-orange-600 dark:text-orange-400"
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
                  placeholder="Search reviews..."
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
                  value={selectedRating}
                  onChange={(e) => setSelectedRating(e.target.value)}
                  className="px-3 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                >
                  <option value="all">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>
              <div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                >
                  <option value="all">All Status</option>
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Reviews ({filteredReviews.length})
            </h3>
          </div>

          {filteredReviews.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiMessageSquare
                  className="text-gray-400 dark:text-gray-500"
                  size={24}
                />
              </div>
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No reviews found
              </h4>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {searchTerm ||
                selectedRating !== "all" ||
                selectedStatus !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Start by adding your first review"}
              </p>
              {!searchTerm &&
                selectedRating === "all" &&
                selectedStatus === "all" && (
                  <button
                    onClick={openAddReviewModal}
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                  >
                    <FiPlus size={16} />
                    <span>Add your first review</span>
                  </button>
                )}
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredReviews.map((review) => (
                <div
                  key={review.id}
                  className="p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                            {review.studentName}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {review.courseName}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <StarRating rating={review.rating} size={16} />
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                              review.status
                            )}`}
                          >
                            {review.status}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-3 line-clamp-3">
                        {review.reviewText}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(review.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 lg:flex-col lg:gap-1">
                      <button
                        onClick={() => openViewModal(review)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors flex-1 lg:flex-none"
                        title="View review"
                      >
                        <FiEye size={16} />
                      </button>
                      <button
                        onClick={() => openEditReviewModal(review)}
                        className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors flex-1 lg:flex-none"
                        title="Edit review"
                      >
                        <FiEdit3 size={16} />
                      </button>
                      <button
                        onClick={() => deleteReview(review.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors flex-1 lg:flex-none"
                        title="Delete review"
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

export default ReviewPage;
