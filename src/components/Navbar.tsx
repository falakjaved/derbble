import React from "react";

const Navbar: React.FC = () => (
  <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
    <h1 className="font-bold text-xl">Web Design Inspo</h1>
    <div>
      <button className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-400">Sign Up</button>
      <button className="ml-2 px-4 py-2 border border-white rounded hover:bg-white hover:text-blue-600">Log In</button>
    </div>
  </nav>
);

export default Navbar;
