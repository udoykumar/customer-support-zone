import React from "react";

const MobileNavbar = ({ showMenu }) => {
  return (
    <>
      {showMenu && (
        <div className=" w-screen z-10 duration-200">
          <div className="space-y-3 text-lg h-[500px] flex flex-col justify-center items-center  bg-gray-800 text-white px-4 text-left">
            <a className="hover:text-teal-600" href="#">
              Home
            </a>
            <a className="hover:text-teal-600" href="#">
              FAQ
            </a>
            <a className="hover:text-teal-600" href="#">
              Changelog
            </a>
            <a className="hover:text-teal-600" href="#">
              Blog
            </a>
            <a className="hover:text-teal-600" href="#">
              Download
            </a>
            <a className="hover:text-teal-600" href="#">
              Contact
            </a>
            <button className="py-2 px-4 bg-gradient-to-r from-[#5f2fc0] to-[#a67ddf] text-white transition-colors duration-200 ease-in hover:from-[#a67ddf] hover:to-[#633fac]">
              + New Ticket
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNavbar;
