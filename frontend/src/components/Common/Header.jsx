import React from "react";
import Topbar from "../Layout/Topbar";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <header className="border-b border-red-300">
      {/*Topbar*/}
      <Topbar />
      {/*navbar*/}
      <Navbar />
      {/*cart drawer*/}
    </header>
  );
};

export default Header;
