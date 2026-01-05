import React, { useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiFilter,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiCheck,
  FiX,
  FiClock,
  FiUser,
  FiCalendar,
  FiTag,
  FiMoreVertical,
} from "react-icons/fi";
import BlogViewModal from "../ui/BlogViewModal";
import BlogEditModal from "../ui/BlogEditModal";
import MediumStyleBlogEditor from "./MediumStyleBlogEditor";


const BlogsPage = ({ onNavigateHome }) => {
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
    },
    {
      id: 2,
      title: "Building Scalable Node.js Applications",
      excerpt:
        "Learn best practices for building scalable Node.js applications with proper architecture, error handling, and performance optimization.",
      author: "Jane Smith",
      authorRole: "Backend Development Expert",
      category: "Node.js",
      status: "pending",
      createdAt: "2024-01-14",
      readTime: "12 min read",
      tags: ["Node.js", "Backend", "Scalability"],
      image:
        "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop",
    },
    {
      id: 3,
      title: "Python Data Science Fundamentals",
      excerpt:
        "A comprehensive guide to getting started with data science using Python, covering pandas, numpy, and visualization libraries.",
      author: "Mike Johnson",
      authorRole: "Data Science Instructor",
      category: "Python",
      status: "pending",
      createdAt: "2024-01-13",
      readTime: "15 min read",
      tags: ["Python", "Data Science", "Analytics"],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    },
    {
      id: 4,
      title: "CSS Grid vs Flexbox: When to Use What",
      excerpt:
        "Understanding the differences between CSS Grid and Flexbox and when to use each layout method for optimal results.",
      author: "Sarah Wilson",
      authorRole: "Frontend Development Trainer",
      category: "CSS",
      status: "rejected",
      createdAt: "2024-01-12",
      readTime: "6 min read",
      tags: ["CSS", "Layout", "Frontend"],
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showMediumEditor, setShowMediumEditor] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [editingBlog, setEditingBlog] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  const [newBlog, setNewBlog] = useState({
    title: "",
    excerpt: "",
    category: "",
    tags: "",
    content: "",
    image: "",
  });

  // Filter blogs based on search and filters
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || blog.status === statusFilter;
    const matchesCategory =
      categoryFilter === "all" || blog.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const categories = [
    "React",
    "Node.js",
    "Python",
    "CSS",
    "JavaScript",
    "Database",
  ];
  const statusOptions = [
    { value: "all", label: "All Status", count: blogs.length },
    {
      value: "approved",
      label: "Approved",
      count: blogs.filter((b) => b.status === "approved").length,
    },
    {
      value: "pending",
      label: "Pending Approval",
      count: blogs.filter((b) => b.status === "pending").length,
    },
    {
      value: "rejected",
      label: "Rejected",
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
      author: "Admin",
      authorRole: "Administrator",
      category: blogData.category,
      status: "approved", // Admin blogs are auto-approved
      createdAt: new Date().toISOString().split("T")[0],
      readTime: blogData.readTime || "1 min read",
      tags: blogData.tags || [],
      image:
        blogData.coverImage ||
        "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop",
      content: contentText,
      blocks: blogData.blocks, // Store the rich content blocks
      subtitle: blogData.subtitle,
      wordCount: blogData.wordCount,
    };

    setBlogs([blog, ...blogs]);
    setShowMediumEditor(false);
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
      updatedAt: new Date().toISOString().split("T")[0],
    };

    setBlogs(
      blogs.map((blog) => (blog.id === editingBlog.id ? updatedBlog : blog))
    );
    setShowMediumEditor(false);
    setEditingBlog(null);
  };

  const handleBlogAction = (action) => {
    if (!selectedBlog) return;

    setBlogs(
      blogs.map((blog) =>
        blog.id === selectedBlog.id ? { ...blog, status: action } : blog
      )
    );
    setShowActionModal(false);
    setSelectedBlog(null);
  };

  const handleDeleteBlog = () => {
    if (!selectedBlog) return;
    setBlogs(blogs.filter((blog) => blog.id !== selectedBlog.id));
    setShowActionModal(false);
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

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Blog Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage all blog posts, approve submissions, and create new content
          </p>
        </div>
        <button
          onClick={() => {
            setEditingBlog(null);
            setShowMediumEditor(true);
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <FiPlus size={20} />
          Create Blog
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {statusOptions.slice(1).map((status) => (
          <div
            key={status.value}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {status.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {status.count}
                </p>
              </div>
              <div className={`p-2 rounded-lg ${getStatusColor(status.value)}`}>
                {getStatusIcon(status.value)}
              </div>
            </div>
          </div>
        ))}
      </div>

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
              placeholder="Search blogs by title, author, or content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label} ({option.count})
              </option>
            ))}
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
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
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200 rounded-full">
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
                <button
                  onClick={() => {
                    setSelectedBlog(blog);
                    setShowActionModal(true);
                  }}
                  className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <FiMoreVertical size={16} />
                </button>
              </div>

              {/* Blog Meta */}
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <FiUser size={12} />
                    <span>{blog.author}</span>
                  </div>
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
          <FiSearch size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No blogs found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filter criteria
          </p>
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
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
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
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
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
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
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
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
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
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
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
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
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
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
                >
                  Create Blog
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Modal */}
      {showActionModal && selectedBlog && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Blog Actions
                </h3>
                <button
                  onClick={() => setShowActionModal(false)}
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
                  by {selectedBlog.author} • Status: {selectedBlog.status}
                </p>
              </div>

              {/* Approval Actions - Show prominently if pending */}
              {selectedBlog.status === "pending" && (
                <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                  <h5 className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-3">
                    🔔 Approval Required
                  </h5>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleBlogAction("approved")}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                    >
                      <FiCheck size={16} />
                      Approve
                    </button>
                    <button
                      onClick={() => handleBlogAction("rejected")}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                    >
                      <FiX size={16} />
                      Reject
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {selectedBlog.status !== "pending" && (
                  <>
                    <button
                      onClick={() => handleBlogAction("approved")}
                      className="w-full flex items-center gap-3 px-4 py-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                    >
                      <FiCheck size={16} />
                      {selectedBlog.status === "approved"
                        ? "Already Approved"
                        : "Approve Blog"}
                    </button>

                    <button
                      onClick={() => handleBlogAction("rejected")}
                      className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <FiX size={16} />
                      {selectedBlog.status === "rejected"
                        ? "Already Rejected"
                        : "Reject Blog"}
                    </button>

                    <button
                      onClick={() => handleBlogAction("pending")}
                      className="w-full flex items-center gap-3 px-4 py-2 text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 rounded-lg transition-colors"
                    >
                      <FiClock size={16} />
                      Mark as Pending Review
                    </button>
                  </>
                )}

                <button
                  onClick={() => {
                    setShowActionModal(false);
                    handleViewBlog(selectedBlog);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                >
                  <FiEye size={16} />
                  View Blog
                </button>

                <button
                  onClick={() => {
                    setShowActionModal(false);
                    handleEditBlog(selectedBlog);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                >
                  <FiEdit2 size={16} />
                  Edit Blog
                </button>

                <button
                  onClick={handleDeleteBlog}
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
        userRole="admin"
      />

      {/* Blog Edit Modal */}
      <BlogEditModal
        blog={selectedBlog}
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSave={handleEditBlogLegacy}
        userRole="admin"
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

export default BlogsPage;
