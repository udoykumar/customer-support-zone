import React from "react";

const Resolved = ({ complete }) => {
  return (
    <div>
      <div className="bg-white rounded-lg my-3 duration-200 ease-in scale-100 hover:scale-105">
        <h1 className="p-3 text-[#001930] text-xl">{complete.title}</h1>
      </div>
    </div>
  );
};

export default Resolved;
