import React, { useState, useEffect, useMemo } from "react";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiMail,
  FiPhone,
  FiBookOpen,
  FiSearch,
  FiEye,
  FiUsers,
  FiTag,
  FiX,
} from "react-icons/fi";
import { openSlotRequest as initialRequests } from "../../data/demoRequests";

const StudentBookingsPage = () => {
  const [requests, setRequests] = useState(initialRequests);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  // All requests are already booked open slots with essential info only
  const bookedSlots = useMemo(() => {
    return requests; // All entries in openSlotRequest are already filtered booked slots
  }, [requests]);

  // Filter based on search term
  const filteredBookings = useMemo(() => {
    return bookedSlots.filter((booking) => {
      const matchesSearch =
        booking.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.phoneNumber?.includes(searchTerm);

      return matchesSearch;
    });
  }, [bookedSlots, searchTerm]);

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
    setShowDetails(true);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (dateString) => {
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
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Booked Open Slots
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">
            View open demo slots that have been booked by students
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <FiUsers size={20} className="text-blue-600" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Booked Slots
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {bookedSlots.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <FiBookOpen size={20} className="text-green-600" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Courses
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {new Set(bookedSlots.map((slot) => slot.course)).size}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <FiTag size={20} className="text-purple-600" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Students
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {new Set(bookedSlots.map((slot) => slot.email)).size}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <FiSearch
          size={18}
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search by student name, email, phone, or course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-600 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
        />
      </div>

      {/* Bookings List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="block p-4 lg:grid lg:grid-cols-10 lg:gap-6 lg:items-center hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                {/* Student Info */}
                <div className="lg:col-span-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <FiUser size={16} className="text-gray-400" />
                    <span className="font-medium text-gray-900 dark:text-white truncate">
                      {booking.fullName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiMail size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400 truncate">
                      {booking.email}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiPhone size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {booking.phoneNumber}
                    </span>
                  </div>
                </div>

                {/* Course */}
                <div className="lg:col-span-3 mt-3 lg:mt-0 flex items-center gap-2">
                  <FiBookOpen size={16} className="text-gray-400" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {booking.course}
                  </span>
                </div>

                {/* Date & Time */}
                <div className="lg:col-span-2 mt-3 lg:mt-0">
                  <div className="flex items-center gap-2 mb-1">
                    <FiCalendar size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {formatDate(booking.preferredDate)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiClock size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {booking.timeSlot}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="lg:col-span-1 flex justify-start lg:justify-end mt-4 lg:mt-0">
                  <button
                    onClick={() => handleViewDetails(booking)}
                    className="p-2 text-blue-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition-colors"
                    title="View Details"
                  >
                    <FiEye size={16} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <FiUsers size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-600 dark:text-gray-400">
                {searchTerm
                  ? "No booked slots found"
                  : "No open slots booked yet"}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                {searchTerm
                  ? "Try adjusting your search terms"
                  : "Open slots booked by students will appear here"}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      {showDetails && selectedBooking && (
        <div className="fixed inset-0 backdrop-blur-sm  bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Booked Slot Details
                </h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="space-y-4">
                {/* Student Information */}
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
                    Student Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-blue-700 dark:text-blue-300">
                        Full Name
                      </label>
                      <p className="text-blue-900 dark:text-blue-100">
                        {selectedBooking.fullName}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blue-700 dark:text-blue-300">
                        Email Address
                      </label>
                      <p className="text-blue-900 dark:text-blue-100">
                        {selectedBooking.email}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blue-700 dark:text-blue-300">
                        Phone Number
                      </label>
                      <p className="text-blue-900 dark:text-blue-100">
                        {selectedBooking.phoneNumber}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Open Slot Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Open Slot Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                        Course
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedBooking.course}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                        Date
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {new Date(
                          selectedBooking.preferredDate
                        ).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                        Time Slot
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedBooking.timeSlot}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Timestamps */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    <div>
                      <strong>Booked At:</strong>{" "}
                      {formatDateTime(selectedBooking.requestedAt)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentBookingsPage;
