import React, { createContext, useContext, useState } from "react";
import { scheduleData as initialScheduleData } from "../data/trainerSchedule";

const ScheduleContext = createContext();

export const useSchedule = () => {
  const context = useContext(ScheduleContext);
  if (!context) {
    throw new Error("useSchedule must be used within a ScheduleProvider");
  }
  return context;
};

export const ScheduleProvider = ({ children }) => {
  const [scheduleData, setScheduleData] = useState(initialScheduleData);

  const addSession = (sessionData) => {
    const newSession = {
      id: Date.now(),
      ...sessionData,
      status: "scheduled",
    };
    setScheduleData((prev) => [...prev, newSession]);
    return newSession;
  };

  const updateSession = (sessionId, updates) => {
    setScheduleData((prev) =>
      prev.map((session) =>
        session.id === sessionId ? { ...session, ...updates } : session
      )
    );
  };

  const deleteSession = (sessionId) => {
    setScheduleData((prev) =>
      prev.filter((session) => session.id !== sessionId)
    );
  };

  const getSessionsForDate = (date) => {
    // Format date in local timezone to avoid UTC conversion issues
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const dateString = `${year}-${month}-${day}`;
    return scheduleData.filter((session) => session.date === dateString);
  };

  const value = {
    scheduleData,
    setScheduleData,
    addSession,
    updateSession,
    deleteSession,
    getSessionsForDate,
  };

  return (
    <ScheduleContext.Provider value={value}>
      {children}
    </ScheduleContext.Provider>
  );
};
