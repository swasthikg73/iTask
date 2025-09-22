import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between bg-cyan-800 p-2 text-white">
      <span className="mx-8 text-2xl font-bold">iTask</span>
      <ul className="flex items-center justify-between gap-5 mx-8">
        <li className="hover:cursor-pointer hover:font-bold transition-all">
          Home
        </li>
        <li className="hover:cursor-pointer hover:font-bold transition-all">
          My Tasks
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
