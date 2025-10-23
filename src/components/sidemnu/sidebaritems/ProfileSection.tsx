import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CameraIcon from "../../../assets/images/CameraIcon.svg";

export default function ProfileSection() {
    const [activeTab, setActiveTab] = useState("Overview");
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const tabsRef = useRef<HTMLDivElement>(null);

    const tabs = [
        "Overview",
        "Personal",
        "Professional",
        "Qualification",
        "Skill Set",
        "Communication",
        "Documents",
        "Reference",
        "Language Skill",
        "Letters",
        "Bank Details",
        "Asset Details",
        "Audit Information",
        "Certifications",
        "Dependent",
    ];

    const scrollAmount = 150; // pixels per click

    const scrollTabs = (direction: "left" | "right") => {
        if (!tabsRef.current) return;

        if (direction === "left") {
            tabsRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        } else {
            tabsRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    // Update button disabled state based on scroll position
    const updateScrollButtons = () => {
        if (!tabsRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current;
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
    };

    useEffect(() => {
        const tabsElement = tabsRef.current;
        if (!tabsElement) return;

        updateScrollButtons(); // initial check

        tabsElement.addEventListener("scroll", updateScrollButtons);
        window.addEventListener("resize", updateScrollButtons); // in case container width changes

        return () => {
            tabsElement.removeEventListener("scroll", updateScrollButtons);
            window.removeEventListener("resize", updateScrollButtons);
        };
    }, []);

    return (
        <div className="bg-white rounded-2xl">
            <div className="max-w-[1532px]  p-2 bg-transparent">
                {/* --- Profile Info Card --- */}
                <div className="bg-gradient-to-br from-[#CEEBFF] to-[#E2E4FF] rounded-2xl shadow-md p-6 flex items-start justify-between">
                    {/* Left: Avatar + Info */}
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div className="w-[80px] h-[80px] rounded-full bg-gradient-to-br from-[#4884FC] to-[#C3FDFF] flex items-center justify-center border-2 border-white"></div>
                            <div className="absolute bottom-0.5 w-[24px] -right-1 h-[24px] bg-blue-600 rounded-full flex items-center justify-center">
                                <img src={CameraIcon} alt="" />
                            </div>
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-3 ml-2">
                                Ronald Richards
                            </h1>
                            <div className="flex items-center gap-3 mt-1 text-sm text-gray-600 ml-2">
                                <span className="font-medium bg-[#F6FAFF] p-1 rounded-lg px-3">Team Lead</span>
                                <span className="font-medium bg-[#F6FAFF] p-1 rounded-lg px-3">EMP001</span>
                                <span className="font-medium bg-[#F6FAFF] p-1 rounded-lg px-3">+91 9876 543 210</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Profile Completion */}
                    <div>
                        <div className="text-md text-gray-600 mt-10 font-medium mb-2 ">Profile Completion</div>
                        <div className="flex items-center gap-2">
                            <div className="w-50 h-2 bg-white rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full"
                                    style={{
                                        width: "55%",
                                        background: "linear-gradient(to right, #2655ED, #36ADE0)",
                                    }}
                                ></div>
                            </div>
                            <span className="text-sm font-semibold text-gray-700">55%</span>
                        </div>
                    </div>
                </div>

                {/* --- Tabs Section --- */}
                <div className="mt-4 h-[56px] bg-white rounded-2xl border border-gray-200">
                    <div className="flex items-center border-gray-200 rounded-t-2xl">
                        <div
                            ref={tabsRef}
                            className="flex-1 flex items-center overflow-x-auto scrollbar-hide gap-6"
                            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                        >
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`ml-2 w-[100px] h-[40px] mt-2 text-sm font-medium whitespace-nowrap transition-colors relative rounded-xl tracking-wide px-2 py-2      ${activeTab === tab ? "bg-[#284EF5] text-white" : "font-600 hover:text-gray-900"
                                        }`}
                                >
                                    <div className="gap-15">{tab}</div>
                                </button>
                            ))}
                        </div>

                        {/* Right-side Controls */}
                        <div className="flex items-center gap-1 mr-2 rounded-2xl w-[75px] h-[42px] border border-gray-200 mt-1">
                            <button
                                onClick={() => scrollTabs("left")}
                                disabled={!canScrollLeft}
                                className={`p-2 rounded-lg transition-colors ${canScrollLeft ? "hover:bg-gray-100" : "opacity-40 cursor-not-allowed"}`}
                            >
                                <ChevronLeft className="w-5 h-5 text-gray-600" />
                            </button>
                            <button
                                onClick={() => scrollTabs("right")}
                                disabled={!canScrollRight}
                                className={`p-2 rounded-lg transition-colors ${canScrollRight ? "hover:bg-gray-100" : "opacity-40 cursor-not-allowed"}`}
                            >
                                <ChevronRight className="w-5 h-5 text-gray-600" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
