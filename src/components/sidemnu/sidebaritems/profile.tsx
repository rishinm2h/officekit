import React, { useState, type JSX } from "react";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";
import MyProfile from "../../../assets/images/MyProfile.svg";
import EmployeeInformation from "../../../assets/images/EmployeeInformation.svg";
import LifecycleManagement from "../../../assets/images/LifecycleManagement.svg";
import WorkflowManagement from "../../../assets/images/WorkflowManagement.svg";
import HROperations from "../../../assets/images/HROperations.svg";
import SurveysFeedback from "../../../assets/images/Surveys & Feedback.svg";
import AssetManagement from "../../../assets/images/AssetManagement.svg";
import Reports from "../../../assets/images/Reports.svg";
import CollapseIcon from "../../../assets/images/CollapseIcon.svg.svg";

type MenuItem = {
  title: string;
  icon: JSX.Element;
  submenu?: string[];
};

function SideBar() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const menuItems: MenuItem[] = [
    {
      title: "My Profile",
      icon: <img src={MyProfile} className="w-4 h-4" />,
      submenu: ["Personal info", "Requests & approvals", "Forms and Policies"],
    },
    { title: "Employee Information", icon: <img src={EmployeeInformation} className="w-4 h-4" />, submenu: [] },
    { title: "Lifecycle Management", icon: <img src={LifecycleManagement} className="w-4 h-4" />, submenu: [] },
    { title: "Workflow Management", icon: <img src={WorkflowManagement} className="w-4 h-4" />, submenu: [] },
    { title: "HR Operations", icon: <img src={HROperations} className="w-4 h-4" />, submenu: [] },
    { title: "Survey & Feedback", icon: <img src={SurveysFeedback} className="w-4 h-4" />, submenu: [] },
    { title: "Asset Management", icon: <img src={AssetManagement} className="w-4 h-4" />, submenu: [] },
    { title: "Reports", icon: <img src={Reports} className="w-4 h-4" />, submenu: [] },
  ];

  const toggleSubmenu = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative flex flex-col h-screen ml-4 w-[200px]">
      {/* Sidebar header */}
      <div className="mb-8 mt-3 font-bold text-xl text-gray-700">OfficeKit</div>

      {/* Scrollable menu area */}
      <div className="overflow-y-auto pb-20">
        {menuItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="mb-1">
              <div
                className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100"
                onClick={() => item.submenu && toggleSubmenu(idx)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg text-gray-700">{item.icon}</span>
                  <span
                    className={`text-sm font-medium ${isOpen ? "text-blue-600" : "text-gray-800"
                      }`}
                  >
                    {item.title}
                  </span>
                </div>

                {item.submenu && (
                  <span className="text-gray-600">
                    {isOpen ? <FaChevronDown /> : <FaChevronRight />}
                  </span>
                )}
              </div>

              {item.submenu && isOpen && (
                <div className="ml-4 mt-3 space-y-1">
                  {item.submenu.map((sub, subIdx) => (
                    <div
                      key={subIdx}
                      onClick={() => setActiveSubmenu(sub)}
                      className={`text-sm cursor-pointer transition-all duration-200 px-2 py-2 rounded-lg
                        ${activeSubmenu === sub
                          ? "bg-gradient-to-r from-[#2655ED] to-[#36ADE0] text-white"
                          : "text-gray-600 hover:text-black hover:bg-gray-100"
                        }`}
                    >
                      <span className="ml-2">{sub}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        {/* <div className="absolute bottom-4 right-7">
        <div className="w-8 h-8 flex justify-center items-center rounded-md hover:bg-gray-200 cursor-pointer transition shadow-sm">
          <img src={CollapseIcon} alt="CollapseIcon" className="w-5 h-5" />
        </div>
      </div> */}
      </div>
      {/* <div className=" bottom-7 right-7 ">
        <div className="w-8 h-8 flex justify-center items-center rounded-md hover:bg-gray-200 cursor-pointer transition shadow-sm">
          <img src={CollapseIcon} alt="CollapseIcon" className="w-5 h-5" />
        </div>
      </div> */}
      {/* Collapse Icon fixed inside at bottom */}
    </div>
  );
}

export default SideBar;
