import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  FiMail,
  FiPhone,
  FiUser,
  FiSearch,
  FiSend,
  FiArchive,
  FiTrash2,
  FiX,
  FiClock,
  FiEye,
} from "react-icons/fi";
import { contactSubmissions as initialSubmissions } from "../../data/contactSubmissions"; // Ensure this path is correct
import api from "../../utils/api";

const normalizeSubmissions = (data) => {
  const items = Array.isArray(data) ? data : [];
  return items
    .filter(Boolean)
    .map((s, index) => {
      const name = s.name || "Unknown";
      const email = s.email || "";
      const message = s.message || "";
      const phone = s.phone || s.phone_number || "";
      const submittedAt = s.submittedAt || s.submitted_at || s.created_at || s.createdAt || null;

      const statusRaw =
        s.status ??
        (s.is_archived ? "archived" : s.is_read ? "read" : "unread");

      const status =
        statusRaw === "unread" || statusRaw === "read" || statusRaw === "archived"
          ? statusRaw
          : "unread";

      return {
        id: s.id ?? s.pk ?? `${index}-${email}-${name}`,
        name,
        email,
        phone,
        message,
        submittedAt,
        status,
        replied: Boolean(s.replied || s.replied_at || s.repliedAt),
        repliedAt: s.repliedAt || s.replied_at || null,
      };
    })
    .filter((s) => s.email || s.message);
};

const ContactUsPage = () => {
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/site/contact-submissions/");
      const normalized = normalizeSubmissions(res.data);
      setSubmissions(normalized.length > 0 ? normalized : initialSubmissions);
    } catch {
      setSubmissions(initialSubmissions);
    } finally {
      setLoading(false);
    }
  }, [initialSubmissions]);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  // Calculate statistics using useMemo for better performance
  const stats = useMemo(() => {
    return {
      total: submissions.length,
      unread: submissions.filter((s) => s.status === "unread").length,
      read: submissions.filter((s) => s.status === "read").length,
      archived: submissions.filter((s) => s.status === "archived").length,
      replied: submissions.filter((s) => s.replied).length,
    };
  }, [submissions]);

  // Filter submissions based on search term and status filter
  const filteredSubmissions = useMemo(() => {
    return submissions.filter((submission) => {
      const lowercasedTerm = searchTerm.toLowerCase();
      const matchesSearch =
        submission.name.toLowerCase().includes(lowercasedTerm) ||
        submission.email.toLowerCase().includes(lowercasedTerm) ||
        submission.message.toLowerCase().includes(lowercasedTerm);

      const matchesStatus =
        statusFilter === "all" || submission.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [submissions, searchTerm, statusFilter]);

  const statusOptions = [
    { value: "all", label: "All", count: stats.total },
    { value: "unread", label: "Unread", count: stats.unread },
    { value: "read", label: "Read", count: stats.read },
    { value: "archived", label: "Archived", count: stats.archived },
  ];

  const handleMarkAsRead = async (id) => {
    setSubmissions((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, status: "read" } : sub))
    );
    try {
      await api.patch(`/site/contact-submissions/${id}/`, { status: "read" });
    } catch {
      fetchSubmissions();
    }
  };

  const handleArchive = async (id) => {
    setSubmissions((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, status: "archived" } : sub))
    );
    try {
      await api.patch(`/site/contact-submissions/${id}/`, { status: "archived" });
    } catch {
      fetchSubmissions();
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/site/contact-submissions/${id}/`);
      setSubmissions((prev) => prev.filter((sub) => sub.id !== id));
    } catch {
      window.alert("Failed to delete submission. Please try again.");
    }
  };

  const handleReply = (submission) => {
    setSelectedSubmission(submission);
    setShowReplyModal(true);
  };

  const handleViewDetails = (submission) => {
    setSelectedSubmission(submission);
    setShowDetails(true);
    if (submission.status === "unread") {
      handleMarkAsRead(submission.id);
    }
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    setSubmissions(
      submissions.map((sub) =>
        sub.id === selectedSubmission.id
          ? { ...sub, replied: true, repliedAt: new Date().toISOString() }
          : sub
      )
    );
    setShowReplyModal(false);
    setSelectedSubmission(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "unread": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200";
      case "read": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200";
      case "archived": return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  if (loading) {
    return <div className="flex items-center justify-center h-96"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div></div>;
  }

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Contact Submissions</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">Manage and respond to customer inquiries</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {[
          { title: "Total Submissions", value: stats.total, icon: <FiMail size={18} />, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30" },
          { title: "Unread", value: stats.unread, icon: <FiClock size={18} />, color: "bg-red-100 text-red-600 dark:bg-red-900/30" },
          { title: "Replied", value: stats.replied, icon: <FiSend size={18} />, color: "bg-green-100 text-green-600 dark:bg-green-900/30" },
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
              <div className={`p-2 rounded-lg ${stat.color}`}>{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <FiSearch size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search by name, email, or message..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 text-sm" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 text-sm">
            {statusOptions.map((option) => (<option key={option.value} value={option.value}>{option.label} ({option.count})</option>))}
          </select>
        </div>
      </div>

      {/* Submissions List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredSubmissions.length > 0 ? (
            filteredSubmissions.map((submission) => (
              <div key={submission.id} className={`p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 ${submission.status === 'unread' ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`} onClick={() => handleViewDetails(submission)}>
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                     <div className="flex items-center gap-2 mb-1"><FiUser size={16} className="text-gray-400" /><h3 className="font-semibold truncate">{submission.name}</h3></div>
                     <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{submission.message}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full flex-shrink-0 ml-4 ${getStatusColor(submission.status)}`}>{submission.status}</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                   <span className="text-xs text-gray-500 dark:text-gray-400">{formatDate(submission.submittedAt)}</span>
                   <div className="flex items-center gap-1">
                      <button onClick={(e) => { e.stopPropagation(); handleReply(submission); }} className="p-2 text-blue-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md" title="Reply"><FiSend size={14} /></button>
                      <button onClick={(e) => { e.stopPropagation(); handleArchive(submission.id); }} className="p-2 text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md" title="Archive"><FiArchive size={14} /></button>
                      <button onClick={(e) => { e.stopPropagation(); if (window.confirm("Delete this submission?")) handleDelete(submission.id); }} className="p-2 text-red-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md" title="Delete"><FiTrash2 size={14} /></button>
                   </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12"><FiMail size={48} className="mx-auto text-gray-400 mb-4" /><h3 className="text-lg font-medium">No submissions found</h3></div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      {showDetails && selectedSubmission && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto mx-4">
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Submission Details</h2>
                <button onClick={() => setShowDetails(false)} className="text-gray-400 hover:text-gray-600 p-1"><FiX size={20} /></button>
              </div>
              <div className="space-y-4">
                <div><label className="block text-sm font-medium text-gray-500">Name</label><p>{selectedSubmission.name}</p></div>
                <div><label className="block text-sm font-medium text-gray-500">Email</label><p>{selectedSubmission.email}</p></div>
                {selectedSubmission.phone && <div><label className="block text-sm font-medium text-gray-500">Phone</label><p>{selectedSubmission.phone}</p></div>}
                <div><label className="block text-sm font-medium text-gray-500">Message</label><div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mt-1"><p className="whitespace-pre-wrap">{selectedSubmission.message}</p></div></div>
                <div className="flex items-center justify-between pt-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedSubmission.status)}`}>{selectedSubmission.status}</span>
                  <button onClick={() => { setShowDetails(false); handleReply(selectedSubmission); }} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"><FiSend size={14} />Reply</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reply Modal */}
      {showReplyModal && selectedSubmission && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold truncate">Reply to {selectedSubmission.name}</h2>
                <button onClick={() => setShowReplyModal(false)} className="text-gray-400 hover:text-gray-600 p-1 ml-2"><FiX size={20} /></button>
              </div>
              <form className="space-y-4" onSubmit={handleSendReply}>
                <div><label className="block text-sm font-medium mb-1">To</label><input type="email" value={selectedSubmission.email} disabled className="w-full px-3 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700" /></div>
                <div><label className="block text-sm font-medium mb-1">Subject</label><input type="text" defaultValue={`Re: Contact Form Submission`} className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600" /></div>
                <div><label className="block text-sm font-medium mb-1">Message</label><textarea rows="6" placeholder="Type your reply..." required className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 resize-none"></textarea></div>
                <div className="flex justify-end gap-3 pt-4">
                  <button type="button" onClick={() => setShowReplyModal(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Send Reply</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactUsPage;
