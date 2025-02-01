import React from "react";
import { FaRegStar } from "react-icons/fa";
import { LuCoins } from "react-icons/lu";
import { BsTrophy } from "react-icons/bs";
import useAuth from "../../utils/useAuth";
import { useSelector } from "react-redux";

const Profile = ({ profile, onImageChange, setImageInput, imageInput }) => {
  const { auth } = useAuth();
  const user = useSelector((store) => store.user);

  return (
    <div className="mb-6">
      {/* User's title */}
      <div className="text-2xl font-bold text-gray-200 mb-2 title">
        {user?.displayName}
      </div>

      <div className="col-span-3 bg-gray-800 shadow-lg text-white rounded-md pb-6 h-[340px] w-[250px] relative">
        <img
          className="w-full h-[170px] object-cover rounded-t-md"
          src={profile.img || "user.jpg"}
          alt="Profile"
          onClick={() => imageInput.click()} // Open file input when clicking the profile image
        />
        <input
          type="file"
          accept="image/*"
          className="hidden"
          ref={(input) => setImageInput(input)}
          onChange={onImageChange}
        />
        <div className="px-4 py-3 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <img
              className="w-10 h-10 object-cover rounded-full border-2 border-gray-600"
              src={profile.img || "user.jpg"}
              alt="Profile"
              onClick={() => imageInput.click()} // Open file input when clicking the profile image
            />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={(input) => setImageInput(input)}
              onChange={onImageChange}
            />
            <h1 className="font-semibold text-lg">{user?.displayName}</h1>
          </div>

          <div className="flexStart gap-2 text-sm my-1">
            <FaRegStar className="text-xl text-yellow-400 font-bold" />
            <p>{`XP: ${profile.xp}/100`}</p>
          </div>
          <div className="flexStart gap-2 text-sm my-1">
            <LuCoins className="text-xl text-yellow-400 font-bold" />
            <p>{`Total Coins: ${profile.totalCoins}`}</p>
          </div>
          <div className="flexStart gap-2 text-sm my-1">
            <BsTrophy className="text-xl text-yellow-400 font-bold" />
            <p>{`Level: ${profile.level}`}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
