import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black px-6 py-3 rounded-full mx-2 sm:mx-auto mt-2 sm:mt-7  w-auto max-w-7xl relative">
      <div className="hidden md:flex items-center justify-between text-white font-semibold w-full">
        
        <div className="text-white font-bold text-2xl flex items-center">
          <a href="/">masai</a>
          <span className="text-red-600">.</span>
        </div>
        <button className="bg-white text-black px-5 py-2 rounded-full font-semibold flex items-center gap-1 hover:bg-gray-100 transition cursor-pointer">
          Our Courses <span>▼</span>
        </button>

        
        <ul className="flex gap-6">
          <li className="hover:text-red-500 text-lg cursor-pointer">Misogi AI</li>
          <li className="hover:text-red-500 text-lg cursor-pointer">Placed</li>
          <li className="hover:text-red-500 text-lg cursor-pointer">Hire From Us</li>
          <li className="hover:text-red-500 text-lg cursor-pointer">Success Stories</li>
        </ul>

        <button className="bg-red-600 text-white px-6 py-2 rounded-full font-bold hover:bg-red-700 transition cursor-pointer">
          Login / Sign up
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="flex md:hidden justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="text-white font-bold text-2xl flex items-center">
            <a href="/">masai</a>
            <span className="text-red-600">.</span>
          </div>
          <button className="bg-white text-black px-4 py-2 rounded-full font-semibold flex items-center gap-1 hover:bg-gray-100 transition text-sm">
            Our Courses <span>▼</span>
          </button>
        </div>

        <button
          className="text-white text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 right-0 w-3/4 bg-black text-white rounded-2xl shadow-lg md:hidden">
          <ul className="flex flex-col items-center gap-4 py-3 font-semibold">
            <li className="hover:text-red-500 cursor-pointer">Misogi AI</li>
            <li className="hover:text-red-500 cursor-pointer">Placed</li>
            <li className="hover:text-red-500 cursor-pointer">Hire From Us</li>
            <li className="hover:text-red-500 cursor-pointer">Success Stories</li>
            <li>
              <button className="bg-red-600 text-white px-6 py-2 rounded-full font-bold hover:bg-red-700 transition">
                Login / Sign up
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
