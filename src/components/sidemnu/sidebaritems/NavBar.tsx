import React from 'react'
import SearchIcon from "../../../assets/images/SearchIcon.svg"
import AiInsight from "../../../assets/images/AiInsight.svg"
import Notification from "../../../assets/images/Notification.svg"
import Calender from "../../../assets/images/Calender.svg"
import ProfileImg from "../../../assets/images/ProfileImg.svg"
import DropDownIcon from "../../../assets/images/DropDown.svg"


const NavBar = () => {
    return (
        <div>
            <div className=" h-[68px] bg-white flex items-center justify-between px-3 rounded-[12px]">
                {/* Left - Search */}
                <div className="flex items-center gap-2 w-[372px] h-[44px] border border-gray-200 rounded-xl px-3 ">
                    <img src={SearchIcon} />
                    <input
                        type="text"
                        placeholder="Search employee"
                        className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-500"
                    />
                    <div className="h-[24px] w-[35px] text-xs rounded-md text-gray-600 shadow-sm text-center bg-[#E2E8F1]">
                        ⌘S
                    </div>
                </div>

                {/* Right section */}
                <div className="flex items-center gap-5 ">
                    {/* AI Insight button */}
                    <div className='mr-1'>
                        <img src={AiInsight} alt="" />
                    </div>

                    {/* Icons */}
                    {/* <div className="flex items-center "> */}
                    <div className="w-10 h-8 flex items-center justify-center rounded-full  cursor-pointer">
                        <div className=''>
                            <img src={Notification} alt="" className=' border border-gray-200 p-2 rounded-[11px]' />
                        </div>
                    </div>
                    <div className="w-10 h-8 flex items-center justify-center  cursor-pointer">
                        <img src={Calender} alt="" className='border border-gray-200 p-2 rounded-[11px]' />
                    </div>
                    {/* </div> */}

                    {/* User Profile */}
                    <div className="flex items-center gap-2 bg-[#F8FBFF] pl-3 w-[235px] h-[52px] rounded-2xl">
                        <img
                            src={ProfileImg}
                            alt="Profile"
                            className="w-8 h-8 rounded-"
                        />
                        <div className="flex flex-col ">
                            <span className="text-sm font-medium text-gray-800 ml-2">
                                Ronald Richards
                            </span>
                            <span className="text-xs text-gray-500 ml-2">Admin</span>
                        </div>
                        <div className="ml-8 text-gray-500 text-sm mr-2">
                            <img src={DropDownIcon} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NavBar
