import { FaHome, FaList, FaShoppingCart, FaUser } from "react-icons/fa";
import Link from "next/link";
import {useSelector} from "react-redux";
import React, {useEffect, useState} from "react";
import cartService from "@/services/utils/cart/cartService";
import profileService from "@/services/utils/profile/profileService";
import {useRouter} from "next/navigation";

const MobileBottomNav = ({setIsOpenModal, handleLogout}) => {
    const profileDetailsData = useSelector(state => state.profile.profileDetails);
    const [showDropdown, setShowDropdown] = useState(false);
    const router = useRouter();
    useEffect(() => {
        profileService.getProfileDetails()
    }, []);
    return (
        <div className="fixed bottom-0 left-0 w-full z-40 bg-gray-900 text-white flex justify-around py-3 border-t border-gray-700 md:hidden">
            <Link href="/" className="flex flex-col items-center text-sm">
                <FaHome className="text-xl" />
                <span>Home</span>
            </Link>
            <Link href="/shop2" className="flex flex-col items-center text-sm">
                <FaList className="text-xl" />
                <span>Shop</span>
            </Link>
            <Link href="/checkout" className="flex flex-col items-center text-sm">
                <FaShoppingCart className="text-xl" />
                <span>Cart</span>
            </Link>
            {
                !profileDetailsData?.user ? (
                    <div onClick={() => setIsOpenModal(true)} className="relative cursor-pointer">
                        <FaUser className="text-white text-center w-full text-xl" />
                        <p className="text-center text-sm">Login</p>
                    </div>
                ): (
                    <>
                        <div onClick={() => setShowDropdown(!showDropdown)} className="relative cursor-pointer">
                            <FaUser className="text-white text-center w-full text-xl" />
                            <p className="text-center text-sm">Account</p>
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
        </div>
    );
};

export default MobileBottomNav;