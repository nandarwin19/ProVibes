import React from "react";

const BlackoutOverlay = ({ isBlackout, resetBlackout }) => {
  return (
    <>
      {isBlackout && (
        <div
          className="fixed top-0 left-0 right-0 bottom-0 bg-black opacity-75 z-40"
          onClick={resetBlackout}
        ></div>
      )}
    </>
  );
};

export default BlackoutOverlay;
