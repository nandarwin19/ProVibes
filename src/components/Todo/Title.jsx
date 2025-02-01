import React, { useState, useEffect } from "react";

const Title = ({ onFilterChange }) => {
  const [activeButton, setActiveButton] = useState("planned");

  const handleButtonClick = (button) => {
    setActiveButton(button);
    onFilterChange(button);
  };

  useEffect(() => {
    handleButtonClick("planned");
  }, []);

  return (
    <div className="title flex justify-between items-center mb-6 text-white">
      <h1 className="text-3xl font-bold">Quests</h1>
      <div className="flex space-x-2">
        <button
          className={`bg-white ${
            activeButton === "planned" ? "font-semibold" : "opacity-70"
          } py-2 rounded-sm w-28 text-sm text-black shadow-xl`}
          onClick={() => handleButtonClick("planned")}
        >
          Planned
        </button>
        <button
          className={`bg-white ${
            activeButton === "all" ? "font-semibold" : "opacity-70"
          } py-2 rounded-sm w-28 text-sm text-black shadow-xl`}
          onClick={() => handleButtonClick("all")}
        >
          All
        </button>
      </div>
    </div>
  );
};

export default Title;