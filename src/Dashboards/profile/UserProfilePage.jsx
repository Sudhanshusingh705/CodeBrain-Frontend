import {
  FiSearch,
  FiPlus,
  FiUser,
  FiUsers,
  FiBookOpen,
  FiUserCheck,
  FiEdit3,
  FiTrash2,
  FiX,
  FiMail,
  FiPhone,
  FiCalendar,
  FiFilter,
  FiUserPlus,
  FiMoreHorizontal,
  FiEye,
  FiShoppingCart,
} from "react-icons/fi";
import { useDarkMode } from "../../context/DarkModeContext";
import { useCallback, useEffect, useMemo, useState } from "react";
import { studentCourses, users as initialUser } from "../../data/userProfile";
import api from "../../utils/api";


const UserProfilePage = ({ onNavigateHome }) => {
  useDarkMode();

  const [users, setUsers] = useState([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState("");

  // State management
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [showUserModal, setShowUserModal] = useState(false);
  const [showCoursesModal, setShowCoursesModal] = useState(false);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // User form data
  const [userFormData, setUserFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "student",
    status: "active",
    password: "",
  });

  const profilesEndpoints = useMemo(
    () => ({
      student: "/profiles/students/",
      trainer: "/profiles/trainers/",
      counselor: "/profiles/counsellors/",
    }),
    []
  );

  const normalizeBackendProfile = useCallback((backendProfile, role) => {
    const backendUser =
      backendProfile?.user && typeof backendProfile.user === "object"
        ? backendProfile.user
        : null;

    const fullName =
      backendProfile?.name ||
      backendProfile?.full_name ||
      [backendProfile?.first_name, backendProfile?.last_name]
        .filter(Boolean)
        .join(" ")
        .trim() ||
      (backendUser
        ? [backendUser?.first_name, backendUser?.last_name]
            .filter(Boolean)
            .join(" ")
            .trim()
        : "");

    const email =
      backendProfile?.email || (backendUser ? backendUser?.email : "") || "";

    const phone =
      backendProfile?.phone ||
      backendProfile?.phone_number ||
      backendProfile?.mobile ||
      backendProfile?.mobile_number ||
      "";

    const created =
      backendProfile?.created_at ||
      backendProfile?.createdAt ||
      backendProfile?.date_joined ||
      (backendUser ? backendUser?.date_joined : null) ||
      null;
    const joinDate = created
      ? new Date(created).toISOString().split("T")[0]
      : new Date().toISOString().split("T")[0];

    const statusRaw =
      backendProfile?.status ??
      backendProfile?.is_active ??
      (backendUser ? backendUser?.is_active : null);
    const status =
      typeof statusRaw === "string"
        ? statusRaw.toLowerCase() === "inactive"
          ? "inactive"
          : "active"
        : typeof statusRaw === "boolean"
        ? statusRaw
          ? "active"
          : "inactive"
        : "active";

    const backendId =
      backendProfile?.id ??
      backendProfile?.pk ??
      backendProfile?.profile_id ??
      null;
    const id = backendId != null ? `${role}:${backendId}` : `${role}:${email}`;

    return {
      id,
      backendId,
      name: fullName || email || "Unknown",
      email,
      phone,
      role,
      status,
      joinDate,
      avatar: null,
      backend: backendProfile || null,
    };
  }, []);

  const extractList = useCallback((data) => {
    if (Array.isArray(data)) return data;
    if (data?.results && Array.isArray(data.results)) return data.results;
    return [];
  }, []);

  const fetchAllProfiles = useCallback(async () => {
    setIsLoadingUsers(true);
    setUsersError("");

    const roles = ["student", "trainer", "counselor"];
    const results = await Promise.allSettled(
      roles.map((role) => api.get(profilesEndpoints[role]))
    );

    const nextUsers = [];
    const failures = [];

    results.forEach((result, idx) => {
      const role = roles[idx];
      if (result.status === "fulfilled") {
        const list = extractList(result.value.data);
        nextUsers.push(...list.map((p) => normalizeBackendProfile(p, role)));
      } else {
        failures.push(role);
      }
    });

    if (nextUsers.length > 0) setUsers(nextUsers);
    else setUsers(initialUser);

    if (failures.length > 0 && nextUsers.length === 0) {
      setUsersError(`Failed to load profiles (${failures.join(", ")}).`);
    } else if (failures.length > 0) {
      setUsersError("Some profiles could not be loaded.");
    }

    setIsLoadingUsers(false);
  }, [extractList, normalizeBackendProfile, profilesEndpoints]);

  useEffect(() => {
    fetchAllProfiles();
  }, [fetchAllProfiles]);

  // Role options
  const roleOptions = [
    { value: "student", label: "Student", icon: FiBookOpen },
    { value: "trainer", label: "Trainer", icon: FiUserCheck },
    { value: "counselor", label: "Counselor", icon: FiUser },
  ];

  // Calculate statistics
  const totalUsers = users.length;
  const totalStudents = users.filter((user) => user.role === "student").length;
  const totalTrainers = users.filter((user) => user.role === "trainer").length;
  const totalCounselors = users.filter(
    (user) => user.role === "counselor"
  ).length;

  // Filter users based on search and role
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === "all" || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  // User management functions
  const openAddUserModal = () => {
    setIsEditMode(false);
    setEditingUser(null);
    setUserFormData({
      name: "",
      email: "",
      phone: "",
      role: "student",
      status: "active",
      password: "",
    });
    setShowUserModal(true);
  };

  const openEditUserModal = (user) => {
    setIsEditMode(true);
    setEditingUser(user);
    setUserFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
      password: "", // Don't populate password when editing
    });
    setShowUserModal(true);
  };

  const openCoursesModal = (student) => {
    setViewingStudent(student);
    setShowCoursesModal(true);
  };

  const buildUpdatePayload = useCallback((backend, updates) => {
    if (!backend || typeof backend !== "object") return null;
    const payload = {};

    if (typeof updates?.name === "string") {
      if (Object.prototype.hasOwnProperty.call(backend, "name"))
        payload.name = updates.name;
      else if (Object.prototype.hasOwnProperty.call(backend, "full_name"))
        payload.full_name = updates.name;
    }

    if (typeof updates?.email === "string") {
      if (Object.prototype.hasOwnProperty.call(backend, "email"))
        payload.email = updates.email;
    }

    if (typeof updates?.phone === "string") {
      if (Object.prototype.hasOwnProperty.call(backend, "phone"))
        payload.phone = updates.phone;
      else if (Object.prototype.hasOwnProperty.call(backend, "phone_number"))
        payload.phone_number = updates.phone;
      else if (Object.prototype.hasOwnProperty.call(backend, "mobile"))
        payload.mobile = updates.phone;
      else if (Object.prototype.hasOwnProperty.call(backend, "mobile_number"))
        payload.mobile_number = updates.phone;
    }

    if (typeof updates?.status === "string") {
      if (Object.prototype.hasOwnProperty.call(backend, "status"))
        payload.status = updates.status;
      else if (Object.prototype.hasOwnProperty.call(backend, "is_active"))
        payload.is_active = updates.status === "active";
    }

    return payload;
  }, []);

  const buildCreatePayload = useCallback((data) => {
    const payload = {
      name: data.name?.trim(),
      email: data.email?.trim(),
    };

    if (data.phone?.trim()) payload.phone = data.phone.trim();
    if (data.status) payload.status = data.status;
    if (data.password) payload.password = data.password;

    return payload;
  }, []);

  const handleUserSubmit = async () => {
    // Validation
    const isValidForm =
      userFormData.name.trim() &&
      userFormData.email.trim() &&
      (isEditMode ||
        (userFormData.password && userFormData.password.length >= 6));

    if (isValidForm && !isSubmitting) {
      setIsSubmitting(true);
      setUsersError("");
      try {
        if (isEditMode && editingUser) {
          const endpoint = profilesEndpoints[editingUser.role];
          const backendId = editingUser.backendId;
          const backend = editingUser.backend;

          if (!endpoint || backendId == null || !backend) {
            const fallbackUpdated = { ...editingUser, ...userFormData };
            delete fallbackUpdated.password;
            setUsers((prev) =>
              prev.map((u) => (u.id === editingUser.id ? fallbackUpdated : u))
            );
            setShowUserModal(false);
            return;
          }

          const payload = buildUpdatePayload(backend, userFormData);
          if (!payload || Object.keys(payload).length === 0) {
            setShowUserModal(false);
            return;
          }

          const res = await api.patch(`${endpoint}${backendId}/`, payload);
          const normalized = normalizeBackendProfile(res.data, editingUser.role);
          setUsers((prev) =>
            prev.map((u) => (u.id === editingUser.id ? normalized : u))
          );
          setShowUserModal(false);
          return;
        }

        const role = userFormData.role;
        const endpoint = profilesEndpoints[role];

        if (!endpoint) {
          const newUser = {
            id: `${role}:${Date.now()}`,
            backendId: null,
            ...userFormData,
            joinDate: new Date().toISOString().split("T")[0],
            avatar: null,
            backend: null,
          };
          delete newUser.password;
          setUsers((prev) => [newUser, ...prev]);
          setShowUserModal(false);
          return;
        }

        const payload = buildCreatePayload(userFormData);
        const res = await api.post(endpoint, payload);
        const normalized = normalizeBackendProfile(res.data, role);
        setUsers((prev) => [normalized, ...prev]);
        setShowUserModal(false);
      } catch (err) {
        const detail = err?.response?.data?.detail;
        setUsersError(
          typeof detail === "string" ? detail : "Failed to save user."
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const deleteUser = async (userId) => {
    const target = users.find((u) => u.id === userId);
    if (!target) return;
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    setUsersError("");
    try {
      const endpoint = profilesEndpoints[target.role];
      if (endpoint && target.backendId != null) {
        await api.delete(`${endpoint}${target.backendId}/`);
      }
      setUsers((prev) => prev.filter((u) => u.id !== userId));
    } catch (err) {
      const detail = err?.response?.data?.detail;
      setUsersError(
        typeof detail === "string" ? detail : "Failed to delete user."
      );
    }
  };

  // Helper functions for styling
  const getRoleIcon = (role) => {
    const roleOption = roleOptions.find((option) => option.value === role);
    return roleOption ? roleOption.icon : FiUser;
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "student":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200";
      case "trainer":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      case "counselor":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
    }
  };

  const getStatusColor = (status) => {
    return status === "active"
      ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200"
      : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200";
  };

  const getCourseStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200";
      case "not-started":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200";
    }
  };

  const getCourseStatusText = (status) => {
    switch (status) {
      case "completed":
        return "Completed";
      case "in-progress":
        return "In Progress";
      case "not-started":
        return "Not Started";
      default:
        return "Unknown";
    }
  };

  // User card component for mobile view
  const UserCard = ({ user }) => {
    const RoleIcon = getRoleIcon(user.role);
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 space-y-4">
        {/* Card Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                {user.name}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {user.email}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {user.role === "student" && (
              <button
                onClick={() => openCoursesModal(user)}
                className="p-2 text-gray-400 hover:text-green-600 rounded-lg"
                title="View purchased courses"
              >
                <FiEye size={16} />
              </button>
            )}
            <button
              onClick={() => openEditUserModal(user)}
              className="p-2 text-gray-400 hover:text-blue-600 rounded-lg"
              title="Edit user"
            >
              <FiEdit3 size={16} />
            </button>
            <button
              onClick={() => deleteUser(user.id)}
              className="p-2 text-gray-400 hover:text-red-600 rounded-lg"
              title="Delete user"
            >
              <FiTrash2 size={16} />
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-3 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 dark:text-gray-400">Role</span>
            <span
              className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(
                user.role
              )}`}
            >
              <RoleIcon size={12} />
              <span className="capitalize">{user.role}</span>
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 dark:text-gray-400">Status</span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-full ${getStatusColor(
                user.status
              )}`}
            >
              {user.status}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 dark:text-gray-400">Contact</span>
            <span className="text-gray-900 dark:text-white">
              {user.phone || "N/A"}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 dark:text-gray-400">Join Date</span>
            <span className="text-gray-900 dark:text-white">
              {new Date(user.joinDate).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors">
      {usersError ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="rounded-lg border border-red-200 bg-red-50 text-red-800 dark:border-red-900/30 dark:bg-red-900/20 dark:text-red-200 px-4 py-3 text-sm">
            {usersError}
          </div>
        </div>
      ) : null}

      {/* User Modal */}
      {showUserModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {isEditMode ? "Edit User" : "Add New User"}
              </h3>
              <button
                onClick={() => setShowUserModal(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <FiX className="text-gray-500 dark:text-gray-400" size={20} />
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-4">
                {/* Form fields... */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={userFormData.name}
                    onChange={(e) =>
                      setUserFormData({ ...userFormData, name: e.target.value })
                    }
                    placeholder="Enter full name"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={userFormData.email}
                    onChange={(e) =>
                      setUserFormData({
                        ...userFormData,
                        email: e.target.value,
                      })
                    }
                    placeholder="Enter email address"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={userFormData.phone}
                    onChange={(e) =>
                      setUserFormData({
                        ...userFormData,
                        phone: e.target.value,
                      })
                    }
                    placeholder="Enter phone number"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Role *
                  </label>
                  <select
                    value={userFormData.role}
                    onChange={(e) =>
                      setUserFormData({ ...userFormData, role: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  >
                    {roleOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Status
                  </label>
                  <select
                    value={userFormData.status}
                    onChange={(e) =>
                      setUserFormData({
                        ...userFormData,
                        status: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                {!isEditMode && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Password *
                    </label>
                    <input
                      type="password"
                      value={userFormData.password}
                      onChange={(e) =>
                        setUserFormData({
                          ...userFormData,
                          password: e.target.value,
                        })
                      }
                      placeholder="Enter password"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all"
                      required={!isEditMode}
                      minLength="6"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Password must be at least 6 characters long
                    </p>
                  </div>
                )}
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowUserModal(false)}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUserSubmit}
                  disabled={
                    !userFormData.name.trim() ||
                    !userFormData.email.trim() ||
                    (!isEditMode &&
                      (!userFormData.password ||
                        userFormData.password.length < 6)) ||
                    isSubmitting
                  }
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  {isSubmitting
                    ? "Saving..."
                    : isEditMode
                    ? "Update User"
                    : "Add User"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Student Courses Modal */}
      {showCoursesModal && viewingStudent && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Purchased Courses
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {viewingStudent.name} - {viewingStudent.email}
                </p>
              </div>
              <button
                onClick={() => {
                  setShowCoursesModal(false);
                  setViewingStudent(null);
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <FiX className="text-gray-500 dark:text-gray-400" size={20} />
              </button>
            </div>
            <div className="p-4 sm:p-6">
              {studentCourses[viewingStudent.id] &&
              studentCourses[viewingStudent.id].length > 0 ? (
                <div className="space-y-4">
                  {studentCourses[viewingStudent.id].map((course) => (
                    <div
                      key={course.id}
                      className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-600"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <FiBookOpen
                              className="text-blue-600 dark:text-blue-400"
                              size={20}
                            />
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                              {course.title}
                            </h4>
                          </div>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center gap-1">
                              <FiShoppingCart size={14} />
                              <span>
                                Purchased:{" "}
                                {new Date(
                                  course.purchaseDate
                                ).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span>Price: {course.price}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-3">
                          <span
                            className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getCourseStatusColor(
                              course.status
                            )}`}
                          >
                            {getCourseStatusText(course.status)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Course Summary */}
                  <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center">
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {studentCourses[viewingStudent.id].length}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Total Courses
                        </p>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center">
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                          {
                            studentCourses[viewingStudent.id].filter(
                              (c) => c.status === "completed"
                            ).length
                          }
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Completed
                        </p>
                      </div>
                      <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center">
                        <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                          $
                          {studentCourses[viewingStudent.id].reduce(
                            (total, course) =>
                              total + parseInt(course.price.replace("$", "")),
                            0
                          )}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Total Spent
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <FiBookOpen
                    className="mx-auto text-gray-400 dark:text-gray-500"
                    size={48}
                  />
                  <h4 className="text-lg font-medium text-gray-900 dark:text-white mt-4">
                    No courses purchased
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    This student hasn't purchased any courses yet.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              User Management
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Manage all users in the system.
            </p>
          </div>
          <button
            onClick={openAddUserModal}
            className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm w-full sm:w-auto"
          >
            <FiUserPlus size={20} />
            <span>Add User</span>
          </button>
        </div>

        {isLoadingUsers ? (
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Loading profiles...
          </div>
        ) : null}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Cards remain the same as they were already responsive */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Users
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {totalUsers}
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
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Students
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {totalStudents}
                </p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <FiBookOpen
                  className="text-green-600 dark:text-green-400"
                  size={20}
                />
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Trainers
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {totalTrainers}
                </p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <FiUserCheck
                  className="text-purple-600 dark:text-purple-400"
                  size={20}
                />
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Counselors
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {totalCounselors}
                </p>
              </div>
              <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <FiUser
                  className="text-orange-600 dark:text-orange-400"
                  size={20}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-5 mb-4 sm:mb-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="relative flex-1">
              <FiSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Roles</option>
              <option value="student">Students</option>
              <option value="trainer">Trainers</option>
              <option value="counselor">Counselors</option>
            </select>
          </div>
        </div>

        {/* Users List Container */}
        <div>
          {filteredUsers.length === 0 ? (
            <div className="text-center py-16">
              <FiUsers
                className="mx-auto text-gray-400 dark:text-gray-500"
                size={48}
              />
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mt-4">
                No users found
              </h4>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Try adjusting your search or filter.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile: Card View */}
              <div className="md:hidden space-y-4">
                {filteredUsers.map((user) => (
                  <UserCard key={user.id} user={user} />
                ))}
              </div>

              {/* Desktop: Table View */}
              <div className="hidden md:block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                          User
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                          Role
                        </th>
                        <th className="hidden lg:table-cell px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                          Contact
                        </th>
                        <th className="hidden xl:table-cell px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                          Join Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {filteredUsers.map((user) => {
                        const RoleIcon = getRoleIcon(user.role);
                        return (
                          <tr
                            key={user.id}
                            className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                  {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                                    {user.name}
                                  </div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">
                                    {user.email}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(
                                  user.role
                                )}`}
                              >
                                <RoleIcon size={12} />
                                <span className="capitalize">{user.role}</span>
                              </span>
                            </td>
                            <td className="hidden lg:table-cell px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                              {user.phone || "N/A"}
                            </td>
                            <td className="hidden xl:table-cell px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                              {new Date(user.joinDate).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                                  user.status
                                )}`}
                              >
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <div className="flex items-center justify-end space-x-2">
                                {user.role === "student" && (
                                  <button
                                    onClick={() => openCoursesModal(user)}
                                    className="p-2 text-gray-400 hover:text-green-600 rounded-lg"
                                    title="View purchased courses"
                                  >
                                    <FiEye size={16} />
                                  </button>
                                )}
                                <button
                                  onClick={() => openEditUserModal(user)}
                                  className="p-2 text-gray-400 hover:text-blue-600 rounded-lg"
                                  title="Edit user"
                                >
                                  <FiEdit3 size={16} />
                                </button>
                                <button
                                  onClick={() => deleteUser(user.id)}
                                  className="p-2 text-gray-400 hover:text-red-600 rounded-lg"
                                  title="Delete user"
                                >
                                  <FiTrash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
