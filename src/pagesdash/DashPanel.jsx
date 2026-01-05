import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDarkMode } from "../context/DarkModeContext";
import {
  FiSun,
  FiClock,
  FiCalendar,
  FiTrendingUp,
  FiCheckCircle,
  FiEdit,
  FiHelpCircle,
  FiBarChart2,
  FiArrowUp,
  FiArrowDown,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

// Import icons specifically for Quick Actions from react-icons/io5 to match the sidebar
import {
  IoGridOutline, // Dashboard
  IoBookOutline, // Study Materials
  IoSchoolOutline, // Courses
  IoCodeSlashOutline, 
} from "react-icons/io5";

// Helper function to get a dynamic date for demo data
const getDynamicDate = (dayOffset) => {
  const date = new Date(2025, 8, 24); // Base date: September 24, 2025
  date.setDate(date.getDate() + dayOffset);
  return date.toISOString().split("T")[0];
};

const DashPanel = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const { darkMode } = useDarkMode();
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date(2025, 8, 1)); // Set to Sep 2025

  // --- Re-themed Data using react-icons and student context ---
  const stats = [
    {
      title: "Enrolled Courses",
      value: "5",
      change: "+2",
      trend: "up",
      icon: (
        <IoSchoolOutline
          size={20}
          className={darkMode ? "text-blue-400" : "text-blue-600"}
        />
      ),
    },
    {
      title: "Assessments Done",
      value: "12",
      change: "+3",
      trend: "up",
      icon: (
        <FiCheckCircle
          size={20}
          className={darkMode ? "text-green-400" : "text-green-600"}
        />
      ),
    },
    {
      title: "Pending Assessments",
      value: "3",
      change: "-2",
      trend: "down",
      icon: (
        <FiEdit
          size={20}
          className={darkMode ? "text-purple-400" : "text-purple-600"}
        />
      ),
    },
    {
      title: "Overall Progress",
      value: "78%",
      change: "+5%",
      trend: "up",
      icon: (
        <FiTrendingUp
          size={20}
          className={darkMode ? "text-yellow-400" : "text-yellow-600"}
        />
      ),
    },
  ];

  const enrolledCourses = [
    {
      id: 1,
      title: "Advanced JavaScript",
      progress: 85,
      nextLesson: "Module 5: Async Patterns",
    },
    {
      id: 2,
      title: "React Masterclass",
      progress: 65,
      nextLesson: "Module 4: State Management",
    },
    {
      id: 3,
      title: "Cloud Infrastructure",
      progress: 42,
      nextLesson: "Module 3: Deployment",
    },
  ];

  const pendingAssessments = [
    {
      id: 1,
      course: "Advanced JavaScript",
      title: "Module 4 Quiz",
      dueDate: getDynamicDate(2),
      duration: "30 mins",
    },
    {
      id: 2,
      course: "React Masterclass",
      title: "Project Submission",
      dueDate: getDynamicDate(7),
      duration: "2 days",
    },
  ];

  const progressData = [
    { month: "Apr", progress: 55 },
    { month: "May", progress: 60 },
    { month: "Jun", progress: 65 },
    { month: "Jul", progress: 70 },
    { month: "Aug", progress: 72 },
    { month: "Sep", progress: 78 },
  ];

  const calendarEvents = [
    {
      id: 1,
      title: "JS Lecture",
      date: getDynamicDate(1),
      time: "10:00 AM",
      type: "lecture",
    },
    {
      id: 2,
      title: "React Workshop",
      date: getDynamicDate(2),
      time: "2:00 PM",
      type: "workshop",
    },
    {
      id: 3,
      title: "Module 4 Quiz",
      date: getDynamicDate(2),
      time: "3:00 PM",
      type: "quiz",
    },
    {
      id: 5,
      title: "Project Submission",
      date: getDynamicDate(7),
      time: "11:59 PM",
      type: "assessment",
    },
    {
      id: 4,
      title: "Design Review",
      date: getDynamicDate(10),
      time: "4:00 PM",
      type: "review",
    },
  ];

  // --- Greeting and Date Functions (from admin panel) ---
  const getCurrentGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };
  const getCurrentDate = () =>
    new Date().toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  // --- Calendar Logic ---
  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const blankDays = Array.from({ length: firstDayOfMonth }, (_, i) => (
      <div key={`blank-${i}`} className="h-24"></div>
    ));
    const dayCells = Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        day
      ).padStart(2, "0")}`;
      const dayEvents = calendarEvents.filter((e) => e.date === dateStr);
      return (
        <div
          key={day}
          className={`h-24 p-1.5 border rounded-md flex flex-col ${
            darkMode ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <span
            className={`font-medium text-sm ${
              darkMode ? "text-gray-200" : "text-gray-800"
            }`}
          >
            {day}
          </span>
          <div className="flex-1 overflow-y-auto mt-1 space-y-1 text-xs">
            {dayEvents.map((e) => (
              <div
                key={e.id}
                className={`p-1 rounded truncate ${
                  e.type === "quiz"
                    ? darkMode
                      ? "bg-red-900/50 text-red-300"
                      : "bg-red-100 text-red-800"
                    : darkMode
                    ? "bg-blue-900/50 text-blue-300"
                    : "bg-blue-100 text-blue-800"
                }`}
                title={`${e.time} - ${e.title}`}
              >
                {e.title}
              </div>
            ))}
          </div>
        </div>
      );
    });

    return (
      <div
        className={`p-4 lg:p-6 rounded-lg shadow-sm border ${
          darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
            className={`p-2 rounded-full ${
              darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
            }`}
          >
            <FiChevronLeft size={20} />
          </button>
          <h3
            className={`text-lg font-semibold ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            {monthNames[month]} {year}
          </h3>
          <button
            onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
            className={`p-2 rounded-full ${
              darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
            }`}
          >
            <FiChevronRight size={20} />
          </button>
        </div>
        <div
          className={`grid grid-cols-7 gap-2 text-center text-sm font-medium mb-2 ${
            darkMode ? "text-gray-400" : "text-gray-500"
          }`}
        >
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {[...blankDays, ...dayCells]}
        </div>
      </div>
    );
  };

  return (
    <div className="font-sans">
      {/* Welcome Banner */}
      <div
        className={`bg-gradient-to-r rounded-xl p-6 mb-8 text-white shadow-lg ${
          darkMode
            ? "from-blue-600 to-purple-700"
            : "from-blue-500 to-purple-600"
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold flex items-center gap-2">
              <FiSun className="text-yellow-300" /> {getCurrentGreeting()},
              Student! 👋
            </h2>
            <p
              className={`mt-1 ${darkMode ? "text-blue-200" : "text-blue-100"}`}
            >
              Let's continue your learning journey.
            </p>
            <div
              className={`flex items-center space-x-4 mt-3 text-sm ${
                darkMode ? "text-blue-200" : "text-blue-100"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <FiCalendar size={16} />
                <span>{getCurrentDate()}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiClock size={16} />
                <span>
                  {new Date().toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4 lg:mt-0">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <p className="text-sm text-blue-100">Overall Progress</p>
              <p className="text-xl font-bold text-green-300">78%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <p className="text-sm text-blue-100">Pending Tasks</p>
              <p className="text-xl font-bold text-yellow-300">
                {pendingAssessments.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions - FIX APPLIED HERE */}
      <div
        className={`rounded-xl p-4 mb-8 shadow-sm border ${
          darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
        }`}
      >
        <h3
          className={`text-lg font-semibold mb-3 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              label: "Dashboard",
              icon: IoGridOutline,
              color: "purple",
              route: "/dashboard",
            },
            {
              label: "Study Materials",
              icon: IoBookOutline,
              color: "gray",
              route: "/dashboard/study-materials",
            },
            {
              label: "Courses",
              icon: IoSchoolOutline,
              color: "blue",
              route: "/dashboard/courses",
            },
            {
              label: "Code Challenges",
              icon: IoCodeSlashOutline,
              color: "green",
              route: "/dashboard/questions",
            },
          ].map((action) => {
            // Assign the component to a variable with a capital letter
            const IconComponent = action.icon;
            return (
              <button
                key={action.label}
                onClick={() => navigate(action.route)}
                className={`flex flex-col items-center p-3 rounded-lg transition-colors group ${
                  darkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"
                }`}
              >
                <div
                  className={`w-10 h-10 ${
                    action.color === "purple"
                      ? darkMode
                        ? "bg-purple-900/50"
                        : "bg-purple-100"
                      : action.color === "blue"
                      ? darkMode
                        ? "bg-blue-900/50"
                        : "bg-blue-100"
                      : action.color === "green"
                      ? darkMode
                        ? "bg-green-900/50"
                        : "bg-green-100"
                      : darkMode
                      ? "bg-gray-700"
                      : "bg-gray-100"
                  } rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}
                >
                  {/* Render the icon component directly */}
                  <IconComponent
                    size={20}
                    className={`${
                      action.color === "purple"
                        ? darkMode
                          ? "text-purple-400"
                          : "text-purple-600"
                        : action.color === "blue"
                        ? darkMode
                          ? "text-blue-400"
                          : "text-blue-600"
                        : action.color === "green"
                        ? darkMode
                          ? "text-green-400"
                          : "text-green-600"
                        : darkMode
                        ? "text-gray-300"
                        : "text-gray-600"
                    }`}
                  />
                </div>
                <span
                  className={`text-sm font-medium ${
                    darkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabs */}
      <div
        className={`mb-6 border-b ${
          darkMode ? "border-gray-700" : "border-gray-200"
        }`}
      >
        <div className="flex space-x-4">
          {["overview", "course schedule"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-1 py-2 font-semibold capitalize transition-colors duration-300 ${
                activeTab === tab
                  ? darkMode
                    ? "text-blue-400 border-b-2 border-blue-400"
                    : "text-blue-600 border-b-2 border-blue-600"
                  : darkMode
                  ? "text-gray-400 hover:text-white"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "overview" ? (
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className={`p-5 rounded-lg shadow-sm border ${
                  darkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      darkMode ? "bg-gray-700" : "bg-gray-100"
                    }`}
                  >
                    {stat.icon}
                  </div>
                  <span
                    className={`flex items-center gap-1 text-sm font-semibold ${
                      stat.trend === "up" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <FiArrowUp size={14} />
                    ) : (
                      <FiArrowDown size={14} />
                    )}{" "}
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p
                    className={`text-2xl font-bold mb-1 ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p
                    className={`text-sm ${
                      darkMode ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {stat.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Learning Progress Chart */}
              <div
                className={`p-6 rounded-lg shadow-sm border ${
                  darkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                }`}
              >
                <h3
                  className={`text-lg font-semibold mb-4 ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Learning Progress
                </h3>
                <div className="h-64 flex items-end gap-4">
                  {progressData.map((data) => (
                    <div
                      key={data.month}
                      className="flex-1 flex flex-col items-center h-full justify-end"
                    >
                      <div
                        className="w-full bg-blue-500 hover:bg-blue-600 rounded-t-md transition-all"
                        style={{ height: `${data.progress}%` }}
                        title={`${data.progress}%`}
                      ></div>
                      <span
                        className={`text-xs mt-2 ${
                          darkMode ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        {data.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Enrolled Courses */}
              <div
                className={`p-6 rounded-lg shadow-sm border ${
                  darkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                }`}
              >
                <h3
                  className={`text-lg font-semibold mb-4 ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Continue Learning
                </h3>
                <div className="space-y-4">
                  {enrolledCourses.map((course) => (
                    <div
                      key={course.id}
                      className={`p-4 border rounded-md ${
                        darkMode ? "border-gray-700" : "border-gray-200"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h4
                          className={`font-semibold ${
                            darkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {course.title}
                        </h4>
                        <span
                          className={`text-sm font-medium ${
                            darkMode ? "text-blue-400" : "text-blue-600"
                          }`}
                        >
                          {course.progress}%
                        </span>
                      </div>
                      <div
                        className={`w-full rounded-full h-1.5 mb-2 ${
                          darkMode ? "bg-gray-700" : "bg-gray-200"
                        }`}
                      >
                        <div
                          className="bg-blue-600 h-1.5 rounded-full"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between items-center">
                        <p
                          className={`text-xs ${
                            darkMode ? "text-gray-400" : "text-gray-500"
                          }`}
                        >
                          Next: {course.nextLesson}
                        </p>
                        <button
                          className={`text-xs font-semibold hover:underline ${
                            darkMode ? "text-green-400" : "text-green-600"
                          }`}
                        >
                          Continue
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pending Assessments */}
            <div
              className={`p-6 rounded-lg shadow-sm border ${
                darkMode
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200"
              }`}
            >
              <h3
                className={`text-lg font-semibold mb-4 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Pending Assessments
              </h3>
              <div className="space-y-4">
                {pendingAssessments.map((a) => (
                  <div
                    key={a.id}
                    className={`p-3 border rounded-md ${
                      darkMode ? "border-gray-700" : "border-gray-200"
                    }`}
                  >
                    <p
                      className={`font-semibold ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {a.title}
                    </p>
                    <p
                      className={`text-xs mb-2 ${
                        darkMode ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {a.course}
                    </p>
                    <div className="flex justify-between items-center text-xs">
                      <span
                        className={`font-medium ${
                          darkMode ? "text-red-400" : "text-red-600"
                        }`}
                      >
                        Due: {a.dueDate}
                      </span>
                      <button
                        className={`font-semibold hover:underline ${
                          darkMode ? "text-blue-400" : "text-blue-600"
                        }`}
                      >
                        Start Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Course Schedule Tab */
        <div>{renderCalendar()}</div>
      )}
    </div>
  );
};

export default DashPanel;
