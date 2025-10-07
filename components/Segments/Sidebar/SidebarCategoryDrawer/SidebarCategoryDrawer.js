'use client'

import React, {Suspense, useEffect, useState} from 'react';
import {FaChevronDown, FaChevronUp, FaTimes} from "react-icons/fa";
import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";
import {CART_DRAWER_COLOR, PRIMARY_COLOR, TEXT_COLOR} from "@/helpers/consts";
import Image from "next/image";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import CustomLink from "@/components/Utilities/CustomLink/CustomLink";

const {apiBase, fileBase} = getRuntimeBaseUrls()

const SidebarCategoryDrawer = ({className, style, categories, isOpenSidebarDrawer, setIsOpenSidebarDrawer, appSettings }) => {
    const [activeCategoryId, setActiveCategoryId] = useState(null);
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();

    const menuCategories = categories.filter((category) => category.menubar_view === 1);
    const parentCategories = menuCategories.filter((category) => category.parent_id === null);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleClick = (category, hasChildren) => {
        if (!hasChildren) {
            router.push(`/categories/${category.id}`);
        } else {
            setActiveCategoryId(activeCategoryId === category.id ? null : category.id);
        }
    };

    return isClient ? (
        <div className={className} style={style}>
            {/* Overlay */}
            <div
                className="flex-grow bg-black bg-opacity-50"
                onClick={() => setIsOpenSidebarDrawer(false)}
            ></div>

            {/* Drawer */}
            <div
                className={`w-[80%] sm:w-[60%] md:w-[50%] lg:w-[35%] transform ${isOpenSidebarDrawer ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 fixed left-0 top-0 h-full`}
                style={{
                    backgroundColor: appSettings.sidebar?.bg_color ?? "#ffffff",
                    color: appSettings.sidebar?.text_color ?? "#000000"
                }}
            >
                <div className="flex justify-between items-center p-4">
                    <div className="">
                        {
                            appSettings.logo.type === "text" ? (
                                <>
                                    <h1 className="text-md md:text-lg lg:text-xl font-bold text-white"> <Link href='/public'>{appSettings.logo.content}</Link> </h1>
                                </>
                            ) : (
                                <Link href="/public">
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
                    <button onClick={() => setIsOpenSidebarDrawer(false)}>
                        <FaTimes className="text-white text-2xl" style={{color: "black"}} />
                    </button>
                </div>
                <div className="space-y-2 mt-4 p-4">
                    {parentCategories.map((category) => {
                        const childCategories = menuCategories.filter((child) => child.parent_id === category.id);

                        return (
                            <div key={category.id} className="border-b pb-2">
                                <div
                                    className="cursor-pointer font-medium text-[15px] flex justify-between items-center hover:text-blue-600"
                                    onClick={() => handleClick(category, childCategories.length > 0)}
                                >
                                    <span>{category.title}</span>
                                    {childCategories.length > 0 && (
                                        <span>
                  {activeCategoryId === category.id ? (
                      <FaChevronUp className="w-3 h-3" />
                  ) : (
                      <FaChevronDown className="w-3 h-3" />
                  )}
                </span>
                                    )}
                                </div>

                                {/* Show children if active */}
                                {activeCategoryId === category.id && childCategories.length > 0 && (
                                    <div className="ml-2 mt-2 space-y-1">
                                        {childCategories.map((child) => (
                                            <Link key={child.id} href={`/categories/${child.id}`}>
                                                <div className="text-[15px] hover:text-blue-500 py-1">
                                                    {child.title}
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    )
        : <></>;
};

export default SidebarCategoryDrawer;