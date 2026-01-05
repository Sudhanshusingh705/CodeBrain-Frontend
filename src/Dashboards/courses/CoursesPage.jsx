// CoursesPage.js
import React, { useState } from "react";
import { FiSearch, FiPlus, FiEdit, FiTrash2, FiStar } from "react-icons/fi";
import coursesData2 from "../../data/coursesData2"; // Importing the new dataset

const CoursesPage = ({ onCreateCourse, onEditCourse }) => {
  const [courses, setCourses] = useState(coursesData2);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  // Search functionality
  const filteredCourses = courses.filter(
    (course) =>
      (course.title || course.name)
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      course.instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort functionality
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    if (sortBy === "instructor") {
      aValue = a.instructor.name;
      bValue = b.instructor.name;
    } else if (sortBy === "name") {
      // Use title if available, otherwise fall back to name
      aValue = a.title || a.name;
      bValue = b.title || b.name;
    }

    if (typeof aValue === "string") {
      return sortOrder === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
  });

  // Handle sort change
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  // Render star rating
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

  const handleEdit = (courseId) => {
    const courseToEdit = courses.find((course) => course.id === courseId);

    if (courseToEdit && onEditCourse) {
      // Call the onEditCourse prop with the complete course data
      onEditCourse(courseToEdit);
    } else {
      console.log("Edit course:", courseId);
      if (!courseToEdit) {
        alert("Course not found!");
      } else if (!onEditCourse) {
        alert(
          "Edit functionality not implemented yet. Please ensure onEditCourse prop is passed to CoursesPage component."
        );
      }
    }
  };

  const handleDelete = (courseId) => {
    console.log("Delete course:", courseId);
    // Add delete functionality here
    setCourses(courses.filter((course) => course.id !== courseId));
  };

  return (
    <div className="p-4 lg:p-8 text-gray-800 dark:text-white font-sans transition-colors">
      {/* Header with title and create button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-1">
            Courses
          </h1>
        </div>
        <button
          onClick={onCreateCourse}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          <FiPlus size={20} />
          <span>Create a Course</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-2">
            Total Courses
          </h3>
          <p className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">
            {courses.length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-2">
            Total Students
          </h3>
          <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">
            {courses
              .reduce((total, course) => total + course.enrolled, 0)
              .toLocaleString()}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors sm:col-span-2 lg:col-span-1">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-2">
            Average Rating
          </h3>
          <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">
            {(
              courses.reduce((total, course) => total + course.rating, 0) /
              courses.length
            ).toFixed(1)}
          </p>
        </div>
      </div>

      {/* Search and Sort Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 mb-6 transition-colors">
        <div className="flex flex-col space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <FiSearch
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
              size={20}
            />
            <input
              type="text"
              placeholder="Search courses, instructors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            />
          </div>

          {/* Sort Dropdown */}
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split("-");
              setSortBy(field);
              setSortOrder(order);
            }}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          >
            <option value="name-asc">Name A-Z</option>
            <option value="name-desc">Name Z-A</option>
            <option value="instructor-asc">Instructor A-Z</option>
            <option value="instructor-desc">Instructor Z-A</option>
            <option value="rating-desc">Rating High-Low</option>
            <option value="rating-asc">Rating Low-High</option>
            <option value="enrolled-desc">Most Enrolled</option>
            <option value="enrolled-asc">Least Enrolled</option>
          </select>
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
        {/* Desktop Table Header - Hidden on Mobile */}
        <div className="hidden md:block bg-gray-800 dark:bg-gray-900 text-white px-6 py-4">
          <div className="grid grid-cols-12 gap-4 font-medium">
            <div className="col-span-4">Course Name</div>
            <div className="col-span-2">Instructor</div>
            <div className="col-span-2">Rating</div>
            <div className="col-span-2">Enrolled</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="block md:hidden bg-gray-800 dark:bg-gray-900 text-white px-4 py-3">
          <h2 className="font-medium">Courses ({sortedCourses.length})</h2>
        </div>

        {/* Table Body / Cards */}
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {sortedCourses.length === 0 ? (
            <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
              No courses found matching your search.
            </div>
          ) : (
            sortedCourses.map((course) => (
              <div
                key={course.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                {/* Desktop Table Row */}
                <div className="hidden md:block px-6 py-4">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    {/* Course Name with Thumbnail */}
                    <div className="col-span-4 flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={course.thumbnail}
                          alt={course.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-medium text-gray-800 dark:text-white text-base truncate">
                          {course.title || course.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                          {course.category}
                        </p>
                      </div>
                    </div>

                    {/* Instructor */}
                    <div className="col-span-2">
                      <span className="text-gray-800 dark:text-white text-sm">
                        {course.instructor.name}
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="col-span-2 flex items-center space-x-1">
                      <div className="flex items-center">
                        {renderStars(course.rating)}
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                        ({course.rating})
                      </span>
                    </div>

                    {/* Enrolled */}
                    <div className="col-span-2 text-gray-800 dark:text-white">
                      {course.enrolled.toLocaleString()}
                    </div>

                    {/* Actions */}
                    <div className="col-span-2 flex space-x-2 justify-end">
                      <button
                        onClick={() => handleEdit(course.id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-medium transition-colors flex items-center space-x-1"
                      >
                        <FiEdit size={14} />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(course.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm font-medium transition-colors flex items-center space-x-1"
                      >
                        <FiTrash2 size={14} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mobile Card Layout */}
                <div className="block md:hidden p-4">
                  <div className="flex items-start space-x-3">
                    {/* Course Thumbnail */}
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={course.thumbnail}
                        alt={course.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Course Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 dark:text-white text-base mb-1">
                        {course.title || course.name}
                      </h3>

                      <div className="space-y-2 text-sm">
                        <p className="text-gray-600 dark:text-gray-400">
                          <span className="font-medium">Instructor:</span>{" "}
                          {course.instructor.name}
                        </p>

                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-1">
                            {renderStars(course.rating)}
                            <span className="text-gray-600 dark:text-gray-400 ml-1">
                              ({course.rating})
                            </span>
                          </div>
                          <span className="text-gray-600 dark:text-gray-400">
                            {course.enrolled.toLocaleString()} students
                          </span>
                        </div>

                        <p className="text-gray-500 dark:text-gray-500">
                          {course.category}
                        </p>
                      </div>

                      {/* Mobile Actions */}
                      <div className="flex space-x-2 mt-3">
                        <button
                          onClick={() => handleEdit(course.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded text-sm font-medium transition-colors flex items-center space-x-1"
                        >
                          <FiEdit size={12} />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(course.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded text-sm font-medium transition-colors flex items-center space-x-1"
                        >
                          <FiTrash2 size={12} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Course Statistics */}
    </div>
  );
};

export default CoursesPage;