"use client"

import React, {useEffect, useState} from 'react';
import Link from "next/link";
import {FaBars, FaTimes} from "react-icons/fa";
import SidebarCategoryDrawer from "@/components/Segments/Sidebar/SidebarCategoryDrawer/SidebarCategoryDrawer";
import MobileNavigationDrawer from "@/components/Segments/Common/Header/MobileNavigationDrawer";
import MobileBottomNav from "@/components/Segments/Common/Header/MobileBottomNav";
import authService from "@/services/utils/auth/authService";
import cartService from "@/services/utils/cart/cartService";
import {useSelector} from "react-redux";
import {useRouter} from "next/navigation";
import {MdFormatListBulleted} from "react-icons/md";
import DynamicIcon from "@/components/Utilities/DynamicIcon/DynamicIcon";

const MobileMenuBtn = ({className, style, appSettings, categoryListResponse,getHeaderMenuData}) => {
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isOpenSidebarDrawer, setIsOpenSidebarDrawer] = useState(false)
    const [isOpenModal, setIsOpenModal] = useState(false);
    const [isClient, setIsClient] = useState(false)
    const router = useRouter();

    useEffect(() => {
        cartService.getItems()
        setIsClient(true)
    }, []);

    const handleLogout = async () => {
        await authService.logout(router);
    }

    return isClient ?(
        <div className={className} style={ style}>
            {
                appSettings.sidebar.status === "active" ?
                    (
                        <button className="lg:hidden" onClick={() => setIsOpenSidebarDrawer(!isOpenSidebarDrawer)}>
                            {isMenuOpen ?
                                <DynamicIcon iconName="FaTimes" className="text-white text-2xl" />
                                : appSettings.midbar.menu_icon?.icon_name?.image ?
                                    <img src={`/${appSettings.midbar.menu_icon.icon_name.image}`} alt={appSettings.midbar.menu_icon.icon_name.image} className="w-6 h-6" />
                                    : <DynamicIcon iconName={appSettings.midbar.menu_icon?.icon_name?.icon ?? "MdFormatListBulleted"} className="text-2xl" />
                            }
                        </button>
                    ) : (
                        <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ?
                                <DynamicIcon iconName="FaTimes" className="text-white text-2xl" />
                                : appSettings.midbar.menu_icon?.icon_name?.image ?
                                    <img src={`/${appSettings.midbar.menu_icon.icon_name.image}`} alt={appSettings.midbar.menu_icon.icon_name.image} className="w-6 h-6" />
                                    : <DynamicIcon iconName={appSettings.midbar.menu_icon?.icon_name?.icon ?? "MdFormatListBulleted"} className="text-2xl" />
                            }
                        </button>
                    )
            }

            {
                appSettings.sidebar.status === "active" ?
                    (
                        <SidebarCategoryDrawer
                            className={`fixed inset-0 z-50 flex transition-opacity duration-300 ${isOpenSidebarDrawer ? "opacity-100 visible" : "opacity-0 invisible"}`}
                            isOpenSidebarDrawer={isOpenSidebarDrawer}
                            setIsOpenSidebarDrawer={setIsOpenSidebarDrawer}
                            categories={categoryListResponse?.data?.categories}
                            appSettings={appSettings}
                        />
                    ) : (
                        <MobileNavigationDrawer
                            className={`fixed inset-0 z-50 flex transition-opacity duration-300 ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
                            isMenuOpen={isMenuOpen}
                            setIsMenuOpen={setIsMenuOpen}
                            getHeaderMenuData={getHeaderMenuData}
                            appSettings={appSettings}
                        />
                    )
            }
            {/*Mobile Bottom Nav*/}
            <MobileBottomNav
                className="fixed bottom-0 left-0 w-full z-40 bg-gray-900 text-white md:hidden"
                setIsOpenModal={setIsOpenModal}
                handleLogout={handleLogout}
                cartItemListData={cartItemListData}
                setIsMenuOpen={setIsMenuOpen}
                isMenuOpen={isMenuOpen}
                isOpenSidebarDrawer={isOpenSidebarDrawer}
                setIsOpenSidebarDrawer={setIsOpenSidebarDrawer}
                appSettings={appSettings}
            />

        </div>
    ): (
        <div className={className} style={ style}>
            <button className="lg:hidden">
                {appSettings.midbar.menu_icon?.icon_name?.image ?
                    <img src={`/${appSettings.midbar.menu_icon.icon_name.image}`}
                         alt={appSettings.midbar.menu_icon.icon_name.image} className="w-6 h-6"/>
                    : <DynamicIcon iconName={appSettings.midbar.menu_icon?.icon_name?.icon ?? "MdFormatListBulleted"}
                                   className="text-white text-2xl"/>
                }
            </button>
            {/*Mobile Bottom Nav*/}
            {/*<MobileBottomNav*/}
            {/*    className="fixed bottom-0 left-0 w-full z-40 bg-gray-900 text-white border-t border-gray-700 md:hidden"*/}
            {/*    setIsOpenModal={setIsOpenModal}*/}
            {/*    handleLogout={handleLogout}*/}
            {/*    cartItemListData={cartItemListData}*/}
            {/*    setIsMenuOpen={setIsMenuOpen}*/}
            {/*    isMenuOpen={isMenuOpen}*/}
            {/*    isOpenSidebarDrawer={isOpenSidebarDrawer}*/}
            {/*    setIsOpenSidebarDrawer={setIsOpenSidebarDrawer}*/}
            {/*    appSettings={appSettings}*/}
            {/*/>*/}
        </div>
    );
};

export default MobileMenuBtn;