"use client"

import React, {useEffect, useState} from "react";
import {
    FaHeart,
    FaShoppingCart,
    FaUser,
    FaSearch, FaTimes, FaBars
} from "react-icons/fa";
import Link from "next/link";
import SearchBar from "@/components/Segments/Common/Header/SearchBar";
import CartDrawer from "@/components/Segments/Common/Header/CartDrawer";
import MobileBottomNav from "@/components/Segments/Common/Header/MobileBottomNav";
import MobileSearchbar from "@/components/Segments/Common/Header/MobileSearchbar";
import MobileNavigationDrawer from "@/components/Segments/Common/Header/MobileNavigationDrawer";
import {useSelector} from "react-redux";

import cartService from "@/services/utils/cart/cartService";
import profileService from "@/services/utils/profile/profileService";
import {usePathname, useRouter} from "next/navigation";
import {NAVBAR_COLOR, PRIMARY_COLOR, SECONDARY_COLOR, TEXT_COLOR} from "@/helpers/consts";
import systemUidService from "@/services/utils/guest/systemUidService";
import DesktopHeaderMenus from "@/components/Segments/Common/Header/DesktopHeaderMenus";
import AllowedDomain from "@/components/Utilities/AllowedDomain/AllowedDomain";
import Image from "next/image";
import authService from "@/services/utils/auth/authService";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import SidebarCategoryDrawer from "@/components/Segments/Sidebar/SidebarCategoryDrawer/SidebarCategoryDrawer";
import Loader from "@/components/Utilities/Loader/Loader";



const {apiBase, fileBase} = getRuntimeBaseUrls()

const NavbarOld = ({className, appSettings, getHeaderMenuData, logoData, getHeaderCategoryMenuData, categoryListResponse}) => {
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const profileDetailsData = useSelector(state => state.profile.profileDetails);

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isOpenSidebarDrawer, setIsOpenSidebarDrawer] = useState(false)
    const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
    const [isOpenModal, setIsOpenModal] = useState(false);
    const [showSearchbar, setShowSearchbar] = useState(false)
    const [isClient, setIsClient] = useState(false)

    const router = useRouter();
    const pathname = usePathname()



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
            <header className={className}>
                <nav
                    style={{
                        backgroundColor: appSettings.midbar?.bg_color ?? NAVBAR_COLOR,
                        borderBottomWidth: (appSettings.midbar?.border?.thickness ?? 3) + "px",
                        borderBottomColor: appSettings.midbar?.border?.color ?? PRIMARY_COLOR,
                        color: appSettings.midbar?.text_color ?? "#fff",
                        paddingTop: (appSettings.midbar?.padding?.top) + "px",
                        paddingBottom: (appSettings.midbar?.padding?.bottom) + "px",
                    }}
                >
                    {/*Desktop Screen*/}
                    <div className="hidden container lg:flex justify-between items-center">
                        {/* Logo */}
                        <div className="w-[30%]">
                            {
                                appSettings.logo?.type === "text" ? (
                                    <>
                                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"> <Link href='/'>{appSettings.logo?.content}</Link> </h1>
                                    </>
                                ) : (
                                    <Link href="/">
                                        <Image
                                            src={`${fileBase.replace(/\/$/, "")}/${appSettings.logo?.content}`}
                                            alt="header"
                                            width={250}
                                            height={100}
                                            sizes="100vw"
                                            className="h-[60px] w-auto object-contain"
                                        />
                                    </Link>
                                )
                            }
                        </div>

                        {/* Search Bar */}
                        <div className="w-[40%]">
                            <SearchBar appSettings={appSettings} className="hidden lg:block relative w-full max-w-full lg:mx-auto"/>
                        </div>



                        {/* Icons */}
                        <div className="w-[30%] flex justify-end">
                            <div className="flex items-center gap-6" style={{color: appSettings.midbar?.text_color ?? "#fff"}}>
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

                                {/*Mobile View Searchbar Icon*/}
                                {/*<button className="lg:hidden" onClick={() => setShowSearchbar(!showSearchbar)}>*/}
                                {/*     <FaSearch className="text-white text-2xl" />*/}
                                {/*</button>*/}
                                {/* Mobile Menu Toggle */}
                                {
                                    appSettings.sidebar?.status === "active" ?
                                        (
                                            <button className="md:hidden" onClick={() => setIsOpenSidebarDrawer(!isOpenSidebarDrawer)}>
                                                {isMenuOpen ? <FaTimes className="text-white text-2xl" /> : <FaBars className="text-white text-2xl" />}
                                            </button>
                                        ) : (
                                            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                                {isMenuOpen ? <FaTimes className="text-white text-2xl" /> : <FaBars className="text-white text-2xl" />}
                                            </button>
                                        )
                                }

                            </div>
                        </div>
                    </div>

                    {/*Mobile Screen*/}
                    <div>
                        <div className="container mx-auto lg:hidden flex justify-between items-center">
                            <div className="w-[20%]">
                                {
                                    appSettings.sidebar?.status === "active" ?
                                        (
                                            <button className="lg:hidden" onClick={() => setIsOpenSidebarDrawer(!isOpenSidebarDrawer)}>
                                                {isMenuOpen ? <FaTimes className="text-white text-2xl" /> : <FaBars className="text-white text-2xl" />}
                                            </button>
                                        ) : (
                                            <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                                {isMenuOpen ? <FaTimes className="text-white text-2xl" /> : <FaBars className="text-white text-2xl" />}
                                            </button>
                                        )
                                }
                            </div>
                            <div className="w-[60%] flex justify-center items-center">
                                {
                                    appSettings.logo?.type === "text" ? (
                                        <>
                                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"> <Link href='/'>{appSettings.logo?.content}</Link> </h1>
                                        </>
                                    ) : (
                                        <Link href="/">
                                            <Image
                                                src={`${fileBase.replace(/\/$/, "")}/${appSettings.logo?.content}`}
                                                alt="header"
                                                width={250}
                                                height={100}
                                                sizes="100vw"
                                                className="h-[60px] w-auto object-contain"
                                            />
                                        </Link>
                                    )
                                }
                            </div>
                            <div className="w-[20%] flex justify-end pr-4">
                                <div className="relative cursor-pointer" onClick={() => setIsCartDrawerOpen(true)}>
                                    <FaShoppingCart className="text-center w-full mb-2 text-2xl" />
                                    <span
                                        className="absolute  -top-2 -right-4 md:-right-0 text-xs rounded-full h-5 w-5 flex items-center justify-center"
                                        style={{
                                            backgroundColor: appSettings.midbar?.focus?.bg_color ?? PRIMARY_COLOR,
                                            color: appSettings.midbar?.focus?.text_color ?? "fff",
                                        }}
                                    >
                                    {cartItemListData?.cartItems?.length}
                                </span>
                                    <p className="hidden md:block text-center text-sm">Your Cart</p>
                                </div>
                            </div>
                        </div>
                        <MobileSearchbar
                            appSettings={appSettings}
                            className={`lg:hidden relative w-[90%] max-w-md mx-auto mt-3 transition-all duration-1000 ease-in-out opacity-100 translate-y-0`}
                        />
                    </div>


                </nav>
                {/*<nav className="bg-[#15161D] border-b-[3px] border-[#D10024] py-4 md:py-6">*/}
                {/*    <div className="container mx-auto flex justify-between items-center px-4">*/}
                {/*        <h1 className="text-3xl md:text-5xl font-bold text-white">Codexlabbd<span className="text-[#D10024]">.</span></h1>*/}
                {/*        <SearchBar />*/}

                {/*        <NavbarIcons cartItems={cartItems} setIsCartDrawerOpen={setIsCartDrawerOpen} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />*/}
                {/*    </div>*/}
                {/*</nav>*/}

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
                            />
                        )
                }
                {appSettings.menubar.status === "active" ?
                    (
                        <DesktopHeaderMenus
                            className="hidden md:block shadow"
                            style={{
                                backgroundColor: appSettings.menubar?.bg_color ?? "white",
                                color: appSettings.menubar?.text_color ?? "#000",
                            }}
                            getHeaderMenuData={getHeaderMenuData}
                            appSettings={appSettings}
                        />
                    ):(
                        <></>
                    )
                }
                <MobileBottomNav
                    className="fixed bottom-0 left-0 w-full z-40 bg-gray-900 text-white border-t border-gray-700 md:hidden"
                    setIsOpenModal={setIsOpenModal}
                    handleLogout={handleLogout}
                    cartItemListData={cartItemListData}
                    setIsMenuOpen={setIsMenuOpen}
                    isMenuOpen={isMenuOpen}
                    isOpenSidebarDrawer={isOpenSidebarDrawer}
                    setIsOpenSidebarDrawer={setIsOpenSidebarDrawer}
                    appSettings={appSettings}
                />
                <CartDrawer
                    className={`fixed inset-0 z-50 flex transition-opacity duration-300 ${isCartDrawerOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
                    isCartDrawerOpen={isCartDrawerOpen}
                    setIsCartDrawerOpen={setIsCartDrawerOpen}
                    cartItems={cartItemListData?.cartItems}  />

                {/*Modal*/}
                {/*<LoginModal className="fixed inset-0 bg-black bg-opacity-70 z-50" isOpen={isOpenModal} setIsOpen={setIsOpenModal} />*/}

                <AllowedDomain/>
            </header>
        )
        : <Loader />
};

export default NavbarOld;