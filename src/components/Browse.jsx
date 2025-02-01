import React, { useState } from "react";
import Header from "./Header";
import TaskTable from "./Todo/TaskTable";
import Sidebar from "./Todo/Sidebar";
import Calendar from "./Todo/Calendar";
import Graph from "./Todo/Graph";

const Browse = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className={`bg-gray-900 min-h-screen w-full text-gray-200 flex`}>
      <Header />

      <Sidebar onToggleSidebar={handleToggleSidebar} />

      <div
        className={`flex-2 space-y-12 p-12 ${
          sidebarCollapsed ? "ml-64" : "ml-14"
        }`}
      >
        <TaskTable sidebarCollapsed={sidebarCollapsed} />

        <Calendar sidebarCollapsed={sidebarCollapsed} />
        <Graph sidebarCollapsed={sidebarCollapsed} />
      </div>
    </div>
  );
};

export default Browse;
