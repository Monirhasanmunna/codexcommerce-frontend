import React from 'react';
import SidebarDefaultMenu from "@/components/Segments/Sidebar/SidebarDefaultMenu/SidebarDefaultMenu";
import SidebarCategories from "@/components/Segments/Sidebar/SidebarCategories/SidebarCategories";

const MainSidebar = ({categoryListResponse, appSettings}) => {
    return (
        <div>
            <SidebarDefaultMenu />
            <SidebarCategories categories={categoryListResponse?.data?.categories} appSettings={appSettings}/>
        </div>
    );
};

export default MainSidebar;