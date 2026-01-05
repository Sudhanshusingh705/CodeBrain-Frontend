import React, { useState } from "react";
import {
  FiUsers,
  FiSearch,
  FiFilter,
  FiDownload,
  FiMail,
  FiPhone,
  FiEye,
  FiEdit3,
  FiMoreVertical,
  FiUserCheck,
  FiUserX,
  FiAward,
  FiClock,
  FiBookOpen,
  FiTrendingUp,
  FiTrendingDown,
  FiCalendar,
  FiStar,
  FiActivity,
  FiBarChart,
  FiTarget,
  FiX,
  FiCheckCircle,
  FiAlertCircle,
  FiVideo,
  FiFileText,
  FiExternalLink,
} from "react-icons/fi";
import { students as initialStudents, courses } from "../../data/trainerStudents";

/**
 * TrainerStudentsPage Cmponent
 *
 * Comprehensive student management interface for trainers featuring:
 * - Student overview with enrollment statistics
 * - Advanced filtering and search capabilities
 * - Individual student progress tracking
 * - Student performance analytics
 * - Communication tools (email)
 * - Detailed student profiles and progress history
 * - Course-wise student distribution
 * - Engagement metrics and attendance tracking
 * - Student achievement and certification status
 */

const TrainerStudentsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCourse, setFilterCourse] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [viewType, setViewType] = useState("grid"); // "grid" or "table"

  // Sample student data
  const [students] = useState(initialStudents);

  // Filter and search functionality
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse =
      filterCourse === "all" ||
      student.enrolledCourses.some((course) =>
        course.includes(
          courses.find((c) => c.id.toString() === filterCourse)?.name || ""
        )
      );
    const matchesStatus =
      filterStatus === "all" || student.status === filterStatus;
    return matchesSearch && matchesCourse && matchesStatus;
  });

  // Sort functionality
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name);
      case "progress":
        return b.overallProgress - a.overallProgress;
      case "grade":
        return a.averageGrade.localeCompare(b.averageGrade);
      case "joinedDate":
        return new Date(b.joinedDate) - new Date(a.joinedDate);
      case "lastActive":
        // Simple comparison - in real app you'd parse the date
        return a.lastActive.localeCompare(b.lastActive);
      default:
        return 0;
    }
  });

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setShowStudentModal(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      case "at-risk":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200";
      case "inactive":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "active":
        return <FiUserCheck className="text-green-600" size={16} />;
      case "at-risk":
        return <FiAlertCircle className="text-yellow-600" size={16} />;
      case "inactive":
        return <FiUserX className="text-red-600" size={16} />;
      default:
        return <FiUsers className="text-gray-600" size={16} />;
    }
  };

  const getGradeColor = (grade) => {
    if (grade.startsWith("A")) return "text-green-600 dark:text-green-400";
    if (grade.startsWith("B")) return "text-blue-600 dark:text-blue-400";
    if (grade.startsWith("C")) return "text-yellow-600 dark:text-yellow-400";
    if (grade.startsWith("D")) return "text-orange-600 dark:text-orange-400";
    return "text-red-600 dark:text-red-400";
  };

  // Calculate overview statistics
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === "active").length;
  const atRiskStudents = students.filter((s) => s.status === "at-risk").length;
  const averageProgress = Math.round(
    students.reduce((sum, s) => sum + s.overallProgress, 0) / totalStudents
  );
  const totalCertificates = students.reduce(
    (sum, s) => sum + s.certificatesEarned,
    0
  );

  // Student Detail Modal
  const StudentModal = () => {
    if (!showStudentModal || !selectedStudent) return null;

    return (
      <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Student Profile
            </h3>
            <button
              onClick={() => setShowStudentModal(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <FiX size={20} className="text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          <div className="p-6">
            {/* Student Header */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedStudent.name}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  {selectedStudent.email}
                </p>
                <div className="flex items-center space-x-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                      selectedStudent.status
                    )}`}
                  >
                    {getStatusIcon(selectedStudent.status)}
                    <span className="ml-1 capitalize">
                      {selectedStudent.status}
                    </span>
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Joined: {selectedStudent.joinedDate}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Last active: {selectedStudent.lastActive}
                  </span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                  <FiMail size={16} />
                  <span>Email</span>
                </button>
              </div>
            </div>

            {/* Student Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Overall Progress
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedStudent.overallProgress}%
                    </p>
                  </div>
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <FiTrendingUp
                      className="text-blue-600 dark:text-blue-400"
                      size={20}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Average Grade
                    </p>
                    <p
                      className={`text-2xl font-bold ${getGradeColor(
                        selectedStudent.averageGrade
                      )}`}
                    >
                      {selectedStudent.averageGrade}
                    </p>
                  </div>
                  <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                    <FiStar
                      className="text-yellow-600 dark:text-yellow-400"
                      size={20}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Total Hours
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedStudent.totalHours}h
                    </p>
                  </div>
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <FiClock
                      className="text-green-600 dark:text-green-400"
                      size={20}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Certificates
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedStudent.certificatesEarned}
                    </p>
                  </div>
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <FiAward
                      className="text-purple-600 dark:text-purple-400"
                      size={20}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Course Progress */}
            <div className="mb-8">
              <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Course Progress
              </h5>
              <div className="space-y-4">
                {selectedStudent.coursesData.map((course) => (
                  <div
                    key={course.courseId}
                    className="bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h6 className="font-medium text-gray-900 dark:text-white">
                        {course.courseName}
                      </h6>
                      <div className="flex items-center space-x-4">
                        <span
                          className={`text-sm font-medium ${getGradeColor(
                            course.grade
                          )}`}
                        >
                          Grade: {course.grade}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {course.progress}% Complete
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mb-3">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Lessons:
                        </span>
                        <span className="ml-1 text-gray-900 dark:text-white">
                          {course.completedLessons}/{course.totalLessons}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Hours:
                        </span>
                        <span className="ml-1 text-gray-900 dark:text-white">
                          {course.hoursSpent}h
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Attendance:
                        </span>
                        <span className="ml-1 text-gray-900 dark:text-white">
                          {course.attendance}%
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Last accessed:
                        </span>
                        <span className="ml-1 text-gray-900 dark:text-white">
                          {course.lastAccessed}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            {selectedStudent.achievements.length > 0 && (
              <div>
                <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Achievements
                </h5>
                <div className="flex flex-wrap gap-2">
                  {selectedStudent.achievements.map((achievement, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200"
                    >
                      <FiAward size={14} className="mr-1" />
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Students
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your students and track their learning progress
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors">
              <FiDownload size={16} />
              <span>Export</span>
            </button>
            <div className="flex items-center bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setViewType("grid")}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  viewType === "grid"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                } rounded-l-lg`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewType("table")}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  viewType === "table"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                } rounded-r-lg`}
              >
                Table
              </button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Students
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {totalStudents}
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
                  Active Students
                </p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {activeStudents}
                </p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <FiUserCheck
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
                  At Risk
                </p>
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                  {atRiskStudents}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <FiAlertCircle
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
                  Avg Progress
                </p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {averageProgress}%
                </p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <FiTrendingUp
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
                  Certificates
                </p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {totalCertificates}
                </p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <FiAward
                  className="text-purple-600 dark:text-purple-400"
                  size={20}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Controls */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 mb-6 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="relative flex-1">
              <FiSearch
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
                size={20}
              />
              <input
                type="text"
                placeholder="Search students by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              />
            </div>

            {/* Course Filter */}
            <select
              value={filterCourse}
              onChange={(e) => setFilterCourse(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="all">All Courses</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="at-risk">At Risk</option>
              <option value="inactive">Inactive</option>
            </select>

            {/* Sort By */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="name">Sort by Name</option>
              <option value="progress">Sort by Progress</option>
              <option value="grade">Sort by Grade</option>
              <option value="joinedDate">Sort by Join Date</option>
              <option value="lastActive">Sort by Last Active</option>
            </select>
          </div>
        </div>

        {/* Students Grid/Table */}
        {viewType === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {sortedStudents.map((student) => (
              <div
                key={student.id}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
              >
                <div className="p-6">
                  {/* Student Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {student.name}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {student.email}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        student.status
                      )}`}
                    >
                      {getStatusIcon(student.status)}
                      <span className="ml-1 capitalize">{student.status}</span>
                    </span>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Overall Progress
                      </span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {student.overallProgress}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${student.overallProgress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Courses
                      </p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {student.completedCourses}/{student.totalCourses}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Grade
                      </p>
                      <p
                        className={`text-lg font-semibold ${getGradeColor(
                          student.averageGrade
                        )}`}
                      >
                        {student.averageGrade}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Hours
                      </p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {student.totalHours}h
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Certificates
                      </p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {student.certificatesEarned}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleViewStudent(student)}
                      className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-1"
                    >
                      <FiEye size={16} />
                      <span>View Profile</span>
                    </button>
                    <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium transition-colors">
                      <FiMail size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Table View */
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Progress
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Grade
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Courses
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Last Active
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {sortedStudents.map((student) => (
                    <tr
                      key={student.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {student.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {student.email}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                            student.status
                          )}`}
                        >
                          {getStatusIcon(student.status)}
                          <span className="ml-1 capitalize">
                            {student.status}
                          </span>
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${student.overallProgress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-900 dark:text-white">
                            {student.overallProgress}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`text-sm font-medium ${getGradeColor(
                            student.averageGrade
                          )}`}
                        >
                          {student.averageGrade}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {student.completedCourses}/{student.totalCourses}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {student.lastActive}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-1">
                          <button
                            onClick={() => handleViewStudent(student)}
                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 p-1 rounded"
                          >
                            <FiEye size={16} />
                          </button>
                          <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300 p-1 rounded">
                            <FiMail size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {sortedStudents.length === 0 && (
          <div className="text-center py-12">
            <FiUsers className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              No students found
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </div>

      <StudentModal />
    </div>
  );
};

export default TrainerStudentsPage;
