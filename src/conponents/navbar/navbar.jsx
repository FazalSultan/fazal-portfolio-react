import React, { useState } from "react";
import { navLinks } from "../../constants/contant";
import { Menu, X, Sun } from "lucide-react";
// import Logo from '../../../public/logo.PNG'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-gray-200 px-6 md:px-28 py-4 flex items-center justify-between relative shadow">
      {/* Logo */}
      <div className="font-bold text-4xl text-yellow-400">
        <img src="/logo.PNG" alt="brand logo" className="w-8 h-8" />
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:block">
        <ul className="flex items-center gap-8">
          {navLinks.map((link) => (
            <li
              key={link.name}
              className="font-medium text-black hover:text-yellow-500 cursor-pointer"
            >
              <a href={link.id}>{link.name}</a>
            </li>
          ))}
          <li>{/* <Sun className="cursor-pointer" /> */}</li>
        </ul>
      </div>

      {/* Mobile Right Section (Sun + Menu) */}
      <div className="flex items-center gap-4 md:hidden">
        {/* <Sun className="cursor-pointer" /> */}
        {isOpen ? (
          <X
            className="w-6 h-6 cursor-pointer"
            onClick={() => setIsOpen(false)}
          />
        ) : (
          <Menu
            className="w-6 h-6 cursor-pointer"
            onClick={() => setIsOpen(true)}
          />
        )}
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <ul className="absolute top-16 left-0 w-full bg-gray-100 flex flex-col items-center gap-4 py-6 shadow-lg md:hidden z-10">
          {navLinks.map((link) => (
            <li
              key={link.name}
              className="font-medium text-black hover:text-yellow-500 cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <a href={link.id}>{link.name}</a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
