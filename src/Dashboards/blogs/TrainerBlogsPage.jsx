import React, { useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiCheck,
  FiX,
  FiClock,
  FiCalendar,
  FiTag,
  FiMoreVertical,
  FiFileText,
  FiTrendingUp,
  FiEyeOff,
} from "react-icons/fi";
import BlogViewModal from "../ui/BlogViewModal";
import BlogEditModal from "../ui/BlogEditModal";
import MediumStyleBlogEditor from "./MediumStyleBlogEditor";

const TrainerBlogsPage = () => {
  // Get current trainer info (in real app, this would come from auth context)
  const currentTrainer = {
    id: "trainer-1",
    name: "John Doe",
    role: "Senior React Trainer",
  };

  // Mock data - only trainer's own blogs
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "Advanced React Patterns for Modern Applications",
      excerpt:
        "Explore advanced React patterns including render props, higher-order components, and custom hooks to build scalable applications.",
      author: "John Doe",
      authorRole: "Senior React Trainer",
      category: "React",
      status: "approved",
      createdAt: "2024-01-15",
      readTime: "8 min read",
      tags: ["React", "JavaScript", "Patterns"],
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
      content:
        "React has evolved significantly over the years, introducing powerful patterns that help developers build more maintainable and scalable applications. In this comprehensive guide, we'll explore advanced React patterns including render props, higher-order components, and custom hooks.",
      views: 1245,
      likes: 89,
      comments: 23,
    },
    {
      id: 2,
      title: "Building Reusable Components in React",
      excerpt:
        "Learn how to create flexible and reusable React components that can be used across different projects and contexts.",
      author: "John Doe",
      authorRole: "Senior React Trainer",
      category: "React",
      status: "pending",
      createdAt: "2024-01-14",
      readTime: "12 min read",
      tags: ["React", "Components", "Best Practices"],
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
      views: 0,
      likes: 0,
      comments: 0,
    },
    {
      id: 3,
      title: "React State Management Deep Dive",
      excerpt:
        "A comprehensive guide to state management in React applications, covering useState, useReducer, and context patterns.",
      author: "John Doe",
      authorRole: "Senior React Trainer",
      category: "React",
      status: "pending",
      createdAt: "2024-01-13",
      readTime: "15 min read",
      tags: ["React", "State Management", "Hooks"],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      views: 0,
      likes: 0,
      comments: 0,
    },
    {
      id: 4,
      title: "Performance Optimization in React Applications",
      excerpt:
        "Techniques and best practices for optimizing React application performance, including memoization and lazy loading.",
      author: "John Doe",
      authorRole: "Senior React Trainer",
      category: "React",
      status: "rejected",
      createdAt: "2024-01-12",
      readTime: "10 min read",
      tags: ["React", "Performance", "Optimization"],
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
      views: 0,
      likes: 0,
      comments: 0,
      rejectionReason: "Content needs more technical depth and examples.",
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showMediumEditor, setShowMediumEditor] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [editingBlog, setEditingBlog] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [successMessage, setSuccessMessage] = useState("");

  const [newBlog, setNewBlog] = useState({
    title: "",
    excerpt: "",
    category: "",
    tags: "",
    content: "",
    image: "",
  });

  // Filter blogs based on search and status
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || blog.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const categories = [
    "React",
    "JavaScript",
    "CSS",
    "Node.js",
    "Python",
    "Database",
  ];
  const statusOptions = [
    { value: "all", label: "All Status", count: blogs.length },
    {
      value: "approved",
      label: "Published",
      count: blogs.filter((b) => b.status === "approved").length,
    },
    {
      value: "pending",
      label: "Pending Review",
      count: blogs.filter((b) => b.status === "pending").length,
    },
    {
      value: "rejected",
      label: "Needs Revision",
      count: blogs.filter((b) => b.status === "rejected").length,
    },
  ];

  const handleCreateBlog = (blogData) => {
    // Convert medium editor format to blog format
    const contentText = blogData.blocks
      .filter((block) => block.type === "paragraph" || block.type === "heading")
      .map((block) => block.content)
      .join(" ");

    const blog = {
      id: Date.now(),
      title: blogData.title || "Untitled",
      excerpt: blogData.excerpt || contentText.substring(0, 150) + "...",
      author: currentTrainer.name,
      authorRole: currentTrainer.role,
      category: blogData.category,
      status: "pending", // Trainer blogs require approval
      createdAt: new Date().toISOString().split("T")[0],
      readTime: blogData.readTime || "1 min read",
      tags: blogData.tags || [],
      image:
        blogData.coverImage ||
        "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop",
      content: contentText,
      blocks: blogData.blocks,
      subtitle: blogData.subtitle,
      wordCount: blogData.wordCount,
      views: 0,
      likes: 0,
      comments: 0,
    };

    setBlogs([blog, ...blogs]);
    setShowMediumEditor(false);

    // Show success message
    setSuccessMessage(
      "Blog created successfully! It has been submitted for review."
    );
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  const handleEditBlog = (blog) => {
    // Convert blog data to medium editor format
    const editorData = {
      title: blog.title,
      subtitle: blog.subtitle || "",
      coverImage: blog.image || "",
      excerpt: blog.excerpt,
      category: blog.category,
      tags: blog.tags || [],
      blocks: blog.blocks || [
        {
          id: 1,
          type: "paragraph",
          content: blog.content || "",
          placeholder: "Tell your story...",
        },
      ],
    };

    setEditingBlog({ ...blog, editorData });
    setShowMediumEditor(true);
  };

  const handleUpdateBlog = (blogData) => {
    const contentText = blogData.blocks
      .filter((block) => block.type === "paragraph" || block.type === "heading")
      .map((block) => block.content)
      .join(" ");

    const updatedBlog = {
      ...editingBlog,
      title: blogData.title || "Untitled",
      excerpt: blogData.excerpt || contentText.substring(0, 150) + "...",
      category: blogData.category,
      readTime: blogData.readTime || "1 min read",
      tags: blogData.tags || [],
      image: blogData.coverImage || editingBlog.image,
      content: contentText,
      blocks: blogData.blocks,
      subtitle: blogData.subtitle,
      wordCount: blogData.wordCount,
      status:
        editingBlog.status === "approved" ? "pending" : editingBlog.status, // Edited approved blogs need re-approval
      updatedAt: new Date().toISOString().split("T")[0],
    };

    setBlogs(
      blogs.map((blog) => (blog.id === editingBlog.id ? updatedBlog : blog))
    );
    setShowMediumEditor(false);
    setEditingBlog(null);

    // Show success message
    const statusMessage =
      editingBlog.status === "approved"
        ? "Blog updated successfully! It will be reviewed again before being published."
        : "Blog updated successfully!";
    setSuccessMessage(statusMessage);
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  const handleDeleteBlog = (blogId) => {
    setBlogs(blogs.filter((blog) => blog.id !== blogId));
    setShowDetailsModal(false);
    setSelectedBlog(null);
  };

  const handleEditBlogLegacy = (updatedBlog) => {
    setBlogs(
      blogs.map((blog) => (blog.id === updatedBlog.id ? updatedBlog : blog))
    );
    setShowEditModal(false);
  };

  const handleViewBlog = (blog) => {
    setSelectedBlog(blog);
    setShowViewModal(true);
  };

  const handleEditBlogClick = (blog) => {
    setSelectedBlog(blog);
    setShowEditModal(true);
  };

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

  const totalViews = blogs.reduce((sum, blog) => sum + blog.views, 0);
  const totalLikes = blogs.reduce((sum, blog) => sum + blog.likes, 0);
  const approvedBlogs = blogs.filter(
    (blog) => blog.status === "approved"
  ).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            My Blogs
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Create, manage, and track your blog posts
          </p>
        </div>
        <button
          onClick={() => {
            setEditingBlog(null);
            setShowMediumEditor(true);
          }}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <FiPlus size={20} />
          Create Blog
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Blogs
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {blogs.length}
              </p>
            </div>
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-200">
              <FiFileText size={20} />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Published
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {approvedBlogs}
              </p>
            </div>
            <div className="p-2 rounded-lg bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-200">
              <FiCheck size={20} />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Pending Review
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {blogs.filter((b) => b.status === "pending").length}
              </p>
            </div>
            <div className="p-2 rounded-lg bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-200">
              <FiClock size={20} />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Views
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {totalViews.toLocaleString()}
              </p>
            </div>
            <div className="p-2 rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-200">
              <FiEye size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <FiCheck
              size={20}
              className="text-green-600 dark:text-green-400 flex-shrink-0"
            />
            <p className="text-green-700 dark:text-green-300 font-medium">
              {successMessage}
            </p>
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <FiSearch
              size={20}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search your blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label} ({option.count})
              </option>
            ))}
          </select>

          {/* View Mode Toggle */}
          <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === "grid"
                  ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-600 dark:text-gray-400"
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === "list"
                  ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-600 dark:text-gray-400"
              }`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {/* Blogs Grid/List */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
            : "space-y-4"
        }
      >
        {filteredBlogs.map((blog) => (
          <div
            key={blog.id}
            className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow ${
              viewMode === "list" ? "flex" : ""
            }`}
          >
            {/* Blog Image */}
            <div className={viewMode === "list" ? "w-48 flex-shrink-0" : ""}>
              <img
                src={blog.image}
                alt={blog.title}
                className={`w-full object-cover ${
                  viewMode === "list" ? "h-full" : "h-48"
                }`}
              />
            </div>

            {/* Blog Content */}
            <div className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full flex items-center gap-1 ${getStatusColor(
                        blog.status
                      )}`}
                    >
                      {getStatusIcon(blog.status)}
                      {blog.status.charAt(0).toUpperCase() +
                        blog.status.slice(1)}
                    </span>
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200 rounded-full">
                      {blog.category}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                    {blog.excerpt}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEditBlog(blog)}
                    className="p-1 text-green-400 hover:text-green-600 dark:hover:text-green-300 transition-colors"
                    title="Edit Blog"
                  >
                    <FiEdit2 size={16} />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedBlog(blog);
                      setShowDetailsModal(true);
                    }}
                    className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    title="More Actions"
                  >
                    <FiMoreVertical size={16} />
                  </button>
                </div>
              </div>

              {/* Blog Stats (for approved blogs) */}
              {blog.status === "approved" && (
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
                  <div className="flex items-center gap-1">
                    <FiEye size={12} />
                    <span>{blog.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FiTrendingUp size={12} />
                    <span>{blog.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FiTag size={12} />
                    <span>{blog.comments}</span>
                  </div>
                </div>
              )}

              {/* Rejection Reason */}
              {blog.status === "rejected" && blog.rejectionReason && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-3">
                  <p className="text-sm text-red-700 dark:text-red-300">
                    <strong>Rejection Reason:</strong> {blog.rejectionReason}
                  </p>
                </div>
              )}

              {/* Blog Meta */}
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <FiCalendar size={12} />
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FiClock size={12} />
                    <span>{blog.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mt-3">
                {blog.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 text-xs bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 rounded"
                  >
                    {tag}
                  </span>
                ))}
                {blog.tags.length > 3 && (
                  <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 rounded">
                    +{blog.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBlogs.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <FiFileText size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No blogs found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {searchTerm
              ? "Try adjusting your search criteria"
              : "Start creating your first blog post"}
          </p>
          {!searchTerm && (
            <button
              onClick={() => {
                setEditingBlog(null);
                setShowMediumEditor(true);
              }}
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <FiPlus size={16} />
              Create Your First Blog
            </button>
          )}
        </div>
      )}

      {/* Create Blog Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Create New Blog
                </h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <FiX size={24} />
                </button>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <FiClock
                    size={16}
                    className="text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <h4 className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                      Approval Required
                    </h4>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      Your blog will be submitted for admin approval before it
                      can be published.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Blog Title
                  </label>
                  <input
                    type="text"
                    value={newBlog.title}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, title: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter blog title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Excerpt
                  </label>
                  <textarea
                    value={newBlog.excerpt}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, excerpt: e.target.value })
                    }
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Brief description of the blog"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      value={newBlog.category}
                      onChange={(e) =>
                        setNewBlog({ ...newBlog, category: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">Select Category</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Tags (comma separated)
                    </label>
                    <input
                      type="text"
                      value={newBlog.tags}
                      onChange={(e) =>
                        setNewBlog({ ...newBlog, tags: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="React, JavaScript, Tutorial"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Featured Image URL (optional)
                  </label>
                  <input
                    type="text"
                    value={newBlog.image}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, image: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Content
                  </label>
                  <textarea
                    value={newBlog.content}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, content: e.target.value })
                    }
                    rows={8}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Write your blog content here..."
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateBlog}
                  disabled={
                    !newBlog.title || !newBlog.excerpt || !newBlog.category
                  }
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
                >
                  Submit for Approval
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Blog Details Modal */}
      {showDetailsModal && selectedBlog && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Blog Actions
                </h3>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="mb-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                  {selectedBlog.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Status: {selectedBlog.status} •{" "}
                  {new Date(selectedBlog.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    handleViewBlog(selectedBlog);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                >
                  <FiEye size={16} />
                  Preview Blog
                </button>

                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    handleEditBlog(selectedBlog);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                >
                  <FiEdit2 size={16} />
                  {selectedBlog.status === "rejected"
                    ? "Edit & Resubmit"
                    : "Edit Blog"}
                </button>

                {selectedBlog.status === "approved" && (
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-300 text-sm">
                      <FiCheck size={14} />
                      <span>This blog is published and live</span>
                    </div>
                  </div>
                )}

                {selectedBlog.status === "pending" && (
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-yellow-700 dark:text-yellow-300 text-sm">
                      <FiClock size={14} />
                      <span>Waiting for admin approval</span>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => handleDeleteBlog(selectedBlog.id)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <FiTrash2 size={16} />
                  Delete Blog
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Blog View Modal */}
      <BlogViewModal
        blog={selectedBlog}
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        userRole="trainer"
      />

      {/* Blog Edit Modal */}
      <BlogEditModal
        blog={selectedBlog}
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSave={handleEditBlogLegacy}
        userRole="trainer"
      />

      {/* Medium Style Blog Editor */}
      <MediumStyleBlogEditor
        isOpen={showMediumEditor}
        onClose={() => {
          setShowMediumEditor(false);
          setEditingBlog(null);
        }}
        onSave={editingBlog ? handleUpdateBlog : handleCreateBlog}
        initialData={editingBlog?.editorData || null}
        mode={editingBlog ? "edit" : "create"}
      />
    </div>
  );
};

export default TrainerBlogsPage;
