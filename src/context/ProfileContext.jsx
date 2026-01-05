import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import api from "../utils/api";
import { useAuth } from "./AuthContext";

const ProfileContext = createContext();

export const useProfile = () => {
  return useContext(ProfileContext);
};

export const ProfileProvider = ({ children }) => {
  const { user, userRole, isAuthenticated } = useAuth();

  const getInitialProfile = useCallback(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      return JSON.parse(savedProfile);
    }
    return {
      name: "Scott M.",
      profileImage: "https://randomuser.me/api/portraits/men/32.jpg",
      email: "scott@example.com",
      bio: "Web developer and coding enthusiast",
    };
  }, []);

  const [profile, setProfile] = useState(getInitialProfile);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const profilesPath = useMemo(() => {
    const role = (userRole || "").toLowerCase();
    if (role === "trainer") return "/profiles/trainers/";
    if (role === "student") return "/profiles/students/";
    if (role === "counselor" || role === "counsellor") return "/profiles/counsellors/";
    if (role === "admin") return "/profiles/counsellors/";
    return null;
  }, [userRole]);

  const normalizeProfile = useCallback(
    (backendProfile) => {
      const localProfile = getInitialProfile();
      const authFirstName = user?.first_name || "";
      const authLastName = user?.last_name || "";
      const authName = [authFirstName, authLastName].filter(Boolean).join(" ").trim();
      const authEmail = user?.email || "";

      const backendUser =
        backendProfile?.user && typeof backendProfile.user === "object"
          ? backendProfile.user
          : null;
      const backendName =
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

      const backendEmail =
        backendProfile?.email || (backendUser ? backendUser?.email : "") || "";

      const backendBio =
        backendProfile?.bio ||
        backendProfile?.about ||
        backendProfile?.description ||
        "";

      const backendImage =
        backendProfile?.profile_image ||
        backendProfile?.profileImage ||
        backendProfile?.avatar ||
        backendProfile?.image ||
        "";

      return {
        id: backendProfile?.id,
        name: backendName || authName || localProfile?.name || "",
        profileImage: backendImage || localProfile?.profileImage || "",
        email: backendEmail || authEmail || localProfile?.email || "",
        bio: backendBio || localProfile?.bio || "",
        backend: backendProfile || null,
      };
    },
    [getInitialProfile, user]
  );

  const pickFirstProfile = useCallback((data) => {
    if (Array.isArray(data)) return data[0] || null;
    if (data?.results && Array.isArray(data.results)) return data.results[0] || null;
    if (data && typeof data === "object") return data;
    return null;
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!isAuthenticated || !profilesPath) return null;
    setIsLoading(true);
    setError("");
    try {
      const res = await api.get(profilesPath);
      const picked = pickFirstProfile(res.data);
      if (!picked) {
        return null;
      }
      const normalized = normalizeProfile(picked);
      setProfile(normalized);
      localStorage.setItem("userProfile", JSON.stringify(normalized));
      window.dispatchEvent(new Event("profileUpdated"));
      return normalized;
    } catch (err) {
      const detail = err?.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Failed to load profile.");
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, normalizeProfile, pickFirstProfile, profilesPath]);

  // Listen for storage events to sync across tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'userProfile') {
        const newProfile = e.newValue ? JSON.parse(e.newValue) : getInitialProfile();
        setProfile(newProfile);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [getInitialProfile]);

  useEffect(() => {
    if (!isAuthenticated) return;
    refreshProfile();
  }, [isAuthenticated, refreshProfile, userRole]);

  useEffect(() => {
    if (!user) return;
    setProfile((prev) => {
      const next = { ...(prev || getInitialProfile()) };
      if (!next.email && user.email) next.email = user.email;
      const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ").trim();
      if ((!next.name || next.name === "Scott M.") && fullName) next.name = fullName;
      return next;
    });
  }, [getInitialProfile, user]);

  const updateProfile = useCallback(
    async (updates) => {
      const optimistic = {
        ...(profile || getInitialProfile()),
        ...updates,
      };

      setProfile(optimistic);
      localStorage.setItem("userProfile", JSON.stringify(optimistic));
      window.dispatchEvent(new Event("profileUpdated"));

      if (!isAuthenticated || !profilesPath || !optimistic?.id || !optimistic?.backend) {
        return optimistic;
      }

      const payload = {};
      const backend = optimistic.backend;

      if (typeof updates?.bio === "string") {
        if (Object.prototype.hasOwnProperty.call(backend, "bio")) payload.bio = updates.bio;
        else if (Object.prototype.hasOwnProperty.call(backend, "about")) payload.about = updates.bio;
        else if (Object.prototype.hasOwnProperty.call(backend, "description"))
          payload.description = updates.bio;
      }

      if (typeof updates?.profileImage === "string") {
        if (Object.prototype.hasOwnProperty.call(backend, "profile_image"))
          payload.profile_image = updates.profileImage;
        else if (Object.prototype.hasOwnProperty.call(backend, "profileImage"))
          payload.profileImage = updates.profileImage;
        else if (Object.prototype.hasOwnProperty.call(backend, "avatar"))
          payload.avatar = updates.profileImage;
        else if (Object.prototype.hasOwnProperty.call(backend, "image"))
          payload.image = updates.profileImage;
      }

      if (typeof updates?.name === "string") {
        if (Object.prototype.hasOwnProperty.call(backend, "name")) payload.name = updates.name;
        else if (Object.prototype.hasOwnProperty.call(backend, "full_name"))
          payload.full_name = updates.name;
      }

      if (typeof updates?.email === "string") {
        if (Object.prototype.hasOwnProperty.call(backend, "email")) payload.email = updates.email;
      }

      if (Object.keys(payload).length === 0) {
        return optimistic;
      }

      setIsLoading(true);
      setError("");
      try {
        const res = await api.patch(`${profilesPath}${optimistic.id}/`, payload);
        const normalized = normalizeProfile(res.data);
        setProfile(normalized);
        localStorage.setItem("userProfile", JSON.stringify(normalized));
        window.dispatchEvent(new Event("profileUpdated"));
        return normalized;
      } catch (err) {
        const detail = err?.response?.data?.detail;
        setError(typeof detail === "string" ? detail : "Failed to update profile.");
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [getInitialProfile, isAuthenticated, normalizeProfile, profile, profilesPath]
  );

  const value = {
    profile,
    updateProfile,
    refreshProfile,
    isLoading,
    error,
  };

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
};
