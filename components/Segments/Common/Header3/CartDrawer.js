'use client'

import React from 'react';
import { FaTimes, FaTrash } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import {CART_DRAWER_COLOR, PRIMARY_COLOR, TERTIARY_COLOR, TEXT_COLOR} from "@/helpers/consts";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const CartDrawer = ({ isCartDrawerOpen, setIsCartDrawerOpen, cartItems }) => {

    const {apiBase, fileBase} = getRuntimeBaseUrls()

    return cartItems && (

        <div className={`fixed inset-0 z-50 flex transition-opacity duration-300 ${isCartDrawerOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
            {/* Overlay */}
            <div
                className="flex-grow bg-black bg-opacity-50"
                onClick={() => setIsCartDrawerOpen(false)}
            ></div>

            {/* Drawer */}

            <div
                className={`fixed right-0 top-0 bottom-0 z-50  text-white w-[80%] md:w-[50%] lg:w-[30%] xl:w-[25%] transform ${isCartDrawerOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-300`} style={{backgroundColor: CART_DRAWER_COLOR}}
            >
                <div className="flex justify-between p-4">
                    <h2 className="text-xl font-bold " style={{color: TEXT_COLOR}}>Your Cart</h2>
                    <button onClick={() => setIsCartDrawerOpen(false)}>
                        <FaTimes className="text-2xl" style={{color: TEXT_COLOR}} />
                    </button>
                </div>
                <div className="px-4 py-6 overflow-y-scroll scrollbar-hide h-[60%] md:h-[78%]">
                     Cart Items
                    <div className="flex flex-col gap-6">
                        {cartItems?.map(item => (
                            <div key={item.id} className="flex items-center justify-between">
                                <div className="flex items-center justify-between w-full">
                                    <div className="flex items-center gap-4">
                                        <Image src={`${fileBase.replace(/\/$/, "")}/${item?.product_variation?.image}`} alt={item.name} width={500} height={500} className="w-16 h-16 object-cover" />
                                        <div>
                                            <p style={{color: TEXT_COLOR}}>{item?.product?.name}</p>
                                            <p className="text-gray-400">Color: {item?.product_variation?.color?.Name} ৳ </p>
                                            <p className="text-gray-400 text-xm">Size: {item?.product_variation?.size?.name}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-gray-400">{item?.product_variation?.regular_price} ৳ </p>
                                    </div>
                                </div>
                                {/*<button onClick={() => removeItemFromCart(item.id)} className="text-red-500">*/}
                                {/*    <FaTrash />*/}
                                {/*</button>*/}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="px-4 flex mt-5">
                    <h3 className="font-semibold text-lg">SubTotal: ৳  00</h3>

                </div>

                {/* Bottom Buttons */}
                <div className="absolute bottom-3 left-0 w-full flex flex-col md:flex-row justify-between p-4">
                    <Link href="/checkout" className="block w-full mb-5 md:mb-0 md:mr-5"><button onClick={() => setIsCartDrawerOpen(false)} className=" hover:bg-gray-500 py-3 px-6 text-black font-bold w-full rounded-lg mr-4 mb-4 md:mb-0" style={{backgroundColor: TERTIARY_COLOR}}>View Cart</button></Link>
                    <Link href="/checkout" className="block w-full "><button onClick={() => setIsCartDrawerOpen(false)} className="hover:bg-red-800 py-3 px-6 text-white font-bold w-full rounded-lg " style={{backgroundColor: PRIMARY_COLOR}}>Order Now</button></Link>
                </div>
            </div>

        </div>
    );
};

export default CartDrawer;