import React, { useState } from "react";
import {
  FiCalendar,
  FiClock,
  FiUsers,
  FiVideo,
  FiPlus,
  FiEdit3,
  FiTrash2,
  FiPlay,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
  FiBookOpen,
} from "react-icons/fi";
import { courses } from "../../data/trainerSchedule";
import { useSchedule } from "../../context/ScheduleContext";

const TrainerSchedulePage = () => {
  const {
    scheduleData,
    addSession,
    updateSession,
    deleteSession,
    getSessionsForDate,
  } = useSchedule();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddSession, setShowAddSession] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [showSessionDetails, setShowSessionDetails] = useState(false);
  const [showEditSession, setShowEditSession] = useState(false);
  const [editingSession, setEditingSession] = useState(null);

  const [sessionForm, setSessionForm] = useState({
    title: "",
    course: "",
    date: "",
    time: "",
    duration: "60",
    type: "live",
    description: "",
    meetingLink: "", // State for the new link input
  });

  // Calendar functions
  const getDaysInMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  const formatDate = (date) =>
    date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
  const formatDateShort = (dateString) => {
    const [year, month, day] = dateString.split("-");
    const date = new Date(year, month - 1, day); // Create date in local timezone
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };
  const formatTime = (timeString) =>
    new Date(`1970-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  const isToday = (date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };
  const isSameDay = (date1, date2) =>
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear();

  const navigateMonth = (direction) => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1)
    );
  };

  const handleAddSession = (e) => {
    e.preventDefault();
    const selectedCourse = courses.find(
      (course) => course.name === sessionForm.course
    );
    const sessionData = {
      title: sessionForm.title,
      course: sessionForm.course,
      courseId: selectedCourse ? selectedCourse.id : null,
      date: sessionForm.date,
      time: sessionForm.time,
      duration: sessionForm.duration,
      type: sessionForm.type,
      description: sessionForm.description,
      meetingLink: sessionForm.meetingLink || "", // Use the provided link
    };

    addSession(sessionData);

    setShowAddSession(false);
    setSessionForm({
      title: "",
      course: "",
      date: "",
      time: "",
      duration: "60",
      type: "live",
      description: "",
      meetingLink: "",
    });
  };

  const handleSessionClick = (session) => {
    setSelectedSession(session);
    setShowSessionDetails(true);
  };

  const handleEditSession = (session) => {
    setEditingSession(session);
    setSessionForm({
      title: session.title,
      course: session.course,
      date: session.date,
      time: session.time,
      duration: session.duration,
      type: session.type,
      description: session.description,
      meetingLink: session.meetingLink || "",
    });
    setShowEditSession(true);
    setShowSessionDetails(false);
  };

  const handleUpdateSession = (e) => {
    e.preventDefault();

    const selectedCourse = courses.find(
      (course) => course.name === sessionForm.course
    );

    const updatedSessionData = {
      title: sessionForm.title,
      course: sessionForm.course,
      courseId: selectedCourse ? selectedCourse.id : null,
      date: sessionForm.date,
      time: sessionForm.time,
      duration: sessionForm.duration,
      type: sessionForm.type,
      description: sessionForm.description,
      meetingLink: sessionForm.meetingLink || "",
    };

    updateSession(editingSession.id, updatedSessionData);

    setShowEditSession(false);
    setEditingSession(null);
    setSessionForm({
      title: "",
      course: "",
      date: "",
      time: "",
      duration: "60",
      type: "live",
      description: "",
      meetingLink: "",
    });
  };

  const getUpcomingSessions = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return scheduleData
      .filter((session) => {
        // Parse session date in local timezone
        const [year, month, day] = session.date.split("-");
        const sessionDate = new Date(year, month - 1, day);
        return sessionDate >= today;
      })
      .sort((a, b) => {
        const [yearA, monthA, dayA] = a.date.split("-");
        const [yearB, monthB, dayB] = b.date.split("-");
        const dateA = new Date(yearA, monthA - 1, dayA);
        const dateB = new Date(yearB, monthB - 1, dayB);
        return dateA - dateB;
      })
      .slice(0, 5);
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    dayNames.forEach((day) => {
      days.push(
        <div
          key={day}
          className="p-2 text-center text-sm font-medium text-gray-500 dark:text-gray-400"
        >
          {day}
        </div>
      );
    });

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        day
      );
      const sessions = getSessionsForDate(date);
      const isSelected = isSameDay(date, selectedDate);
      const todayClass = isToday(date) ? "bg-blue-600 text-white" : "";
      const selectedClass =
        isSelected && !isToday(date) ? "bg-blue-100 dark:bg-blue-900/30" : "";

      days.push(
        <div
          key={day}
          onClick={() => setSelectedDate(date)}
          className={`p-2 min-h-[100px] border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${selectedClass}`}
        >
          <div
            className={`flex items-center justify-center w-6 h-6 rounded-full text-sm font-medium ${todayClass}`}
          >
            {day}
          </div>
          <div className="mt-1 space-y-1">
            {sessions.slice(0, 2).map((session) => (
              <div
                key={session.id}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSessionClick(session);
                }}
                className="text-xs p-1 bg-blue-500 text-white rounded truncate hover:bg-blue-600 transition-colors"
              >
                {formatTime(session.time)} - {session.title}
              </div>
            ))}
            {sessions.length > 2 && (
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                +{sessions.length - 2} more
              </div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header and other JSX remain the same */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Schedule Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage your classes, sessions, and upcoming events
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button
              onClick={() => setShowAddSession(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              <FiPlus size={16} />
              <span>Schedule Session</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {formatDate(currentDate)}
                  </h2>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => navigateMonth(-1)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <FiChevronLeft
                        className="text-gray-500 dark:text-gray-400"
                        size={20}
                      />
                    </button>
                    <button
                      onClick={() => setCurrentDate(new Date())}
                      className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      Today
                    </button>
                    <button
                      onClick={() => navigateMonth(1)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <FiChevronRight
                        className="text-gray-500 dark:text-gray-400"
                        size={20}
                      />
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-7 gap-1">{renderCalendar()}</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Today's Sessions
                </h3>
              </div>
              <div className="p-4">
                {getSessionsForDate(new Date()).length > 0 ? (
                  <div className="space-y-3">
                    {getSessionsForDate(new Date()).map((session) => (
                      <div
                        key={session.id}
                        onClick={() => handleSessionClick(session)}
                        className="p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center space-x-2 mb-2">
                          <FiClock
                            className="text-blue-600 dark:text-blue-400"
                            size={16}
                          />
                          <span className="font-medium text-gray-900 dark:text-white">
                            {formatTime(session.time)}
                          </span>
                        </div>
                        <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1">
                          {session.title}
                        </h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {session.course}
                        </p>
                        <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
                          <span className="flex items-center space-x-1">
                            <FiClock size={12} />
                            <span>{session.duration}m</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <FiCalendar className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                    <p className="text-gray-500 dark:text-gray-400">
                      No sessions today
                    </p>
                  </div>
                )}
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Upcoming Sessions
                </h3>
              </div>
              <div className="p-4">
                <div className="space-y-3">
                  {getUpcomingSessions().map((session) => (
                    <div
                      key={session.id}
                      onClick={() => handleSessionClick(session)}
                      className="p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                          {formatDateShort(session.date)}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {formatTime(session.time)}
                        </span>
                      </div>
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1">
                        {session.title}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        {session.course}
                      </p>
                      <div className="flex items-center justify-end text-xs text-gray-500 dark:text-gray-400">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            session.status === "scheduled"
                              ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                              : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                          }`}
                        >
                          {session.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add Session Modal */}
        {showAddSession && (
          <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Schedule New Session
                </h3>
                <button
                  onClick={() => setShowAddSession(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <FiX size={20} className="text-gray-500 dark:text-gray-400" />
                </button>
              </div>

              <form onSubmit={handleAddSession} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Session Title
                    </label>
                    <input
                      type="text"
                      value={sessionForm.title}
                      onChange={(e) =>
                        setSessionForm({
                          ...sessionForm,
                          title: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Introduction to React Hooks"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Select Course
                    </label>
                    <select
                      value={sessionForm.course}
                      onChange={(e) =>
                        setSessionForm({
                          ...sessionForm,
                          course: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Choose a course</option>
                      {courses.map((course) => (
                        <option key={course.id} value={course.name}>
                          {course.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={sessionForm.date}
                      onChange={(e) =>
                        setSessionForm({ ...sessionForm, date: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Time
                    </label>
                    <input
                      type="time"
                      value={sessionForm.time}
                      onChange={(e) =>
                        setSessionForm({ ...sessionForm, time: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Duration (minutes)
                    </label>
                    <select
                      value={sessionForm.duration}
                      onChange={(e) =>
                        setSessionForm({
                          ...sessionForm,
                          duration: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="30">30 minutes</option>
                      <option value="45">45 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Session Type
                  </label>
                  <select
                    value={sessionForm.type}
                    onChange={(e) =>
                      setSessionForm({ ...sessionForm, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="live">Live Session</option>
                    <option value="recorded">Recorded Session</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={sessionForm.description}
                    onChange={(e) =>
                      setSessionForm({
                        ...sessionForm,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                    placeholder="Describe what will be covered in this session..."
                  ></textarea>
                </div>
                {/* --- NEW INPUT FIELD --- */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Meeting Link (optional)
                  </label>
                  <input
                    type="url"
                    value={sessionForm.meetingLink}
                    onChange={(e) =>
                      setSessionForm({
                        ...sessionForm,
                        meetingLink: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://meet.google.com/..."
                  />
                </div>
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    type="button"
                    onClick={() => setShowAddSession(false)}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    Schedule Session
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Session Modal */}
        {showEditSession && editingSession && (
          <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Edit Session
                </h3>
                <button
                  onClick={() => {
                    setShowEditSession(false);
                    setEditingSession(null);
                  }}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <FiX size={20} className="text-gray-500 dark:text-gray-400" />
                </button>
              </div>

              <form onSubmit={handleUpdateSession} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Session Title
                    </label>
                    <input
                      type="text"
                      value={sessionForm.title}
                      onChange={(e) =>
                        setSessionForm({
                          ...sessionForm,
                          title: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Introduction to React Hooks"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Select Course
                    </label>
                    <select
                      value={sessionForm.course}
                      onChange={(e) =>
                        setSessionForm({
                          ...sessionForm,
                          course: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Choose a course</option>
                      {courses.map((course) => (
                        <option key={course.id} value={course.name}>
                          {course.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={sessionForm.date}
                      onChange={(e) =>
                        setSessionForm({ ...sessionForm, date: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Time
                    </label>
                    <input
                      type="time"
                      value={sessionForm.time}
                      onChange={(e) =>
                        setSessionForm({ ...sessionForm, time: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Duration (minutes)
                    </label>
                    <select
                      value={sessionForm.duration}
                      onChange={(e) =>
                        setSessionForm({
                          ...sessionForm,
                          duration: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="30">30 minutes</option>
                      <option value="45">45 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Session Type
                  </label>
                  <select
                    value={sessionForm.type}
                    onChange={(e) =>
                      setSessionForm({ ...sessionForm, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="live">Live Session</option>
                    <option value="recorded">Recorded Session</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={sessionForm.description}
                    onChange={(e) =>
                      setSessionForm({
                        ...sessionForm,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                    placeholder="Describe what will be covered in this session..."
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Meeting Link (optional)
                  </label>
                  <input
                    type="url"
                    value={sessionForm.meetingLink}
                    onChange={(e) =>
                      setSessionForm({
                        ...sessionForm,
                        meetingLink: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://meet.google.com/..."
                  />
                </div>
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditSession(false);
                      setEditingSession(null);
                    }}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    Update Session
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showSessionDetails && selectedSession && (
          <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Session Details
                </h3>
                <button
                  onClick={() => {
                    setShowSessionDetails(false);
                    setSelectedSession(null);
                  }}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <FiX size={20} className="text-gray-500 dark:text-gray-400" />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {selectedSession.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    {selectedSession.description}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <FiBookOpen
                        className="text-blue-600 dark:text-blue-400"
                        size={20}
                      />
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Course
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedSession.course}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FiCalendar
                        className="text-blue-600 dark:text-blue-400"
                        size={20}
                      />
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Date & Time
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {formatDateShort(selectedSession.date)} at{" "}
                          {formatTime(selectedSession.time)}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <FiClock
                        className="text-blue-600 dark:text-blue-400"
                        size={20}
                      />
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Duration
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedSession.duration} minutes
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FiVideo
                        className="text-blue-600 dark:text-blue-400"
                        size={20}
                      />
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Type
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white capitalize">
                          {selectedSession.type} Session
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-3">
                    <FiMapPin
                      className="text-blue-600 dark:text-blue-400"
                      size={20}
                    />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Meeting Link
                      </p>
                      <a
                        href={selectedSession.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {selectedSession.meetingLink || "Not provided"}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                      <FiPlay size={16} />
                      <span>Start Session</span>
                    </button>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditSession(selectedSession)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      title="Edit Session"
                    >
                      <FiEdit3 size={16} />
                    </button>
                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            "Are you sure you want to delete this session?"
                          )
                        ) {
                          deleteSession(selectedSession.id);
                          setShowSessionDetails(false);
                          setSelectedSession(null);
                        }
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      title="Delete Session"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainerSchedulePage;
