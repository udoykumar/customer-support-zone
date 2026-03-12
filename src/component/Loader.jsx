import React from "react";

const Loader = () => {
  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-white/50 fixed top-0 left-0 w-full">
        <div className="h-30 w-30 border-6 border-red-100 rounded-full border-r-6 border-r-red-600 animate-spin flex justify-center items-center"></div>
      </div>
    </>
  );
};

export default Loader;
