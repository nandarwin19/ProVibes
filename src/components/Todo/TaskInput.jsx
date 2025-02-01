import React, { useState } from "react";
import { motion } from "framer-motion";
import { coinOptions, statusOptions } from "./constants";
import Dropdown from "./dropdown";

const TaskInput = ({ newTask, onInputChange, onAddTask }) => {

  const reset = (e) => {
    e.preventDefault();
    onAddTask();
    // setChangeLabel(!changeLabel);
  };

  return (
    <div className="grid grid-cols-6 gap-2 relative bg-gray-800 p-4 rounded-md">
      <motion.input
        type="text"
        name="name"
        placeholder="Task Name"
        value={newTask.name}
        onChange={onInputChange}
        className="col-span-2 py-2 px-4 bg-gray-700 text-gray-300 rounded-md outline-none placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        autoComplete="off"
        whileHover={{
          scale: 1.02,
          boxShadow: "0px 0px 8px rgb(255 255 255 / 50%)",
        }}
      />

      <Dropdown
        optionValues={statusOptions}
        onSelect={(value) =>
          onInputChange({ target: { name: "status", value } })
        }
        name="status"
        value={newTask.status}
        reset={reset}
      />

      <Dropdown
        optionValues={coinOptions}
        onSelect={(value) => onInputChange({ target: { name: "coin", value } })}
        name="coin"
        value={newTask.coin}
        reset={reset}
      />

      <motion.input
        type="date"
        name="date"
        value={newTask.date}
        onChange={onInputChange}
        className="col-span-1 bg-gray-700 text-gray-300 rounded-md py-2 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
        whileHover={{
          scale: 1.02,
          boxShadow: "0px 0px 8px rgb(255 255 255 / 50%)",
        }}
      />

      <div className="col-span-1">
        <motion.button
          onClick={reset}
          className="w-full bg-blue-600 text-white rounded-md py-2 px-4 focus:outline-none shadow-lg hover:bg-blue-700 transition-all duration-300"
          whileHover={{
            scale: 1.05,
          }}
        >
          Add Task
        </motion.button>
      </div>
    </div>
  );
};

export default TaskInput;
