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
import {SECONDARY_COLOR} from "@/helpers/consts";
import MakeQuoteBtn from "@/components/Utilities/MakeQuoteBtn/MakeQuoteBtn";

const TopBar = ({className, style, appSettings}) => {
    return (
        <div
            className={className}
            style={style}
        >
            <div className="hidden container mx-auto lg:flex justify-between items-center px-4 py-2 text-sm">
                <div className="hidden lg:flex items-center gap-4">
                    <span className="flex items-center gap-1"><FaPhoneAlt /> {appSettings.contact_info.phone}</span>
                    <span className="flex items-center gap-1"><FaEnvelope /> {appSettings.contact_info.email}</span>
                    <span className="flex items-center gap-1"><FaMapMarkerAlt /> {appSettings.contact_info.address}</span>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/orders"><span className="flex items-center gap-1"><FaTruck /> Order List</span></Link>
                    <span>$ USD</span>
                    <MakeQuoteBtn />
                </div>
            </div>
        </div>
    );
};

export default TopBar;