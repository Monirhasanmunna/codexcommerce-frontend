"use client"

import {FaFacebook, FaHome, FaList, FaShoppingCart, FaUser} from "react-icons/fa";
import Link from "next/link";
import {useSelector} from "react-redux";
import React, {useEffect, useState} from "react";
import cartService from "@/services/utils/cart/cartService";
import profileService from "@/services/utils/profile/profileService";
import {useRouter} from "next/navigation";
import {PRIMARY_COLOR} from "@/helpers/consts";
import DynamicIcon from "@/components/Utilities/DynamicIcon/DynamicIcon";

const MobileBottomNav = ({className, style, setIsOpenModal, handleLogout, cartItemListData, isMenuOpen, setIsMenuOpen, isOpenSidebarDrawer, setIsOpenSidebarDrawer, appSettings}) => {
    const profileDetailsData = useSelector(state => state.profile.profileDetails);
    const [showDropdown, setShowDropdown] = useState(false);
    const router = useRouter();


    useEffect(() => {
        profileService.getProfileDetails()
    }, []);


    const activeMenus = appSettings.mobile_bottom_nav.menus
        .filter(menu => menu.status === 'active')
        .sort((a, b) => a.sl_no - b.sl_no);

    const getMenu = (menu) => {

        if (menu.name === "Home") {
            return(
                <Link href="/" >
                    <div className="flex justify-center">
                        {menu.menu_icon?.icon_name?.image ?
                            <img src={`/${menu.menu_icon.icon_name.image}`} alt={menu.menu_icon.icon_name.image} className="w-5 h-5 mb-1" />
                            : <DynamicIcon iconName={menu.menu_icon?.icon_name?.icon ?? "FaHome"} className="text-lg mb-1" />
                        }
                    </div>
                    <span className="w-full text-center">Home</span>
                </Link>
            )
        }
        if (menu.name === "Menu") {

            if (appSettings.sidebar.status === "active") {
                return(
                    <Link onClick={() => setIsOpenSidebarDrawer(!isOpenSidebarDrawer)} href={""}>
                        <div className="flex justify-center">
                            {menu.menu_icon?.icon_name?.image ?
                                    <img src={`/${menu.menu_icon.icon_name.image}`} alt={menu.menu_icon.icon_name.image} className="w-5 h-5 mb-1" />
                                    : <DynamicIcon iconName={menu.menu_icon?.icon_name?.icon ?? "MdFormatListBulleted"} className="text-lg mb-1" />
                            }
                        </div>
                        <span>Menu</span>
                    </Link>
                )
            }
            else {
                return (
                    <Link onClick={() => setIsMenuOpen(!isMenuOpen)} href={""}>
                        <div className="flex justify-center">
                            {menu.menu_icon?.icon_name?.image ?
                                <img src={`/${menu.menu_icon.icon_name.image}`} alt={menu.menu_icon.icon_name.image} className="w-4 h-4 mb-1" />
                                : <DynamicIcon iconName={menu.menu_icon?.icon_name?.icon ?? "MdFormatListBulleted"} className="text-lg mb-1" />
                            }
                        </div>
                        <span>Menu</span>
                    </Link>
                )
            }
        }
        if(menu.name === "Facebook"){
            return (
                <Link target='_blank' href={`https://www.facebook.com/people/`+appSettings.social_links.facebook+`?ref=embed_page`}>
                    <div className="flex justify-center">
                        {menu.menu_icon?.icon_name?.image ?
                            <img src={`/${menu.menu_icon.icon_name.image}`} alt={menu.menu_icon.icon_name.image} className="w-5 h-5 mb-1" />
                            : <DynamicIcon iconName={menu.menu_icon?.icon_name?.icon ?? "FaFacebook"} className="text-lg mb-1" />
                        }
                    </div>

                    <span>Facebook</span>
                </Link>
            )
        }
        if (menu.name === "Cart") {
            return (
                <Link href="/checkout" className="flex flex-col items-center">
                    <div className="relative cursor-pointer">
                       <div className="flex justify-center">
                        {menu.menu_icon?.icon_name?.image ?
                            <img src={`/${menu.menu_icon.icon_name.image}`} alt={menu.menu_icon.icon_name.image} className="w-5 h-5 mb-1" />
                            : <DynamicIcon iconName={menu.menu_icon?.icon_name?.icon ?? "FaShoppingCart"} className="text-lg mb-1" />
                        }
                    </div>
                        <span className="">Cart (<span className="">{cartItemListData?.cartItems?.length}</span>)</span>
                    </div>
                </Link>
            )
        }
        if (menu.name === "Login") {
            return (
                <>
                    {
                        !profileDetailsData?.user ? (
                            <div onClick={() => router.push("/login")} className="relative cursor-pointer">
                                <div className="flex justify-center">
                                    {menu.menu_icon?.icon_name?.image ?
                                        <img src={`/${menu.menu_icon.icon_name.image}`} alt={menu.menu_icon.icon_name.image} className="w-5 h-5 mb-1" />
                                        : <DynamicIcon iconName={menu.menu_icon?.icon_name?.icon ?? "FaUser"} className="text-lg mb-1" />
                                    }
                                </div>
                                <p className="text-center">Login</p>
                            </div>
                        ): (
                            <>
                                <div onClick={() => setShowDropdown(!showDropdown)} className="relative cursor-pointer">
                                <div className="flex justify-center">
                                    {menu.menu_icon?.icon_name?.image ?
                                        <img src={`/${menu.menu_icon.icon_name.image}`} alt={menu.menu_icon.icon_name.image} className="w-5 h-5 mb-1" />
                                        : <DynamicIcon iconName={menu.menu_icon?.icon_name?.icon ?? "FaUser"} className="text-lg mb-1" />
                                    }
                                </div>
                                    <p className="text-center">Account</p>
                                </div>
                                {
                                    showDropdown && (
                                        <div className="absolute  px-4 py-3 z-50  bottom-[50px] right-[-5px]">
                                            <div className="flex flex-col gap-3 w-36 bg-gray-100 rounded p-6">
                                                <p onClick={() => {
                                                    router.push("/profile")
                                                    setShowDropdown(false)
                                                }} className="cursor-pointer text-black">My Profile</p>
                                                <p onClick={() => {
                                                    router.push("/address")
                                                    setShowDropdown(false)
                                                }} className="cursor-pointer text-black">Addresses</p>
                                                <p
                                                    onClick={() => {
                                                        router.push("/orders")
                                                        setShowDropdown(false)
                                                    }}
                                                    className="cursor-pointer text-black"
                                                >
                                                    Orders
                                                </p>
                                                <p onClick={handleLogout} className="cursor-pointer text-black">
                                                    Logout
                                                </p>
                                            </div>
                                        </div>
                                    )
                                }
                            </>
                        )
                    }
                </>
            )
        }
    };


    return (
        <div className={className}>
            <div className="flex justify-evenly py-3 "
                style={{
                    backgroundColor: appSettings.mobile_bottom_nav.bg_color,
                    color: appSettings.mobile_bottom_nav.text_color,
                    borderTop: `${appSettings.mobile_bottom_nav.border.thickness}px solid ${appSettings.mobile_bottom_nav.border.color}`,
                    paddingTop: `${appSettings.mobile_bottom_nav.padding.top}px`,
                    paddingBottom: `${appSettings.mobile_bottom_nav.padding.bottom}px`,
                }}
            >
                {activeMenus.map(menu => {
                    if (menu.water_drop === 'active') {
                        return (
                            <div key={menu.name} className="relative -mt-10 -ml-4 -mr-4">
                                <div
                                    className="w-20 h-20 rounded-full text-xs border-2 border-white flex flex-col items-center justify-center shadow-lg"
                                    style={{
                                        backgroundColor: appSettings.mobile_bottom_nav.focus.bg_color,
                                        color: appSettings.mobile_bottom_nav.focus.text_color,
                                    }}
                                >
                                    {getMenu(menu)}
                                </div>
                            </div>
                        );
                    } else {
                        return (
                            <div key={menu.name} className="flex flex-col items-center text-xs">
                                {getMenu(menu)}
                            </div>
                        );
                    }
                })}
            </div>
        </div>
    );
};

export default MobileBottomNav;