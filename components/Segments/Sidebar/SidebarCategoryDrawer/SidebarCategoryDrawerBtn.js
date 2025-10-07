"use client"

import React, {useState} from 'react';
import SidebarCategoryDrawer from "@/components/Segments/Sidebar/SidebarCategoryDrawer/SidebarCategoryDrawer";
import {BiSolidCategory} from "react-icons/bi";
import Button from "@/components/Utilities/Button/Button";

const SidebarCategoryDrawerBtn = ({categories, appSettings}) => {
    const [isOpenSidebarDrawer, setIsOpenSidebarDrawer] = useState(false)
    return (
        <div>
            {appSettings?.home_page_mobile?.category?.status === "active" ?
                (
                    <Button
                        onClick={() => setIsOpenSidebarDrawer(true)}
                        className="px-4 rounded-md flex items-center gap-2"
                        buttonSettings={appSettings.home_page_mobile.category}
                        defaultContent="Category"
                        buttonIcon={{icon: "BiSolidCategory", className: "w-4 h-4"}}
                    />
                ) : (
                    <></>
                )
            }

            <SidebarCategoryDrawer
                className={`fixed inset-0 z-50 flex transition-opacity duration-300 ${isOpenSidebarDrawer ? "opacity-100 visible" : "opacity-0 invisible"}`}
                isOpenSidebarDrawer={isOpenSidebarDrawer}
                setIsOpenSidebarDrawer={setIsOpenSidebarDrawer}
                categories={categories}
                appSettings={appSettings}
            />
        </div>
    );
};

export default SidebarCategoryDrawerBtn;