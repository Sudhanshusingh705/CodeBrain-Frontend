import React, { useState, useEffect } from "react";
import { FiX, FiSave, FiCheck, FiClock, FiAlertCircle } from "react-icons/fi";
import MediumStyleBlogEditor from "../blogs/MediumStyleBlogEditor";

/**
 * BlogEditModal Component
 *
 * A reusable modal for editing blog content
 * Features:
 * - Edit all blog fields
 * - Form validation
 * - Status handling based on user role
 * - Save and cancel functionality
 * - Responsive design
 */

const BlogEditModal = ({
  blog,
  isOpen,
  onClose,
  onSave,
  userRole = "admin",
}) => {
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    category: "",
    tags: "",
    content: [],
    image: "",
    thumbnailImage: "",
    desktopImage: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    "React",
    "JavaScript",
    "CSS",
    "Node.js",
    "Python",
    "Database",
    "Machine Learning",
    "DevOps",
  ];

  // Initialize form data when blog changes
  useEffect(() => {
    if (blog) {
      setFormData({
        title: blog.title || "",
        excerpt: blog.excerpt || "",
        category: blog.category || "",
        tags: Array.isArray(blog.tags) ? blog.tags.join(", ") : blog.tags || "",
        content: Array.isArray(blog.content)
          ? blog.content
          : blog.content
          ? [{ id: "1", type: "paragraph", content: blog.content }]
          : [],
        image: blog.image || "",
        thumbnailImage: blog.thumbnailImage || "",
        desktopImage: blog.desktopImage || "",
      });
    }
  }, [blog]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    } else if (formData.title.length < 10) {
      newErrors.title = "Title must be at least 10 characters long";
    }

    if (!formData.excerpt.trim()) {
      newErrors.excerpt = "Excerpt is required";
    } else if (formData.excerpt.length < 50) {
      newErrors.excerpt = "Excerpt must be at least 50 characters long";
    }

    if (!formData.category) {
      newErrors.category = "Category is required";
    }

    if (!formData.content || formData.content.length === 0) {
      newErrors.content = "Content is required";
    } else {
      const totalContentLength = formData.content.reduce((acc, block) => {
        return acc + (block.content ? block.content.length : 0);
      }, 0);
      if (totalContentLength < 100) {
        newErrors.content = "Content must be at least 100 characters long";
      }
    }

    if (formData.tags.trim()) {
      const tags = formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag);
      if (tags.length < 1) {
        newErrors.tags = "At least one tag is required";
      }
    } else {
      newErrors.tags = "At least one tag is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const updatedBlog = {
        ...blog,
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag),
        readTime: `${Math.ceil(
          formData.content.reduce(
            (acc, block) => acc + (block.content ? block.content.length : 0),
            0
          ) / 200
        )} min read`,
        // For trainers, editing resubmits for approval
        ...(userRole === "trainer" && { status: "pending" }),
      };

      await onSave(updatedBlog);
      onClose();
    } catch (error) {
      console.error("Error saving blog:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  if (!isOpen || !blog) return null;

  const getStatusNotification = () => {
    if (userRole === "trainer") {
      return {
        icon: <FiClock size={16} />,
        title: "Resubmission Required",
        message:
          "After editing, this blog will be resubmitted for admin approval.",
        bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
        borderColor: "border-yellow-200 dark:border-yellow-800",
        textColor: "text-yellow-800 dark:text-yellow-200",
        messageColor: "text-yellow-700 dark:text-yellow-300",
      };
    } else {
      return {
        icon: <FiCheck size={16} />,
        title: "Admin Edit",
        message:
          "As an admin, your changes will be saved immediately without requiring approval.",
        bgColor: "bg-blue-50 dark:bg-blue-900/20",
        borderColor: "border-blue-200 dark:border-blue-800",
        textColor: "text-blue-800 dark:text-blue-200",
        messageColor: "text-blue-700 dark:text-blue-300",
      };
    }
  };

  const statusNotification = getStatusNotification();

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Edit Blog Post
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Make changes to your blog content
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Status Notification */}
        <div
          className={`px-6 py-4 ${statusNotification.bgColor} border-b ${statusNotification.borderColor}`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`${statusNotification.textColor} mt-0.5 flex-shrink-0`}
            >
              {statusNotification.icon}
            </div>
            <div>
              <h4
                className={`text-sm font-medium ${statusNotification.textColor} mb-1`}
              >
                {statusNotification.title}
              </h4>
              <p className={`text-sm ${statusNotification.messageColor}`}>
                {statusNotification.message}
              </p>
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Blog Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                  errors.title
                    ? "border-red-300 dark:border-red-600"
                    : "border-gray-300 dark:border-gray-600"
                }`}
                placeholder="Enter an engaging blog title"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                  <FiAlertCircle size={14} />
                  {errors.title}
                </p>
              )}
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Excerpt *
              </label>
              <textarea
                value={formData.excerpt}
                onChange={(e) => handleInputChange("excerpt", e.target.value)}
                rows={3}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                  errors.excerpt
                    ? "border-red-300 dark:border-red-600"
                    : "border-gray-300 dark:border-gray-600"
                }`}
                placeholder="Brief description of your blog post (50+ characters)"
              />
              <div className="flex justify-between items-center mt-1">
                {errors.excerpt ? (
                  <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                    <FiAlertCircle size={14} />
                    {errors.excerpt}
                  </p>
                ) : (
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {formData.excerpt.length}/50 characters minimum
                  </span>
                )}
              </div>
            </div>

            {/* Category and Tags */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    handleInputChange("category", e.target.value)
                  }
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                    errors.category
                      ? "border-red-300 dark:border-red-600"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                    <FiAlertCircle size={14} />
                    {errors.category}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tags * (comma separated)
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => handleInputChange("tags", e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                    errors.tags
                      ? "border-red-300 dark:border-red-600"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                  placeholder="React, JavaScript, Tutorial"
                />
                {errors.tags && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                    <FiAlertCircle size={14} />
                    {errors.tags}
                  </p>
                )}
              </div>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Blog Content *
              </label>
              <div
                className={`border rounded-lg ${
                  errors.content
                    ? "border-red-300 dark:border-red-600"
                    : "border-gray-300 dark:border-gray-600"
                }`}
              >
                <MediumStyleBlogEditor
                  initialTitle={formData.title}
                  initialExcerpt={formData.excerpt}
                  initialContent={formData.content}
                  initialTags={formData.tags
                    .split(",")
                    .map((tag) => tag.trim())
                    .filter((tag) => tag)}
                  initialThumbnailImage={formData.thumbnailImage}
                  initialDesktopImage={formData.desktopImage}
                  onSave={(data) => {
                    setFormData((prev) => ({
                      ...prev,
                      title: data.title,
                      excerpt: data.excerpt,
                      content: data.content,
                      tags: data.tags.join(", "),
                      thumbnailImage: data.thumbnailImage,
                      desktopImage: data.desktopImage,
                    }));
                  }}
                  readOnly={false}
                  className="min-h-[400px]"
                />
              </div>
              <div className="flex justify-between items-center mt-1">
                {errors.content ? (
                  <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                    <FiAlertCircle size={14} />
                    {errors.content}
                  </p>
                ) : (
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {formData.content.reduce(
                      (acc, block) =>
                        acc + (block.content ? block.content.length : 0),
                      0
                    )}
                    /100 characters minimum • Estimated read time:{" "}
                    {Math.ceil(
                      formData.content.reduce(
                        (acc, block) =>
                          acc + (block.content ? block.content.length : 0),
                        0
                      ) / 200
                    )}{" "}
                    min
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSubmitting}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Saving...
                </>
              ) : (
                <>
                  <FiSave size={16} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogEditModal;
