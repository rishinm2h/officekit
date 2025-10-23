// SideBar.tsx
import React, { useState, type JSX } from "react";
// import { FaUser, FaCog, FaBell, FaEnvelope, FaChartBar } from "react-icons/fa";
import logo from "../../../assets/images/logo.svg";
import dashboard from "../../../assets/images/Dashboard.svg";
import Profile from "./profile";
// import Dashboard from "./dashboard";
import Company from "../../../assets/images/Company.svg";
import Attendence from "../../../assets/images/Attendence.svg";
import Leave from "../../../assets/images/Leave.svg";
import Payroll from "../../../assets/images/Payroll.svg";
import PMS from "../../../assets/images/PMS.svg";
import Travel from "../../../assets/images/Travel.svg";
import Settings from "../../../assets/images/Setting.svg";

// Define the menu item type
type MenuItem = {
  icon: JSX.Element;
  label: string;
  component: JSX.Element;
};

export default function SideBar() {
  const [activeIndex, setActiveIndex] = useState(0);

  const menuItems: MenuItem[] = [
    {
      icon: <img src={dashboard} alt="Dashboard" className="w-9 h-9" />,
      label: "Dashboard",
      component: <div className="">{/* <Dashboard/> */}</div>,
    },
    {
      icon: <img src={Company} alt="Dashboard" className="w-9 h-9" />,
      label: "Company",
      component: (
        <div className="">
          {/* <h1 className="text-2xl font-bold">Profile Component</h1> */}
          <Profile />
        </div>
      ),
    },
    {
      icon: <img src={Attendence} alt="Dashboard" className="w-9 h-9" />,
      label: "Attendance",
      component: (
        <div className="">
          <h1 className="text-2xl font-bold">Settings Component</h1>
        </div>
      ),
    },
    {
      icon: <img src={Leave} alt="Dashboard" className="w-9 h-9" />,
      label: "Leave",
      component: (
        <div className="">
          <h1 className="text-2xl font-bold">Notifications Component</h1>
        </div>
      ),
    },
    {
      icon: <img src={Payroll} alt="Dashboard" className="w-9 h-9" />,
      label: "Payroll",
      component: (
        <div className="">
          <h1 className="text-2xl font-bold">Messages Component</h1>
        </div>
      ),
    },
    {
      icon: <img src={PMS} alt="Dashboard" className="w-9 h-9" />,
      label: "PMS",
      component: (
        <div className="">
          <h1 className="text-2xl font-bold">Analytics Component</h1>
        </div>
      ),
    },
    {
      icon: <img src={Travel} alt="Dashboard" className="w-9 h-9" />,
      label: "Travel",
      component: (
        <div className="">
          <h1 className="text-2xl font-bold">Analytics Component</h1>
        </div>
      ),
    },
    {
      icon: <img src={Settings} alt="Dashboard" className="w-9 h-9" />,
      label: "Settings",
      component: (
        <div className="">
          <h1 className="text-2xl font-bold">Analytics Component</h1>
        </div>
      ),
    },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-17 h-[886px] flex flex-col items-center py-2 bg-gradient-to-b from-[#1542D9] to-[#2AB2F6] rounded-[13px]">
        {/* Logo */}
        <div className="mb-5">
          <img src={logo} alt="Logo" className="w-9 h-9" />
        </div>

        {/* Menu Icons */}
        <div className="flex flex-col items-center">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`mb-1 ${activeIndex === index ? "scale-125" : ""}`}
          >
            {item.icon}
            <span className="text-[8px]" style={{ color: "#FFFFFF" }}>
              {item.label}
            </span>
          </button>
        ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ">{menuItems[activeIndex].component}</div>
    </div>
  );
}
