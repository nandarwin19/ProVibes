import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const Dropdown = ({
  optionValues,
  onSelect,
  name,
  onChange,
  dynamicText = true,
}) => {
  const [open, setOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(optionValues[0].value);

  const handleSelect = (optionValue) => {
    setOpen(false);
    setSelectedOption(optionValue);
    onSelect && onSelect(optionValue);
    onChange && onChange({ target: { name, value: optionValue } });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center justify-between gap-2 px-4 w-[150px] h-10 rounded-md text-indigo-50 bg-gray-700 hover:bg-gray-700 transition-colors"
      >
        <span className="font-medium text-sm">
          {dynamicText
            ? optionValues.find((option) => option.value === selectedOption)
                ?.label
            : "Select Status"}
        </span>
        <motion.span
          animate={open ? "open" : "closed"}
          variants={{
            open: { rotate: 180 },
            closed: { rotate: 0 },
          }}
        >
          <FiChevronDown />
        </motion.span>
      </button>

      <motion.ul
        initial={{ scaleY: 0 }}
        animate={open ? "open" : "closed"}
        variants={{
          open: { scaleY: 1 },
          closed: { scaleY: 0 },
        }}
        style={{ originY: "top", translateX: "-50%" }}
        className={`${
          open ? "block" : "hidden"
        } absolute top-[39px] w-full left-20 bg-white shadow-lg rounded-md`}
      >
        {optionValues.map((option) => (
          <Option
            key={option.value}
            text={option.label}
            value={option.value}
            onClick={() => handleSelect(option.value)}
          />
        ))}
      </motion.ul>
    </div>
  );
};

const Option = ({ text, onClick }) => (
  <motion.li
    onClick={onClick}
    className="flex items-center gap-2 w-full p-2 text-xs font-medium whitespace-nowrap rounded-md hover:bg-indigo-100 text-slate-700 hover:text-indigo-500 transition-colors cursor-pointer"
  >
    {text}
  </motion.li>
);

export default Dropdown;
