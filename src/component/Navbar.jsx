import React, { useState } from "react";
import Container from "./Container";
import { GiHamburgerMenu } from "react-icons/gi";
import MobileNavbar from "./MobileNavbar";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div>
      <div className="bg-slate-100 shadow-md  ">
        <Container>
          <div className=" flex justify-between items-center p-3  px-4 md:px-0 relative">
            <div>
              <h1 className="font-bold text-xl">CS — Ticket System</h1>
            </div>
            <div className="space-x-3 text-lg hidden md:block">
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
            <div className="md:hidden cursor-pointer">
              <button onClick={() => setShowMenu(!showMenu)}>
                <GiHamburgerMenu className="text-2xl cursor-pointer" />
              </button>
            </div>
          </div>
        </Container>
      </div>
      <div className="md:hidden">
        <MobileNavbar showMenu={showMenu} />
      </div>
    </div>
  );
};

export default Navbar;
