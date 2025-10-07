"use client"

import React, {useEffect, useState} from "react";
import OrderList from "@/components/Segments/Orders/OrderList";
import {useSelector} from "react-redux";
import orderService from "@/services/utils/order/orderService";
import {useRouter, useSearchParams} from "next/navigation";
import { FaRegCommentDots } from "react-icons/fa";
import { IoHomeSharp } from "react-icons/io5";
import OrderItems from "@/components/Segments/OrderDetails/OrderItems";
import LoginModal from "@/components/Segments/Modal/LoginModal";
import GenerateInvoicePdf from "@/components/Utilities/GenerateInvoicePDF/GenerateInvoicePDF";
import MobileOrderItems from "@/components/Segments/OrderDetails/MobileOrderItems";


const OrderDetails = ({className, style, id, logoData, appContactInfoData, appReviewData, appSettings}) => {
    const orderDetailsData = useSelector(state => state.order.orderDetails);
    const profileDetailsData = useSelector(state => state.profile.profileDetails);
    const [openModal, setOpenModal] = useState(false);
    const [deliveryData, setDeliveryData] = useState({});
    const [customerData, setCustomerData] = useState({});
    const [courierInfoData, setCourierInfoData] = useState({});
    const [couponInfo, setCouponInfo] = useState({})
    const [isClient, setIsClient] = useState(false)


    useEffect(() => {
        if(profileDetailsData){
            if(!profileDetailsData.user){
                setOpenModal(true);
            }
            else{
                orderService.getOrderDetails(id, profileDetailsData.user.id)
            }
        }
    }, [profileDetailsData]);

    // useEffect(() => {
    //     orderService.getOrderDetails(id)
    // }, [])

    useEffect(() => {
        if (orderDetailsData?.order) {
            // Parse delivery_info
            try {
                if (
                    typeof orderDetailsData.order.delivery_info === "string" &&
                    orderDetailsData.order.delivery_info.trim() !== ""
                ) {
                    setDeliveryData(JSON.parse(orderDetailsData.order.delivery_info));
                }
            } catch (error) {
                console.error("Error parsing delivery_info:", error);
            }
            // Parse customer_info
            try {
                if (
                    typeof orderDetailsData.order.customer_info === "string" &&
                    orderDetailsData.order.customer_info.trim() !== ""
                ) {
                    setCustomerData(JSON.parse(orderDetailsData.order.customer_info));
                }
            } catch (error) {
                console.error("Error parsing customer_info:", error);
            }
            try {

                if(typeof orderDetailsData?.order.courier_info === "string" && orderDetailsData?.order.courier_info.trim() !== ""){
                    setCourierInfoData(JSON.parse(orderDetailsData.order.courier_info));
                }
            } catch (error) {
                console.error("Error parsing JSON:", error);
            }
            try {

                if(typeof orderDetailsData?.order.coupon_info === "string" && orderDetailsData?.order.coupon_info.trim() !== ""){
                    setCouponInfo(JSON.parse(orderDetailsData.order.coupon_info));
                }
            } catch (error) {
                console.error("Error parsing JSON:", error);
            }
        }
    }, [orderDetailsData]);





    // useEffect(() => {
    //     if(!profileDetailsData){
    //         setOpenModal(true);
    //     }
    // }, [profileDetailsData]);


    return !profileDetailsData ? (
        <div className="container mx-auto px-4 py-[160px]">
            <LoginModal className="fixed inset-0 bg-black bg-opacity-70 z-50" isOpen={openModal} setIsOpen={setOpenModal} />
        </div>
    ) : (
        <div className={className} style={style}>
            <div className="container mx-auto px-4">
                <div className=" pt-10 pb-16">
                    <div className="max-w-5xl mx-auto bg-gray-100 p-4 md:p-6 rounded-lg shadow-lg">

                        {/* Delivery Section */}
                        <div className="mt-3 p-4 bg-white rounded-lg border border-gray-300">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-600">
                                    <span className="font-semibold">Standard Delivery</span> <br />
                                    <span className="text-gray-500">{orderDetailsData?.order.order_ref}</span> &bull; ৳ {orderDetailsData?.order.total?.toLocaleString("en-IN", {
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 2,
                                })}
                                </div>
                                <button className="text-sm bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600">
                                    Track Package
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row md:gap-4 mt-5 p-4 bg-white rounded-lg border border-gray-300">
                            {/* Order Details */}
                            <div className="mt-3 p-4 bg-white border-r md:w-[50%]">
                                <p className="text-sm font-semibold">Order {orderDetailsData?.order.order_ref}</p>
                                {
                                    orderDetailsData?.order?.logs?.map(log => (
                                        <div key={log.id}>
                                            <p className="text-sm text-gray-600">{log.action} on {log.created_at.slice(0, 10)} {log.created_at.slice(11, 19)}</p>
                                        </div>
                                    ))
                                }
                                <p className="text-sm text-red-500 font-semibold">Paid by <span className="capitalize">{orderDetailsData?.order.payment_method.split("_").join(" ")}</span></p>
                            </div>

                            {/* Total Summary */}
                            <div className="mt-3 p-4 bg-white  md:w-[50%]">
                                <GenerateInvoicePdf
                                    className="flex justify-end"
                                    orderDetailsData={orderDetailsData}
                                    deliveryData={deliveryData}
                                    customerData={customerData}
                                    courierInfoData={courierInfoData}
                                    appSettings={appSettings}
                                />
                                <h3 className="font-semibold text-lg">Total Summary</h3>
                                <div className="flex justify-between text-sm text-gray-700 mt-2">
                                    <span>Subtotal ({orderDetailsData?.order.items.length} Item)</span> <span>৳ {orderDetailsData?.order.subtotal?.toLocaleString("en-IN", {
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 2,
                                })}</span>
                                </div>
                                {orderDetailsData?.order?.coupon_id ?
                                    (<div className="flex justify-between text-sm text-gray-700 mt-2">
                                        <span>Coupon Discount ({couponInfo?.coupon_code}) </span> <span>৳ {orderDetailsData?.order.discount?.toLocaleString("en-IN", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 2,
                                    })}</span>
                                    </div>)
                                    : orderDetailsData?.order?.campaign_id ?
                                        (<div className="flex justify-between text-sm text-gray-700 mt-2">
                                            <span>Campaign Discount </span> <span>৳ {orderDetailsData?.order.discount?.toLocaleString("en-IN", {
                                            minimumFractionDigits: 0,
                                            maximumFractionDigits: 2,
                                        })}</span>
                                        </div>)
                                        : orderDetailsData?.order?.discount ?
                                            (
                                                <div className="flex justify-between text-sm text-gray-700 mt-2">
                                                    <span>Product Discount </span> <span>৳ {orderDetailsData?.order.discount?.toLocaleString("en-IN", {
                                                    minimumFractionDigits: 0,
                                                    maximumFractionDigits: 2,
                                                })}</span>
                                                </div>
                                            ): (
                                                <></>
                                            )
                                }
                                <div className="flex justify-between text-sm text-gray-700 mt-1">
                                    <span>Shipping Fee ({orderDetailsData?.order.delivery_location_type.title})</span> <span>৳ {orderDetailsData?.order.delivery_location_type.charge?.toLocaleString("en-IN", {
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 2,
                                })}</span>
                                </div>

                                <div className="flex justify-between font-semibold text-lg mt-2">
                                    <span>Total</span> <span>৳ {orderDetailsData?.order.total?.toLocaleString("en-IN", {
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 2,
                                })}</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">Paid by <span className="capitalize">{orderDetailsData?.order.payment_method.split("_").join(" ")}</span></p>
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
                            {/*<div className="flex items-center gap-4 py-4 bg-slate-200 rounded-lg border border-gray-300">*/}
                            {/*    <div className="flex-1 pl-3">Product Info</div>*/}
                            {/*    <div className="w-32 text-center  ">Quantity</div>*/}
                            {/*    <div className="w-20 text-start ">Price</div>*/}
                            {/*    <div className="w-24 text-start">Total</div>*/}
                            {/*    <div className="w-32 text-start">Review</div>*/}
                            {/*</div>*/}
                            <div className="hidden sm:block overflow-x-auto mt-4">
                                <table className="w-full border-collapse border border-gray-300 text-sm rounded">
                                    <thead className="bg-slate-100 text-gray-700 text-sm border-b border-gray-300">
                                    <tr>
                                        <th className="p-3 text-left">Image</th>
                                        <th className="p-3 text-left">Product Info</th>
                                        <th className="p-3 text-center">Quantity</th>
                                        <th className="p-3 text-center">Price</th>
                                        <th className="p-3 text-center">Total</th>
                                        <th className="p-3 text-center">Review</th>
                                    </tr>
                                    </thead>
                                    <tbody className="">

                            {
                                orderDetailsData?.order.items.map((item) => (
                                    <OrderItems
                                        key={item.id}
                                        // className="mt-3 bg-white rounded-lg border border-gray-300"
                                        item={item}
                                        id={id}
                                        userId={profileDetailsData?.user?.id}
                                        orderDetailsData={orderDetailsData}
                                        appSettings={appSettings}
                                    />
                                ))
                            }
                                    </tbody>
                                </table>
                            </div>
                            <div className="sm:hidden bg-gray-100 rounded-md my-4">
                            {
                                orderDetailsData?.order.items.map((item, index) => (
                                    <MobileOrderItems
                                        key={item.id}
                                        index={index}
                                        // className="mt-3 bg-white rounded-lg border border-gray-300"
                                        item={item}
                                        id={id}
                                        userId={profileDetailsData?.user?.id}
                                        orderDetailsData={orderDetailsData}
                                        appSettings={appSettings}
                                    />
                                ))
                            }
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default OrderDetails;