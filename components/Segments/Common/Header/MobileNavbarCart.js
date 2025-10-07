"use client"

import React, {useEffect, useState} from 'react';
import {FaShoppingCart} from "react-icons/fa";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {useSelector} from "react-redux";
import cartService from "@/services/utils/cart/cartService";
import CartDrawer from "@/components/Segments/Common/Header/CartDrawer";

const MobileNavbarCart = ({className, style, appSettings}) => {
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
    const [isClient, setIsClient] = useState(false)

    useEffect(() => {
        setIsClient(true)
    }, []);

    useEffect(() => {
        cartService.getItems()
    }, []);

    return isClient ?(
            <div className={className} style={ style}>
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
                <CartDrawer
                    className={`fixed inset-0 z-50 flex transition-opacity duration-300 ${isCartDrawerOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
                    isCartDrawerOpen={isCartDrawerOpen}
                    setIsCartDrawerOpen={setIsCartDrawerOpen}
                    cartItems={cartItemListData?.cartItems}
                    appSettings={appSettings}
                />
            </div>
        )
        : (
            <div className={className} style={ style}>
                <div className="relative cursor-pointer">
                    <FaShoppingCart className="text-center w-full mb-2 text-2xl" />
                    <span
                        className="absolute  -top-2 -right-4 md:-right-0 text-xs rounded-full h-5 w-5 flex items-center justify-center"
                        style={{
                            backgroundColor: appSettings.midbar?.focus?.bg_color ?? PRIMARY_COLOR,
                            color: appSettings.midbar?.focus?.text_color ?? "fff",
                        }}
                    >
                                    {cartItemListData?.cartItems?.length ?? 0}
                                </span>
                    <p className="hidden md:block text-center text-sm">Your Cart</p>
                </div>
            </div>
        );
};

export default MobileNavbarCart;