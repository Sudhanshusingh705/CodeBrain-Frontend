import React from "react";
import {
  FiX,
  FiCalendar,
  FiClock,
  FiUser,
  FiTag,
  FiEye,
  FiTrendingUp,
  FiMessageCircle,
  FiCheck,
  FiAlertCircle,
  FiCode,
  FiImage,
} from "react-icons/fi";

/**
 * BlogViewModal Component
 *
 * Updated to render Medium-style blog content with blocks
 */
const BlogViewModal = ({ blog, isOpen, onClose, userRole = "admin" }) => {
  if (!isOpen || !blog) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200";
      case "rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "approved":
        return <FiCheck size={14} />;
      case "pending":
        return <FiClock size={14} />;
      case "rejected":
        return <FiX size={14} />;
      default:
        return <FiClock size={14} />;
    }
  };

  // Render Medium-style blocks
  const renderBlock = (block, index) => {
    switch (block.type) {
      case "heading":
        return (
          <h2
            key={index}
            className="text-3xl font-bold mt-8 mb-4 text-gray-900 dark:text-white"
          >
            {block.content}
          </h2>
        );
      case "subheading":
        return (
          <h3
            key={index}
            className="text-xl font-semibold mt-6 mb-3 text-gray-800 dark:text-gray-200"
          >
            {block.content}
          </h3>
        );
      case "image":
        return (
          <figure key={index} className="my-8">
            <img
              src={block.src}
              alt={block.alt || ""}
              className="w-full h-auto rounded-lg shadow-sm"
            />
            {block.caption && (
              <figcaption className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2 italic">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );
      case "code":
        return (
          <div key={index} className="my-6">
            <div className="relative bg-gray-900 dark:bg-gray-800 rounded-lg p-4 font-mono text-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <FiCode size={12} />
                  {block.language || "javascript"}
                </span>
              </div>
              <pre className="text-green-400 dark:text-green-300 overflow-x-auto">
                <code>{block.content}</code>
              </pre>
              <div className="text-xs text-gray-500 mt-2">
                {(block.content || "").split("\n").length} lines •{" "}
                {(block.content || "").length} characters
              </div>
            </div>
          </div>
        );
      default:
        return (
          <p
            key={index}
            className="text-lg leading-relaxed my-4 text-gray-800 dark:text-gray-200"
          >
            {block.content}
          </p>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        {/* --- UI Enhancement: Redesigned Header --- */}
        <div className="flex items-start justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              {blog.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center font-semibold text-gray-600 dark:text-gray-300">
                  {(blog.author || "Anonymous").substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <span className="font-medium text-gray-800 dark:text-gray-200">
                    {blog.author || "Anonymous"}
                  </span>
                  {blog.authorRole && (
                    <span className="text-gray-500"> • {blog.authorRole}</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <FiCalendar size={14} />
                <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiClock size={14} />
                <span>{blog.readTime}</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-full -mt-2 -mr-2"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* --- UI Enhancement: Added separate container for all info bars --- */}
        <div className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
          {/* Analytics Bar */}
          {blog.status === "approved" && (
            <div className="px-6 py-3">
              <div className="flex items-center gap-x-6 gap-y-2 flex-wrap">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300">
                  <FiEye size={16} />
                  <span>{blog.views?.toLocaleString() || 0} views</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300">
                  <FiTrendingUp size={16} />
                  <span>{blog.likes || 0} likes</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300">
                  <FiMessageCircle size={16} />
                  <span>{blog.comments || 0} comments</span>
                </div>
              </div>
            </div>
          )}

          {/* Rejection Reason */}
          {blog.status === "rejected" && blog.rejectionReason && (
            <div className="px-6 py-3 bg-red-50 dark:bg-red-900/20">
              <div className="flex items-start gap-3">
                <FiAlertCircle
                  size={18}
                  className="text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0"
                />
                <div>
                  <h4 className="text-sm font-semibold text-red-800 dark:text-red-200">
                    Rejection Reason
                  </h4>
                  <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                    {blog.rejectionReason}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <article className="max-w-3xl mx-auto p-8">
            {/* Cover Image */}
            {(blog.coverImage || blog.image) && (
              <img
                src={blog.coverImage || blog.image}
                alt={blog.title}
                className="w-full h-64 object-cover rounded-lg mb-8 shadow-sm"
              />
            )}

            {/* Title and Subtitle */}
            <header className="mb-8">
              <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                {blog.title}
              </h1>
              {blog.subtitle && (
                <h2 className="text-xl text-gray-600 dark:text-gray-400 mb-6 font-normal">
                  {blog.subtitle}
                </h2>
              )}

              {/* Article Meta */}
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 pb-8 border-b border-gray-200 dark:border-gray-700">
                <span>{blog.readTime}</span>
                <span>•</span>
                <span>{blog.category}</span>
                {blog.tags && blog.tags.length > 0 && (
                  <>
                    <span>•</span>
                    <div className="flex gap-1">
                      {blog.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="text-blue-600 dark:text-blue-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </header>

            {/* Article Content - Medium Style Blocks */}
            <div className="prose prose-lg dark:prose-dark max-w-none">
              {blog.blocks && blog.blocks.length > 0 ? (
                blog.blocks.map((block, index) => renderBlock(block, index))
              ) : (
                // Fallback for legacy content
                <div className="text-lg leading-relaxed text-gray-800 dark:text-gray-200">
                  {blog.content ? (
                    blog.content.split("\n").map((paragraph, index) => (
                      <p key={index} className="mb-4">
                        {paragraph}
                      </p>
                    ))
                  ) : (
                    <p className="text-gray-500 italic">No content available</p>
                  )}
                </div>
              )}
            </div>
          </article>
        </div>

        {/* Tags and Status */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {blog.tags && blog.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <FiTag size={16} className="text-gray-500 dark:text-gray-400" />
                {blog.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs font-medium bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <div className="flex-shrink-0">
              <span
                className={`px-3 py-1 text-sm font-medium rounded-full flex items-center gap-2 ${getStatusColor(
                  blog.status
                )}`}
              >
                {getStatusIcon(blog.status)}
                {(blog.status || "unknown").charAt(0).toUpperCase() +
                  (blog.status || "unknown").slice(1)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-gray-600 hover:bg-gray-700 dark:bg-gray-200 dark:hover:bg-gray-300 text-white dark:text-gray-800 rounded-lg transition-colors font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogViewModal;
