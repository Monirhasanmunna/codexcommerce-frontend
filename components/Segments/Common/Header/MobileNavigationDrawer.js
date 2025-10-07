'use client'

import React, {Suspense} from 'react';
import { FaTimes } from "react-icons/fa";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {CART_DRAWER_COLOR, PRIMARY_COLOR, TEXT_COLOR} from "@/helpers/consts";
import CustomLink from "@/components/Utilities/CustomLink/CustomLink";
import Image from "next/image";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

const MobileNavigationDrawer = ({className, style, isMenuOpen, setIsMenuOpen, getHeaderMenuData, appSettings }) => {
    const pathname = usePathname()

    return (
        <div className={className} style={style}>
            {/* Overlay */}
                <div
                    className="flex-grow bg-black bg-opacity-50"
                    onClick={() => setIsMenuOpen(false)}
                ></div>
            {/* Drawer */}
            <div
                className={`bg-gray-800 w-[80%] max-w-[400px] text-white transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 fixed left-0 top-0 h-full`}
                style={{
                    backgroundColor: appSettings.menubar.bg_color ?? "#000000",
                    color: appSettings.menubar.text_color ?? "#ffffff",
                }}
            >
                <div
                    className="flex justify-between p-4 border-b"
                    style={{
                        backgroundColor: appSettings.midbar.bg_color ?? "#000000",
                        paddingTop: (appSettings.midbar.padding.top ?? 5) + "px",
                        paddingBottom: (appSettings.midbar.padding.bottom ?? 5) + "px",
                        borderColor: appSettings.midbar.border.color ?? "#000000",
                        color: appSettings.midbar.text_color ?? "#ffffff",
                    }}
                >
                    <div className="">
                        {
                            appSettings.logo.type === "text" ? (
                                <>
                                    <h1 className="text-md md:text-lg lg:text-xl font-bold text-white"> <Link href='/'>{appSettings.logo.content}</Link> </h1>
                                </>
                            ) : (
                                <Link href="/">
                                    <Image
                                        src={`${fileBase.replace(/\/$/, "")}/${appSettings.logo.content}`}
                                        alt="header"
                                        width={250}
                                        height={100}
                                        sizes="100vw"
                                        className="h-[40px] w-auto object-contain"
                                    />
                                </Link>
                            )
                        }
                    </div>
                    <button onClick={() => setIsMenuOpen(false)}>
                        <FaTimes className="text-white text-2xl"/>
                    </button>
                </div>
                <ul className="flex flex-col items-center px-10">
                    <li  onClick={() => setIsMenuOpen(false)} className="w-full border-b py-4">
                        <Suspense fallback={null}>
                        <CustomLink  path="/">Home</CustomLink>
                        </Suspense>
                    </li>
                    <li onClick={() => setIsMenuOpen(false)} className="w-full border-b py-4">
                        <Suspense fallback={null}>
                        <CustomLink path="/categories">Categories</CustomLink>
                        </Suspense>
                    </li>
                    <li onClick={() => setIsMenuOpen(false)} className="w-full border-b py-4">
                        <Suspense fallback={null}>
                        <CustomLink onClick={() => setIsMenuOpen(false)} path="/shop">Shop</CustomLink>
                        </Suspense>
                    </li>
                    {
                        getHeaderMenuData?.data?.headerMenus?.map((item, index) => {
                            return item.category_id ?(
                                    <li onClick={() => setIsMenuOpen(false)} key={item.id} className="w-full border-b py-4">
                                        <Suspense fallback={null}>
                                            <CustomLink path={`/categories/${item.category_id}`}>{item.title}</CustomLink>
                                        </Suspense>
                                    </li>
                                )
                                : item.link ? (
                                        <li onClick={() => setIsMenuOpen(false)} key={item.id} className="w-full border-b py-4">
                                            <Suspense fallback={null}>
                                                <CustomLink path={`${item.link}`}>{item.title}</CustomLink>
                                            </Suspense>
                                        </li>
                                    )
                                    : <></>
                        })
                    }
                </ul>
            </div>
        </div>
    );
};

export default MobileNavigationDrawer;