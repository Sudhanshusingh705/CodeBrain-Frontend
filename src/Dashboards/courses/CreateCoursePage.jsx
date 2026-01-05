import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  FiHome,
  FiSave,
  FiArrowRight,
  FiArrowLeft,
  FiMoon,
  FiSun,
  FiBold,
  FiItalic,
  FiUnderline,
  FiList,
  FiLink2,
  FiAlignLeft,
  FiAlignCenter,
  FiAlignRight,
  FiUpload,
  FiImage,
  FiVideo,
  FiYoutube,
  FiPlay,
  FiX,
  FiCheck,
  FiPlus,
  FiChevronDown,
  FiChevronUp,
  FiEdit3,
  FiTrash2,
  FiRadio,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import { useTheme } from "../contexts/ThemeContext";

/**
 * CreateCoursePage Component
 *
 * A comprehensive multi-step form for creating new courses with the following sections:
 * 1. Course Details - Basic course information
 * 2. Course Media - Images, videos, and media content
 * 3. Curriculum - Course structure and lessons
 * 4. Additional Information - Extra settings and details
 *
 * Features:
 * - Multi-step wizard with progress tracking
 * - Form validation and data persistence
 * - Dark mode support
 * - Responsive design
 * - Rich text editor for descriptions
 */

const CreateCoursePage = ({ onNavigateHome }) => {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(1);

  // Check if we're in edit mode
  const editingCourse = location.state?.editingCourse;
  const isCourseEditMode = Boolean(editingCourse);

  // Mock trainer data
  const availableTrainers = [
    { id: 101, name: "John Doe" },
    { id: 102, name: "Jane Smith" },
    { id: 103, name: "Mike Johnson" },
    { id: 104, name: "Sarah Wilson" },
    { id: 105, name: "David Brown" },
    { id: 106, name: "Emily Davis" },
  ];

  // Function to get initial course data (either empty for new course or from editing data)
  const getInitialCourseData = () => {
    if (editingCourse) {
      // Pre-populate with editing course data
      return {
        title: editingCourse.title || "",
        category: editingCourse.category || "",
        type: editingCourse.type || "recorded",
        trainerIds: editingCourse.trainerIds || [],
        level: editingCourse.level || "",
        language: editingCourse.language || "",
        courseTime: editingCourse.courseTime || "",
        totalLectures: editingCourse.totalLectures || "",
        price: editingCourse.price || "",
        discountPrice: editingCourse.discountPrice || "",
        description: editingCourse.description || "",
        media: editingCourse.media || {
          thumbnail: null,
          thumbnailPreview: null,
          videoType: "youtube",
          youtubeUrl: "",
          uploadedVideo: null,
          videoPreview: null,
        },
        curriculum: editingCourse.curriculum || {
          lectures: [],
        },
        additionalInfo: editingCourse.additionalInfo || {
          faqs: [],
          tags: [],
        },
      };
    } else {
      // Default empty course data for new course
      return {
        title: "",
        category: "",
        type: "recorded",
        trainerIds: [],
        level: "",
        language: "",
        courseTime: "",
        totalLectures: "",
        price: "",
        discountPrice: "",
        description: "",
        media: {
          thumbnail: null,
          thumbnailPreview: null,
          videoType: "youtube",
          youtubeUrl: "",
          uploadedVideo: null,
          videoPreview: null,
        },
        curriculum: {
          lectures: [
            {
              id: 1,
              name: "Introduction of Digital Marketing",
              topics: [
                {
                  id: 1,
                  name: "Introduction",
                  videoUrl: "https://www.youtube.com/watch?v=example1",
                  description:
                    "Basic introduction to digital marketing concepts",
                },
                {
                  id: 2,
                  name: "What is Digital Marketing",
                  videoUrl: "https://www.youtube.com/watch?v=example2",
                  description:
                    "Understanding the fundamentals of digital marketing",
                },
              ],
            },
          ],
        },
        additionalInfo: {
          faqs: [],
          tags: [],
        },
      };
    }
  };

  const [courseData, setCourseData] = useState(getInitialCourseData);

  // Additional Info states
  const [showFaqModal, setShowFaqModal] = useState(false);
  const [faqFormData, setFaqFormData] = useState({ question: "", answer: "" });
  const [isEditingFaq, setIsEditingFaq] = useState(false);
  const [editingFaqIndex, setEditingFaqIndex] = useState(null);
  const [tagInput, setTagInput] = useState("");

  // Custom Rich Text Editor state
  const editorRef = useRef(null);
  const [editorContent, setEditorContent] = useState("");
  const [isFormattingActive, setIsFormattingActive] = useState({
    bold: false,
    italic: false,
    underline: false,
  });

  // Media upload states
  const thumbnailInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const [videoError, setVideoError] = useState("");
  const [youtubePreview, setYoutubePreview] = useState(null);

  // Curriculum states
  const [expandedLectures, setExpandedLectures] = useState(new Set([0]));
  const [showLectureModal, setShowLectureModal] = useState(false);
  const [showTopicModal, setShowTopicModal] = useState(false);
  const [currentLectureIndex, setCurrentLectureIndex] = useState(null);
  const [lectureFormData, setLectureFormData] = useState({ name: "" });
  const [topicFormData, setTopicFormData] = useState({
    name: "",
    videoUrl: "",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingTopic, setEditingTopic] = useState(null); // {lectureIndex, topicIndex}
  const [isEditMode, setIsEditMode] = useState(false);

  const steps = [
    {
      id: 1,
      title: "Course Details",
      description: "Basic information about your course",
    },
    {
      id: 2,
      title: "Course Media",
      description: "Images, videos, and other media",
    },
    { id: 3, title: "Curriculum", description: "Course structure and lessons" },
    {
      id: 4,
      title: "Additional Information",
      description: "Extra details and settings",
    },
  ];

  const categoryOptions = [
    "Web Development",
    "Mobile Development",
    "Data Science",
    "Machine Learning",
    "Design",
    "Marketing",
    "Business",
    "Photography",
    "Music",
    "Language Learning",
  ];

  const levelOptions = ["Beginner", "Intermediate", "Advanced", "Expert"];

  const languageOptions = [
    "English",
    "Spanish",
    "French",
    "German",
    "Chinese",
    "Japanese",
    "Korean",
    "Portuguese",
    "Italian",
    "Russian",
  ];

  const handleInputChange = (field, value) => {
    setCourseData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCourseTypeChange = (type) => {
    setCourseData((prev) => ({
      ...prev,
      type: type,
      trainerIds: type === "recorded" ? [] : prev.trainerIds, // Clear trainers if switching to recorded
    }));
  };

  const handleTrainerSelection = (trainerId) => {
    setCourseData((prev) => {
      const isSelected = prev.trainerIds.includes(trainerId);
      const updatedTrainerIds = isSelected
        ? prev.trainerIds.filter((id) => id !== trainerId)
        : [...prev.trainerIds, trainerId];

      return {
        ...prev,
        trainerIds: updatedTrainerIds,
      };
    });
  };

  const getSelectedTrainers = () => {
    return availableTrainers.filter((trainer) =>
      courseData.trainerIds.includes(trainer.id)
    );
  };

  const handleNext = () => {
    // Validation for course details step
    if (currentStep === 1) {
      const requiredFields = [
        "title",
        "category",
        "level",
        "language",
        "courseTime",
        "totalLectures",
        "price",
      ];
      const missingFields = requiredFields.filter(
        (field) => !courseData[field]
      );

      if (missingFields.length > 0) {
        alert(
          `Please fill in all required fields: ${missingFields.join(", ")}`
        );
        return;
      }

      if (courseData.type === "live" && courseData.trainerIds.length === 0) {
        alert("Please assign at least one trainer for live courses.");
        return;
      }

      if (!courseData.description || courseData.description.trim() === "") {
        alert("Please provide a course description.");
        return;
      }
    }

    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Final validation before submission
    const requiredFields = [
      "title",
      "category",
      "level",
      "language",
      "courseTime",
      "totalLectures",
      "price",
    ];
    const missingFields = requiredFields.filter((field) => !courseData[field]);

    if (missingFields.length > 0) {
      alert(`Please complete all required fields: ${missingFields.join(", ")}`);
      return;
    }

    if (courseData.type === "live" && courseData.trainerIds.length === 0) {
      alert("Please assign at least one trainer for live courses.");
      return;
    }

    if (!courseData.description || courseData.description.trim() === "") {
      alert("Please provide a course description.");
      return;
    }

    // Prepare the course data in the specified JSON format
    const submissionData = {
      title: courseData.title,
      category: courseData.category,
      type: courseData.type, // "live" or "recorded"
      ...(courseData.type === "live" && { trainerIds: courseData.trainerIds }), // Only include trainerIds for live courses
      level: courseData.level,
      language: courseData.language,
      courseTime: courseData.courseTime,
      totalLectures: courseData.totalLectures,
      price: parseFloat(courseData.price) || 0,
      discountPrice: courseData.discountPrice
        ? parseFloat(courseData.discountPrice)
        : undefined,
      description: courseData.description,
      media: {
        thumbnail: courseData.media.thumbnail,
        thumbnailPreview: courseData.media.thumbnailPreview,
        videoType: courseData.media.videoType,
        youtubeUrl: courseData.media.youtubeUrl || undefined,
        uploadedVideo: courseData.media.uploadedVideo || undefined,
        videoPreview: courseData.media.videoPreview || undefined,
      },
      curriculum: courseData.curriculum,
      additionalInfo: courseData.additionalInfo,
    };

    // Clean up undefined values
    Object.keys(submissionData).forEach((key) => {
      if (submissionData[key] === undefined) {
        delete submissionData[key];
      }
    });

    // Here you would typically submit the course data to your backend
    console.log(
      isCourseEditMode ? "Updating course data:" : "Submitting course data:",
      submissionData
    );

    // Show success message with course details
    const selectedTrainers =
      courseData.type === "live" ? getSelectedTrainers() : [];
    let successMessage = isCourseEditMode
      ? `Course "${courseData.title}" updated successfully!`
      : `Course "${courseData.title}" created successfully!`;

    if (courseData.type === "live" && selectedTrainers.length > 0) {
      successMessage += `\n\nCourse Type: Live Course`;
      successMessage += `\nAssigned Trainers: ${selectedTrainers
        .map((t) => t.name)
        .join(", ")}`;
      successMessage += `\nThis course will be visible to the assigned trainers.`;
    } else {
      successMessage += `\n\nCourse Type: Recorded Course`;
      successMessage += `\nCourse will be managed by admin only.`;
    }

    alert(successMessage);

    // Optionally navigate back to dashboard or courses list
    // onNavigateHome();
  };

  const handleSave = () => {
    console.log("Saving course data:", courseData);
    // Add save functionality here
  };

  // Custom Rich Text Editor Functions
  const executeCommand = (command, value = null) => {
    // Store current selection
    const selection = window.getSelection();
    const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

    document.execCommand(command, false, value);

    // Restore focus to editor
    if (editorRef.current) {
      editorRef.current.focus();

      // If we had a selection, try to restore it
      if (range && selection) {
        try {
          selection.removeAllRanges();
          selection.addRange(range);
        } catch (e) {
          // Fallback: place cursor at end
          const newRange = document.createRange();
          newRange.selectNodeContents(editorRef.current);
          newRange.collapse(false);
          selection.removeAllRanges();
          selection.addRange(newRange);
        }
      }
    }

    updateFormattingState();
  };

  const updateFormattingState = () => {
    setIsFormattingActive({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
    });
  };

  const handleEditorInput = () => {
    if (editorRef.current) {
      const content = editorRef.current.innerHTML;
      setEditorContent(content);
      handleInputChange("description", content);
      updateFormattingState();
    }
  };

  const handleEditorKeyUp = () => {
    updateFormattingState();
  };

  // Initialize editor content when component mounts or description changes from outside
  React.useEffect(() => {
    if (
      editorRef.current &&
      courseData.description !== editorRef.current.innerHTML
    ) {
      // Only update if the content is different and editor is not focused
      if (document.activeElement !== editorRef.current) {
        editorRef.current.innerHTML = courseData.description;
      }
    }
  }, [courseData.description]);

  const insertLink = () => {
    const url = prompt("Enter the URL:");
    if (url) {
      executeCommand("createLink", url);
    }
  };

  const formatText = (command) => {
    executeCommand(command);
  };

  const insertList = () => {
    executeCommand("insertUnorderedList");
  };

  const setAlignment = (align) => {
    executeCommand(`justify${align}`);
  };

  const insertHeading = (level) => {
    executeCommand("formatBlock", `h${level}`);
  };

  // Media Upload Helper Functions
  const handleThumbnailUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
      if (!validTypes.includes(file.type)) {
        alert("Please select a valid image file (JPEG, PNG, or GIF)");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setCourseData((prev) => ({
          ...prev,
          media: {
            ...prev.media,
            thumbnail: file,
            thumbnailPreview: e.target.result,
          },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ["video/mp4", "video/avi", "video/mov", "video/wmv"];
      if (!validTypes.includes(file.type)) {
        alert("Please select a valid video file (MP4, AVI, MOV, or WMV)");
        return;
      }

      // Validate file size (max 500MB)
      if (file.size > 500 * 1024 * 1024) {
        alert("Video size should be less than 500MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setCourseData((prev) => ({
          ...prev,
          media: {
            ...prev.media,
            uploadedVideo: file,
            videoPreview: e.target.result,
          },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const getYouTubeVideoId = (url) => {
    const regex =
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const handleYouTubeUrlChange = (url) => {
    setVideoError("");
    setCourseData((prev) => ({
      ...prev,
      media: {
        ...prev.media,
        youtubeUrl: url,
      },
    }));

    if (url.trim()) {
      const videoId = getYouTubeVideoId(url);
      if (videoId) {
        setYoutubePreview({
          videoId,
          thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
          embedUrl: `https://www.youtube.com/embed/${videoId}`,
        });
      } else {
        setVideoError("Please enter a valid YouTube URL");
        setYoutubePreview(null);
      }
    } else {
      setYoutubePreview(null);
    }
  };

  const removeThumbnail = () => {
    setCourseData((prev) => ({
      ...prev,
      media: {
        ...prev.media,
        thumbnail: null,
        thumbnailPreview: null,
      },
    }));
    if (thumbnailInputRef.current) {
      thumbnailInputRef.current.value = "";
    }
  };

  const removeVideo = () => {
    setCourseData((prev) => ({
      ...prev,
      media: {
        ...prev.media,
        uploadedVideo: null,
        videoPreview: null,
        youtubeUrl: "",
      },
    }));
    setYoutubePreview(null);
    setVideoError("");
    if (videoInputRef.current) {
      videoInputRef.current.value = "";
    }
  };

  const handleVideoTypeChange = (type) => {
    setCourseData((prev) => ({
      ...prev,
      media: {
        ...prev.media,
        videoType: type,
        youtubeUrl: type === "youtube" ? prev.media.youtubeUrl : "",
        uploadedVideo: type === "upload" ? prev.media.uploadedVideo : null,
        videoPreview: type === "upload" ? prev.media.videoPreview : null,
      },
    }));
    setYoutubePreview(type === "youtube" ? youtubePreview : null);
    setVideoError("");
  };

  // Curriculum Helper Functions
  const toggleLectureExpanded = (lectureIndex) => {
    const newExpanded = new Set(expandedLectures);
    if (newExpanded.has(lectureIndex)) {
      newExpanded.delete(lectureIndex);
    } else {
      newExpanded.add(lectureIndex);
    }
    setExpandedLectures(newExpanded);
  };

  const addLecture = () => {
    if (lectureFormData.name.trim() && !isSubmitting) {
      setIsSubmitting(true);

      const newLecture = {
        id: Date.now() + Math.random(),
        name: lectureFormData.name,
        topics: [],
        isExpanded: true,
      };

      setCourseData((prev) => ({
        ...prev,
        curriculum: {
          ...prev.curriculum,
          lectures: [...prev.curriculum.lectures, newLecture],
        },
      }));

      // Expand the new lecture
      setExpandedLectures(
        (prev) => new Set([...prev, courseData.curriculum.lectures.length])
      );

      // Reset form and close modal
      setLectureFormData({ name: "" });
      setShowLectureModal(false);
      setIsSubmitting(false);
    }
  };

  const deleteLecture = (lectureIndex) => {
    setCourseData((prev) => ({
      ...prev,
      curriculum: {
        ...prev.curriculum,
        lectures: prev.curriculum.lectures.filter(
          (_, index) => index !== lectureIndex
        ),
      },
    }));

    // Update expanded lectures
    const newExpanded = new Set();
    expandedLectures.forEach((index) => {
      if (index < lectureIndex) {
        newExpanded.add(index);
      } else if (index > lectureIndex) {
        newExpanded.add(index - 1);
      }
    });
    setExpandedLectures(newExpanded);
  };

  const addTopic = () => {
    if (
      topicFormData.name.trim() &&
      currentLectureIndex !== null &&
      !isSubmitting
    ) {
      setIsSubmitting(true);

      const newTopic = {
        id: Date.now() + Math.random(), // Make ID more unique to avoid conflicts
        name: topicFormData.name,
        videoUrl: topicFormData.videoUrl,
        description: topicFormData.description,
      };

      setCourseData((prev) => {
        const updatedLectures = [...prev.curriculum.lectures];
        updatedLectures[currentLectureIndex] = {
          ...updatedLectures[currentLectureIndex],
          topics: [...updatedLectures[currentLectureIndex].topics, newTopic],
        };
        return {
          ...prev,
          curriculum: {
            ...prev.curriculum,
            lectures: updatedLectures,
          },
        };
      });

      // Reset form and close modal immediately to prevent double-submission
      setTopicFormData({ name: "", videoUrl: "", description: "" });
      setCurrentLectureIndex(null);
      setShowTopicModal(false);
      setIsSubmitting(false);
    }
  };

  const deleteTopic = (lectureIndex, topicIndex) => {
    setCourseData((prev) => {
      const updatedLectures = [...prev.curriculum.lectures];
      updatedLectures[lectureIndex] = {
        ...updatedLectures[lectureIndex],
        topics: updatedLectures[lectureIndex].topics.filter(
          (_, index) => index !== topicIndex
        ),
      };
      return {
        ...prev,
        curriculum: {
          ...prev.curriculum,
          lectures: updatedLectures,
        },
      };
    });
  };

  const openTopicModal = (lectureIndex) => {
    setCurrentLectureIndex(lectureIndex);
    setIsSubmitting(false);
    setIsEditMode(false);
    setEditingTopic(null);
    setTopicFormData({ name: "", videoUrl: "", description: "" });
    setShowTopicModal(true);
  };

  const openEditTopicModal = (lectureIndex, topicIndex) => {
    const topic =
      courseData.curriculum.lectures[lectureIndex].topics[topicIndex];
    setCurrentLectureIndex(lectureIndex);
    setEditingTopic({ lectureIndex, topicIndex });
    setIsEditMode(true);
    setTopicFormData({
      name: topic.name,
      videoUrl: topic.videoUrl,
      description: topic.description,
    });
    setIsSubmitting(false);
    setShowTopicModal(true);
  };

  const updateTopic = () => {
    if (topicFormData.name.trim() && editingTopic && !isSubmitting) {
      setIsSubmitting(true);

      const updatedTopic = {
        id: courseData.curriculum.lectures[editingTopic.lectureIndex].topics[
          editingTopic.topicIndex
        ].id,
        name: topicFormData.name,
        videoUrl: topicFormData.videoUrl,
        description: topicFormData.description,
      };

      setCourseData((prev) => {
        const updatedLectures = [...prev.curriculum.lectures];
        const updatedTopics = [
          ...updatedLectures[editingTopic.lectureIndex].topics,
        ];
        updatedTopics[editingTopic.topicIndex] = updatedTopic;

        updatedLectures[editingTopic.lectureIndex] = {
          ...updatedLectures[editingTopic.lectureIndex],
          topics: updatedTopics,
        };

        return {
          ...prev,
          curriculum: {
            ...prev.curriculum,
            lectures: updatedLectures,
          },
        };
      });

      // Reset form and close modal
      setTopicFormData({ name: "", videoUrl: "", description: "" });
      setEditingTopic(null);
      setIsEditMode(false);
      setCurrentLectureIndex(null);
      setShowTopicModal(false);
      setIsSubmitting(false);
    }
  };

  const handleTopicSubmit = () => {
    if (isEditMode) {
      updateTopic();
    } else {
      addTopic();
    }
  };

  // FAQ Helper Functions
  const openFaqModal = () => {
    setIsEditingFaq(false);
    setEditingFaqIndex(null);
    setFaqFormData({ question: "", answer: "" });
    setShowFaqModal(true);
  };

  const openEditFaqModal = (index) => {
    const faq = courseData.additionalInfo.faqs[index];
    setIsEditingFaq(true);
    setEditingFaqIndex(index);
    setFaqFormData({ question: faq.question, answer: faq.answer });
    setShowFaqModal(true);
  };

  const addFaq = () => {
    if (
      faqFormData.question.trim() &&
      faqFormData.answer.trim() &&
      !isSubmitting
    ) {
      setIsSubmitting(true);

      const newFaq = {
        id: Date.now() + Math.random(),
        question: faqFormData.question,
        answer: faqFormData.answer,
      };

      setCourseData((prev) => ({
        ...prev,
        additionalInfo: {
          ...prev.additionalInfo,
          faqs: [...prev.additionalInfo.faqs, newFaq],
        },
      }));

      setFaqFormData({ question: "", answer: "" });
      setShowFaqModal(false);
      setIsSubmitting(false);
    }
  };

  const updateFaq = () => {
    if (
      faqFormData.question.trim() &&
      faqFormData.answer.trim() &&
      editingFaqIndex !== null &&
      !isSubmitting
    ) {
      setIsSubmitting(true);

      const updatedFaq = {
        id: courseData.additionalInfo.faqs[editingFaqIndex].id,
        question: faqFormData.question,
        answer: faqFormData.answer,
      };

      setCourseData((prev) => {
        const updatedFaqs = [...prev.additionalInfo.faqs];
        updatedFaqs[editingFaqIndex] = updatedFaq;

        return {
          ...prev,
          additionalInfo: {
            ...prev.additionalInfo,
            faqs: updatedFaqs,
          },
        };
      });

      setFaqFormData({ question: "", answer: "" });
      setIsEditingFaq(false);
      setEditingFaqIndex(null);
      setShowFaqModal(false);
      setIsSubmitting(false);
    }
  };

  const deleteFaq = (index) => {
    setCourseData((prev) => ({
      ...prev,
      additionalInfo: {
        ...prev.additionalInfo,
        faqs: prev.additionalInfo.faqs.filter((_, i) => i !== index),
      },
    }));
  };

  const handleFaqSubmit = () => {
    if (isEditingFaq) {
      updateFaq();
    } else {
      addFaq();
    }
  };

  // Tags Helper Functions
  const addTag = () => {
    if (
      tagInput.trim() &&
      !courseData.additionalInfo.tags.includes(tagInput.trim())
    ) {
      setCourseData((prev) => ({
        ...prev,
        additionalInfo: {
          ...prev.additionalInfo,
          tags: [...prev.additionalInfo.tags, tagInput.trim()],
        },
      }));
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove) => {
    setCourseData((prev) => ({
      ...prev,
      additionalInfo: {
        ...prev.additionalInfo,
        tags: prev.additionalInfo.tags.filter((tag) => tag !== tagToRemove),
      },
    }));
  };

  const handleTagInputKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

  const renderCourseDetails = () => (
    <div className="space-y-8">
      {/* Course Title */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Course Title *
        </label>
        <input
          type="text"
          value={courseData.title}
          onChange={(e) => handleInputChange("title", e.target.value)}
          placeholder="Enter course title"
          className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          required
        />
      </div>

      {/* Course Type Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Course Type *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleCourseTypeChange("recorded")}
            className={`flex items-center space-x-3 px-6 py-4 rounded-lg border-2 font-medium transition-all ${
              courseData.type === "recorded"
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300"
            }`}
          >
            <FiVideo size={24} />
            <div className="text-left">
              <div className="font-semibold">Recorded Course</div>
              <div className="text-sm opacity-75">
                Pre-recorded video content
              </div>
            </div>
            {courseData.type === "recorded" && (
              <FiCheck className="text-blue-600 dark:text-blue-400" size={20} />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCourseTypeChange("live")}
            className={`flex items-center space-x-3 px-6 py-4 rounded-lg border-2 font-medium transition-all ${
              courseData.type === "live"
                ? "border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300"
                : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300"
            }`}
          >
            <FiRadio size={24} />
            <div className="text-left">
              <div className="font-semibold">Live Course</div>
              <div className="text-sm opacity-75">
                Real-time interactive sessions
              </div>
            </div>
            {courseData.type === "live" && (
              <FiCheck
                className="text-green-600 dark:text-green-400"
                size={20}
              />
            )}
          </button>
        </div>
      </div>

      {/* Trainer Selection (only for live courses) */}
      {courseData.type === "live" && (
        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Assign Trainers *
          </label>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Select one or more trainers to conduct this live course
          </p>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {availableTrainers.map((trainer) => {
                const isSelected = courseData.trainerIds.includes(trainer.id);
                return (
                  <div
                    key={trainer.id}
                    onClick={() => handleTrainerSelection(trainer.id)}
                    className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all ${
                      isSelected
                        ? "bg-green-100 dark:bg-green-900/30 border-2 border-green-500 text-green-700 dark:text-green-300"
                        : "bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isSelected
                          ? "bg-green-500 text-white"
                          : "bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300"
                      }`}
                    >
                      <FiUser size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{trainer.name}</p>
                      <p className="text-xs opacity-75">
                        Trainer ID: {trainer.id}
                      </p>
                    </div>
                    {isSelected && (
                      <FiCheck
                        className="text-green-600 dark:text-green-400"
                        size={18}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {courseData.trainerIds.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2 flex items-center">
                  <FiUsers className="mr-2" size={16} />
                  Selected Trainers ({courseData.trainerIds.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {getSelectedTrainers().map((trainer) => (
                    <span
                      key={trainer.id}
                      className="inline-flex items-center space-x-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-full text-sm font-medium"
                    >
                      <span>{trainer.name}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTrainerSelection(trainer.id);
                        }}
                        className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-200 transition-colors"
                        title="Remove trainer"
                      >
                        <FiX size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Row 1: Category and Level */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Course Category *
          </label>
          <select
            value={courseData.category}
            onChange={(e) => handleInputChange("category", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            required
          >
            <option value="">Select Category</option>
            {categoryOptions.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Course Level *
          </label>
          <select
            value={courseData.level}
            onChange={(e) => handleInputChange("level", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            required
          >
            <option value="">Select Level</option>
            {levelOptions.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Course Type Information */}
      {courseData.type && (
        <div
          className={`rounded-lg p-6 border-2 ${
            courseData.type === "live"
              ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
              : "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
          }`}
        >
          <h4
            className={`font-semibold mb-3 flex items-center ${
              courseData.type === "live"
                ? "text-green-900 dark:text-green-100"
                : "text-blue-900 dark:text-blue-100"
            }`}
          >
            {courseData.type === "live" ? (
              <FiRadio className="mr-2" />
            ) : (
              <FiVideo className="mr-2" />
            )}
            {courseData.type === "live"
              ? "Live Course Features"
              : "Recorded Course Features"}
          </h4>
          <ul
            className={`text-sm space-y-2 ${
              courseData.type === "live"
                ? "text-green-800 dark:text-green-200"
                : "text-blue-800 dark:text-blue-200"
            }`}
          >
            {courseData.type === "live" ? (
              <>
                <li>• Real-time interactive sessions with assigned trainers</li>
                <li>• Live Q&A and discussion forums</li>
                <li>• Scheduled sessions with automatic notifications</li>
                <li>• Multiple trainers can collaborate on the same course</li>
                <li>• Course will be visible to all assigned trainers</li>
                {courseData.trainerIds.length > 0 && (
                  <li>
                    • Currently assigned to {courseData.trainerIds.length}{" "}
                    trainer{courseData.trainerIds.length > 1 ? "s" : ""}
                  </li>
                )}
              </>
            ) : (
              <>
                <li>• Pre-recorded video content available 24/7</li>
                <li>• Self-paced learning experience</li>
                <li>• Downloadable resources and materials</li>
                <li>• Progress tracking and completion certificates</li>
                <li>• Course managed by admin only</li>
              </>
            )}
          </ul>
        </div>
      )}

      {/* Row 2: Language and Course Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Language *
          </label>
          <select
            value={courseData.language}
            onChange={(e) => handleInputChange("language", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            required
          >
            <option value="">Select Language</option>
            {languageOptions.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Course Time (hours) *
          </label>
          <input
            type="number"
            value={courseData.courseTime}
            onChange={(e) => handleInputChange("courseTime", e.target.value)}
            placeholder="e.g. 40"
            min="1"
            className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            required
          />
        </div>
      </div>

      {/* Row 3: Total Lectures and Price */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Total Lectures *
          </label>
          <input
            type="number"
            value={courseData.totalLectures}
            onChange={(e) => handleInputChange("totalLectures", e.target.value)}
            placeholder="e.g. 25"
            min="1"
            className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Course Price ($) *
          </label>
          <input
            type="number"
            value={courseData.price}
            onChange={(e) => handleInputChange("price", e.target.value)}
            placeholder="e.g. 99.99"
            min="0"
            step="0.01"
            className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            required
          />
        </div>
      </div>

      {/* Discount Price */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Discount Price ($)
        </label>
        <input
          type="number"
          value={courseData.discountPrice}
          onChange={(e) => handleInputChange("discountPrice", e.target.value)}
          placeholder="e.g. 79.99 (optional)"
          min="0"
          step="0.01"
          className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
        />
      </div>

      {/* Course Description */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Course Description *
        </label>

        {/* Custom Rich Text Editor */}
        <div className="border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-2 p-3 border-b-2 border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 rounded-t-lg">
            {/* Heading Dropdown */}
            <select
              onChange={(e) => {
                const value = e.target.value;
                if (value) {
                  insertHeading(value);
                  e.target.value = "";
                }
              }}
              className="px-3 py-1 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Heading</option>
              <option value="1">H1</option>
              <option value="2">H2</option>
              <option value="3">H3</option>
            </select>

            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

            {/* Formatting Buttons */}
            <button
              type="button"
              onClick={() => formatText("bold")}
              className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors ${
                isFormattingActive.bold
                  ? "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              title="Bold"
            >
              <FiBold size={16} />
            </button>

            <button
              type="button"
              onClick={() => formatText("italic")}
              className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors ${
                isFormattingActive.italic
                  ? "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              title="Italic"
            >
              <FiItalic size={16} />
            </button>

            <button
              type="button"
              onClick={() => formatText("underline")}
              className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors ${
                isFormattingActive.underline
                  ? "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-300"
              }`}
              title="Underline"
            >
              <FiUnderline size={16} />
            </button>

            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

            {/* List Button */}
            <button
              type="button"
              onClick={insertList}
              className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-600 dark:text-gray-300"
              title="Bullet List"
            >
              <FiList size={16} />
            </button>

            {/* Link Button */}
            <button
              type="button"
              onClick={insertLink}
              className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-600 dark:text-gray-300"
              title="Insert Link"
            >
              <FiLink2 size={16} />
            </button>

            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

            {/* Alignment Buttons */}
            <button
              type="button"
              onClick={() => setAlignment("Left")}
              className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-600 dark:text-gray-300"
              title="Align Left"
            >
              <FiAlignLeft size={16} />
            </button>

            <button
              type="button"
              onClick={() => setAlignment("Center")}
              className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-600 dark:text-gray-300"
              title="Align Center"
            >
              <FiAlignCenter size={16} />
            </button>

            <button
              type="button"
              onClick={() => setAlignment("Right")}
              className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-600 dark:text-gray-300"
              title="Align Right"
            >
              <FiAlignRight size={16} />
            </button>
          </div>

          {/* Editor Content */}
          <div
            ref={editorRef}
            contentEditable
            onInput={handleEditorInput}
            onKeyUp={handleEditorKeyUp}
            onMouseUp={updateFormattingState}
            className="min-h-[200px] p-4 text-gray-900 dark:text-white focus:outline-none prose prose-sm max-w-none dark:prose-invert"
            style={{
              fontSize: "14px",
              lineHeight: "1.6",
            }}
            suppressContentEditableWarning={true}
            data-placeholder="Write a detailed description of your course. Include what students will learn, prerequisites, and course objectives..."
          />
        </div>

        <div className="flex justify-between items-center mt-3">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Provide a comprehensive description to help students understand what
            they'll learn in your course.
          </p>
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
            {courseData.description.replace(/<[^>]*>/g, "").length}/5000
            characters
          </span>
        </div>
      </div>
    </div>
  );

  const renderCourseMedia = () => (
    <div className="space-y-8">
      {/* Course Thumbnail Upload */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Course Thumbnail *
        </label>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Upload an attractive thumbnail image for your course. Recommended
          size: 1280x720 pixels.
        </p>

        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
          {courseData.media.thumbnailPreview ? (
            <div className="relative">
              <img
                src={courseData.media.thumbnailPreview}
                alt="Course Thumbnail Preview"
                className="max-w-full h-48 mx-auto rounded-lg object-cover shadow-md"
              />
              <button
                type="button"
                onClick={removeThumbnail}
                className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors shadow-lg"
                title="Remove Thumbnail"
              >
                <FiX size={16} />
              </button>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => thumbnailInputRef.current?.click()}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                >
                  Change Thumbnail
                </button>
              </div>
            </div>
          ) : (
            <div>
              <FiImage className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-500 mb-4" />
              <p className="text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">
                Upload Course Thumbnail
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                PNG, JPG, GIF up to 5MB
              </p>
              <button
                type="button"
                onClick={() => thumbnailInputRef.current?.click()}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm"
              >
                <FiUpload size={18} />
                <span>Choose File</span>
              </button>
            </div>
          )}
          <input
            ref={thumbnailInputRef}
            type="file"
            accept="image/*"
            onChange={handleThumbnailUpload}
            className="hidden"
          />
        </div>
      </div>

      {/* Video Upload Section */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Course Intro Video *
        </label>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Add an introduction video to showcase your course content and engage
          potential students.
        </p>

        {/* Video Type Selection */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <button
            type="button"
            onClick={() => handleVideoTypeChange("youtube")}
            className={`flex items-center space-x-3 px-6 py-4 rounded-lg border-2 font-medium transition-all ${
              courseData.media.videoType === "youtube"
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300"
            }`}
          >
            <FiYoutube size={24} />
            <div className="text-left">
              <div className="font-semibold">YouTube Video</div>
              <div className="text-sm opacity-75">
                Add video from YouTube URL
              </div>
            </div>
            {courseData.media.videoType === "youtube" && (
              <FiCheck className="text-blue-600 dark:text-blue-400" size={20} />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleVideoTypeChange("upload")}
            className={`flex items-center space-x-3 px-6 py-4 rounded-lg border-2 font-medium transition-all ${
              courseData.media.videoType === "upload"
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300"
            }`}
          >
            <FiUpload size={24} />
            <div className="text-left">
              <div className="font-semibold">Upload Video</div>
              <div className="text-sm opacity-75">Upload from your device</div>
            </div>
            {courseData.media.videoType === "upload" && (
              <FiCheck className="text-blue-600 dark:text-blue-400" size={20} />
            )}
          </button>
        </div>

        {/* YouTube URL Input */}
        {courseData.media.videoType === "youtube" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                YouTube Video URL
              </label>
              <input
                type="url"
                value={courseData.media.youtubeUrl}
                onChange={(e) => handleYouTubeUrlChange(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=example"
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
              {videoError && (
                <p className="text-red-500 text-sm mt-2">{videoError}</p>
              )}
            </div>
          </div>
        )}

        {/* File Upload */}
        {courseData.media.videoType === "upload" && (
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
            {courseData.media.videoPreview ? (
              <div className="relative">
                <video
                  src={courseData.media.videoPreview}
                  className="max-w-full h-64 mx-auto rounded-lg object-cover shadow-md"
                  controls
                />
                <button
                  type="button"
                  onClick={removeVideo}
                  className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors shadow-lg"
                  title="Remove Video"
                >
                  <FiX size={16} />
                </button>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                  >
                    Change Video
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <FiVideo className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-500 mb-4" />
                <p className="text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">
                  Upload Course Video
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  MP4, AVI, MOV up to 500MB
                </p>
                <button
                  type="button"
                  onClick={() => videoInputRef.current?.click()}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm"
                >
                  <FiUpload size={18} />
                  <span>Choose File</span>
                </button>
              </div>
            )}
            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              onChange={handleVideoUpload}
              className="hidden"
            />
          </div>
        )}
      </div>

      {/* Video Preview Section */}
      {(youtubePreview || courseData.media.videoPreview) && (
        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Video Preview
          </label>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            {courseData.media.videoType === "youtube" && youtubePreview ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                      YouTube Video Preview
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 break-all">
                      {courseData.media.youtubeUrl}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={removeVideo}
                    className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    title="Remove Video"
                  >
                    <FiX size={18} />
                  </button>
                </div>
                <div className="aspect-video bg-black rounded-lg overflow-hidden">
                  <iframe
                    src={youtubePreview.embedUrl}
                    title="YouTube video preview"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            ) : courseData.media.videoPreview ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                      Uploaded Video Preview
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {courseData.media.uploadedVideo?.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={removeVideo}
                    className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    title="Remove Video"
                  >
                    <FiX size={18} />
                  </button>
                </div>
                <div className="aspect-video bg-black rounded-lg overflow-hidden">
                  <video
                    src={courseData.media.videoPreview}
                    className="w-full h-full object-cover"
                    controls
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Media Upload Guidelines */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-3 flex items-center">
          <FiVideo className="mr-2" />
          Media Guidelines
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
          <li>• Thumbnail should be 1280x720 pixels for best quality</li>
          <li>
            • Keep video introduction under 2 minutes for better engagement
          </li>
          <li>• Use high-quality images and videos to attract more students</li>
          <li>• Ensure your video clearly explains what students will learn</li>
          <li>
            • YouTube videos should be public or unlisted for proper embedding
          </li>
        </ul>
      </div>
    </div>
  );

  const renderCourseCurriculum = () => (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            Curriculum
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Structure your course content into lectures and topics
          </p>
        </div>
        <button
          onClick={() => {
            setIsSubmitting(false);
            setShowLectureModal(true);
          }}
          className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm"
        >
          <FiPlus size={18} />
          <span>Add Lecture</span>
        </button>
      </div>

      {/* Upload Lecture Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
            Upload Lecture
          </h4>
        </div>

        <div className="p-6 space-y-4">
          {courseData.curriculum.lectures.length === 0 ? (
            <div className="text-center py-12">
              <FiVideo className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-500 mb-4" />
              <h3 className="text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">
                No lectures added yet
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Start building your course by adding your first lecture
              </p>
              <button
                onClick={() => setShowLectureModal(true)}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                <FiPlus size={18} />
                <span>Add Your First Lecture</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {courseData.curriculum.lectures.map((lecture, lectureIndex) => (
                <div
                  key={lecture.id}
                  className="border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden"
                >
                  {/* Lecture Header */}
                  <div
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                    onClick={() => toggleLectureExpanded(lectureIndex)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        {expandedLectures.has(lectureIndex) ? (
                          <FiChevronDown
                            className="text-gray-500 dark:text-gray-400"
                            size={20}
                          />
                        ) : (
                          <FiChevronUp
                            className="text-gray-500 dark:text-gray-400"
                            size={20}
                          />
                        )}
                      </div>
                      <h5 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {lecture.name}
                      </h5>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        ({lecture.topics.length} topics)
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openTopicModal(lectureIndex);
                        }}
                        className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                        title="Add Topic"
                      >
                        <FiPlus size={16} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteLecture(lectureIndex);
                        }}
                        className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Delete Lecture"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Lecture Content */}
                  {expandedLectures.has(lectureIndex) && (
                    <div className="p-4 space-y-3">
                      {lecture.topics.length === 0 ? (
                        <div className="text-center py-8">
                          <p className="text-gray-500 dark:text-gray-400 mb-4">
                            No topics added to this lecture yet
                          </p>
                          <button
                            onClick={() => openTopicModal(lectureIndex)}
                            className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg font-medium transition-colors text-sm"
                          >
                            <FiPlus size={16} />
                            <span>Add topic</span>
                          </button>
                        </div>
                      ) : (
                        <>
                          {lecture.topics.map((topic, topicIndex) => (
                            <div
                              key={topic.id}
                              className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg group hover:shadow-sm transition-all"
                            >
                              <div className="flex items-center space-x-3 flex-grow">
                                <div className="flex-shrink-0">
                                  <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                                    <FiPlay
                                      className="text-red-600 dark:text-red-400"
                                      size={14}
                                    />
                                  </div>
                                </div>
                                <div className="flex-grow min-w-0">
                                  <h6 className="font-medium text-gray-900 dark:text-white truncate">
                                    {topic.name}
                                  </h6>
                                  {topic.description && (
                                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                      {topic.description}
                                    </p>
                                  )}
                                  {topic.videoUrl && (
                                    <div className="flex items-center space-x-1 mt-1">
                                      <FiYoutube
                                        className="text-red-500"
                                        size={12}
                                      />
                                      <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                        Video attached
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                  onClick={() =>
                                    openEditTopicModal(lectureIndex, topicIndex)
                                  }
                                  className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                                  title="Edit Topic"
                                >
                                  <FiEdit3 size={14} />
                                </button>
                                <button
                                  onClick={() =>
                                    deleteTopic(lectureIndex, topicIndex)
                                  }
                                  className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                  title="Delete Topic"
                                >
                                  <FiX size={14} />
                                </button>
                              </div>
                            </div>
                          ))}
                          <div className="pt-2">
                            <button
                              onClick={() => openTopicModal(lectureIndex)}
                              className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg font-medium transition-colors text-sm"
                            >
                              <FiPlus size={16} />
                              <span>Add topic</span>
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Additional sections would go here (similar accordion style) */}

      {/* Curriculum Guidelines */}
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
        <h4 className="font-semibold text-green-900 dark:text-green-100 mb-3 flex items-center">
          <FiVideo className="mr-2" />
          Curriculum Guidelines
        </h4>
        <ul className="text-sm text-green-800 dark:text-green-200 space-y-2">
          <li>
            • Organize content into logical lectures with clear learning
            objectives
          </li>
          <li>
            • Keep individual topics focused and concise (5-15 minutes ideal)
          </li>
          <li>• Use descriptive names for lectures and topics</li>
          <li>
            • Include a variety of content types (videos, readings, exercises)
          </li>
          <li>• Structure content from basic to advanced concepts</li>
        </ul>
      </div>
    </div>
  );

  const renderAdditionalInfo = () => (
    <div className="space-y-8">
      {/* FAQ Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Frequently Asked Questions
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Add common questions and answers about your course
              </p>
            </div>
            <button
              onClick={openFaqModal}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors text-sm"
            >
              <FiPlus size={16} />
              <span>Add FAQ</span>
            </button>
          </div>
        </div>

        <div className="p-6">
          {courseData.additionalInfo.faqs.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiList
                  className="text-gray-400 dark:text-gray-500"
                  size={24}
                />
              </div>
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No FAQs added yet
              </h4>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Start by adding frequently asked questions about your course
              </p>
              <button
                onClick={openFaqModal}
                className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                <FiPlus size={16} />
                <span>Add your first FAQ</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {courseData.additionalInfo.faqs.map((faq, index) => (
                <div
                  key={faq.id}
                  className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                        Q: {faq.question}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        A: {faq.answer}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={() => openEditFaqModal(index)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                        title="Edit FAQ"
                      >
                        <FiEdit3 size={16} />
                      </button>
                      <button
                        onClick={() => deleteFaq(index)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Delete FAQ"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tags Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Course Tags
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Add relevant tags to help students find your course
            </p>
          </div>
        </div>

        <div className="p-6">
          {/* Tag Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Add Tags
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={handleTagInputKeyPress}
                placeholder="Type a tag and press Enter"
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
              <button
                onClick={addTag}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          {/* Tags Display */}
          {courseData.additionalInfo.tags.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-gray-400 dark:text-gray-500 text-lg">
                  #
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                No tags added yet. Add tags to improve course discoverability.
              </p>
            </div>
          ) : (
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                Course Tags ({courseData.additionalInfo.tags.length})
              </h4>
              <div className="flex flex-wrap gap-2">
                {courseData.additionalInfo.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                  >
                    <span>#{tag}</span>
                    <button
                      onClick={() => removeTag(tag)}
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors"
                      title="Remove tag"
                    >
                      <FiX size={14} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Additional Info Guidelines */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-3 flex items-center">
          <FiList className="mr-2" />
          Additional Information Guidelines
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
          <li>• Add FAQs that address common student questions and concerns</li>
          <li>
            • Use relevant tags that describe your course content and target
            audience
          </li>
          <li>• Keep FAQ answers clear and concise</li>
          <li>
            • Use specific tags rather than generic ones for better
            discoverability
          </li>
          <li>
            • Consider adding tags for skill level, tools, and technologies
            covered
          </li>
        </ul>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderCourseDetails();
      case 2:
        return renderCourseMedia();
      case 3:
        return renderCourseCurriculum();
      case 4:
        return renderAdditionalInfo();
      default:
        return renderCourseDetails();
    }
  };

  return (
    <div className=" w-full bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Lecture Modal */}
      {showLectureModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Add New Lecture
              </h3>
              <button
                onClick={() => {
                  setShowLectureModal(false);
                  setIsSubmitting(false);
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <FiX className="text-gray-500 dark:text-gray-400" size={20} />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Lecture Name *
                </label>
                <input
                  type="text"
                  value={lectureFormData.name}
                  onChange={(e) => setLectureFormData({ name: e.target.value })}
                  placeholder="Enter lecture name"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowLectureModal(false);
                    setIsSubmitting(false);
                  }}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={addLecture}
                  disabled={!lectureFormData.name.trim() || isSubmitting}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
                >
                  {isSubmitting ? "Adding..." : "Add Lecture"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Topic Modal */}
      {showTopicModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-lg w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {isEditMode ? "Edit Topic" : "Add New Topic"}
              </h3>
              <button
                onClick={() => {
                  setShowTopicModal(false);
                  setIsSubmitting(false);
                  setIsEditMode(false);
                  setEditingTopic(null);
                  setTopicFormData({ name: "", videoUrl: "", description: "" });
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <FiX className="text-gray-500 dark:text-gray-400" size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Topic Name *
                </label>
                <input
                  type="text"
                  value={topicFormData.name}
                  onChange={(e) =>
                    setTopicFormData({ ...topicFormData, name: e.target.value })
                  }
                  placeholder="Enter topic name"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Video Link (YouTube URL)
                </label>
                <input
                  type="url"
                  value={topicFormData.videoUrl}
                  onChange={(e) =>
                    setTopicFormData({
                      ...topicFormData,
                      videoUrl: e.target.value,
                    })
                  }
                  placeholder="https://www.youtube.com/watch?v=example"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={topicFormData.description}
                  onChange={(e) =>
                    setTopicFormData({
                      ...topicFormData,
                      description: e.target.value,
                    })
                  }
                  placeholder="Enter topic description (optional)"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  onClick={() => {
                    setShowTopicModal(false);
                    setIsSubmitting(false);
                    setIsEditMode(false);
                    setEditingTopic(null);
                    setTopicFormData({
                      name: "",
                      videoUrl: "",
                      description: "",
                    });
                  }}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTopicSubmit}
                  disabled={!topicFormData.name.trim() || isSubmitting}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
                >
                  {isSubmitting
                    ? isEditMode
                      ? "Updating..."
                      : "Adding..."
                    : isEditMode
                    ? "Update Topic"
                    : "Add Topic"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Modal */}
      {showFaqModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {isEditingFaq ? "Edit FAQ" : "Add New FAQ"}
              </h3>
              <button
                onClick={() => {
                  setShowFaqModal(false);
                  setIsSubmitting(false);
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <FiX className="text-gray-500 dark:text-gray-400" size={20} />
              </button>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Question *
                  </label>
                  <input
                    type="text"
                    value={faqFormData.question}
                    onChange={(e) =>
                      setFaqFormData({
                        ...faqFormData,
                        question: e.target.value,
                      })
                    }
                    placeholder="Enter the question"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Answer *
                  </label>
                  <textarea
                    value={faqFormData.answer}
                    onChange={(e) =>
                      setFaqFormData({ ...faqFormData, answer: e.target.value })
                    }
                    placeholder="Enter the answer"
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowFaqModal(false);
                    setIsSubmitting(false);
                  }}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleFaqSubmit}
                  disabled={
                    !faqFormData.question.trim() ||
                    !faqFormData.answer.trim() ||
                    isSubmitting
                  }
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
                >
                  {isSubmitting
                    ? "Saving..."
                    : isEditingFaq
                    ? "Update FAQ"
                    : "Add FAQ"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Header with Dark Mode Toggle */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 lg:px-8 py-4 shadow-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button
              onClick={onNavigateHome}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm"
            >
              <FiHome size={20} />
              <span>Dashboard</span>
            </button>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                {isCourseEditMode ? "Edit Course" : "Create New Course"}
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm lg:text-base">
                {isCourseEditMode
                  ? "Update your course content and settings"
                  : "Build an engaging course for your students"}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 transition-colors"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            {/* Save Draft Button */}
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors shadow-sm"
            >
              <FiSave size={20} />
              <span className="hidden sm:inline">Save Draft</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Enhanced Responsive Progress Steps */}
        <div className="mb-6 sm:mb-8">
          {/* Mobile Progress Steps (Horizontal Scroll) */}
          <div className="block sm:hidden mb-4">
            <div className="flex items-center space-x-4 overflow-x-auto pb-2">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center flex-shrink-0">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-bold text-xs transition-all duration-300 ${
                        currentStep === step.id
                          ? "bg-blue-600 border-blue-600 text-white shadow-lg"
                          : currentStep > step.id
                          ? "bg-green-600 border-green-600 text-white shadow-md"
                          : "border-gray-300 dark:border-gray-500 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-700"
                      }`}
                    >
                      {step.id}
                    </div>
                    <div className="mt-1 text-xs font-medium text-gray-600 dark:text-gray-400 text-center w-16">
                      {step.title.split(" ")[0]}
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-8 h-0.5 mx-2 rounded-full transition-all duration-300 ${
                        currentStep > step.id
                          ? "bg-green-600"
                          : "bg-gray-300 dark:bg-gray-600"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Progress Steps */}
          <div className="hidden sm:flex items-center justify-center mb-6">
            <div className="flex items-center space-x-4 md:space-x-8">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border-2 font-bold text-xs md:text-sm transition-all duration-300 ${
                        currentStep === step.id
                          ? "bg-blue-600 border-blue-600 text-white shadow-lg md:scale-110"
                          : currentStep > step.id
                          ? "bg-green-600 border-green-600 text-white shadow-md"
                          : "border-gray-300 dark:border-gray-500 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-700"
                      }`}
                    >
                      {step.id}
                    </div>
                    <div className="mt-2 text-xs font-medium text-gray-600 dark:text-gray-400 text-center max-w-16 md:max-w-20">
                      {step.title}
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-8 md:w-16 h-1 mx-2 md:mx-4 rounded-full transition-all duration-300 ${
                        currentStep > step.id
                          ? "bg-green-600"
                          : "bg-gray-300 dark:bg-gray-600"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step Description Card */}
          <div className="text-center bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {steps[currentStep - 1].title}
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-300">
              {steps[currentStep - 1].description}
            </p>
          </div>
        </div>

        {/* Enhanced Responsive Main Content */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 lg:p-8 shadow-sm">
          {renderStepContent()}
        </div>

        {/* Enhanced Responsive Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-6 sm:mt-8 bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 space-y-4 sm:space-y-0">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 rounded-lg font-semibold transition-all duration-200 w-full sm:w-auto ${
              currentStep === 1
                ? "bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"
                : "bg-gray-600 hover:bg-gray-700 text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            }`}
          >
            <FiArrowLeft size={18} />
            <span>Previous</span>
          </button>

          <div className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 px-3 sm:px-4 py-2 rounded-lg order-first sm:order-none">
            <span>
              Step {currentStep} of {steps.length}
            </span>
          </div>

          <button
            onClick={currentStep === 4 ? handleSubmit : handleNext}
            className={`flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 rounded-lg font-semibold transition-all duration-200 w-full sm:w-auto ${
              currentStep === 4
                ? "bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            }`}
          >
            <span>
              {currentStep === 4
                ? isCourseEditMode
                  ? "Update Course"
                  : "Submit Course"
                : "Next"}
            </span>
            {currentStep === 4 ? (
              <FiCheck size={18} />
            ) : (
              <FiArrowRight size={18} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateCoursePage;
