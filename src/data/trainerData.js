// trainerData.js
// Sample courses data
export const courses = [
  { id: 1, name: "React Advanced Concepts", modules: 3 },
  { id: 2, name: "JavaScript Fundamentals", modules: 4 },
  { id: 3, name: "Node.js Backend Development", modules: 5 },
  { id: 4, name: "Full Stack Web Development", modules: 6 },
];

// Sample content data for selected course - Admin predefined modules and topics
export const courseContent = {
  totalModules: 3,
  totalTopics: 6,
  studyMaterials: 4,
  videoLectures: 3, // Topics with actual video content
  questions: 2,
  modules: [
    {
      id: 1,
      title: "Introduction to Digital Marketing",
      description: "Master the fundamentals of digital marketing",
      isAdminCreated: true,
      topicsCount: 3,
      studyMaterials: [
        {
          id: 1,
          title: "Digital Marketing Guide.pdf",
          type: "pdf",
          size: "2.1 MB",
          uploadDate: "Dec 23, 2024",
          downloads: 15,
          addedBy: "admin",
        },
      ],
      // Topics are individual video lectures within this module
      topics: [
        {
          id: 1,
          title: "Introduction",
          description: "Basic introduction to digital marketing concepts",
          hasVideo: true, // Admin provided video
          videoData: {
            duration: "15:30",
            thumbnail: "/api/placeholder/300/200",
            uploadDate: "Dec 23, 2024",
            views: 127,
            videoUrl: "https://youtube.com/watch?v=example1",
          },
          canEdit: true, // Trainer can edit this topic
        },
        {
          id: 2,
          title: "What Is Digital Marketing",
          description: "Understanding the fundamentals of digital marketing",
          hasVideo: true, // Admin provided video
          videoData: {
            duration: "22:45",
            thumbnail: "/api/placeholder/300/200",
            uploadDate: "Dec 22, 2024",
            views: 89,
            videoUrl: "https://youtube.com/watch?v=example2",
          },
          canEdit: true,
        },
        {
          id: 3,
          title: "Digital Marketing Channels",
          description: "Overview of different digital marketing channels",
          hasVideo: false, // Admin created topic but no video yet
          videoData: null,
          canEdit: true, // Trainer can add video to this topic
        },
      ],
      questions: [],
    },
    {
      id: 2,
      title: "Content Marketing Strategy",
      description: "Learn how to create effective content marketing strategies",
      isAdminCreated: true,
      topicsCount: 2,
      studyMaterials: [
        {
          id: 2,
          title: "Content Marketing Best Practices.pdf",
          type: "pdf",
          size: "3.7 MB",
          uploadDate: "Dec 22, 2024",
          downloads: 22,
          addedBy: "trainer",
        },
      ],
      topics: [
        {
          id: 4,
          title: "Content Planning and Strategy",
          description: "How to plan and strategize your content marketing",
          hasVideo: false, // Admin created topic title but no video
          videoData: null,
          canEdit: true,
        },
        {
          id: 5,
          title: "Content Creation Best Practices",
          description: "Best practices for creating engaging content",
          hasVideo: true, // Trainer added video to admin-created topic
          videoData: {
            duration: "38:20",
            thumbnail: "/api/placeholder/300/200",
            uploadDate: "Dec 20, 2024",
            views: 156,
            videoUrl: "https://youtube.com/watch?v=trainer-example",
            addedBy: "trainer",
          },
          canEdit: true,
        },
      ],
      questions: [
        {
          id: 1,
          title: "Content Strategy Quiz",
          question:
            "Explain the key components of an effective content marketing strategy.",
          marks: 10,
          submissions: 12,
          averageScore: 7.5,
          uploadDate: "Dec 20, 2024",
          addedBy: "trainer",
        },
      ],
    },
    {
      id: 3,
      title: "Social Media Marketing",
      description: "Master social media marketing across different platforms",
      isAdminCreated: true,
      topicsCount: 1,
      studyMaterials: [],
      topics: [
        {
          id: 6,
          title: "Social Media Strategy Development",
          description:
            "How to develop effective social media marketing strategies",
          hasVideo: false, // Admin created topic but no video yet
          videoData: null,
          canEdit: true,
        },
      ],
      questions: [
        {
          id: 2,
          title: "Social Media Analysis",
          question:
            "Analyze different social media platforms and their marketing potential. What strategies work best for each platform?",
          marks: 15,
          submissions: 8,
          averageScore: 11.2,
          uploadDate: "Dec 19, 2024",
          addedBy: "trainer",
        },
      ],
    },
  ],
};

// Sample submissions data for individual questions (remains in the component as it's stateful)
/*
export const submissionData = [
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
];
*/
