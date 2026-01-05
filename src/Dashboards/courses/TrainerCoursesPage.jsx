import React, { useState } from "react";
import {
  FiBookOpen,
  FiPlay,
  FiPause,
  FiUsers,
  FiEye,
  FiEdit3,
  FiSettings,
  FiTrendingUp,
  FiClock,
  FiCalendar,
  FiStar,
  FiBarChart,
  FiSearch,
  FiFilter,
  FiDownload,
  FiPlus,
  FiArrowLeft,
  FiVideo,
  FiFileText,
  FiMessageSquare,
  FiActivity,
  FiAward,
  FiThumbsUp,
  FiThumbsDown,
  FiMail,
  FiPhone,
  FiMapPin,
  FiGlobe,
  FiShare2,
  FiCopy,
  FiExternalLink,
  FiAlertCircle,
  FiCheckCircle,
  FiX,
} from "react-icons/fi";

// Import the data from the separate file
import { coursesData } from "../../data/trainerCoursesData";
import { useSchedule } from "../../context/ScheduleContext";

/**
 * TrainerCoursesPage Component
 *
 * Comprehensive course management interface for trainers featuring:
 * - Course overview with detailed statistics and analytics
 * - Session scheduling for courses (no direct live session starting)
 * - Student enrollment and progress tracking
 * - Performance metrics and completion rates
 * - Individual course view with detailed insights
 * - Student management and communication tools
 * - Course content and curriculum viewing (read-only)
 * - Real-time analytics and reporting
 * - Interactive dashboard for course monitoring
 * - Schedule management integration
 */

const TrainerCoursesPage = () => {
  const { addSession } = useSchedule();
  const [currentView, setCurrentView] = useState("overview"); // "overview" or "course-detail"
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("title");
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [scheduleForm, setScheduleForm] = useState({
    title: "",
    date: "",
    time: "",
    duration: "60",
    description: "",
    courseId: null,
  });

  // Initialize state with the imported data
  const [courses, setCourses] = useState(coursesData);

  // Filter and search functionality
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || course.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Sort functionality
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case "title":
        return a.title.localeCompare(b.title);
      case "students":
        return b.students - a.students;
      case "rating":
        return b.rating - a.rating;
      case "progress":
        return b.progress - a.progress;
      default:
        return 0;
    }
  });

  const handleViewCourse = (course) => {
    setSelectedCourse(course);
    setCurrentView("course-detail");
  };

  const handleBackToOverview = () => {
    setCurrentView("overview");
    setSelectedCourse(null);
  };

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setShowStudentModal(true);
  };

  const handleScheduleSession = (course) => {
    setScheduleForm({
      ...scheduleForm,
      courseId: course.id,
      title: `${course.title} - Live Session`,
    });
    setShowScheduleModal(true);
  };

  const handleScheduleSubmit = (e) => {
    e.preventDefault();

    // Find the selected course to get course name
    const selectedCourseData = courses.find(
      (course) => course.id === scheduleForm.courseId
    );

    // Create session data for the schedule context
    const sessionData = {
      title: scheduleForm.title,
      course: selectedCourseData ? selectedCourseData.title : "",
      courseId: scheduleForm.courseId,
      date: scheduleForm.date,
      time: scheduleForm.time,
      duration: scheduleForm.duration,
      type: "live",
      description: scheduleForm.description,
      meetingLink: "", // Can be added later
    };

    // Add session to shared schedule context
    addSession(sessionData);

    console.log("Session scheduled successfully:", sessionData);

    // Reset form and close modal
    setScheduleForm({
      title: "",
      date: "",
      time: "",
      duration: "60",
      description: "",
      courseId: null,
    });
    setShowScheduleModal(false);

    // Optional: Show success notification
    alert("Session scheduled successfully! Check the Schedule tab to view it.");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "live":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      case "paused":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200";
      case "completed":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "live":
        return <FiPlay className="text-green-600" size={16} />;
      case "paused":
        return <FiPause className="text-yellow-600" size={16} />;
      default:
        return <FiPlay className="text-gray-600" size={16} />;
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case "Beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200";
      case "Advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <FiStar key={i} className="text-yellow-400 fill-current" size={16} />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative">
          <FiStar className="text-gray-300 dark:text-gray-600" size={16} />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <FiStar className="text-yellow-400 fill-current" size={16} />
          </div>
        </div>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <FiStar
          key={`empty-${i}`}
          className="text-gray-300 dark:text-gray-600"
          size={16}
        />
      );
    }

    return stars;
  };

  // Course Overview Component
  const CourseOverview = () => (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              My Courses
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your live courses and track student progress
            </p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Live Courses
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {courses.filter((c) => c.status === "live").length}
                </p>
                <p className="text-xs text-green-600 dark:text-green-400 font-medium">
                  +2 this month
                </p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <FiPlay
                  className="text-green-600 dark:text-green-400"
                  size={20}
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Students
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {courses.reduce((sum, course) => sum + course.students, 0)}
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                  +15 this week
                </p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <FiUsers
                  className="text-blue-600 dark:text-blue-400"
                  size={20}
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Avg Rating
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {(
                    courses.reduce((sum, course) => sum + course.rating, 0) /
                    courses.length
                  ).toFixed(1)}
                </p>
                <p className="text-xs text-yellow-600 dark:text-yellow-400 font-medium">
                  +0.2 this month
                </p>
              </div>
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <FiStar
                  className="text-yellow-600 dark:text-yellow-400"
                  size={20}
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Revenue
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  $
                  {courses
                    .reduce(
                      (sum, course) => sum + (course.totalRevenue || 0),
                      0
                    )
                    .toLocaleString()}
                </p>
                <p className="text-xs text-green-600 dark:text-green-400 font-medium">
                  +12% this month
                </p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <FiTrendingUp
                  className="text-purple-600 dark:text-purple-400"
                  size={20}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Controls */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 mb-6 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search Bar */}
            <div className="relative flex-1">
              <FiSearch
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
                size={20}
              />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              />
            </div>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="all">All Status</option>
              <option value="live">Live</option>
              <option value="paused">Paused</option>
              <option value="completed">Completed</option>
            </select>

            {/* Sort By */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="title">Sort by Title</option>
              <option value="students">Sort by Students</option>
              <option value="rating">Sort by Rating</option>
              <option value="progress">Sort by Progress</option>
            </select>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {sortedCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
            >
              {/* Course Thumbnail */}
              <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex space-x-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                      course.status
                    )}`}
                  >
                    {getStatusIcon(course.status)}
                    <span className="ml-1 capitalize">{course.status}</span>
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getLevelColor(
                      course.level
                    )}`}
                  >
                    {course.level}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-black/50 text-white px-2 py-1 rounded text-xs font-medium">
                    ${course.price}
                  </span>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                    {course.title}
                  </h4>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>

                {/* Course Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <FiUsers className="text-gray-400" size={16} />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {course.students} students
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FiStar className="text-yellow-500" size={16} />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {course.rating} rating
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FiClock className="text-gray-400" size={16} />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {course.duration}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FiCalendar className="text-gray-400" size={16} />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {course.nextClass}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Course Progress
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {course.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleViewCourse(course)}
                    className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-1"
                  >
                    <FiEye size={16} />
                    <span>View Details</span>
                  </button>
                  <button
                    onClick={() => handleScheduleSession(course)}
                    className="flex items-center space-x-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    <FiCalendar size={16} />
                    <span>Schedule</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sortedCourses.length === 0 && (
          <div className="text-center py-12">
            <FiBookOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              No courses found
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );

  // Course Detail View Component
  const CourseDetailView = () => {
    if (!selectedCourse) return null;

    return (
      <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          {/* Header with Back Button */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={handleBackToOverview}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
            >
              <FiArrowLeft size={16} />
              <span>Back to Courses</span>
            </button>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {selectedCourse.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Course management and analytics
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleScheduleSession(selectedCourse)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                <FiCalendar size={16} />
                <span>Schedule Session</span>
              </button>
            </div>
          </div>

          {/* Course Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Enrolled Students
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedCourse.students}
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                    +5 this week
                  </p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <FiUsers
                    className="text-blue-600 dark:text-blue-400"
                    size={20}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Completion Rate
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedCourse.completionRate}%
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400 font-medium">
                    +3% this month
                  </p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <FiCheckCircle
                    className="text-green-600 dark:text-green-400"
                    size={20}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Average Rating
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedCourse.rating}
                  </p>
                  <div className="flex items-center space-x-1 mt-1">
                    {renderStars(selectedCourse.rating)}
                  </div>
                </div>
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                  <FiStar
                    className="text-yellow-600 dark:text-yellow-400"
                    size={20}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Revenue
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${selectedCourse.totalRevenue?.toLocaleString()}
                  </p>
                  <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                    +${(selectedCourse.price * 5).toLocaleString()} this week
                  </p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <FiTrendingUp
                    className="text-purple-600 dark:text-purple-400"
                    size={20}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Course Content and Students - This will continue with the same pattern */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Course Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Course Info */}
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Course Information
                  </h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                        Description
                      </h4>
                      <p className="text-gray-900 dark:text-white">
                        {selectedCourse.description}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                          Category
                        </h4>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200">
                          {selectedCourse.category}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                          Level
                        </h4>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getLevelColor(
                            selectedCourse.level
                          )}`}
                        >
                          {selectedCourse.level}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                          Duration
                        </h4>
                        <p className="text-gray-900 dark:text-white">
                          {selectedCourse.duration}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                          Total Hours
                        </h4>
                        <p className="text-gray-900 dark:text-white">
                          {selectedCourse.totalHours} hours
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Students List */}
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Enrolled Students
                  </h3>
                  <button className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium">
                    View All ({selectedCourse.students})
                  </button>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {selectedCourse.studentsData?.slice(0, 5).map((student) => (
                    <div
                      key={student.id}
                      className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <img
                            src={student.avatar}
                            alt={student.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                              {student.name}
                            </h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {student.email}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              Last active: {student.lastActive}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {student.progress}% Complete
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            Grade: {student.grade}
                          </div>
                          <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-1">
                            <div
                              className="bg-blue-600 h-1.5 rounded-full"
                              style={{ width: `${student.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleViewStudent(student)}
                          className="ml-4 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded transition-colors"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar with Quick Actions */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Quick Actions
                  </h3>
                </div>
                <div className="p-6 space-y-3">
                  <button
                    onClick={() => handleScheduleSession(selectedCourse)}
                    className="w-full flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                  >
                    <FiCalendar
                      className="text-blue-600 dark:text-blue-400"
                      size={20}
                    />
                    <span className="text-blue-700 dark:text-blue-300 font-medium">
                      Schedule Session
                    </span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 bg-gray-50 hover:bg-gray-100 dark:bg-gray-900/20 dark:hover:bg-gray-900/30 rounded-lg transition-colors">
                    <FiFileText
                      className="text-gray-600 dark:text-gray-400"
                      size={20}
                    />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      Course Materials
                    </span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/30 rounded-lg transition-colors">
                    <FiMessageSquare
                      className="text-purple-600 dark:text-purple-400"
                      size={20}
                    />
                    <span className="text-purple-700 dark:text-purple-300 font-medium">
                      Message Students
                    </span>
                  </button>
                </div>
              </div>

              {/* Course Analytics */}
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Course Analytics
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Avg Session Time
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedCourse.averageSessionTime}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Dropout Rate
                    </span>
                    <span className="text-sm font-medium text-red-600 dark:text-red-400">
                      {selectedCourse.dropoutRate}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Student Satisfaction
                    </span>
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">
                      {selectedCourse.studentSatisfaction}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Student Detail Modal
  const StudentModal = () => {
    if (!showStudentModal || !selectedStudent) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Student Details
            </h3>
            <button
              onClick={() => setShowStudentModal(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <FiX size={20} className="text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          <div className="p-6">
            <div className="flex items-center space-x-4 mb-6">
              <img
                src={selectedStudent.avatar}
                alt={selectedStudent.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {selectedStudent.name}
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  {selectedStudent.email}
                </p>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Joined: {selectedStudent.joinedDate}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      selectedStudent.status === "active"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200"
                        : "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200"
                    }`}
                  >
                    {selectedStudent.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h5 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Progress
                  </h5>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-900 dark:text-white">
                      {selectedStudent.progress}% Complete
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      Grade: {selectedStudent.grade}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${selectedStudent.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Lessons Completed
                  </h5>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {selectedStudent.completedLessons} /{" "}
                    {selectedCourse.totalLessons}
                  </p>
                </div>

                <div>
                  <h5 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Time Spent
                  </h5>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {selectedStudent.totalTime}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h5 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Last Active
                  </h5>
                  <p className="text-gray-900 dark:text-white">
                    {selectedStudent.lastActive}
                  </p>
                </div>

                <div>
                  <h5 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Contact Actions
                  </h5>
                  <div className="flex space-x-2">
                    <button className="flex items-center space-x-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                      <FiMail size={14} />
                      <span>Email</span>
                    </button>
                    <button className="flex items-center space-x-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors">
                      <FiMessageSquare size={14} />
                      <span>Message</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Schedule Session Modal
  const ScheduleModal = () => {
    if (!showScheduleModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 max-w-md w-full">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Schedule Live Session
            </h3>
            <button
              onClick={() => setShowScheduleModal(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <FiX size={20} className="text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          <form onSubmit={handleScheduleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Session Title
              </label>
              <input
                type="text"
                value={scheduleForm.title}
                onChange={(e) =>
                  setScheduleForm({ ...scheduleForm, title: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={scheduleForm.date}
                  onChange={(e) =>
                    setScheduleForm({ ...scheduleForm, date: e.target.value })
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
                  value={scheduleForm.time}
                  onChange={(e) =>
                    setScheduleForm({ ...scheduleForm, time: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Duration (minutes)
              </label>
              <select
                value={scheduleForm.duration}
                onChange={(e) =>
                  setScheduleForm({ ...scheduleForm, duration: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="90">1.5 hours</option>
                <option value="120">2 hours</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description (Optional)
              </label>
              <textarea
                value={scheduleForm.description}
                onChange={(e) =>
                  setScheduleForm({
                    ...scheduleForm,
                    description: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="3"
                placeholder="Add session details, topics to cover, etc."
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => setShowScheduleModal(false)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                Schedule Session
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <>
      {currentView === "overview" ? <CourseOverview /> : <CourseDetailView />}
      <StudentModal />
      <ScheduleModal />
    </>
  );
};

export default TrainerCoursesPage;
