import React, { useState } from "react";
import {
  FiUpload,
  FiVideo,
  FiFileText,
  FiFolder,
  FiPlus,
  FiEye,
  FiDownload,
  FiEdit3,
  FiTrash2,
  FiX,
  FiPlay,
  FiClock,
  FiYoutube,
  FiChevronDown,
  FiChevronRight,
  FiHelpCircle,
  FiUsers,
  FiCheckCircle,
  FiTrendingUp,
} from "react-icons/fi";

// Import the data from trainerData.js
import {
  courses,
  courseContent as initialCourseContent,
} from "../../data/trainerData"; // Renamed to avoid conflict with state variable

const TrainerContentPage = () => {
  // Modal Visibility State
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showUploadMaterial, setShowUploadMaterial] = useState(false);
  const [showUploadVideo, setShowUploadVideo] = useState(false);
  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [showViewSubmissions, setShowViewSubmissions] = useState(false);
  const [showGradeSubmission, setShowGradeSubmission] = useState(false);

  // Data and Selection State
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [videoUploadType, setVideoUploadType] = useState("device"); // "device" or "youtube"
  const [expandedModules, setExpandedModules] = useState([2]); // Module 2 is expanded by default

  // Topic editing state
  const [editingTopic, setEditingTopic] = useState(null);
  const [showEditTopicModal, setShowEditTopicModal] = useState(false);

  // Question editing state
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [showEditQuestionModal, setShowEditQuestionModal] = useState(false);

  // Use the imported courseContent as the initial state
  const [courseContent, setCourseContent] = useState(initialCourseContent);

  // Form State
  const [materialForm, setMaterialForm] = useState({
    module: "",
    title: "",
    description: "",
    file: null,
  });
  const [videoForm, setVideoForm] = useState({
    module: "",
    title: "",
    description: "",
    file: null,
    youtubeUrl: "",
  });
  const [questionForm, setQuestionForm] = useState({
    module: "",
    title: "",
    question: "",
    marks: 10,
  });

  // Sample submissions data for individual questions (remains in component as per your original structure)
  const [submissionData] = useState([
    {
      id: 1,
      questionId: 1,
      studentName: "Alice Johnson",
      studentEmail: "alice@example.com",
      submittedAt: "Dec 21, 2024",
      answer:
        "The useState hook is a React hook that allows functional components to have state. It returns an array with two elements: the current state value and a function to update it. Example: const [count, setCount] = useState(0); This creates a state variable 'count' with an initial value 0 and 'setCount' function to update it.",
      score: 8,
      maxMarks: 10,
      isGraded: true,
      feedback:
        "Good explanation with a clear example. Could have mentioned that useState causes re-renders when state changes.",
    },
    {
      id: 2,
      questionId: 1,
      studentName: "Bob Smith",
      studentEmail: "bob@example.com",
      submittedAt: "Dec 20, 2024",
      answer:
        "useState is used for state management in React functional components. It helps store and update data.",
      score: 0,
      maxMarks: 10,
      isGraded: false,
      feedback: "",
    },
    {
      id: 3,
      questionId: 2,
      studentName: "Alice Johnson",
      studentEmail: "alice@example.com",
      submittedAt: "Dec 19, 2024",
      answer:
        "When useEffect doesn't have proper dependencies, it can cause infinite re-renders, memory leaks, or stale closure issues. For example, if you're fetching data inside useEffect but don't include the dependency, it might run on every render. Solutions include: 1) Adding proper dependencies to the dependency array, 2) Using useCallback for function dependencies, 3) Using cleanup functions for subscriptions.",
      score: 13,
      maxMarks: 15,
      isGraded: true,
      feedback:
        "Excellent analysis! You covered all major issues and provided practical solutions.",
    },
    {
      id: 4,
      questionId: 2,
      studentName: "Carol Wilson",
      studentEmail: "carol@example.com",
      submittedAt: "Dec 18, 2024",
      answer:
        "Missing dependencies in useEffect can cause problems. You should add them to avoid issues.",
      score: 0,
      maxMarks: 15,
      isGraded: false,
      feedback: "",
    },
  ]);

  const handleCourseSelect = (course) => {
    setSelectedCourse(course);
  };

  const toggleModule = (moduleId) => {
    setExpandedModules((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const handleMaterialUpload = (e) => {
    e.preventDefault();

    // Create new material object
    const newMaterial = {
      id: Date.now(), // Simple ID generation
      title: materialForm.title,
      description: materialForm.description,
      type: materialForm.file
        ? materialForm.file.name.split(".").pop().toLowerCase()
        : "pdf",
      size: materialForm.file
        ? `${(materialForm.file.size / (1024 * 1024)).toFixed(1)} MB`
        : "0 MB",
      uploadDate: new Date().toLocaleDateString(),
      downloads: 0,
      addedBy: "trainer",
    };

    // Update the course content with the new material
    setCourseContent((prev) => ({
      ...prev,
      modules: prev.modules.map((module) =>
        module.id === parseInt(materialForm.module)
          ? {
              ...module,
              studyMaterials: [...(module.studyMaterials || []), newMaterial],
            }
          : module
      ),
      studyMaterials: prev.studyMaterials + 1,
    }));

    console.log("Material uploaded:", newMaterial);
    setShowUploadMaterial(false);
    setMaterialForm({ module: "", title: "", description: "", file: null });
  };

  const handleVideoUpload = (e) => {
    e.preventDefault();
    console.log("Uploading video:", videoForm);
    setShowUploadVideo(false);
    setVideoForm({
      module: "",
      title: "",
      description: "",
      file: null,
      youtubeUrl: "",
    });
  };

  const handleQuestionUpload = (e) => {
    e.preventDefault();
    if (!questionForm.module) {
      alert("Please select a module.");
      return;
    }

    const newQuestion = {
      id: Date.now(),
      title: questionForm.title,
      question: questionForm.question,
      marks: questionForm.marks,
      submissions: 0,
      averageScore: 0,
      uploadDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    setCourseContent((prev) => {
      const updatedModules = prev.modules.map((module) => {
        if (module.id === parseInt(questionForm.module)) {
          return {
            ...module,
            questions: [...module.questions, newQuestion],
            itemCount: module.itemCount + 1,
          };
        }
        return module;
      });

      return {
        ...prev,
        questions: prev.questions + 1,
        modules: updatedModules,
      };
    });

    setShowAddQuestion(false);
    setQuestionForm({ module: "", title: "", question: "", marks: 10 });
  };

  const handleViewSubmissions = (question) => {
    setSelectedQuestion(question);
    setShowViewSubmissions(true);
  };

  const handleGradeSubmission = (submission) => {
    const questionForSubmission = courseContent.modules
      .flatMap((m) => m.questions)
      .find((q) => q.id === submission.questionId);
    setSelectedQuestion(questionForSubmission);
    setSelectedSubmission(submission);
    setShowGradeSubmission(true);
  };

  const handleSaveGrades = () => {
    console.log("Saving grades for:", selectedSubmission);
    setShowGradeSubmission(false);
    setSelectedSubmission(null);
  };

  const handleDeleteMaterial = (moduleId, materialId) => {
    setCourseContent((prev) => ({
      ...prev,
      modules: prev.modules.map((module) =>
        module.id === moduleId
          ? {
              ...module,
              studyMaterials: module.studyMaterials.filter(
                (material) => material.id !== materialId
              ),
            }
          : module
      ),
    }));
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setQuestionForm({
      module: question.moduleId || "",
      title: question.title,
      question: question.question,
      marks: question.marks,
    });
    setShowEditQuestionModal(true);
  };

  const handleUpdateQuestion = (e) => {
    e.preventDefault();

    const updatedQuestion = {
      ...editingQuestion,
      title: questionForm.title,
      question: questionForm.question,
      marks: parseInt(questionForm.marks),
    };

    setCourseContent((prev) => ({
      ...prev,
      modules: prev.modules.map((module) =>
        module.questions
          ? {
              ...module,
              questions: module.questions.map((q) =>
                q.id === editingQuestion.id ? updatedQuestion : q
              ),
            }
          : module
      ),
    }));

    setShowEditQuestionModal(false);
    setEditingQuestion(null);
    setQuestionForm({
      module: "",
      title: "",
      question: "",
      marks: 10,
    });
  };

  const getFileIcon = (type) => {
    switch (type) {
      case "pdf":
        return "📄";
      case "pptx":
        return "📊";
      case "docx":
        return "📝";
      default:
        return "📄";
    }
  };

  if (!selectedCourse) {
    return (
      <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="text-center py-12">
            <FiFolder className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">
              Select a Course
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              Choose a course to manage its content and materials
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {courses.map((course) => (
                <div
                  key={course.id}
                  onClick={() => handleCourseSelect(course)}
                  className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 cursor-pointer hover:shadow-md hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200"
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <FiFolder
                        className="text-blue-600 dark:text-blue-400"
                        size={24}
                      />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {course.name}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {course.modules} modules
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <button
                onClick={() => setSelectedCourse(null)}
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
              >
                ← Back to Courses
              </button>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Content Management
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Upload and organize study materials and videos for{" "}
              {selectedCourse.name}
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowUploadMaterial(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
            >
              <FiFileText size={16} />
              <span>Add Material</span>
            </button>
            <button
              onClick={() => setShowAddQuestion(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
            >
              <FiHelpCircle size={16} />
              <span>Add Question</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Modules
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {courseContent.totalModules}
                </p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <FiFolder
                  className="text-blue-600 dark:text-blue-400"
                  size={24}
                />
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Video Topics
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {courseContent.totalTopics}
                </p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <FiVideo
                  className="text-purple-600 dark:text-purple-400"
                  size={24}
                />
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Study Materials
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {courseContent.studyMaterials}
                </p>
              </div>
              <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <FiFileText
                  className="text-orange-600 dark:text-orange-400"
                  size={24}
                />
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Questions
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {courseContent.questions}
                </p>
              </div>
              <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <FiHelpCircle
                  className="text-orange-600 dark:text-orange-400"
                  size={24}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {courseContent.modules.map((module) => (
            <div
              key={module.id}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden"
            >
              <div className="flex items-center justify-between p-6">
                <div
                  className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex-1 -m-2 p-2 rounded"
                  onClick={() => toggleModule(module.id)}
                >
                  {expandedModules.includes(module.id) ? (
                    <FiChevronDown className="text-gray-400" size={20} />
                  ) : (
                    <FiChevronRight className="text-gray-400" size={20} />
                  )}
                  <FiFolder
                    className="text-blue-600 dark:text-blue-400"
                    size={20}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Module {module.id}: {module.title}
                    </h3>
                    {module.description && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {module.description}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {module.topicsCount} topics
                  </span>
                </div>
              </div>
              {expandedModules.includes(module.id) && (
                <div className="border-t border-gray-200 dark:border-gray-700">
                  {/* Use optional chaining ?.length */}
                  {module.studyMaterials?.length > 0 && (
                    <div className="p-6">
                      <div className="flex items-center space-x-2 mb-4">
                        <FiFileText
                          className="text-gray-600 dark:text-gray-400"
                          size={16}
                        />
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          Study Materials ({module.studyMaterials.length})
                        </h4>
                      </div>
                      <div className="space-y-3">
                        {module.studyMaterials.map((material) => (
                          <div
                            key={material.id}
                            className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                          >
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl">
                                {getFileIcon(material.type)}
                              </span>
                              <div>
                                <h5 className="font-medium text-gray-900 dark:text-white">
                                  {material.title}
                                </h5>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  {material.size} • Uploaded{" "}
                                  {material.uploadDate} • {material.downloads}{" "}
                                  downloads
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              {material.addedBy === "trainer" && (
                                <button
                                  onClick={() =>
                                    handleDeleteMaterial(module.id, material.id)
                                  }
                                  className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                  title="Delete"
                                >
                                  <FiTrash2
                                    className="text-red-600 dark:text-red-400"
                                    size={16}
                                  />
                                </button>
                              )}
                              {material.addedBy === "admin" && (
                                <span className="text-xs text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded">
                                  Admin
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {/* Topics Section - Individual video lectures */}
                  {module.topics?.length > 0 && (
                    <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-2 mb-4">
                        <FiVideo
                          className="text-gray-600 dark:text-gray-400"
                          size={16}
                        />
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          Video Topics ({module.topics.length})
                        </h4>
                      </div>
                      <div className="space-y-3">
                        {module.topics.map((topic) => (
                          <div
                            key={topic.id}
                            className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3 flex-1">
                                <div
                                  className={`p-2 rounded-lg ${
                                    topic.hasVideo
                                      ? "bg-green-100 dark:bg-green-900/30"
                                      : "bg-yellow-100 dark:bg-yellow-900/30"
                                  }`}
                                >
                                  {topic.hasVideo ? (
                                    <FiPlay
                                      className="text-green-600 dark:text-green-400"
                                      size={16}
                                    />
                                  ) : (
                                    <FiVideo
                                      className="text-yellow-600 dark:text-yellow-400"
                                      size={16}
                                    />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <h5 className="font-medium text-gray-900 dark:text-white">
                                    {topic.title}
                                  </h5>
                                  <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {topic.description}
                                  </p>
                                  {topic.hasVideo && topic.videoData && (
                                    <div className="flex items-center space-x-3 mt-2">
                                      <div
                                        className={`inline-flex items-center px-2 py-1 rounded text-xs ${
                                          topic.videoData.addedBy === "trainer"
                                            ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                                            : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                                        }`}
                                      >
                                        🎥 Video attached
                                      </div>
                                      <span className="text-xs text-gray-500 dark:text-gray-400">
                                        {topic.videoData.duration} •{" "}
                                        {topic.videoData.views} views
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                {topic.canEdit && (
                                  <button
                                    onClick={() => {
                                      setEditingTopic(topic);
                                      setShowEditTopicModal(true);
                                    }}
                                    className="flex items-center space-x-1 px-3 py-1 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                                  >
                                    <FiEdit3 size={14} />
                                    <span className="text-sm">
                                      {topic.hasVideo ? "Edit" : "Add Video"}
                                    </span>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {/* Use optional chaining ?.length */}
                  {module.questions?.length > 0 && (
                    <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-2 mb-4">
                        <FiHelpCircle
                          className="text-gray-600 dark:text-gray-400"
                          size={16}
                        />
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          Questions ({module.questions.length})
                        </h4>
                      </div>
                      <div className="space-y-3">
                        {module.questions.map((question) => (
                          <div
                            key={question.id}
                            className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-3">
                                  <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                                    <FiHelpCircle
                                      className="text-orange-600 dark:text-orange-400"
                                      size={20}
                                    />
                                  </div>
                                  <div>
                                    <h5 className="font-medium text-gray-900 dark:text-white">
                                      {question.title}
                                    </h5>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                      {question.marks} marks •{" "}
                                      {question.submissions} submissions • Avg:{" "}
                                      {question.averageScore}/{question.marks}
                                    </p>
                                  </div>
                                </div>
                                <div className="ml-11">
                                  <p className="text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 p-3 rounded border">
                                    <strong>Question:</strong>{" "}
                                    {question.question}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2 ml-4">
                                <button
                                  onClick={() =>
                                    handleViewSubmissions(question)
                                  }
                                  className="flex items-center space-x-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors"
                                >
                                  <FiUsers size={14} />
                                  <span>View Answers</span>
                                </button>
                                <button
                                  onClick={() => handleEditQuestion(question)}
                                  className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                                  title="Edit Question"
                                >
                                  <FiEdit3
                                    className="text-gray-600 dark:text-gray-400"
                                    size={16}
                                  />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* --- ALL MODALS REMAIN THE SAME --- */}

      {showUploadMaterial && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 max-w-md w-full">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Upload Study Material
              </h3>
              <button
                onClick={() => setShowUploadMaterial(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <FiX size={20} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            <form onSubmit={handleMaterialUpload} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Module
                </label>
                <select
                  value={materialForm.module}
                  onChange={(e) =>
                    setMaterialForm({ ...materialForm, module: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Choose a module</option>
                  {courseContent.modules.map((module) => (
                    <option key={module.id} value={module.id}>
                      Module {module.id}: {module.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={materialForm.title}
                  onChange={(e) =>
                    setMaterialForm({ ...materialForm, title: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter material title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Document
                </label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                  <FiUpload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 dark:text-gray-400 mb-1">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    PDF, DOC, DOCX, PPT, PPTX up to 100MB
                  </p>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.ppt,.pptx"
                    onChange={(e) =>
                      setMaterialForm({
                        ...materialForm,
                        file: e.target.files[0],
                      })
                    }
                    className="hidden"
                    id="material-upload"
                  />
                  <label
                    htmlFor="material-upload"
                    className="mt-4 inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer transition-colors"
                  >
                    Choose File
                  </label>
                </div>
                {materialForm.file && (
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Selected: {materialForm.file.name}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description (Optional)
                </label>
                <textarea
                  value={materialForm.description}
                  onChange={(e) =>
                    setMaterialForm({
                      ...materialForm,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="3"
                  placeholder="Add a description for this content..."
                ></textarea>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowUploadMaterial(false)}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                >
                  Upload Material
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showUploadVideo && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 max-w-md w-full">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Upload Video
              </h3>
              <button
                onClick={() => setShowUploadVideo(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <FiX size={20} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            <form onSubmit={handleVideoUpload} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Module
                </label>
                <select
                  value={videoForm.module}
                  onChange={(e) =>
                    setVideoForm({ ...videoForm, module: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Choose a module</option>
                  {courseContent.modules.map((module) => (
                    <option key={module.id} value={module.id}>
                      Module {module.id}: {module.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Video Source
                </label>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setVideoUploadType("device")}
                    className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border-2 transition-colors ${
                      videoUploadType === "device"
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                        : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    <FiUpload size={20} />
                    <span>Upload from Device</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setVideoUploadType("youtube")}
                    className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border-2 transition-colors ${
                      videoUploadType === "youtube"
                        ? "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300"
                        : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    <FiYoutube size={20} />
                    <span>YouTube URL</span>
                  </button>
                </div>
              </div>
              {videoUploadType === "device" ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Video File
                  </label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                    <FiUpload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-600 dark:text-gray-400 mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      MP4, AVI, MOV up to 100MB
                    </p>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) =>
                        setVideoForm({ ...videoForm, file: e.target.files[0] })
                      }
                      className="hidden"
                      id="video-upload"
                    />
                    <label
                      htmlFor="video-upload"
                      className="mt-4 inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer transition-colors"
                    >
                      Choose Video
                    </label>
                  </div>
                  {videoForm.file && (
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      Selected: {videoForm.file.name}
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    YouTube URL
                  </label>
                  <input
                    type="url"
                    value={videoForm.youtubeUrl}
                    onChange={(e) =>
                      setVideoForm({ ...videoForm, youtubeUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://www.youtube.com/watch?v=..."
                    required={videoUploadType === "youtube"}
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description (Optional)
                </label>
                <textarea
                  value={videoForm.description}
                  onChange={(e) =>
                    setVideoForm({ ...videoForm, description: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="3"
                  placeholder="Add a description for this content..."
                ></textarea>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowUploadVideo(false)}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                >
                  Upload Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddQuestion && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Add Question
              </h3>
              <button
                onClick={() => setShowAddQuestion(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <FiX size={20} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            <form onSubmit={handleQuestionUpload} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Module
                  </label>
                  <select
                    value={questionForm.module}
                    onChange={(e) =>
                      setQuestionForm({
                        ...questionForm,
                        module: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Choose a module</option>
                    {courseContent.modules.map((module) => (
                      <option key={module.id} value={module.id}>
                        Module {module.id}: {module.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Question Title
                  </label>
                  <input
                    type="text"
                    value={questionForm.title}
                    onChange={(e) =>
                      setQuestionForm({
                        ...questionForm,
                        title: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., useState Hook Understanding"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Question
                </label>
                <textarea
                  value={questionForm.question}
                  onChange={(e) =>
                    setQuestionForm({
                      ...questionForm,
                      question: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="4"
                  placeholder="Write your question here. Students will provide text answers to this question."
                  required
                />
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Students will submit their answers in a text format that you
                  can review and grade.
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Total Marks
                </label>
                <input
                  type="number"
                  value={questionForm.marks}
                  onChange={(e) =>
                    setQuestionForm({
                      ...questionForm,
                      marks: parseInt(e.target.value) || 0,
                    })
                  }
                  className="w-32 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1"
                  max="100"
                  required
                />
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                  marks
                </span>
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => setShowAddQuestion(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors"
                >
                  Add Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showViewSubmissions && selectedQuestion && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Submissions for "{selectedQuestion.title}"
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {selectedQuestion.submissions} students submitted •{" "}
                    {selectedQuestion.marks} marks
                  </p>
                  <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded border">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong>Question:</strong> {selectedQuestion.question}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowViewSubmissions(false);
                    setSelectedQuestion(null);
                  }}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  <FiX size={20} />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <FiUsers className="text-blue-600 dark:text-blue-400" />
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      Total Submissions
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-blue-700 dark:text-blue-300 mt-1">
                    {
                      submissionData.filter(
                        (s) => s.questionId === selectedQuestion.id
                      ).length
                    }
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <FiTrendingUp className="text-green-600 dark:text-green-400" />
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">
                      Average Score
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300 mt-1">
                    {selectedQuestion.averageScore}/{selectedQuestion.marks}
                  </p>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <FiClock className="text-yellow-600 dark:text-yellow-400" />
                    <span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
                      Pending
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300 mt-1">
                    {
                      submissionData.filter(
                        (s) =>
                          s.questionId === selectedQuestion.id && !s.isGraded
                      ).length
                    }
                  </p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <FiCheckCircle className="text-purple-600 dark:text-purple-400" />
                    <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                      Graded
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-purple-700 dark:text-purple-300 mt-1">
                    {
                      submissionData.filter(
                        (s) =>
                          s.questionId === selectedQuestion.id && s.isGraded
                      ).length
                    }
                  </p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border border-gray-200 dark:border-gray-700 rounded-lg">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">
                        Student
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">
                        Submitted
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">
                        Answer Preview
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">
                        Score
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {submissionData
                      .filter(
                        (submission) =>
                          submission.questionId === selectedQuestion.id
                      )
                      .map((submission) => (
                        <tr
                          key={submission.id}
                          className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                                  {submission.studentName.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {submission.studentName}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  {submission.studentEmail}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                            {submission.submittedAt}
                          </td>
                          <td className="px-4 py-3">
                            <div className="max-w-xs">
                              <p className="text-sm text-gray-700 dark:text-gray-300 truncate">
                                {submission.answer.substring(0, 100)}
                                {submission.answer.length > 100 ? "..." : ""}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            {submission.isGraded ? (
                              <div className="flex items-center space-x-2">
                                <span className="font-medium text-gray-900 dark:text-white">
                                  {submission.score}/{submission.maxMarks}
                                </span>
                                <span
                                  className={`text-xs px-2 py-1 rounded-full ${
                                    submission.score >=
                                    submission.maxMarks * 0.8
                                      ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                                      : submission.score >=
                                        submission.maxMarks * 0.6
                                      ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                                      : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                                  }`}
                                >
                                  {Math.round(
                                    (submission.score / submission.maxMarks) *
                                      100
                                  )}
                                  %
                                </span>
                              </div>
                            ) : (
                              <span className="text-gray-400 dark:text-gray-500">
                                Not graded
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                submission.isGraded
                                  ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300"
                                  : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300"
                              }`}
                            >
                              {submission.isGraded ? "Graded" : "Pending"}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => handleGradeSubmission(submission)}
                              className="flex items-center space-x-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors"
                            >
                              <FiEdit3 size={14} />
                              <span>
                                {submission.isGraded ? "Review" : "Grade"}
                              </span>
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {showGradeSubmission && selectedSubmission && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Grade Submission - {selectedSubmission.studentName}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {selectedQuestion?.title} • Submitted{" "}
                    {selectedSubmission.submittedAt}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowGradeSubmission(false);
                    setSelectedSubmission(null);
                  }}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  <FiX size={20} />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    Question ({selectedSubmission.maxMarks} marks)
                  </h4>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      min="0"
                      max={selectedSubmission.maxMarks}
                      value={selectedSubmission.score || 0}
                      onChange={(e) => {
                        const newScore = Math.min(
                          selectedSubmission.maxMarks,
                          Math.max(0, parseInt(e.target.value) || 0)
                        );
                        setSelectedSubmission({
                          ...selectedSubmission,
                          score: newScore,
                        });
                      }}
                      className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm text-center bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                    <span className="text-sm text-gray-500">
                      / {selectedSubmission.maxMarks}
                    </span>
                  </div>
                </div>
                <div className="mb-3">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Question:
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 p-3 rounded">
                    {selectedQuestion?.question}
                  </p>
                </div>
                <div className="mb-3">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Student Answer:
                  </p>
                  <p className="text-sm text-gray-900 dark:text-white bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                    {selectedSubmission.answer}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Feedback (optional):
                  </label>
                  <textarea
                    value={selectedSubmission.feedback || ""}
                    onChange={(e) =>
                      setSelectedSubmission({
                        ...selectedSubmission,
                        feedback: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    rows="3"
                    placeholder="Provide feedback for this answer..."
                  ></textarea>
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="text-lg font-bold text-gray-800 dark:text-white">
                  Total Score: {selectedSubmission.score || 0} /{" "}
                  {selectedSubmission.maxMarks}
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setShowGradeSubmission(false);
                      setSelectedSubmission(null);
                    }}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveGrades}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    Save Grades
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Topic Modal */}
      {showEditTopicModal && editingTopic && (
        <div className="fixed inset-0 backdrop-blur-sm  bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {editingTopic.hasVideo
                      ? "Edit Video Topic"
                      : "Add Video to Topic"}
                    : {editingTopic.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {editingTopic.description}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowEditTopicModal(false);
                    setEditingTopic(null);
                  }}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  <FiX size={20} />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Video Section */}
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-4">
                  <FiVideo className="text-blue-600" size={20} />
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Video Lecture
                  </h4>
                </div>

                {editingTopic.hasVideo ? (
                  // Edit existing video
                  <div className="space-y-4">
                    <div
                      className={`rounded-lg p-4 ${
                        editingTopic.videoData?.addedBy === "admin"
                          ? "bg-green-50 dark:bg-green-900/20"
                          : "bg-blue-50 dark:bg-blue-900/20"
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-2">
                        <FiPlay
                          className={`${
                            editingTopic.videoData?.addedBy === "admin"
                              ? "text-green-600"
                              : "text-blue-600"
                          }`}
                          size={16}
                        />
                        <span
                          className={`font-medium ${
                            editingTopic.videoData?.addedBy === "admin"
                              ? "text-green-900 dark:text-green-100"
                              : "text-blue-900 dark:text-blue-100"
                          }`}
                        >
                          Current Video:{" "}
                          {editingTopic.videoData?.title || editingTopic.title}
                        </span>
                      </div>
                      <p
                        className={`text-sm ${
                          editingTopic.videoData?.addedBy === "admin"
                            ? "text-green-700 dark:text-green-300"
                            : "text-blue-700 dark:text-blue-300"
                        }`}
                      >
                        Duration: {editingTopic.videoData?.duration} • Views:{" "}
                        {editingTopic.videoData?.views} • Added by:{" "}
                        {editingTopic.videoData?.addedBy}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Video Title
                      </label>
                      <input
                        type="text"
                        defaultValue={
                          editingTopic.videoData?.title || editingTopic.title
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="Enter video title"
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Video Source
                      </label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="videoType"
                            value="youtube"
                            checked={videoUploadType === "youtube"}
                            onChange={(e) => setVideoUploadType(e.target.value)}
                            className="mr-2"
                          />
                          YouTube URL
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="videoType"
                            value="device"
                            checked={videoUploadType === "device"}
                            onChange={(e) => setVideoUploadType(e.target.value)}
                            className="mr-2"
                          />
                          Upload from Device
                        </label>
                      </div>
                    </div>

                    {videoUploadType === "youtube" ? (
                      <div className="space-y-3">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          YouTube URL
                        </label>
                        <div className="relative">
                          <FiYoutube
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-500"
                            size={16}
                          />
                          <input
                            type="url"
                            defaultValue={editingTopic.videoData?.videoUrl}
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            placeholder="https://youtube.com/watch?v=..."
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Upload New Video File
                        </label>
                        <input
                          type="file"
                          accept="video/*"
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  // Add new video
                  <div className="space-y-4">
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <FiPlus className="text-yellow-600" size={16} />
                        <span className="font-medium text-yellow-900 dark:text-yellow-100">
                          No video available for this topic
                        </span>
                      </div>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        Add a video lecture to help students learn this topic
                      </p>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Video Title
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="Enter video title"
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Video Source
                      </label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="videoType"
                            value="youtube"
                            checked={videoUploadType === "youtube"}
                            onChange={(e) => setVideoUploadType(e.target.value)}
                            className="mr-2"
                          />
                          YouTube URL
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="videoType"
                            value="device"
                            checked={videoUploadType === "device"}
                            onChange={(e) => setVideoUploadType(e.target.value)}
                            className="mr-2"
                          />
                          Upload from Device
                        </label>
                      </div>
                    </div>

                    {videoUploadType === "youtube" ? (
                      <div className="space-y-3">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          YouTube URL
                        </label>
                        <div className="relative">
                          <FiYoutube
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-500"
                            size={16}
                          />
                          <input
                            type="url"
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            placeholder="https://youtube.com/watch?v=..."
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Upload Video File
                        </label>
                        <input
                          type="file"
                          accept="video/*"
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => {
                    setShowEditTopicModal(false);
                    setEditingTopic(null);
                  }}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Handle save logic here
                    console.log(
                      "Saving video changes for topic:",
                      editingTopic.title
                    );
                    setShowEditTopicModal(false);
                    setEditingTopic(null);
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                  {editingTopic.hasVideo ? "Update Video" : "Add Video"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Question Modal */}
      {showEditQuestionModal && editingQuestion && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Edit Question
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Update the question details
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowEditQuestionModal(false);
                    setEditingQuestion(null);
                  }}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <FiX className="text-gray-500 dark:text-gray-400" size={20} />
                </button>
              </div>

              <form onSubmit={handleUpdateQuestion} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Question Title
                  </label>
                  <input
                    type="text"
                    value={questionForm.title}
                    onChange={(e) =>
                      setQuestionForm({
                        ...questionForm,
                        title: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter question title"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Question
                  </label>
                  <textarea
                    value={questionForm.question}
                    onChange={(e) =>
                      setQuestionForm({
                        ...questionForm,
                        question: e.target.value,
                      })
                    }
                    rows={4}
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter the question"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Marks
                  </label>
                  <input
                    type="number"
                    value={questionForm.marks}
                    onChange={(e) =>
                      setQuestionForm({
                        ...questionForm,
                        marks: e.target.value,
                      })
                    }
                    min="1"
                    max="100"
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditQuestionModal(false);
                      setEditingQuestion(null);
                    }}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    Update Question
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainerContentPage;
