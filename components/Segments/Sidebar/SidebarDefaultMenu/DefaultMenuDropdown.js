"use client"

import React, {useState} from 'react';
import {useRouter} from "next/navigation";
import {FaHome} from "react-icons/fa";
import Button from "@/components/Utilities/Button/Button";

const DefaultMenuDropdown = ({appSettings}) => {
    const [showDropdown, setShowDropdown] = useState(false)
    const router = useRouter();

    return (
        <div className="relative">
                <div onClick={() => setShowDropdown(!showDropdown)} className="cursor-pointer">
                    {appSettings?.home_page_mobile?.home?.status === "active" ?
                        (
                            <Button
                                className="px-4 rounded-md flex items-center gap-2"
                                buttonSettings={appSettings.home_page_mobile.home}
                                defaultContent="Home"
                                buttonIcon={{icon: "FaHome", className: "w-4 h-4"}}
                            />

                        ) : (
                            <></>
                        )
                    }

                </div>
                {
                    showDropdown && (
                        <div className="absolute right-0 top-full z-40 py-3 ">
                            <div className="flex flex-col gap-3 w-36 bg-gray-100 rounded p-6">
                                <p onClick={() => {
                                    router.push("/")
                                    setShowDropdown(false)
                                }} className="cursor-pointer text-black">Home</p>
                                <p onClick={() => {
                                    router.push("/categories")
                                    setShowDropdown(false)
                                }} className="cursor-pointer text-black">Categories</p>
                                <p
                                    onClick={() => {
                                        router.push("/shop")
                                        setShowDropdown(false)
                                    }}
                                    className="cursor-pointer text-black"
                                >
                                    Shop
                                </p>
                            </div>
                        </div>
                    )
                }
        </div>
    );
};

export default DefaultMenuDropdown;