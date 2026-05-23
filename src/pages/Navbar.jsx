import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import { Phone } from "lucide-react";
import { Bell } from "lucide-react";
import NavItem from "./../components/NavItem";

const Navbar = () => {
  return (
    <div className="nav flex items-center justify-between py-[15px] px-[70px]">
      <div className="nav1 flex items-center">
        <img
          className="h-[50px] shrink-0 w-auto object-contain"
          src="https://dfdx9u0psdezh.cloudfront.net/logos/full-logo.webp"
          alt="Logo"
        />
      </div>
      <div
        className="nav2 hidden lg:flex px-6 py-3 rounded-xl flex gap-12 items-center bg-gradient-to-b from-[#2a1f1f] to-[#1a1212]
b"
      >
        <NavItem text="Home" />
        <NavItem text="Courses" />
        <NavItem text="Cohort" />
        <NavItem text="Request" />
      </div>

      <div className="nav3 block sm:hidden px-6 py-3 rounded-xl flex gap-6 items-center">
        <Phone color="#cc1414" /> <Bell color="#cc1414" />
      </div>
      <Button text="Login" />
    </div>
  );
};

export default Navbar;
