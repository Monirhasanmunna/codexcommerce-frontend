"use client"

import React, {useEffect, useState} from "react";
import { FaHeart, FaShoppingCart, FaUser, FaHome, FaList, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaBars, FaTimes, FaTrash } from "react-icons/fa";
import Link from "next/link";
import TopBar from "@/components/Segments/Common/Header3/TopBar";
import SearchBar from "@/components/Segments/Common/Header3/SearchBar";
import CartDrawer from "@/components/Segments/Common/Header3/CartDrawer";
import MobileBottomNav from "@/components/Segments/Common/Header3/MobileBottomNav";
import MobileSearchbar from "@/components/Segments/Common/Header3/MobileSearchbar";
import MobileNavigationDrawer from "@/components/Segments/Common/Header3/MobileNavigationDrawer";
import LoginModal from "@/components/Segments/Modal/LoginModal";
import {useSelector} from "react-redux";

import cartService from "@/services/utils/cart/cartService";
import profileService from "@/services/utils/profile/profileService";
import {useRouter} from "next/navigation";
import {NAVBAR_COLOR, PRIMARY_COLOR, SECONDARY_COLOR, TEXT_COLOR} from "@/helpers/consts";
import systemUidService from "@/services/utils/guest/systemUidService";
import DesktopHeaderMenus from "@/components/Segments/Common/Header3/DesktopHeaderMenus";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { LuUser } from "react-icons/lu";
import { PiShoppingCart } from "react-icons/pi";

const Navbar3 = ({getHeaderMenuData}) => {
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const profileDetailsData = useSelector(state => state.profile.profileDetails);

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
    const [isOpenModal, setIsOpenModal] = useState(false);
    const router = useRouter();




    useEffect(() => {
        cartService.getItems()
        profileService.getProfileDetails()
    }, []);

    useEffect(() => {
        if(!localStorage.getItem("system_uid")){
            systemUidService.getSystemUid()
        }
    }, [])



    const handleLogout = () => {
        localStorage.removeItem("user_token");
        profileService.getProfileDetails()
        window.location.reload();
    }





    return (
        <header className="w-full text-white" style={{backgroundColor: SECONDARY_COLOR}}>
            <TopBar />
            <nav className="border-b-[3px] py-4 md:py-6" style={{backgroundColor: NAVBAR_COLOR, borderBottomColor: PRIMARY_COLOR}}>
                <div className="container flex justify-between items-center">
                    {/* Logo */}
                    <div className="w-[27%]">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black"> <Link href='/'>Codexlabbd<span style={{color: PRIMARY_COLOR}}>.</span></Link> </h1>
                    </div>

                    {/* Search Bar */}
                    <div className="w-[43%]">
                        <SearchBar />
                    </div>



                    {/* Icons */}
                    <div className="ml-6 w-[30%] flex justify-end gap-3">

                            <div className="cursor-pointer w-[40%] flex items-center gap-2" onClick={() => setIsCartDrawerOpen(true)}>
                                <TfiHeadphoneAlt className="text-black mb-2 text-2xl" />
                                <div className="text-black">
                                    <p className="text-[12px]">Need Help?</p>
                                    <p>+08 45345 32423</p>
                                </div>
                            </div>
                        <div className="hidden sm:block relative group">
                            {
                                !profileDetailsData?.user ? (
                                    <div className="flex items-center gap-2">
                                        <div onClick={() => setIsOpenModal(true)} className="relative cursor-pointer">
                                            <LuUser className="text-black text-center w-full mb-2 text-2xl" />
                                        </div>
                                        <div>
                                            <p className="hidden md:block text-black text-[12px]">My Account</p>
                                            <p className="hidden md:block text-black ">Login</p>
                                        </div>
                                    </div>
                                ):(
                                    <>
                                        <div className="flex items-center gap-2">
                                            <div className="relative cursor-pointer">
                                                <LuUser className="text-black text-center w-full mb-2 text-2xl" />
                                            </div>
                                            <div>
                                                <p className="hidden md:block text-black text-[12px]">My Account</p>
                                                <p className="hidden md:block text-center ">Account</p>
                                            </div>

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
                            <div className="cursor-pointer w-[30%] flex items-center gap-5" onClick={() => setIsCartDrawerOpen(true)}>
                                <div className="relative">
                                    <PiShoppingCart  className="text-black text-center w-full mb-2 text-2xl" />
                                    <span className="absolute -top-2 -right-4 md:-right-4 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center bg-blue-600" >{cartItemListData?.cartItems?.length}</span>
                                </div>
                                <div className="text-black">
                                    <p className="hidden md:block text-black text-[12px]">Your Cart</p>
                                    <p>0.00</p>
                                </div>
                            </div>




                            {/* Mobile Menu Toggle */}
                            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                {isMenuOpen ? <FaTimes className="text-white text-2xl" /> : <FaBars className="text-white text-2xl" />}
                            </button>

                    </div>
                </div>
                <MobileSearchbar />
            </nav>
            {/*<nav className="bg-[#15161D] border-b-[3px] border-[#D10024] py-4 md:py-6">*/}
            {/*    <div className="container mx-auto flex justify-between items-center px-4">*/}
            {/*        <h1 className="text-3xl md:text-5xl font-bold text-white">Codexlabbd<span className="text-[#D10024]">.</span></h1>*/}
            {/*        <SearchBar />*/}

            {/*        <NavbarIcons cartItems={cartItems} setIsCartDrawerOpen={setIsCartDrawerOpen} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />*/}
            {/*    </div>*/}
            {/*</nav>*/}

            <MobileNavigationDrawer isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} getHeaderMenuData={getHeaderMenuData}/>
            <DesktopHeaderMenus getHeaderMenuData={getHeaderMenuData} />
            <MobileBottomNav setIsOpenModal={setIsOpenModal} handleLogout={handleLogout}/>
            <CartDrawer isCartDrawerOpen={isCartDrawerOpen} setIsCartDrawerOpen={setIsCartDrawerOpen} cartItems={cartItemListData?.cartItems}  />

            {/*Modal*/}
            <LoginModal isOpen={isOpenModal} setIsOpen={setIsOpenModal} />
        </header>
    );
};

export default Navbar3;