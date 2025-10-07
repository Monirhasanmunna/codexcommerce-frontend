'use client'

import React, {Suspense} from 'react';
import { FaTimes } from "react-icons/fa";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {CART_DRAWER_COLOR, PRIMARY_COLOR, TEXT_COLOR} from "@/helpers/consts";
import CustomLink from "@/components/Utilities/CustomLink/CustomLink";

const MobileNavigationDrawer = ({ isMenuOpen, setIsMenuOpen, getHeaderMenuData }) => {
    const pathname = usePathname()
    return (
        <div className={`fixed inset-0 z-50 flex transition-opacity duration-300 ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
            {/* Overlay */}
            <div
                className="flex-grow bg-black bg-opacity-50"
                onClick={() => setIsMenuOpen(false)}
            ></div>

            {/* Drawer */}
            <div
                className={`bg-gray-800 w-[80%] text-white transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 fixed left-0 top-0 h-full`} style={{backgroundColor: CART_DRAWER_COLOR}}
            >
                <div className="flex justify-end p-4">
                    <button onClick={() => setIsMenuOpen(false)}>
                        <FaTimes className="text-white text-2xl" style={{color: TEXT_COLOR}} />
                    </button>
                </div>
                <ul className="flex flex-col px-10 gap-4 pt-10" style={{color: TEXT_COLOR}}>
                    <li  onClick={() => setIsMenuOpen(false)} className="">
                        <Suspense fallback={null}>
                        <CustomLink  path="/">Home</CustomLink>
                        </Suspense>
                    </li>
                    <li onClick={() => setIsMenuOpen(false)}>
                        <Suspense fallback={null}>
                        <CustomLink path="/categories">Categories</CustomLink>
                        </Suspense>
                    </li>
                    <li onClick={() => setIsMenuOpen(false)}>
                        <Suspense fallback={null}>
                        <CustomLink onClick={() => setIsMenuOpen(false)} path="/shop2">Shop</CustomLink>
                        </Suspense>
                    </li>
                    {
                        getHeaderMenuData?.data?.headerMenus?.map((item, index) => (
                            <li  onClick={() => setIsMenuOpen(false)}key={item.id}  className="">
                                <Suspense fallback={null}>
                                <CustomLink path={`/${item.link}`}>{item.title}</CustomLink>
                                </Suspense>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </div>
    );
};

export default MobileNavigationDrawer;