import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GiTreeGrowth, GiPineTree, GiAlmond } from "react-icons/gi";
import { treeOptions } from "./constants";
import Dropdown from "./dropdown";

const Forest = () => {
  const [isFocusing, setIsFocusing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [selectedTree, setSelectedTree] = useState("GiTreeGrowth");

  useEffect(() => {
    let interval = null;
    if (isFocusing && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0 || !isFocusing) {
      setIsFocusing(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isFocusing, timeLeft]);

  const startFocus = () => {
    setIsFocusing(true);
  };

  const stopFocus = () => {
    setIsFocusing(false);
    setTimeLeft(25 * 60);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const TreeIcon = () => {
    switch (selectedTree) {
      case "GiPineTree":
        return <GiPineTree />;
      case "GiAlmond":
        return <GiAlmond />;
      default:
        return <GiTreeGrowth />;
    }
  };

  return (
    <div className="col-span-3 bg-gray-800 flexCenter flex-col shadow-lg text-white rounded-md py-6 h-[340px] w-[250px] relative">
      <motion.div
        className={`text-[70px] ${isFocusing ? "text-green-400" : ""}`}
        animate={{ scale: isFocusing ? 1.5 : 1 }}
        transition={{ duration: 0.5 }}
      >
        <TreeIcon />
      </motion.div>
      <h1 className="text-3xl font-bold my-6">{formatTime(timeLeft)}</h1>

      <Dropdown
        optionValues={treeOptions}
        onSelect={setSelectedTree}
        name="tree"
      />

      <div className="flex space-x-4 mt-8">
        <button
          onClick={startFocus}
          className={`text-sm w-24 h-8 rounded-md ${
            isFocusing
              ? "bg-red-600 hover:bg-red-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
          disabled={isFocusing}
        >
          Start Focus
        </button>
        <button
          onClick={stopFocus}
          className="text-sm w-24 h-8 bg-yellow-600 hover:bg-yellow-700 rounded-md"
          disabled={!isFocusing}
        >
          Stop
        </button>
      </div>
    </div>
  );
};

export default Forest;
