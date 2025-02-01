import React from "react";
import { FaFileMedical } from "react-icons/fa";
import { CiCalendarDate } from "react-icons/ci";
import { RiCopperCoinLine } from "react-icons/ri";
import { TableInputTitles } from "./constants";

const TaskList = ({ tasks, onEditTask, onDeleteTask }) => {
  return (
    <table className="w-full my-4">
      <thead>
        <tr className="grid grid-cols-7 gap-4 py-2 bg-gray-800 text-gray-200">
          {TableInputTitles.map(({ id, title, icon }) => (
            <th
              key={id}
              className={`${
                title === "Name" ? "col-span-2" : "col-span-1"
              } py-4 px-2 flex items-center justify-center gap-2`}
            >
              {icon}
              <p>{title}</p>
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {tasks.map((task, index) => (
          <tr
            key={index}
            className="w-full grid grid-cols-7 gap-4 py-2 border-b border-gray-700 text-gray-200 bg-gray-900"
          >
            <td className="col-span-2 flex items-center justify-start px-4 gap-2 text-sm">
              <FaFileMedical className="text-blue-400" />
              {task.name}
            </td>
            <td className="col-span-1 flex items-center justify-center">
              <p
                className={`w-24 h-6 flexCenter rounded-sm text-sm text-white ${
                  task.status
                    ? task.status === "incomplete"
                      ? "bg-red-600"
                      : task.status === "in progress"
                      ? "bg-blue-600"
                      : "bg-green-600"
                    : ""
                }`}
              >
                {task.status}
              </p>
            </td>
            <td className="col-span-1 flex items-center justify-center gap-1 text-sm">
              <RiCopperCoinLine className="text-yellow-400" />
              {task.coin}
            </td>
            <td className="col-span-1 flex items-center justify-center gap-2 text-sm">
              {task.date && <CiCalendarDate className="text-gray-200" />}
              <p>{task.date}</p>
            </td>
            <td className="col-span-1 flex items-center justify-center">
              <button
                onClick={() => onEditTask(task.name)}
                className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 p-1 rounded-md px-3 text-sm"
              >
                Edit
              </button>
            </td>
            <td className="col-span-1 flex items-center justify-center">
              <button
                onClick={() => onDeleteTask(task.name)}
                className="flex items-center gap-2 bg-red-700 hover:bg-red-800 p-1 rounded-md px-3 text-sm"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TaskList;
