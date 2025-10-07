import React from 'react';
import {
    FaHeart,
    FaShoppingCart,
    FaUser,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaBars,
    FaTimes,
    FaTrash,
    FaTruck
} from "react-icons/fa";
import Link from "next/link";

const TopBar = () => {
    return (
        <div className="hidden container mx-auto lg:flex justify-between items-center px-4 py-2 text-sm">
            <div className="hidden lg:flex items-center gap-4">
                <span className="flex items-center gap-1"><FaPhoneAlt /> +021-95-51-84</span>
                <span className="flex items-center gap-1"><FaEnvelope /> email@email.com</span>
                <span className="flex items-center gap-1"><FaMapMarkerAlt /> 1734 Stonecoal Road</span>
            </div>
            <div className="flex items-center gap-4">
                <Link href="/orders"><span className="flex items-center gap-1"><FaTruck /> Order List</span></Link>
                <span>$ USD</span>
                <span className="flex items-center gap-1"><FaUser /> My Account</span>
            </div>
        </div>
    );
};

export default TopBar;