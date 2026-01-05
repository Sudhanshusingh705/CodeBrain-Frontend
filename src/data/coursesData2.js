// coursesData.js
const coursesData2 = [
  {
    id: 1,
    title: "Building Scalable APIs with GraphQL",
    name: "Building Scalable APIs with GraphQL", // Keep for backward compatibility
    instructor: {
      name: "Lori Stevens",
    },
    rating: 4.0,
    enrolled: 15567,
    category: "Web Development",
    type: "recorded",
    level: "Advanced",
    language: "English",
    courseTime: "40",
    totalLectures: "25",
    price: "199.99",
    discountPrice: "149.99",
    description:
      "<p>Learn to build scalable and efficient APIs using GraphQL. This comprehensive course covers everything from basics to advanced concepts.</p>",
    thumbnail:
      "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=150&h=150&fit=crop&crop=center",
    iconBg: "bg-orange-100 dark:bg-orange-900",
    iconColor: "text-orange-600 dark:text-orange-400",
    media: {
      thumbnail: null,
      thumbnailPreview:
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center",
      videoType: "youtube",
      youtubeUrl: "https://www.youtube.com/watch?v=example1",
      uploadedVideo: null,
      videoPreview: null,
    },
    curriculum: {
      lectures: [
        {
          id: 1,
          name: "Introduction to GraphQL",
          topics: [
            {
              id: 1,
              name: "What is GraphQL?",
              videoUrl: "https://www.youtube.com/watch?v=example1",
              description: "Introduction to GraphQL concepts",
            },
            {
              id: 2,
              name: "GraphQL vs REST",
              videoUrl: "https://www.youtube.com/watch?v=example2",
              description: "Comparing GraphQL with REST APIs",
            },
          ],
        },
      ],
    },
    additionalInfo: {
      faqs: [
        {
          id: 1,
          question: "What prerequisites are needed?",
          answer: "Basic knowledge of JavaScript and APIs is recommended.",
        },
      ],
      tags: ["graphql", "api", "backend", "javascript"],
    },
  },
  {
    id: 2,
    title: "Bootstrap 5 From Scratch",
    name: "Bootstrap 5 From Scratch",
    instructor: {
      name: "Billy Vasquez",
    },
    rating: 4.0,
    enrolled: 16584,
    category: "Web Development",
    type: "live",
    trainerIds: [101, 102],
    level: "Beginner",
    language: "English",
    courseTime: "30",
    totalLectures: "20",
    price: "99.99",
    discountPrice: "79.99",
    description:
      "<p>Master Bootstrap 5 framework from scratch with hands-on projects and real-world examples.</p>",
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=150&h=150&fit=crop&crop=center",
    iconBg: "bg-purple-100 dark:bg-purple-900",
    iconColor: "text-purple-600 dark:text-purple-400",
    media: {
      thumbnail: null,
      thumbnailPreview:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center",
      videoType: "youtube",
      youtubeUrl: "https://www.youtube.com/watch?v=example2",
      uploadedVideo: null,
      videoPreview: null,
    },
    curriculum: {
      lectures: [
        {
          id: 1,
          name: "Bootstrap Basics",
          topics: [
            {
              id: 1,
              name: "Getting Started",
              videoUrl: "https://www.youtube.com/watch?v=example3",
              description: "Setting up Bootstrap 5",
            },
          ],
        },
      ],
    },
    additionalInfo: {
      faqs: [],
      tags: ["bootstrap", "css", "frontend", "responsive"],
    },
  },
  {
    id: 3,
    title: "Graphic Design Masterclass",
    name: "Graphic Design Masterclass",
    instructor: {
      name: "Carolyn Ortiz",
    },
    rating: 4.5,
    enrolled: 6458,
    category: "Design",
    type: "recorded",
    level: "Intermediate",
    language: "English",
    courseTime: "50",
    totalLectures: "35",
    price: "149.99",
    discountPrice: "",
    description:
      "<p>Complete graphic design course covering typography, color theory, and design principles.</p>",
    thumbnail:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=150&h=150&fit=crop&crop=center",
    iconBg: "bg-blue-100 dark:bg-blue-900",
    iconColor: "text-blue-600 dark:text-blue-400",
    media: {
      thumbnail: null,
      thumbnailPreview:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop&crop=center",
      videoType: "youtube",
      youtubeUrl: "https://www.youtube.com/watch?v=example4",
      uploadedVideo: null,
      videoPreview: null,
    },
    curriculum: {
      lectures: [
        {
          id: 1,
          name: "Design Fundamentals",
          topics: [
            {
              id: 1,
              name: "Color Theory",
              videoUrl: "https://www.youtube.com/watch?v=example5",
              description: "Understanding color in design",
            },
          ],
        },
      ],
    },
    additionalInfo: {
      faqs: [],
      tags: ["design", "graphics", "typography", "color"],
    },
  },
  {
    id: 4,
    title: "Learn Invision",
    name: "Learn Invision",
    instructor: {
      name: "Frances Guerrero",
    },
    rating: 5.0,
    enrolled: 20158,
    category: "Design",
    type: "recorded",
    level: "Beginner",
    language: "English",
    courseTime: "25",
    totalLectures: "15",
    price: "79.99",
    discountPrice: "",
    description:
      "<p>Learn Invision prototyping and design collaboration tools for modern UI/UX design.</p>",
    thumbnail:
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=150&h=150&fit=crop&crop=center",
    iconBg: "bg-pink-100 dark:bg-pink-900",
    iconColor: "text-pink-600 dark:text-pink-400",
    media: {
      thumbnail: null,
      thumbnailPreview:
        "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&crop=center",
      videoType: "youtube",
      youtubeUrl: "https://www.youtube.com/watch?v=example6",
      uploadedVideo: null,
      videoPreview: null,
    },
    curriculum: {
      lectures: [
        {
          id: 1,
          name: "Invision Basics",
          topics: [
            {
              id: 1,
              name: "Getting Started with Invision",
              videoUrl: "https://www.youtube.com/watch?v=example7",
              description: "Introduction to Invision interface",
            },
          ],
        },
      ],
    },
    additionalInfo: {
      faqs: [],
      tags: ["invision", "prototyping", "ui", "ux"],
    },
  },
  {
    id: 5,
    title: "JavaScript: Full Understanding",
    name: "JavaScript: Full Understanding",
    instructor: {
      name: "Samuel Bishop",
    },
    rating: 4.5,
    enrolled: 5325,
    category: "Web Development",
    type: "live",
    trainerIds: [103],
    level: "Intermediate",
    language: "English",
    courseTime: "60",
    totalLectures: "40",
    price: "299.99",
    discountPrice: "199.99",
    description:
      "<p>Comprehensive JavaScript course covering ES6+, async programming, and modern JavaScript frameworks.</p>",
    thumbnail:
      "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=150&h=150&fit=crop&crop=center",
    iconBg: "bg-yellow-100 dark:bg-yellow-900",
    iconColor: "text-yellow-600 dark:text-yellow-400",
    media: {
      thumbnail: null,
      thumbnailPreview:
        "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop&crop=center",
      videoType: "youtube",
      youtubeUrl: "https://www.youtube.com/watch?v=example8",
      uploadedVideo: null,
      videoPreview: null,
    },
    curriculum: {
      lectures: [
        {
          id: 1,
          name: "JavaScript Fundamentals",
          topics: [
            {
              id: 1,
              name: "Variables and Data Types",
              videoUrl: "https://www.youtube.com/watch?v=example9",
              description: "Understanding JavaScript data types",
            },
          ],
        },
      ],
    },
    additionalInfo: {
      faqs: [],
      tags: ["javascript", "programming", "es6", "frontend"],
    },
  },
  {
    id: 6,
    title: "Build Responsive Websites with HTML",
    name: "Build Responsive Websites with HTML",
    instructor: {
      name: "Dennis Barrett",
    },
    rating: 4.0,
    enrolled: 8258,
    category: "Web Development",
    type: "recorded",
    level: "Beginner",
    language: "English",
    courseTime: "35",
    totalLectures: "28",
    price: "89.99",
    discountPrice: "69.99",
    description:
      "<p>Learn to build responsive websites using modern HTML5 techniques and best practices.</p>",
    thumbnail:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=150&h=150&fit=crop&crop=center",
    iconBg: "bg-red-100 dark:bg-red-900",
    iconColor: "text-red-600 dark:text-red-400",
    media: {
      thumbnail: null,
      thumbnailPreview:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop&crop=center",
      videoType: "youtube",
      youtubeUrl: "https://www.youtube.com/watch?v=example10",
      uploadedVideo: null,
      videoPreview: null,
    },
    curriculum: {
      lectures: [
        {
          id: 1,
          name: "HTML Fundamentals",
          topics: [
            {
              id: 1,
              name: "HTML Structure",
              videoUrl: "https://www.youtube.com/watch?v=example11",
              description: "Understanding HTML document structure",
            },
          ],
        },
      ],
    },
    additionalInfo: {
      faqs: [],
      tags: ["html", "responsive", "web", "frontend"],
    },
  },
  {
    id: 7,
    title: "Build Websites with CSS",
    name: "Build Websites with CSS",
    instructor: {
      name: "Joan Wallace",
    },
    rating: 5.0,
    enrolled: 17654,
    category: "Web Development",
    type: "recorded",
    level: "Intermediate",
    language: "English",
    courseTime: "45",
    totalLectures: "32",
    price: "129.99",
    discountPrice: "99.99",
    description:
      "<p>Master CSS from basics to advanced concepts including Flexbox, Grid, and modern CSS features.</p>",
    thumbnail:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=center",
    iconBg: "bg-cyan-100 dark:bg-cyan-900",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    media: {
      thumbnail: null,
      thumbnailPreview:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center",
      videoType: "youtube",
      youtubeUrl: "https://www.youtube.com/watch?v=example12",
      uploadedVideo: null,
      videoPreview: null,
    },
    curriculum: {
      lectures: [
        {
          id: 1,
          name: "CSS Fundamentals",
          topics: [
            {
              id: 1,
              name: "CSS Selectors",
              videoUrl: "https://www.youtube.com/watch?v=example13",
              description: "Understanding CSS selectors and specificity",
            },
          ],
        },
      ],
    },
    additionalInfo: {
      faqs: [],
      tags: ["css", "styling", "flexbox", "grid"],
    },
  },
];

export default coursesData2;