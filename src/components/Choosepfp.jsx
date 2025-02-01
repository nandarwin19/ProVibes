import React, { useState } from "react";
import pfp1 from "../assets/m1.webp";
import pfp2 from "../assets/m2.avif";
import pfp3 from "../assets/m3.jpg";
import pfp4 from "../assets/g1.webp";
import pfp5 from "../assets/g2.png";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const Choosepfp = () => {
  const pfps = [
    {
      id: 1,
      img: pfp1,
    },
    {
      id: 2,
      img: pfp2,
    },
    {
      id: 3,
      img: pfp3,
    },
    {
      id: 4,
      img: pfp4,
    },
    {
      id: 5,
      img: pfp5,
    },
  ];

  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
  };

  return (
    <div className="w-full h-screen max-container padding-container paddingy-container relative">
      <p className="text-3xl text-center font-bold">Choose Your Profile</p>

      <div className="flexCenter w-full h-[85vh]">
        {selectedFile ? (
          <div className="flex items-center justify-center">
            <img
              src={URL.createObjectURL(selectedFile)}
              alt="img"
              className="w-64 h-64 rounded-full object-cover"
            />
          </div>
        ) : (
          <div className="flex items-center justify-evenly flex-wrap space-x-20 my-12">
            {pfps.map((pfp) => (
              <div key={pfp.id}>
                <img
                  src={pfp.img}
                  alt={pfp.id}
                  className="w-56 h-56 rounded-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="text-center absolute bottom-10 right-10">
        <Link to="/browse" className="flexCenter text-gray-900 gap-2">
          <p
            className={`${
              selectedFile ? "font-bold text-xl" : "font-thin text-md"
            }`}
          >
            Next
          </p>
          <FaArrowRight />
        </Link>
      </div>

      <div className="text-center absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <label htmlFor="upload" className="cursor-pointer">
          <input
            type="file"
            id="upload"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Upload Your Image
          </div>
        </label>
      </div>
    </div>
  );
};

export default Choosepfp;
