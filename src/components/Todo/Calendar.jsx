import React, { useState } from "react";

const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Helper functions to generate calendar data
const getMonthData = (year, month) => {
  let firstDay = new Date(year, month, 1).getDay();
  firstDay = firstDay === 0 ? 7 : firstDay; // Adjust to Mon-Sun (1-7)
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysArray = new Array(firstDay - 1).fill(null); // Fill start of month with null
  for (let i = 1; i <= daysInMonth; i++) {
    daysArray.push(i);
  }
  return daysArray;
};

const Calendar = ({ sidebarCollapsed }) => {
  const [date, setDate] = useState(new Date());
  const [currentYear, currentMonth] = [date.getFullYear(), date.getMonth()];

  const monthData = getMonthData(currentYear, currentMonth);

  return (
    <div
      className={`mx-auto relative h-auto bg-gray-800 ${
        sidebarCollapsed
          ? "max-w-[calc(1440px - 256)]"
          : "max-w-[calc(1440px - 64px)]"
      } text-white rounded-lg p-8 shadow-lg`}
    >
      <div className="flex justify-between items-center my-4 px-12">
        <button
          className="text-gray-400 hover:text-white"
          onClick={() => setDate(new Date(currentYear, currentMonth - 1, 1))}
        >
          <p className="text-xl">{"<"}</p>
        </button>
        <span className="text-xl">
          {date.toLocaleString("default", { month: "long" })} {currentYear}
        </span>
        <button
          className="text-gray-400 hover:text-white"
          onClick={() => setDate(new Date(currentYear, currentMonth + 1, 1))}
        >
          <p className="text-xl">{">"}</p>
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {daysOfWeek.map((day) => (
          <div
            key={day}
            className="text-center text-xs uppercase text-gray-400"
          >
            <p className="my-4">{day}</p>
          </div>
        ))}
        {monthData.map((day, index) => (
          <div key={index} className="flexCenter">
            <p
              className={`py-2 w-24 text-center flexCenter rounded-full my-2 ${
                day ? "bg-gray-700 hover:bg-gray-600" : "bg-transparent"
              }`}
            >
              {day}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
