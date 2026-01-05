import React, { useState, useEffect, useMemo } from "react";
import {
  FiUser,
  FiUsers,
  FiBookOpen,
  FiSearch,
  FiAlertCircle,
  FiX,
  FiChevronDown,
  FiChevronUp,
  FiActivity,
  FiTrendingUp,
  FiUserPlus,
  FiUserMinus,
  FiStar,
  FiEye,
} from "react-icons/fi";
import {
  liveCourses as initialCoursesData,
  availableTrainers as initialTrainersData,
} from "../../data/courseAssignments";

/**
 * CourseAssignmentsPage Component (Simplified)
 * * Admin interface for managing trainer assignments to live courses.
 * - View all live courses and their assigned trainers
 * - Assign/remove trainers from courses
 * - View trainer details
 * - Search and filter courses and trainers
 */
const CourseAssignmentsPage = () => {
  // State for original data source to allow for resets
  const [allCourses, setAllCourses] = useState(initialCoursesData);
  const [allTrainers, setAllTrainers] = useState(initialTrainersData);

  // State for displayed (filtered) data
  const [filteredCourses, setFilteredCourses] = useState(allCourses);
  const [filteredTrainers, setFilteredTrainers] = useState(allTrainers);

  // UI State
  const [activeTab, setActiveTab] = useState("courses"); // courses, trainers
  const [loading, setLoading] = useState(true);

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [courseFilters, setCourseFilters] = useState({
    status: "all",
    assignmentStatus: "all",
  });
  // Trainer status filter removed
  const [trainerFilters, setTrainerFilters] = useState({
    specialization: "all",
  });

  // Modal states
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");

  // Detail view states
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [expandedTrainer, setExpandedTrainer] = useState(null);

  // --- Data Helper Functions (Integrated into the component) ---

  const getTrainerWorkload = (trainerId) => {
    const assignedCourses = allCourses.filter((course) =>
      course.currentTrainers.includes(trainerId)
    );
    const totalStudents = assignedCourses.reduce(
      (sum, course) => sum + course.students,
      0
    );
    return {
      assignedCourses: assignedCourses.length,
      totalStudentsTeaching: totalStudents,
    };
  };

  // Memoized calculation for dashboard stats
  const getAssignmentStats = useMemo(() => {
    const assignedCoursesCount = allCourses.filter(
      (c) => c.currentTrainers.length > 0
    ).length;
    const assignedTrainerIds = new Set(
      allCourses.flatMap((c) => c.currentTrainers)
    );

    return {
      totalCourses: allCourses.length,
      assignedCourses: assignedCoursesCount,
      unassignedCourses: allCourses.length - assignedCoursesCount,
      totalTrainers: allTrainers.length,
      assignedTrainers: assignedTrainerIds.size,
      availableTrainers: allTrainers.length - assignedTrainerIds.size,
    };
  }, [allCourses, allTrainers]);

  // --- Effects ---

  // Simulate initial data load
  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  // Effect to perform filtering when search or filter states change
  useEffect(() => {
    // Filter Courses
    let coursesResult = allCourses.filter((course) => {
      const searchMatch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase());
      const statusMatch =
        courseFilters.status === "all" ||
        course.status === courseFilters.status;
      const assignmentMatch =
        courseFilters.assignmentStatus === "all" ||
        (courseFilters.assignmentStatus === "assigned" &&
          course.currentTrainers.length > 0) ||
        (courseFilters.assignmentStatus === "unassigned" &&
          course.currentTrainers.length === 0);
      return searchMatch && statusMatch && assignmentMatch;
    });
    setFilteredCourses(coursesResult);

    // Filter Trainers (status filter logic removed)
    let trainersResult = allTrainers.filter((trainer) => {
      const searchMatch = trainer.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const specializationMatch =
        trainerFilters.specialization === "all" ||
        trainer.specialization.includes(trainerFilters.specialization);
      return searchMatch && specializationMatch;
    });
    setFilteredTrainers(trainersResult);
  }, [searchQuery, courseFilters, trainerFilters, allCourses, allTrainers]);

  // --- Event Handlers ---

  const handleAssignTrainer = () => {
    if (!selectedCourse || !selectedTrainer) return;

    setAllCourses((prevCourses) =>
      prevCourses.map((course) => {
        if (course.id === selectedCourse) {
          const courseData = allCourses.find((c) => c.id === selectedCourse);
          if (courseData.currentTrainers.includes(selectedTrainer)) {
            alert("This trainer is already assigned to this course.");
            return course;
          }
          return {
            ...course,
            currentTrainers: [...course.currentTrainers, selectedTrainer],
          };
        }
        return course;
      })
    );

    alert("Trainer assigned successfully!");
    setShowAssignModal(false);
    setSelectedCourse(null);
    setSelectedTrainer(null);
    setSelectedDate("");
  };

  // Function to filter courses by start date
  const getCoursesForDate = (dateString) => {
    if (!dateString) return allCourses;

    return allCourses.filter((course) => {
      const courseStartDate = new Date(course.startDate)
        .toISOString()
        .split("T")[0];
      return courseStartDate === dateString;
    });
  };

  // Get filtered courses for modal display
  const getModalCourses = () => {
    return selectedDate ? getCoursesForDate(selectedDate) : allCourses;
  };

  const handleRemoveTrainer = (courseId, trainerId) => {
    if (
      window.confirm(
        "Are you sure you want to remove this trainer from the course?"
      )
    ) {
      setAllCourses((prevCourses) =>
        prevCourses.map((course) => {
          if (course.id === courseId) {
            return {
              ...course,
              currentTrainers: course.currentTrainers.filter(
                (id) => id !== trainerId
              ),
            };
          }
          return course;
        })
      );
      alert("Trainer removed successfully!");
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setCourseFilters({ status: "all", assignmentStatus: "all" });
    setTrainerFilters({ specialization: "all" });
  };

  // This function is still needed for course status
  const getStatusColor = (status) => {
    const colors = {
      active:
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200",
      scheduled:
        "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200",
      paused:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200",
      busy: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200",
    };
    return (
      colors[status] ||
      "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200"
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // --- Render ---

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 sm:flex sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Course Assignments
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Assign trainers to live courses and manage instructor workloads.
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button
              onClick={() => setShowAssignModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
            >
              <FiUserPlus className="mr-2" size={16} /> Assign Trainer
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Courses
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {getAssignmentStats.totalCourses}
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400">
                  {getAssignmentStats.assignedCourses} assigned
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <FiBookOpen
                  className="text-blue-600 dark:text-blue-400"
                  size={20}
                />
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Unassigned
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {getAssignmentStats.unassignedCourses}
                </p>
                <p className="text-xs text-red-600 dark:text-red-400">
                  Need attention
                </p>
              </div>
              <div className="w-10 h-10 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center">
                <FiAlertCircle
                  className="text-red-600 dark:text-red-400"
                  size={20}
                />
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Trainers
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {getAssignmentStats.totalTrainers}
                </p>
                <p className="text-xs text-green-600 dark:text-green-400">
                  {getAssignmentStats.assignedTrainers} assigned
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <FiUsers
                  className="text-green-600 dark:text-green-400"
                  size={20}
                />
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Available Trainers
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {getAssignmentStats.availableTrainers}
                </p>
                <p className="text-xs text-yellow-600 dark:text-yellow-400">
                  Ready to assign
                </p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center">
                <FiTrendingUp
                  className="text-yellow-600 dark:text-yellow-400"
                  size={20}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab("courses")}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === "courses"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <FiBookOpen size={16} />
                <span>Courses</span>
              </button>
              <button
                onClick={() => setActiveTab("trainers")}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === "trainers"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <FiUsers size={16} />
                <span>Trainers</span>
              </button>
            </nav>
          </div>

          {/* Search and Filters */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <FiSearch
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {activeTab === "courses" && (
                <>
                  <select
                    value={courseFilters.status}
                    onChange={(e) =>
                      setCourseFilters((prev) => ({
                        ...prev,
                        status: e.target.value,
                      }))
                    }
                    className="px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="paused">Paused</option>
                  </select>
                  <select
                    value={courseFilters.assignmentStatus}
                    onChange={(e) =>
                      setCourseFilters((prev) => ({
                        ...prev,
                        assignmentStatus: e.target.value,
                      }))
                    }
                    className="px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                  >
                    <option value="all">All Assignments</option>
                    <option value="unassigned">Unassigned</option>
                    <option value="assigned">Assigned</option>
                  </select>
                </>
              )}
              {activeTab === "trainers" && (
                <select
                  value={trainerFilters.specialization}
                  onChange={(e) =>
                    setTrainerFilters((prev) => ({
                      ...prev,
                      specialization: e.target.value,
                    }))
                  }
                  className="px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                >
                  <option value="all">All Specializations</option>
                  <option value="React">React</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="Node.js">Node.js</option>
                  <option value="Python">Python</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                </select>
              )}
              <button
                onClick={resetFilters}
                className="px-4 py-2 text-gray-600"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "courses" && (
              <div className="space-y-4">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course) => (
                    <div
                      key={course.id}
                      className="bg-gray-50 dark:bg-gray-700 rounded-lg border dark:border-gray-600"
                    >
                      <div className="p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                              {course.title}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                              Starts:{" "}
                              {new Date(course.startDate).toLocaleDateString()}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              setExpandedCourse(
                                expandedCourse === course.id ? null : course.id
                              )
                            }
                            className="p-2 text-gray-400 hover:text-gray-600"
                          >
                            <FiChevronDown size={20} />
                          </button>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 my-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              course.status
                            )}`}
                          >
                            {course.status}
                          </span>
                          <span className="text-xs text-gray-500">
                            {course.students} students
                          </span>
                          <span className="text-xs text-gray-500">
                            {course.duration}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                              <FiUsers className="mr-1" size={14} />{" "}
                              {course.currentTrainers.length} trainers assigned
                            </div>
                            {course.currentTrainers.length === 0 && (
                              <div className="flex items-center text-sm text-red-600">
                                <FiAlertCircle className="mr-1" size={14} /> No
                                trainers assigned
                              </div>
                            )}
                          </div>
                          <button
                            onClick={() => {
                              setSelectedCourse(course.id);
                              setShowAssignModal(true);
                            }}
                            className="inline-flex items-center px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs"
                          >
                            <FiUserPlus className="mr-1" size={12} /> Assign
                          </button>
                        </div>
                      </div>
                      {expandedCourse === course.id && (
                        <div className="mt-4 p-6 border-t dark:border-gray-600">
                          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                            Assigned Trainers
                          </h4>
                          {course.currentTrainers.length > 0 ? (
                            <div className="space-y-3">
                              {course.currentTrainers.map((trainerId) => {
                                const trainer = allTrainers.find(
                                  (t) => t.id === trainerId
                                );
                                return trainer ? (
                                  <div
                                    key={trainerId}
                                    className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-600"
                                  >
                                    <div>
                                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                                        {trainer.name}
                                      </p>
                                      <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {trainer.specialization.join(", ")}
                                      </p>
                                    </div>
                                    <button
                                      onClick={() =>
                                        handleRemoveTrainer(
                                          course.id,
                                          trainerId
                                        )
                                      }
                                      className="p-1 text-red-600 hover:text-red-800"
                                      title="Remove trainer"
                                    >
                                      <FiUserMinus size={14} />
                                    </button>
                                  </div>
                                ) : null;
                              })}
                            </div>
                          ) : (
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              No trainers assigned
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <FiBookOpen
                      className="mx-auto text-gray-400 mb-4"
                      size={48}
                    />
                    <p className="text-gray-500">No courses found.</p>
                  </div>
                )}
              </div>
            )}
            {activeTab === "trainers" && (
              <div className="space-y-4">
                {filteredTrainers.length > 0 ? (
                  filteredTrainers.map((trainer) => {
                    const workload = getTrainerWorkload(trainer.id);
                    return (
                      <div
                        key={trainer.id}
                        className="bg-gray-50 dark:bg-gray-700 rounded-lg border dark:border-gray-600"
                      >
                        <div className="p-6">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                {trainer.name}
                              </h3>
                              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                Experience: {trainer.experience}
                              </p>
                            </div>
                            <button
                              onClick={() =>
                                setExpandedTrainer(
                                  expandedTrainer === trainer.id
                                    ? null
                                    : trainer.id
                                )
                              }
                              className="p-2 text-gray-400 hover:text-gray-600"
                            >
                              <FiChevronDown size={20} />
                            </button>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 my-4">
                            <div className="flex items-center gap-1">
                              <FiStar className="text-yellow-400" size={14} />
                              <span className="text-xs text-gray-500">
                                {trainer.rating} rating
                              </span>
                            </div>
                            <span className="text-xs text-gray-500">
                              {trainer.specialization.join(", ")}
                            </span>
                            <span className="text-xs text-gray-500">
                              {workload.assignedCourses} courses assigned
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                <FiBookOpen className="mr-1" size={14} />
                                {workload.assignedCourses} assigned courses
                              </div>
                              {workload.assignedCourses === 0 && (
                                <div className="flex items-center text-sm text-green-600">
                                  <FiAlertCircle className="mr-1" size={14} />
                                  Available for assignment
                                </div>
                              )}
                            </div>
                            <button
                              onClick={() => {
                                setSelectedTrainer(trainer.id);
                                setShowAssignModal(true);
                              }}
                              className="inline-flex items-center px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs"
                            >
                              <FiUserPlus className="mr-1" size={12} /> Assign
                            </button>
                          </div>
                        </div>
                        {expandedTrainer === trainer.id && (
                          <div className="mt-4 p-6 border-t dark:border-gray-600">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                              <div>
                                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                                  Contact Information
                                </h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {trainer.email}
                                </p>
                              </div>
                              <div>
                                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                                  Specializations
                                </h4>
                                <div className="flex flex-wrap gap-1">
                                  {trainer.specialization.map((spec, index) => (
                                    <span
                                      key={index}
                                      className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-xs"
                                    >
                                      {spec}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <div className="mb-4">
                              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                                Bio
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {trainer.bio}
                              </p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                                Assigned Courses
                              </h4>
                              {allCourses.filter((course) =>
                                course.currentTrainers.includes(trainer.id)
                              ).length > 0 ? (
                                <div className="space-y-3">
                                  {allCourses
                                    .filter((course) =>
                                      course.currentTrainers.includes(
                                        trainer.id
                                      )
                                    )
                                    .map((course) => (
                                      <div
                                        key={course.id}
                                        className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-600"
                                      >
                                        <div>
                                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                                            {course.title}
                                          </p>
                                          <p className="text-xs text-gray-500 dark:text-gray-400">
                                            Starts:{" "}
                                            {new Date(
                                              course.startDate
                                            ).toLocaleDateString()}{" "}
                                            • {course.students} students •{" "}
                                            {course.duration}
                                          </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <span
                                            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                              course.status
                                            )}`}
                                          >
                                            {course.status}
                                          </span>
                                          <button
                                            onClick={() =>
                                              handleRemoveTrainer(
                                                course.id,
                                                trainer.id
                                              )
                                            }
                                            className="p-1 text-red-600 hover:text-red-800"
                                            title="Remove from course"
                                          >
                                            <FiUserMinus size={14} />
                                          </button>
                                        </div>
                                      </div>
                                    ))}
                                </div>
                              ) : (
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  No courses assigned
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-8">
                    <FiUsers className="mx-auto text-gray-400 mb-4" size={48} />
                    <p className="text-gray-500">No trainers found.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Assignment Modal with Dropdowns and Date Filter */}
      {showAssignModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b dark:border-gray-700 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Assign Trainer to Course
              </h2>
              <button
                onClick={() => {
                  setShowAssignModal(false);
                  setSelectedCourse(null);
                  setSelectedTrainer(null);
                  setSelectedDate("");
                }}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Date Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Filter by Start Date (Optional)
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    // Reset course selection when date changes
                    setSelectedCourse(null);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {selectedDate && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Showing courses starting on{" "}
                    {new Date(selectedDate).toLocaleDateString()}
                  </p>
                )}
              </div>

              {/* Course Selection Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Course *
                </label>
                <select
                  value={selectedCourse || ""}
                  onChange={(e) =>
                    setSelectedCourse(
                      e.target.value ? parseInt(e.target.value) : null
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Choose a course...</option>
                  {getModalCourses().map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title} - Starts:{" "}
                      {new Date(course.startDate).toLocaleDateString()} (
                      {course.currentTrainers.length} trainers assigned) -{" "}
                      {course.status}
                    </option>
                  ))}
                </select>
                {selectedDate && getModalCourses().length === 0 && (
                  <p className="text-xs text-orange-500 mt-1">
                    No courses found starting on the selected date
                  </p>
                )}
              </div>

              {/* Trainer Selection Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Trainer *
                </label>
                <select
                  value={selectedTrainer || ""}
                  onChange={(e) =>
                    setSelectedTrainer(
                      e.target.value ? parseInt(e.target.value) : null
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Choose a trainer...</option>
                  {allTrainers.map((trainer) => {
                    const workload = getTrainerWorkload(trainer.id);
                    return (
                      <option key={trainer.id} value={trainer.id}>
                        {trainer.name} - {trainer.specialization.join(", ")}{" "}
                        (Rating: {trainer.rating}, {workload.assignedCourses}{" "}
                        courses)
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Selected Details Preview */}
              {(selectedCourse || selectedTrainer) && (
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-3">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    Assignment Preview:
                  </h4>

                  {selectedCourse && (
                    <div className="text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Course:{" "}
                      </span>
                      <span className="text-gray-900 dark:text-white font-medium">
                        {allCourses.find((c) => c.id === selectedCourse)?.title}
                      </span>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Start Date:{" "}
                        {new Date(
                          allCourses.find(
                            (c) => c.id === selectedCourse
                          )?.startDate
                        ).toLocaleDateString()}
                        • Students:{" "}
                        {
                          allCourses.find((c) => c.id === selectedCourse)
                            ?.students
                        }
                        • Status:{" "}
                        {
                          allCourses.find((c) => c.id === selectedCourse)
                            ?.status
                        }
                      </div>
                    </div>
                  )}

                  {selectedTrainer && (
                    <div className="text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Trainer:{" "}
                      </span>
                      <span className="text-gray-900 dark:text-white font-medium">
                        {
                          allTrainers.find((t) => t.id === selectedTrainer)
                            ?.name
                        }
                      </span>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Experience:{" "}
                        {
                          allTrainers.find((t) => t.id === selectedTrainer)
                            ?.experience
                        }
                        • Rating:{" "}
                        {
                          allTrainers.find((t) => t.id === selectedTrainer)
                            ?.rating
                        }
                        • Current Load:{" "}
                        {getTrainerWorkload(selectedTrainer).assignedCourses}{" "}
                        courses
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-6 border-t dark:border-gray-700 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowAssignModal(false);
                  setSelectedCourse(null);
                  setSelectedTrainer(null);
                  setSelectedDate("");
                }}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAssignTrainer}
                disabled={!selectedCourse || !selectedTrainer}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
              >
                Assign Trainer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseAssignmentsPage;
