import React from "react";
import Container from "./Container";
import { FaEnvelope, FaFacebook, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 px-3 py-12 ">
      <Container>
        <div className="grid md:grid-cols-5 gap-4">
          <div>
            <h3 className="text-white font-semibold mb-2">
              CS — Ticket System
            </h3>
            <p className="text-sm">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>
          </div>
          <div className="text-left md:text-center">
            <h4 className="text-white font-semibold mb-2">University</h4>
            <ul className="space-y-1 text-sm">
              <li>About Us</li>
              <li>Our Mission</li>
              <li>Contact Saled</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Services</h4>
            <ul className="space-y-1 text-sm">
              <li>Education & Services</li>
              <li>Customer Stories</li>
              <li>Download Apps</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Information</h4>
            <ul className="space-y-1 text-sm">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Join Us</li>
            </ul>
          </div>
          <div className="w-[200px]">
            <h4 className="text-white font-semibold mb-2">Social Links</h4>
            <ul className="space-y-1 text-sm">
              <li className="flex items-center space-x-2">
                <FaXTwitter />
                <span>@CS — Ticket System</span>
              </li>
              <li className="flex items-center space-x-2">
                <FaLinkedin />
                <span>@CS — Ticket System</span>
              </li>
              <li className="flex items-center space-x-2">
                <FaFacebook />
                <span>@CS — Ticket System</span>
              </li>
              <li className="flex items-center space-x-2">
                <FaEnvelope />
                <span>support@cst.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className=" text-center text-gray-500 text-lg md:text-xl mt-8">
          <p>
            &copy; {new Date().getFullYear()} CS — Ticket System. All rights
            reserved.{" "}
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
