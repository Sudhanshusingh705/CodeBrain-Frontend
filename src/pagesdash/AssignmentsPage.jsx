// pagesdash/AssignmentsPage.jsx
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../componentsdash/DashHeader";
import { useDarkMode } from "../context/DarkModeContext";
import { assignments } from "../data/Assigments";
import {
  FiCalendar,
  FiClock,
  FiFileText,
  FiArrowLeft,
  FiSend,
  FiCheck,
  FiX,
} from "react-icons/fi";

const AssignmentsPage = () => {
  const { id } = useParams();
  const { darkMode } = useDarkMode();
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [answer, setAnswer] = useState("");
  const [assignmentsData, setAssignmentsData] = useState(assignments);

  const getStatusColor = (status) => {
    switch (status) {
      case "submitted":
        return darkMode
          ? "text-blue-400 bg-blue-900/20"
          : "text-blue-700 bg-blue-100";
      case "graded":
        return darkMode
          ? "text-green-400 bg-green-900/20"
          : "text-green-700 bg-green-100";
      case "overdue":
        return darkMode
          ? "text-red-400 bg-red-900/20"
          : "text-red-700 bg-red-100";
      case "pending":
      default:
        return darkMode
          ? "text-yellow-400 bg-yellow-900/20"
          : "text-yellow-700 bg-yellow-100";
    }
  };

  const handleSubmitAnswer = (assignmentId) => {
    // Update the assignment status to 'submitted' and save the answer
    setAssignmentsData((prevAssignments) =>
      prevAssignments.map((assignment) =>
        assignment.id === assignmentId
          ? {
              ...assignment,
              status: "submitted",
              submittedAnswer: answer,
            }
          : assignment
      )
    );

    // Update the selected assignment as well
    setSelectedAssignment((prev) => ({
      ...prev,
      status: "submitted",
      submittedAnswer: answer,
    }));

    alert("Assignment submitted successfully!");
    setAnswer("");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (selectedAssignment) {
    return (
      <>
        <Header
          showActions={false}
          courseTitle={`Assignment: ${selectedAssignment.title}`}
        />
        <div
          className={`p-4 lg:p-6 min-h-screen transition-colors duration-300 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
          }`}
        >
          {/* Back Button */}
          <button
            onClick={() => setSelectedAssignment(null)}
            className={`mb-6 flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              darkMode
                ? "bg-gray-800 hover:bg-gray-700 text-gray-300"
                : "bg-white hover:bg-gray-100 text-gray-700"
            }`}
          >
            <FiArrowLeft size={16} />
            Back to Assignments
          </button>

          {/* Assignment Header */}
          <div
            className={`p-3 lg:p-6 rounded-lg shadow-sm mb-6 ${
              darkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <h1 className="text-xl lg:text-2xl font-bold mb-2">
              {selectedAssignment.title}
            </h1>
            <p
              className={`mb-4 text-sm lg:text-base ${
                darkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {selectedAssignment.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
              <div className="flex items-center gap-2">
                <FiCalendar
                  className={darkMode ? "text-blue-400" : "text-blue-600"}
                />
                <span className="text-sm">
                  Due: {formatDate(selectedAssignment.dueDate)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FiFileText
                  className={darkMode ? "text-purple-400" : "text-purple-600"}
                />
                <span className="text-sm">
                  Total Marks: {selectedAssignment.totalMarks}
                </span>
              </div>
              {selectedAssignment.checked && (
                <div className="flex items-center gap-2">
                  <FiCheck
                    className={darkMode ? "text-green-400" : "text-green-600"}
                  />
                  <span className="text-sm">
                    Assigned Marks: {selectedAssignment.assignedMarks}/
                    {selectedAssignment.totalMarks}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Question Section */}
          <div
            className={`p-3 lg:p-6 rounded-lg shadow-sm mb-6 ${
              darkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <h2 className="text-lg lg:text-xl font-semibold mb-4">Question</h2>
            <div
              className={`p-3 lg:p-4 rounded-lg ${
                darkMode ? "bg-gray-700/50" : "bg-gray-50"
              }`}
            >
              <p className="whitespace-pre-line leading-relaxed text-sm lg:text-base">
                {selectedAssignment.question}
              </p>
            </div>
          </div>

          {/* Answer Submission Section */}
          <div
            className={`p-3 lg:p-6 rounded-lg shadow-sm ${
              darkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <h2 className="text-lg lg:text-xl font-semibold mb-4">
              Your Answer
            </h2>

            {selectedAssignment.status === "submitted" ||
            selectedAssignment.status === "graded" ? (
              <div
                className={`p-4 rounded-lg ${
                  darkMode
                    ? "bg-green-900/20 border border-green-700"
                    : "bg-green-50 border border-green-200"
                }`}
              >
                <p
                  className={`text-sm mb-2 ${
                    darkMode ? "text-green-400" : "text-green-700"
                  }`}
                >
                  ✓ Assignment{" "}
                  {selectedAssignment.status === "graded"
                    ? "graded"
                    : "submitted"}
                </p>
                {selectedAssignment.checked && (
                  <div
                    className={`mb-3 p-3 rounded-md ${
                      darkMode
                        ? "bg-blue-900/20 border border-blue-700"
                        : "bg-blue-50 border border-blue-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-sm font-medium ${
                          darkMode ? "text-blue-400" : "text-blue-700"
                        }`}
                      >
                        Teacher's Grade:
                      </span>
                      <span
                        className={`text-lg font-bold ${
                          selectedAssignment.assignedMarks >=
                          selectedAssignment.totalMarks * 0.8
                            ? darkMode
                              ? "text-green-400"
                              : "text-green-600"
                            : selectedAssignment.assignedMarks >=
                              selectedAssignment.totalMarks * 0.6
                            ? darkMode
                              ? "text-yellow-400"
                              : "text-yellow-600"
                            : darkMode
                            ? "text-red-400"
                            : "text-red-600"
                        }`}
                      >
                        {selectedAssignment.assignedMarks}/
                        {selectedAssignment.totalMarks}
                      </span>
                    </div>
                    <div
                      className={`w-full rounded-full h-2 mt-2 ${
                        darkMode ? "bg-gray-700" : "bg-gray-200"
                      }`}
                    >
                      <div
                        className={`h-2 rounded-full ${
                          selectedAssignment.assignedMarks >=
                          selectedAssignment.totalMarks * 0.8
                            ? "bg-green-500"
                            : selectedAssignment.assignedMarks >=
                              selectedAssignment.totalMarks * 0.6
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{
                          width: `${
                            (selectedAssignment.assignedMarks /
                              selectedAssignment.totalMarks) *
                            100
                          }%`,
                        }}
                      ></div>
                    </div>
                  </div>
                )}
                <div
                  className={`p-3 rounded-md ${
                    darkMode ? "bg-gray-700" : "bg-white"
                  }`}
                >
                  <p className="whitespace-pre-line">
                    {selectedAssignment.submittedAnswer}
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer here..."
                  rows={12}
                  className={`w-full p-4 rounded-lg border resize-none transition-colors ${
                    darkMode
                      ? "bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  }`}
                />

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 gap-3">
                  <p
                    className={`text-sm ${
                      darkMode ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {answer.length} characters
                  </p>

                  <button
                    onClick={() => handleSubmitAnswer(selectedAssignment.id)}
                    disabled={!answer.trim()}
                    className={`flex items-center gap-2 px-4 lg:px-6 py-2 rounded-lg font-medium transition-colors w-full sm:w-auto justify-center ${
                      answer.trim()
                        ? darkMode
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "bg-blue-600 hover:bg-blue-700 text-white"
                        : darkMode
                        ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    <FiSend size={16} />
                    Submit Assignment
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        showActions={false}
        courseTitle={`Assignments for Course ${id}`}
      />
      <div
        className={`p-6 min-h-screen transition-colors duration-300 ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">Assignments</h1>
          <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            Click on any assignment to view details and submit your answers.
          </p>
        </div>

        {/* Mobile/Tablet Card Layout */}
        <div className="lg:hidden space-y-4 mb-6">
          {assignmentsData.map((assignment) => (
            <div
              key={assignment.id}
              className={`p-4 rounded-lg shadow-sm border transition-colors ${
                darkMode
                  ? "bg-gray-800 border-gray-700 hover:bg-gray-700/50"
                  : "bg-white border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="font-medium text-lg mb-1">
                    {assignment.title}
                  </h3>
                  <p
                    className={`text-sm ${
                      darkMode ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {assignment.description}
                  </p>
                </div>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ml-2 ${getStatusColor(
                    assignment.status
                  )}`}
                >
                  {assignment.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <FiCalendar
                    className={darkMode ? "text-gray-400" : "text-gray-500"}
                    size={14}
                  />
                  <span className="text-sm">
                    {formatDate(assignment.dueDate)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FiFileText
                    className={darkMode ? "text-purple-400" : "text-purple-600"}
                    size={14}
                  />
                  <span className="text-sm">
                    Total: {assignment.totalMarks} marks
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  {assignment.checked ? (
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          assignment.assignedMarks >=
                          assignment.totalMarks * 0.8
                            ? darkMode
                              ? "text-green-400"
                              : "text-green-600"
                            : assignment.assignedMarks >=
                              assignment.totalMarks * 0.6
                            ? darkMode
                              ? "text-yellow-400"
                              : "text-yellow-600"
                            : darkMode
                            ? "text-red-400"
                            : "text-red-600"
                        }`}
                      >
                        Grade: {assignment.assignedMarks}/
                        {assignment.totalMarks}
                      </span>
                      <FiCheck
                        className={
                          darkMode ? "text-green-400" : "text-green-600"
                        }
                        size={16}
                      />
                    </div>
                  ) : assignment.status === "submitted" ? (
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm ${
                          darkMode ? "text-yellow-400" : "text-yellow-600"
                        }`}
                      >
                        Under Review
                      </span>
                      <div
                        className={`w-2 h-2 rounded-full animate-pulse ${
                          darkMode ? "bg-yellow-400" : "bg-yellow-600"
                        }`}
                      ></div>
                    </div>
                  ) : (
                    <span
                      className={`text-sm ${
                        darkMode ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      Not Submitted
                    </span>
                  )}
                </div>
                <button
                  onClick={() => {
                    setSelectedAssignment(assignment);
                    setAnswer(assignment.submittedAnswer || "");
                  }}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    darkMode
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  }`}
                >
                  {assignment.status === "submitted" ||
                  assignment.status === "graded"
                    ? "View"
                    : "Start"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table Layout */}
        <div
          className={`hidden lg:block rounded-lg shadow-sm overflow-hidden ${
            darkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-200"
          }`}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`${darkMode ? "bg-gray-700" : "bg-gray-50"}`}>
                <tr>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      darkMode ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    Assignment
                  </th>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      darkMode ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    Due Date
                  </th>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      darkMode ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    Total Marks
                  </th>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      darkMode ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    Assigned Marks
                  </th>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      darkMode ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    Status
                  </th>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      darkMode ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody
                className={`divide-y ${
                  darkMode ? "divide-gray-700" : "divide-gray-200"
                }`}
              >
                {assignmentsData.map((assignment) => (
                  <tr
                    key={assignment.id}
                    className={`transition-colors ${
                      darkMode ? "hover:bg-gray-700/50" : "hover:bg-gray-50"
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium">{assignment.title}</div>
                        <div
                          className={`text-sm mt-1 ${
                            darkMode ? "text-gray-400" : "text-gray-500"
                          }`}
                        >
                          {assignment.description}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <FiCalendar
                          className={`${
                            darkMode ? "text-gray-400" : "text-gray-500"
                          }`}
                          size={14}
                        />
                        <span className="text-sm">
                          {formatDate(assignment.dueDate)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-lg font-semibold ${
                          darkMode ? "text-purple-400" : "text-purple-600"
                        }`}
                      >
                        {assignment.totalMarks}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {assignment.checked ? (
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-lg font-semibold ${
                              assignment.assignedMarks >=
                              assignment.totalMarks * 0.8
                                ? darkMode
                                  ? "text-green-400"
                                  : "text-green-600"
                                : assignment.assignedMarks >=
                                  assignment.totalMarks * 0.6
                                ? darkMode
                                  ? "text-yellow-400"
                                  : "text-yellow-600"
                                : darkMode
                                ? "text-red-400"
                                : "text-red-600"
                            }`}
                          >
                            {assignment.assignedMarks}
                          </span>
                          <FiCheck
                            className={
                              darkMode ? "text-green-400" : "text-green-600"
                            }
                            size={16}
                          />
                        </div>
                      ) : assignment.status === "submitted" ? (
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-sm ${
                              darkMode ? "text-yellow-400" : "text-yellow-600"
                            }`}
                          >
                            Under Review
                          </span>
                          <div
                            className={`w-2 h-2 rounded-full animate-pulse ${
                              darkMode ? "bg-yellow-400" : "bg-yellow-600"
                            }`}
                          ></div>
                        </div>
                      ) : (
                        <span
                          className={`text-sm ${
                            darkMode ? "text-gray-400" : "text-gray-500"
                          }`}
                        >
                          Not Submitted
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(
                          assignment.status
                        )}`}
                      >
                        {assignment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedAssignment(assignment);
                          setAnswer(assignment.submittedAnswer || "");
                        }}
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                          darkMode
                            ? "bg-blue-600 hover:bg-blue-700 text-white"
                            : "bg-blue-600 hover:bg-blue-700 text-white"
                        }`}
                      >
                        {assignment.status === "submitted" ||
                        assignment.status === "graded"
                          ? "View"
                          : "Start"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Cards - Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
          <div
            className={`p-4 rounded-lg ${
              darkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <div
              className={`text-2xl font-bold ${
                darkMode ? "text-blue-400" : "text-blue-600"
              }`}
            >
              {assignmentsData.length}
            </div>
            <div
              className={`text-sm ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Total Assignments
            </div>
          </div>
          <div
            className={`p-4 rounded-lg ${
              darkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <div
              className={`text-2xl font-bold ${
                darkMode ? "text-blue-400" : "text-blue-600"
              }`}
            >
              {assignmentsData.filter((a) => a.status === "submitted").length}
            </div>
            <div
              className={`text-sm ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Submitted
            </div>
          </div>
          <div
            className={`p-4 rounded-lg ${
              darkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <div
              className={`text-2xl font-bold ${
                darkMode ? "text-green-400" : "text-green-600"
              }`}
            >
              {assignmentsData.filter((a) => a.status === "graded").length}
            </div>
            <div
              className={`text-sm ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Graded
            </div>
          </div>
          <div
            className={`p-4 rounded-lg ${
              darkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <div
              className={`text-2xl font-bold ${
                darkMode ? "text-yellow-400" : "text-yellow-600"
              }`}
            >
              {assignmentsData.filter((a) => a.status === "pending").length}
            </div>
            <div
              className={`text-sm ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Pending
            </div>
          </div>
          <div
            className={`p-4 rounded-lg ${
              darkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <div
              className={`text-2xl font-bold ${
                darkMode ? "text-red-400" : "text-red-600"
              }`}
            >
              {assignmentsData.filter((a) => a.status === "overdue").length}
            </div>
            <div
              className={`text-sm ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Overdue
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AssignmentsPage;
