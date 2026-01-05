import React, { useState, useEffect, useMemo } from "react";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiMail,
  FiPhone,
  FiBookOpen,
  FiSearch,
  FiPlus,
  FiEye,
  FiTrash2,
  FiCheck,
  FiX,
  FiVideo,
  FiUsers,
  FiTrendingUp,
  FiActivity,
  FiTag,
} from "react-icons/fi";
import {
  demoRequests as initialRequests,
  availableCourses,
  availableTimeSlots,
  availableTrainers,
  openSlotRequest,
} from "../../data/demoRequests"; // Ensure this path is correct

// Helper function to generate a new unique ID
const generateDemoRequestId = (existingRequests) => {
  if (existingRequests.length === 0) return 1;
  return Math.max(...existingRequests.map((r) => r.id)) + 1;
};

const DemoRequestsPage = () => {
  const [requests, setRequests] = useState(initialRequests);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showCreateSlotModal, setShowCreateSlotModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [activeTab, setActiveTab] = useState("open"); // "open" or "requests"
  const [showRegistrationsModal, setShowRegistrationsModal] = useState(false);
  const [selectedSlotRegistrations, setSelectedSlotRegistrations] = useState(
    []
  );

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  const openSlots = useMemo(() => {
    return requests.filter((request) => request.status === "available");
  }, [requests]);

  const requestedSlots = useMemo(() => {
    return requests.filter((request) => request.status !== "available");
  }, [requests]);

  const filteredRequests = useMemo(() => {
    const currentData = activeTab === "open" ? openSlots : requestedSlots;
    return currentData.filter((request) => {
      const matchesSearch =
        !searchTerm ||
        request.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.course.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        activeTab === "open" ||
        statusFilter === "all" ||
        request.status === statusFilter;

      const matchesCourse =
        courseFilter === "all" || request.course === courseFilter;

      const matchesDate =
        !dateFilter ||
        new Date(request.preferredDate).toDateString() ===
          new Date(dateFilter).toDateString();

      return matchesSearch && matchesStatus && matchesCourse && matchesDate;
    });
  }, [
    requests,
    searchTerm,
    statusFilter,
    courseFilter,
    dateFilter,
    activeTab,
    openSlots,
    requestedSlots,
  ]);
  const stats = useMemo(() => {
    const completedCount = requests.filter(
      (r) => r.status === "completed"
    ).length;
    const totalCount = requests.length;
    return {
      total: totalCount,
      available: requests.filter((r) => r.status === "available").length,
      pending: requests.filter((r) => r.status === "pending").length,
      scheduled: requests.filter((r) => r.status === "scheduled").length,
      completed: completedCount,
      cancelled: requests.filter((r) => r.status === "cancelled").length,
      conversionRate:
        totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
    };
  }, [requests]);

  const statusOptions = [
    { value: "all", label: "All", count: stats.total },
    { value: "available", label: "Available", count: stats.available },
    { value: "pending", label: "Pending", count: stats.pending },
    { value: "scheduled", label: "Scheduled", count: stats.scheduled },
    { value: "completed", label: "Completed", count: stats.completed },
    { value: "cancelled", label: "Cancelled", count: stats.cancelled },
  ];

  // Get registration count for a specific slot
  const getRegistrationCount = (slotId) => {
    return openSlotRequest.filter(
      (registration) => registration.slotId === slotId
    ).length;
  };

  // View registered students for a slot
  const viewRegisteredStudents = (slotId) => {
    const registrations = openSlotRequest.filter(
      (registration) => registration.slotId === slotId
    );
    setSelectedSlotRegistrations(registrations);
    setShowRegistrationsModal(true);
  };

  const handleSchedule = (request) => {
    setSelectedRequest(request);
    setShowScheduleModal(true);
  };

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedRequest = {
      ...selectedRequest,
      status: "scheduled",
      scheduledAt: new Date().toISOString(),
      trainerAssigned: formData.get("trainer"),
      meetingLink: formData.get("meetingLink"),
      notes: formData.get("notes"),
      preferredDate: formData.get("scheduledDate"),
      timeSlot: formData.get("timeSlot"),
    };
    setRequests(
      requests.map((req) =>
        req.id === selectedRequest.id ? updatedRequest : req
      )
    );
    setShowScheduleModal(false);
    setSelectedRequest(null);
  };

  const handleComplete = (id) => {
    setRequests(
      requests.map((req) =>
        req.id === id
          ? {
              ...req,
              status: "completed",
              completedAt: new Date().toISOString(),
            }
          : req
      )
    );
  };

  const handleDelete = (id) => {
    setRequests(requests.filter((req) => req.id !== id));
  };

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setShowDetails(true);
  };

  const handleCreateSlot = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newSlot = {
      id: generateDemoRequestId(requests),
      fullName: null,
      email: null,
      phoneNumber: null,
      course: formData.get("course"),
      preferredDate: formData.get("preferredDate"),
      timeSlot: formData.get("timeSlot"),
      status: "available",
      requestedAt: new Date().toISOString(),
      scheduledAt: null,
      completedAt: null,
      notes: formData.get("notes") || "",
      trainerAssigned: formData.get("trainer"),
      meetingLink: formData.get("meetingLink"),
      reminderSent: false,
      source: "admin-slot",
    };
    setRequests([newSlot, ...requests]);
    setShowCreateSlotModal(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "available":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200";
      case "scheduled":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200";
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      case "cancelled":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Demo Requests & Slots
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">
              Manage student demo requests and create available demo slots
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center gap-3">
            <button
              onClick={() => setShowCreateSlotModal(true)}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm sm:text-base"
            >
              <FiPlus size={16} />
              <span>Create Demo Slot</span>
            </button>
            {/* Tab Switches */}
            <div className="flex bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setActiveTab("open")}
                className={`px-4 py-2 text-sm font-medium rounded-l-lg transition-colors ${
                  activeTab === "open"
                    ? "bg-blue-600 text-white"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                Demo Slots
              </button>
              <button
                onClick={() => setActiveTab("requests")}
                className={`px-4 py-2 text-sm font-medium rounded-r-lg transition-colors ${
                  activeTab === "requests"
                    ? "bg-blue-600 text-white"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                Requests
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
        {[
          { title: "Total", value: stats.total, icon: <FiUsers size={18} /> },
          {
            title: "Available",
            value: stats.available,
            icon: <FiTag size={18} />,
          },
          {
            title: "Pending",
            value: stats.pending,
            icon: <FiClock size={18} />,
          },
          {
            title: "Scheduled",
            value: stats.scheduled,
            icon: <FiCalendar size={18} />,
          },
          {
            title: "Completed",
            value: stats.completed,
            icon: <FiCheck size={18} />,
          },
          {
            title: "Conversion",
            value: `${stats.conversionRate}%`,
            icon: <FiTrendingUp size={18} />,
          },
        ].map((stat, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
          >
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
              {stat.title}
            </p>
            <p className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col gap-4">
          {/* Search Bar */}
          <div className="relative">
            <FiSearch
              size={18}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder={
                activeTab === "open"
                  ? "Search by course..."
                  : "Search by name, email, or course..."
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 text-sm"
            />
          </div>

          {/* Filter Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Course Filter */}
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 text-sm"
            >
              <option value="all">All Courses</option>
              {availableCourses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            {activeTab === "requests" && (
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 text-sm"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label} ({option.count})
                  </option>
                ))}
              </select>
            )}

            {/* Date Filter */}
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              placeholder="Filter by date"
              className="px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 text-sm"
            />

            {/* Clear Filters Button */}
            <button
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
                setCourseFilter("all");
                setDateFilter("");
              }}
              className="px-4 py-3 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors text-sm"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Content List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredRequests.length > 0 ? (
            filteredRequests.map((request) => (
              <div
                key={request.id}
                className="block p-4 lg:grid lg:grid-cols-12 lg:gap-4 lg:items-center hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <div className="lg:col-span-3 space-y-2">
                  {activeTab === "open" ? (
                    <div className="flex items-center gap-2">
                      <FiTag size={16} className="text-purple-500" />
                      <span className="font-medium text-purple-700 dark:text-purple-300">
                        Available Slot
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2">
                        <FiUser size={16} className="text-gray-400" />
                        <span className="font-medium text-gray-900 dark:text-white truncate">
                          {request.fullName}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiMail size={14} className="text-gray-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-400 truncate">
                          {request.email}
                        </span>
                      </div>
                    </>
                  )}
                </div>
                <div className="lg:col-span-2 mt-2 lg:mt-0 flex items-center gap-2">
                  <FiBookOpen size={16} className="text-gray-400" />
                  <span className="text-sm font-medium">{request.course}</span>
                </div>
                <div className="lg:col-span-2 mt-2 lg:mt-0 flex items-center gap-2">
                  <FiCalendar size={14} className="text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {new Date(request.preferredDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="lg:col-span-2 mt-2 lg:mt-0">
                  {activeTab === "open" ? (
                    <div className="space-y-1">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {request.timeSlot}
                      </span>
                      <div className="flex items-center gap-2">
                        <FiUsers size={14} className="text-blue-500" />
                        <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                          {getRegistrationCount(request.id)} registrations
                        </span>
                      </div>
                    </div>
                  ) : (
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                        request.status
                      )}`}
                    >
                      {request.status.charAt(0).toUpperCase() +
                        request.status.slice(1)}
                    </span>
                  )}
                </div>
                <div className="lg:col-span-2 mt-2 lg:mt-0 text-sm text-gray-600 dark:text-gray-400">
                  {request.trainerAssigned || "N/A"}
                </div>
                <div className="lg:col-span-1 flex justify-start lg:justify-end mt-4 lg:mt-0">
                  <div className="flex items-center gap-1">
                    {activeTab === "open" ? (
                      <>
                        <button
                          onClick={() => handleViewDetails(request)}
                          className="p-2 text-blue-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md"
                          title="View Details"
                        >
                          <FiEye size={16} />
                        </button>
                        <button
                          onClick={() => viewRegisteredStudents(request.id)}
                          className="px-3 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md border border-blue-200 dark:border-blue-800"
                          title="View Registered Students"
                        >
                          View Students
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleViewDetails(request)}
                          className="p-2 text-blue-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md"
                          title="View Details"
                        >
                          <FiEye size={16} />
                        </button>
                        {request.status === "pending" && (
                          <button
                            onClick={() => handleSchedule(request)}
                            className="p-2 text-green-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md"
                            title="Schedule"
                          >
                            <FiCheck size={16} />
                          </button>
                        )}
                        {request.status === "scheduled" && (
                          <button
                            onClick={() => handleComplete(request.id)}
                            className="p-2 text-purple-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md"
                            title="Mark Complete"
                          >
                            <FiActivity size={16} />
                          </button>
                        )}
                      </>
                    )}
                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            "Are you sure you want to delete this?"
                          )
                        ) {
                          handleDelete(request.id);
                        }
                      }}
                      className="p-2 text-red-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md"
                      title="Delete"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              {activeTab === "open" ? (
                <>
                  <FiTag size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-600 dark:text-gray-400">
                    No open slots available
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                    Create a new demo slot to get started
                  </p>
                </>
              ) : (
                <>
                  <FiUsers size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-600 dark:text-gray-400">
                    No demo requests
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                    Student demo requests will appear here
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      {showDetails && selectedRequest && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Request Details
                </h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <FiX size={20} />
                </button>
              </div>
              <div className="space-y-4">
                {selectedRequest.fullName ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-500">
                        Full Name
                      </label>
                      <p>{selectedRequest.fullName}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500">
                        Email
                      </label>
                      <p>{selectedRequest.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500">
                        Phone
                      </label>
                      <p>{selectedRequest.phoneNumber}</p>
                    </div>
                  </>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-500">
                      Booked By
                    </label>
                    <p>This is an open slot, not booked yet.</p>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-500">
                    Course
                  </label>
                  <p>{selectedRequest.course}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500">
                      Date
                    </label>
                    <p>
                      {new Date(
                        selectedRequest.preferredDate
                      ).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">
                      Time Slot
                    </label>
                    <p>{selectedRequest.timeSlot}</p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">
                    Assigned Trainer
                  </label>
                  <p>{selectedRequest.trainerAssigned || "Not Assigned"}</p>
                </div>
                {selectedRequest.meetingLink && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500">
                      Meeting Link
                    </label>
                    <a
                      href={selectedRequest.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline flex items-center gap-2"
                    >
                      <FiVideo size={16} />
                      <span>{selectedRequest.meetingLink}</span>
                    </a>
                  </div>
                )}
                {selectedRequest.notes && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500">
                      Notes
                    </label>
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 mt-1">
                      <p className="whitespace-pre-wrap">
                        {selectedRequest.notes}
                      </p>
                    </div>
                  </div>
                )}
                <div className="pt-4 flex items-center justify-between">
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                      selectedRequest.status
                    )}`}
                  >
                    {selectedRequest.status.charAt(0).toUpperCase() +
                      selectedRequest.status.slice(1)}
                  </span>
                  <span className="text-sm text-gray-500">
                    Created: {formatDate(selectedRequest.requestedAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {showScheduleModal && selectedRequest && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">
                  Schedule Demo for {selectedRequest.fullName}
                </h2>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <FiX size={20} />
                </button>
              </div>
              <form onSubmit={handleScheduleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      name="scheduledDate"
                      defaultValue={selectedRequest.preferredDate.split("T")[0]}
                      required
                      className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Time Slot
                    </label>
                    <select
                      name="timeSlot"
                      defaultValue={selectedRequest.timeSlot}
                      required
                      className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                    >
                      {availableTimeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Assign Trainer
                  </label>
                  <select
                    name="trainer"
                    defaultValue={selectedRequest.trainerAssigned}
                    required
                    className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                  >
                    <option value="">Select a trainer</option>
                    {availableTrainers.map((trainer) => (
                      <option key={trainer} value={trainer}>
                        {trainer}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Meeting Link
                  </label>
                  <input
                    type="url"
                    name="meetingLink"
                    defaultValue={selectedRequest.meetingLink}
                    placeholder="https://zoom.us/j/..."
                    required
                    className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    rows="3"
                    defaultValue={selectedRequest.notes}
                    placeholder="Add notes..."
                    className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 resize-none"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowScheduleModal(false)}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                  >
                    Schedule Demo
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* FIX: The full JSX for the Create Slot Modal is now included. */}
      {showCreateSlotModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Create New Demo Slot
                </h2>
                <button
                  onClick={() => setShowCreateSlotModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <FiX size={20} />
                </button>
              </div>

              <form onSubmit={handleCreateSlot} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Course *
                  </label>
                  <select
                    name="course"
                    required
                    className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                  >
                    <option value="">Select a course</option>
                    {availableCourses.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Date *
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      required
                      className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Time Slot *
                    </label>
                    <select
                      name="timeSlot"
                      required
                      className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                    >
                      <option value="">Select time</option>
                      {availableTimeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Assign Trainer *
                  </label>
                  <select
                    name="trainer"
                    required
                    className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                  >
                    <option value="">Select a trainer</option>
                    {availableTrainers.map((trainer) => (
                      <option key={trainer} value={trainer}>
                        {trainer}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Meeting Link *
                  </label>
                  <input
                    type="url"
                    name="meetingLink"
                    placeholder="https://zoom.us/j/..."
                    required
                    className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    rows="3"
                    placeholder="Add any internal notes for this demo..."
                    className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 resize-none"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateSlotModal(false)}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                  >
                    Create Slot
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Registered Students Modal */}
      {showRegistrationsModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Registered Students ({selectedSlotRegistrations.length})
                </h2>
                <button
                  onClick={() => setShowRegistrationsModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <FiX size={20} />
                </button>
              </div>

              {selectedSlotRegistrations.length === 0 ? (
                <div className="text-center py-8">
                  <FiUsers size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">
                    No students registered for this slot yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedSlotRegistrations.map((registration, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            Student Name
                          </label>
                          <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">
                            {registration.studentName}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            Email
                          </label>
                          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                            {registration.email}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            Phone
                          </label>
                          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                            {registration.phone}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            Course Interest
                          </label>
                          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                            {registration.courseInterest}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            Registration Date
                          </label>
                          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                            {new Date(
                              registration.registrationDate
                            ).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      {registration.message && (
                        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            Message
                          </label>
                          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                            {registration.message}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-end mt-6 pt-4 border-t border-gray-200 dark:border-gray-600">
                <button
                  onClick={() => setShowRegistrationsModal(false)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemoRequestsPage;
