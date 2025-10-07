import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="bg-[#1f2123]">
      <nav className="max-w-[1050px] m-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Link to="/">
          <p className="text-white text-xl flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="w-9 h-9" />
            Simplenote
          </p>
        </Link>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Menu - hide below md */}
          <div className="hidden md:flex gap-5">
            <Link to="/contactUS">
              <span className="cursor-pointer text-white text-lg hover:text-[#c3c4c7] transition-colors duration-100">
                Contact Us
              </span>
            </Link>
            <Link to="/help">
              <span className="cursor-pointer text-white text-lg hover:text-[#c3c4c7] transition-colors duration-100">
                Help
              </span>
            </Link>
            <Link to="/supportForum">
              <span className="cursor-pointer text-white text-lg hover:text-[#c3c4c7] transition-colors duration-100">
                Support Forum
              </span>
            </Link>
            <Link to="/blog">
              <span className="cursor-pointer text-white text-lg hover:text-[#c3c4c7] transition-colors duration-100">
                Blog
              </span>
            </Link>
          </div>

          {/* Buttons - always visible */}
          <div className="flex items-center gap-4 ml-4">
            <Link to="/loginPage">
              <button className="text-white cursor-pointer text-[18px] hover:text-[#c3c4c7] transition-colors duration-200">
                Log In
              </button>
            </Link>

            <Link to="/SignUp">
              <button className="text-white cursor-pointer text-[18px] border border-[#555555] px-3 py-2 rounded hover:border-[#a7a7a7] transition-colors duration-200">
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
