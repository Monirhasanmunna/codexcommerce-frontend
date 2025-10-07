"use client"

import React, {useEffect, useState} from 'react';
import {FaBars, FaShoppingCart, FaTimes, FaUser} from "react-icons/fa";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {useSelector} from "react-redux";
import {useRouter} from "next/navigation";
import cartService from "@/services/utils/cart/cartService";
import profileService from "@/services/utils/profile/profileService";
import systemUidService from "@/services/utils/guest/systemUidService";
import authService from "@/services/utils/auth/authService";
import CartDrawer from "@/components/Segments/Common/Header/CartDrawer";

const NavbarCartAccount = ({className, style, appSettings}) => {
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const profileDetailsData = useSelector(state => state.profile.profileDetails);

    const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
    const [isClient, setIsClient] = useState(false)

    const router = useRouter();


    useEffect(() => {
        cartService.getItems()
        profileService.getProfileDetails()
        setIsClient(true)
    }, []);

    useEffect(() => {
        if(!localStorage.getItem("system_uid")){
            systemUidService.getSystemUid()
        }
    }, [])


    const handleLogout = async () => {
        await authService.logout(router);
    }

    return isClient ? (
        <div className={className} style={style}>
            <div className="flex items-center gap-6" style={{color: appSettings.midbar.text_color ?? "#fff"}}>
                <div className="relative cursor-pointer" onClick={() => setIsCartDrawerOpen(true)}>
                    <FaShoppingCart className="hidden md:block text-center w-full mb-2 text-xl" />
                    <span
                        className="hidden absolute -top-2 -right-4 md:-right-0 text-xs rounded-full h-5 w-5 md:flex items-center justify-center"
                        style={{
                            backgroundColor: appSettings.midbar?.focus?.bg_color ?? PRIMARY_COLOR,
                            color: appSettings.midbar?.focus?.text_color ?? "fff",
                        }}
                    >
                                    {cartItemListData?.cartItems?.length}
                                </span>
                    <p className="hidden md:block text-center text-sm">Your Cart</p>
                </div>


                <div className="hidden sm:block relative group">
                    {
                        !profileDetailsData?.user ? (
                            <div
                                onClick={() => router.push("/login")}
                                className="relative cursor-pointer"
                                style={{color: appSettings.midbar?.text_color ?? "#fff"}}
                            >
                                <FaUser className="hidden md:block text-center w-full mb-2 text-xl" />
                                <p className="hidden md:block text-center text-sm">Login</p>
                            </div>
                        ):(
                            <>
                                <div
                                    className="relative cursor-pointer"
                                    style={{color: appSettings.midbar?.text_color ?? "#fff"}}
                                >
                                    <FaUser className="hidden md:block text-center w-full mb-2 text-xl" />
                                    <p className="hidden md:block text-center text-sm">Account</p>
                                </div>
                                <div className="absolute  px-4 py-3 z-50  top-[20px] right-[-5px] hidden group-hover:block">
                                    <div className="flex flex-col gap-3 w-36 bg-gray-100 rounded p-6">
                                        <p onClick={() => router.push("/profile")} className="cursor-pointer text-black">My Profile</p>
                                        <p onClick={() => router.push("/address")} className="cursor-pointer text-black">Addresses</p>
                                        <p
                                            onClick={() => router.push("/orders")}
                                            className="cursor-pointer text-black"
                                        >
                                            Orders
                                        </p>
                                        <p onClick={handleLogout} className="cursor-pointer text-black">
                                            Logout
                                        </p>
                                    </div>
                                </div>
                            </>
                        )
                    }

                </div>

            </div>
            {/*cart drawer*/}
            <CartDrawer
                className={`fixed inset-0 z-50 flex transition-opacity duration-300 ${isCartDrawerOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
                isCartDrawerOpen={isCartDrawerOpen}
                setIsCartDrawerOpen={setIsCartDrawerOpen}
                appSettings={appSettings}
            />
        </div>
    )
        :
        (
            <div className={className} style={style}>
                <div className="flex items-center gap-6" style={{color: appSettings.midbar.text_color ?? "#fff"}}>
                    <div className="relative cursor-pointer">
                        <FaShoppingCart className="hidden md:block text-center w-full mb-2 text-xl" />
                        <span
                            className="hidden absolute -top-2 -right-4 md:-right-0 text-xs rounded-full h-5 w-5 md:flex items-center justify-center"
                            style={{
                                backgroundColor: appSettings.midbar?.focus?.bg_color ?? PRIMARY_COLOR,
                                color: appSettings.midbar?.focus?.text_color ?? "fff",
                            }}
                        >
                                    {cartItemListData?.cartItems?.length ?? 0}
                                </span>
                        <p className="hidden md:block text-center text-sm">Your Cart</p>
                    </div>


                    <div className="hidden sm:block relative group">

                        <div
                            className="relative cursor-pointer"
                            style={{color: appSettings.midbar?.text_color ?? "#fff"}}
                        >
                            <FaUser className="hidden md:block text-center w-full mb-2 text-xl" />
                            <p className="hidden md:block text-center text-sm">Login</p>
                        </div>

                    </div>
                </div>

            </div>
        );
};

export default NavbarCartAccount;