import React from 'react';
import { FaHeart, FaShoppingCart, FaUser, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaBars, FaTimes, FaTrash } from "react-icons/fa";

const NavbarIcons = ({ cartItems, setIsCartDrawerOpen, isMenuOpen, setIsMenuOpen }) => {
    return (
        <div className="flex items-center gap-6">
            <div className="relative cursor-pointer">
                <FaHeart className="text-white text-center w-full mb-2 text-xl" />
                <span className="absolute -top-2 right-4 bg-[#D10024] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">2</span>
                <p className="hidden md:block text-center ">Your Wishlist</p>
            </div>
            <div className="relative cursor-pointer" onClick={() => setIsCartDrawerOpen(true)}>
                <FaShoppingCart className="text-white text-center w-full mb-2 text-xl" />
                <span className="absolute -top-2 right-4 bg-[#D10024] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartItems.length}</span>
                <p className="hidden md:block text-center ">Your Cart</p>
            </div>
            {/* Mobile Menu Toggle */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <FaTimes className="text-white text-2xl" /> : <FaBars className="text-white text-2xl" />}
            </button>
        </div>
    )
};

export default NavbarIcons;