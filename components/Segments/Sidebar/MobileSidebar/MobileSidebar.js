import React from 'react';
import SidebarCategoryDrawerBtn from "@/components/Segments/Sidebar/SidebarCategoryDrawer/SidebarCategoryDrawerBtn";
import DefaultMenuDropdown from "@/components/Segments/Sidebar/SidebarDefaultMenu/DefaultMenuDropdown";

const MobileSidebar = ({categoryListResponse, appSettings}) => {
    return (
        <div className="block xl:hidden">
            <div className="container mx-auto flex justify-between items-center pb-2 border-b-[1px] border-gray-100">
                <SidebarCategoryDrawerBtn categories={categoryListResponse?.data?.categories} appSettings={appSettings}/>
                <DefaultMenuDropdown appSettings={appSettings}/>
            </div>
        </div>
    );
};

export default MobileSidebar;