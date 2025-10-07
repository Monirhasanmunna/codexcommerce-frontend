"use client"

import React, {useEffect, useState} from "react";
import { IoHomeSharp } from "react-icons/io5";
import OrderConfirmationItems from "@/components/Segments/OrderDetails/OrderConfirmationItems";
import {useRouter} from "next/navigation";


const OrderConfirmation = ({order}) => {

    const router = useRouter();

    let deliveryData = {};
    let customerData = {};

    try {
        if (typeof order.delivery_info === "string" && order.delivery_info.trim() !== "") {
            deliveryData = JSON.parse(order.delivery_info);
        } else {
            console.error("Invalid JSON string");
        }
    } catch (error) {
        console.error("Error parsing JSON:", error);
    }

    try {

        if(typeof order.customer_info === "string" && order.customer_info.trim() !== ""){
            customerData = JSON.parse(order.customer_info);
        }
        else {
            console.error("Invalid JSON string");
        }
    } catch (error) {
        console.error("Error parsing JSON:", error);
    }


    return (
        <div className="bg-gray-100">
            <div className="container mx-auto px-4 max-h-[90vh] overflow-y-auto">
                <div className=" pt-10 pb-16">
                    <div className="max-w-7xl mx-auto bg-gray-100 p-4 md:p-6 rounded-lg shadow-lg">

                        {/* Delivery Section */}
                        <div className="mt-3 p-4 bg-white rounded-lg border border-gray-300">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-600">
                                    Order Confirmed
                                </div>
                                <button onClick={()=>{router.push('/')}} className="text-sm bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600">
                                    Back to Home
                                </button>
                            </div>
                        </div>

                        {/* Delivery Section */}
                        <div className="mt-3 p-4 bg-white rounded-lg border border-gray-300">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-600">
                                    <span className="font-semibold">Standard Delivery</span> <br />
                                    <span className="text-gray-500">{order.order_ref}</span> &bull; ৳ {order.total}
                                </div>
                                <button className="text-sm bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600">
                                    Track Package
                                </button>
                            </div>
                            {/*<p className="text-sm text-gray-600 mt-2">*/}
                            {/*    Yay! Your order has been delivered, we hope you like it!{' '}*/}
                            {/*    <span className="text-blue-500 cursor-pointer hover:underline">Tap here to share a review</span>*/}
                            {/*</p>*/}
                        </div>

                        <div className="flex flex-col md:flex-row md:gap-4 mt-5 p-4 bg-white rounded-lg border border-gray-300">

                            {/* Total Summary */}
                            <div className="mt-3 p-4 bg-white  md:w-[50%]">
                                <h3 className="font-semibold text-lg">Total Summary</h3>
                                <div className="flex justify-between text-sm text-gray-700 mt-2">
                                    <span>Subtotal ({order.items.length} Item)</span> <span>৳ {order.subtotal}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-700 mt-1">
                                    <span>Shipping Fee</span> <span>৳ 70</span>
                                </div>

                                <div className="flex justify-between font-semibold text-lg mt-2">
                                    <span>Total</span> <span>৳ {order.total}</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">Paid by <span className="capitalize">{order.payment_method.split("_").join(" ")}</span></p>
                            </div>
                        </div>



                        <div className="flex flex-col  md:flex-row md:gap-4 bg-white mt-5 p-4 rounded-lg border border-gray-300">
                            {/* Shipping Address */}
                            <div className="mt-3 p-4 bg-white border-r md:w-[50%]">
                                <h3 className="font-semibold text-[17px] mb-3">Customer Info:</h3>
                                <p className="capitalize">{customerData?.name}</p>
                                <div className="flex items-center gap-2 text-red-500 text-sm">
                                    <IoHomeSharp className="text-red-500" /> <span>HOME</span>
                                </div>
                                <p className="text-sm text-gray-600">{customerData.address}</p>
                                <p className="text-sm text-gray-600">{customerData.phone}</p>
                            </div>

                            {/* Shipping Address */}
                            <div className="mt-3 p-4 bg-white rounded-lg   md:w-[50%]">
                                <h3 className="font-semibold text-[17px]  mb-3">Delivery Info:</h3>
                                <p className="capitalize">{deliveryData?.name}</p>
                                <div className="flex items-center gap-2 text-red-500 text-sm">
                                    <IoHomeSharp className="text-red-500" /> <span>HOME</span>
                                </div>
                                <p className="text-sm text-gray-600">{deliveryData.address}</p>
                                <p className="text-sm text-gray-600">{deliveryData.phone}</p>
                            </div>
                        </div>

                        {/* Product Details */}
                        <div>
                            <h2 className="text-xl font-bold mt-10">Order Items</h2>
                            {
                                order.items.map((item) => (
                                    <OrderConfirmationItems key={item.id} item={item} id={order.id} order={order}/>
                                ))
                            }
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default OrderConfirmation;