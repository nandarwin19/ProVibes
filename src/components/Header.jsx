import React from "react";
import { useSelector } from "react-redux";
import useAuth from "../utils/useAuth";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { auth } = useAuth();
  const user = useSelector((store) => store.user);
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        // Handle successful sign out
      })
      .catch((error) => {
        // An error happened.
        console.error("Sign-out error:", error);
        navigate("/error");
      });
  };

  const userImage =
    user && user.photoURL ? (
      <img
        src={user.photoURL}
        alt="userLogo"
        className="w-16 h-16 object-cover rounded-full border-2 border-gray-600"
      />
    ) : (
      <img
        src="https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
        alt="userLogo"
        className="w-16 h-16 object-cover rounded-full border-2 border-gray-600"
      />
    );

  return (
    <div className="w-full h-auto fixed top-0 z-40 transparent">
      <div className="max-w-[1440px] mx-auto px-4 py-5">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-gray-200">{"</>"}</span>

          <div className="flex items-center gap-4">
            {userImage}
            {user ? (
              <button
                onClick={handleSignOut}
                className="h-12 w-24 bg-gray-800 text-gray-200 rounded-md hover:bg-gray-700"
              >
                Sign Out
              </button>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
