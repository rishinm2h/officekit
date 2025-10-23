import React from "react";
import SideBar from "./sidebaritems/SideBar";
import NavBar from "../sidemnu/sidebaritems/NavBar";
import ProfileSection from "./sidebaritems/ProfileSection";
import Overview from "./sidebaritems/Overview";

function Index() {
  return (
    <div className="flex flex-row gap-4">
      {/* Sidebar */}
      <div className=" h-[920px]  flex flex-col p-4 rounded-[13px] mb-6 shadow-md bg-white">
      {/* <div> */}
        <SideBar />
      </div>

      {/* Right Section - NavBar on top, ProfileSection below */}
      <div className="flex flex-col flex-1 gap-4">
        {/* NavBar */}
        <div>
          <NavBar />
        </div>

        {/* Profile Section */}
        <div className=""> 
          <ProfileSection />
        </div>

        <div>
          <Overview />
        </div>
      </div>
    </div>
  );
}

export default Index;
