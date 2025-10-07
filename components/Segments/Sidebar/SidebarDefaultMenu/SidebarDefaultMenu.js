import React from 'react';
import Link from "next/link";
import {FaHome, FaList} from "react-icons/fa";
import {MdOutlineShoppingBag} from "react-icons/md";

const SidebarDefaultMenu = () => {
    return (
        <div className="">
            <div className="flex justify-around py-2 ">
                <Link href="/" className="flex flex-col items-center text-xs py-1 px-3 border border-gray-300">
                    <FaHome className="text-lg" />
                    <span>Home</span>
                </Link>
                <Link href="/categories" className="flex flex-col items-center text-xs py-1 px-3 border border-gray-300">
                    <FaList className="text-lg" />
                    <span>Categories</span>
                </Link>
                <Link href="/shop" className="flex flex-col items-center text-xs py-1 px-3 border border-gray-300">
                    <MdOutlineShoppingBag className="text-lg" />
                    <span>Shop</span>
                </Link>
            </div>
        </div>
    );
};

export default SidebarDefaultMenu;