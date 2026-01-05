import React, { useState } from "react";
import {
  FiMessageCircle,
  FiUser,
  FiClock,
  FiBookOpen,
  FiCornerUpLeft,
  FiCheck,
  FiX,
  FiFilter,
  FiSearch,
  FiSend,
  FiEye,
  FiChevronDown,
  FiChevronUp,
  FiAlertCircle,
  FiCheckCircle,
  FiMail,
  FiCalendar,
  FiTag,
} from "react-icons/fi";

import { courses, queries as initialQueries } from "../../data/trainerQueries";

/**
 * TrainerQueriesPage Component
 *
 * Comprehensive query management interface for trainers featuring:
 * - View all student queries by course
 * - Filter and search queries
 * - Respond to student questions
 * - Mark queries as resolved
 * - Query status management
 * - Priority handling
 */

const TrainerQueriesPage = () => {
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [filter, setFilter] = useState("all"); // all, pending, resolved, urgent
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [replyText, setReplyText] = useState("");

  // --- FIX: Made the queries state updatable ---
  const [queries, setQueries] = useState(initialQueries);

  const filteredQueries = queries.filter((query) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "pending" && query.status === "pending") ||
      (filter === "resolved" && query.status === "resolved") ||
      (filter === "urgent" && query.priority === "urgent");
    const matchesCourse =
      selectedCourse === "all" || query.courseId.toString() === selectedCourse;
    const matchesSearch =
      query.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.student.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesCourse && matchesSearch;
  });

  const stats = {
    total: queries.length,
    pending: queries.filter((q) => q.status === "pending").length,
    resolved: queries.filter((q) => q.status === "resolved").length,
    urgent: queries.filter((q) => q.priority === "urgent").length,
    unread: queries.filter((q) => !q.isRead).length,
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = (now - date) / 1000;
    const diffInMinutes = diffInSeconds / 60;
    const diffInHours = diffInMinutes / 60;

    if (diffInMinutes < 60) {
      return `${Math.floor(diffInMinutes)} minutes ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "urgent": return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800";
      case "high": return "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800";
      case "medium": return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800";
      default: return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800";
    }
  };

  const getCourseColor = (courseId) => {
    const course = courses.find((c) => c.id === courseId);
    const colors = {
      blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
      green: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
      purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
      orange: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
    };
    return colors[course?.color] || colors.blue;
  };

  // --- FUNCTIONALITY IMPLEMENTED ---
  const handleReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const newReply = {
      id: Date.now(),
      from: "trainer",
      message: replyText,
      timestamp: new Date().toISOString(),
    };

    setQueries(queries.map(q =>
        q.id === selectedQuery.id
          ? { ...q, replies: [...q.replies, newReply], isRead: true, status: "pending" } // Keep pending until explicitly resolved
          : q
      )
    );

    setReplyText("");
    setShowReplyModal(false);
    setSelectedQuery(null);
  };

  const markAsResolved = (queryId) => {
    setQueries(queries.map(q =>
        q.id === queryId ? { ...q, status: "resolved", isRead: true } : q
      )
    );
  };

  const markAsRead = (queryId) => {
    setQueries(queries.map(q => (q.id === queryId ? { ...q, isRead: true } : q)));
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Student Queries</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Respond to student questions and provide support</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center space-x-2"><FiMessageCircle className="text-blue-600 dark:text-blue-400" size={20} /><span className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Queries</span></div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.total}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center space-x-2"><FiClock className="text-yellow-600 dark:text-yellow-400" size={20} /><span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">Pending</span></div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.pending}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center space-x-2"><FiCheckCircle className="text-green-600 dark:text-green-400" size={20} /><span className="text-sm font-medium text-green-600 dark:text-green-400">Resolved</span></div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.resolved}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center space-x-2"><FiAlertCircle className="text-red-600 dark:text-red-400" size={20} /><span className="text-sm font-medium text-red-600 dark:text-red-400">Urgent</span></div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.urgent}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center space-x-2"><FiMail className="text-purple-600 dark:text-purple-400" size={20} /><span className="text-sm font-medium text-purple-600 dark:text-purple-400">Unread</span></div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.unread}</p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2">
                <FiFilter className="text-gray-500 dark:text-gray-400" size={16} />
                <select value={filter} onChange={(e) => setFilter(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="all">All Queries</option>
                  <option value="pending">Pending</option>
                  <option value="resolved">Resolved</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <FiBookOpen className="text-gray-500 dark:text-gray-400" size={16} />
                <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="all">All Courses</option>
                  {courses.map((course) => (<option key={course.id} value={course.id.toString()}>{course.name}</option>))}
                </select>
              </div>
            </div>
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input type="text" placeholder="Search queries..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-64" />
            </div>
          </div>
        </div>

        {/* Queries List */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700"><h2 className="font-semibold text-gray-900 dark:text-white">Student Queries ({filteredQueries.length})</h2></div>
          {filteredQueries.length > 0 ? (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredQueries.map((query) => (
                <div key={query.id} className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${!query.isRead ? "bg-blue-50 dark:bg-blue-900/10" : ""}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center"><span className="text-sm font-medium text-blue-600 dark:text-blue-400">{query.student.avatar}</span></div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium text-gray-900 dark:text-white">{query.student.name}</h3>
                            {!query.isRead && (<div className="w-2 h-2 bg-blue-600 rounded-full"></div>)}
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{query.student.email}</p>
                        </div>
                      </div>
                      <div className="ml-11">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCourseColor(query.courseId)}`}>{query.course}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(query.priority)}`}>{query.priority}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${query.status === "resolved" ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300" : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"}`}>{query.status}</span>
                        </div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2">{query.subject}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{query.message}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400"><FiCalendar size={12} /><span>{formatDate(query.submittedAt)}</span>{query.replies.length > 0 && (<><span>•</span><span>{query.replies.length} replies</span></>)}</div>
                          <div className="flex items-center space-x-2">
                            {!query.isRead && (<button onClick={() => markAsRead(query.id)} className="flex items-center space-x-1 px-2 py-1 text-xs text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors"><FiEye size={12} /><span>Mark Read</span></button>)}
                            <button onClick={() => { setSelectedQuery(query); setShowReplyModal(true); }} className="flex items-center space-x-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors"><FiCornerUpLeft size={14} /><span>Reply</span></button>
                            {query.status === "pending" && (<button onClick={() => markAsResolved(query.id)} className="flex items-center space-x-1 px-2 py-1 text-xs text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30 rounded transition-colors"><FiCheck size={12} /><span>Resolve</span></button>)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center"><FiMessageCircle className="mx-auto h-12 w-12 text-gray-400 mb-3" /><h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No queries found</h3><p className="text-gray-500 dark:text-gray-400">{searchTerm || filter !== "all" || selectedCourse !== "all" ? "Try adjusting your filters or search terms." : "Students haven't submitted any queries yet."}</p></div>
          )}
        </div>

        {/* Reply Modal */}
        {showReplyModal && selectedQuery && (
          <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between"><h3 className="text-lg font-semibold text-gray-900 dark:text-white">Reply to Query</h3><button onClick={() => { setShowReplyModal(false); setSelectedQuery(null); setReplyText("");}} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"><FiX size={20} className="text-gray-500 dark:text-gray-400" /></button></div>
              <div className="p-6">
                <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center"><span className="text-sm font-medium text-blue-600 dark:text-blue-400">{selectedQuery.student.avatar}</span></div>
                    <div><h4 className="font-medium text-gray-900 dark:text-white">{selectedQuery.student.name}</h4><p className="text-sm text-gray-500 dark:text-gray-400">{selectedQuery.student.email}</p></div>
                  </div>
                  <div className="mb-2"><span className={`px-2 py-1 rounded-full text-xs font-medium ${getCourseColor(selectedQuery.courseId)}`}>{selectedQuery.course}</span></div>
                  <h5 className="font-medium text-gray-900 dark:text-white mb-2">{selectedQuery.subject}</h5>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{selectedQuery.message}</p>
                </div>
                {selectedQuery.replies.length > 0 && (
                  <div className="mb-6">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">Previous Replies</h4>
                    <div className="space-y-3">
                      {selectedQuery.replies.map((reply) => (<div key={reply.id} className={`p-3 rounded-lg ${reply.from === "trainer" ? "bg-blue-50 dark:bg-blue-900/20 ml-8" : "bg-gray-50 dark:bg-gray-700/50 mr-8"}`}>
                          <div className="flex items-center justify-between mb-2"><span className="text-sm font-medium text-gray-900 dark:text-white">{reply.from === "trainer" ? "You" : selectedQuery.student.name}</span><span className="text-xs text-gray-500 dark:text-gray-400">{formatDate(reply.timestamp)}</span></div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{reply.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <form onSubmit={handleReply}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Reply</label>
                    <textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows="4" placeholder="Type your reply here..." required />
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button type="button" onClick={() => {setShowReplyModal(false); setSelectedQuery(null); setReplyText("");}} className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">Cancel</button>
                    <button type="submit" className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"><FiSend size={16} /><span>Send Reply</span></button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainerQueriesPage;