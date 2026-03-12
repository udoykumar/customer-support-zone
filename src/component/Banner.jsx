import React from "react";
import Container from "./Container";
import victor1 from "/vector1.png";
import victor2 from "/vector2.png";
const Banner = ({ progressCount, resolvedCount }) => {
  return (
    <Container>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10 mx-3">
        <div
          className={`h-62 bg-gradient-to-r from-purple-600 to-purple-400 rounded-lg relative flex justify-center items-center-safe`}
        >
          <img
            className="absolute top-0 left-0 h-full"
            src={victor1}
            alt="Vector"
          />
          <img
            className="absolute top-0 right-0 h-full"
            src={victor2}
            alt="Vector"
          />
          <div className="text-center text-white space-y-3">
            <h4 className="text-2xl">In-Progress</h4>
            <h2 className="text-6xl font-semibold"> {progressCount} </h2>
          </div>
        </div>
        <div
          className={`h-62 bg-gradient-to-r from-green-500 to-green-700 rounded-lg relative flex justify-center items-center-safe`}
        >
          <img
            className="absolute top-0 left-0 h-full"
            src={victor1}
            alt="Vector"
          />
          <img
            className="absolute top-0 right-0 h-full"
            src={victor2}
            alt="Vector"
          />
          <div className="text-center text-white space-y-3">
            <h4 className="text-2xl">Resolved</h4>
            <h2 className="text-6xl font-semibold"> {resolvedCount} </h2>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Banner;
