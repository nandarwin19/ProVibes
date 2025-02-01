import React, { useState } from "react";
import { FaStream, FaArrowLeft } from "react-icons/fa";
import { SidebarLinks } from "./constants";

const Sidebar = ({ onToggleSidebar }) => {
  const [collapsed, setCollapsed] = useState(true);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
    onToggleSidebar(); // Notify parent about the state change
  };

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 bg-gray-900 text-white z-30 ${
        collapsed ? "w-16" : "w-64"
      } space-y-6 py-7 px-2 transition-all duration-300 ease-in-out flex flex-col`}
    >
      <div className="flex justify-between items-center px-4 pt-24 space-x-2">
        {!collapsed && (
          <div className="flex items-center space-x-4">
            <FaStream className="text-gray-600" />
            <span className="text-2xl font-extrabold">MINDRPG</span>
          </div>
        )}
        <button onClick={toggleSidebar}>
          <FaArrowLeft />
        </button>
      </div>

      <nav>
        {SidebarLinks.map((link) => (
          <a
            key={link.id}
            href={link.hrefLink}
            className="flexStart px-4 py-3 rounded-md hover:bg-gray-700 space-x-4"
          >
            {React.cloneElement(link.icon, { className: "inline-block" })}
            {!collapsed && <span className="align-middle">{link.title}</span>}
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
