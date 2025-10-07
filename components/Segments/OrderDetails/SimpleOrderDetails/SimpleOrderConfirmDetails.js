"use client"

import React, {useEffect, useState} from "react";
import {FaRegCheckCircle} from "react-icons/fa";
import {useSelector} from "react-redux";
import orderService from "@/services/utils/order/orderService";
import SimpleOrderItems from "@/components/Segments/OrderDetails/SimpleOrderDetails/SimpleOrderItems";
import GenerateInvoicePdf from "@/components/Utilities/GenerateInvoicePDF/GenerateInvoicePDF";

const SimpleOrderConfirmDetails = ({className, style, id, appSettings}) => {
    const orderDetailsData = useSelector(state => state.order.orderDetails);
    const profileDetailsData = useSelector(state => state.profile.profileDetails);
    const [openModal, setOpenModal] = useState(false);
    const [deliveryData, setDeliveryData] = useState({});
    const [customerData, setCustomerData] = useState({});
    const [courierInfoData, setCourierInfoData] = useState({});
    const [couponInfo, setCouponInfo] = useState({})
    const [isClient, setIsClient] = useState(false)


    useEffect(() => {
        orderService.getOrderDetails(id, profileDetailsData?.user?.id ?? null)
        if(profileDetailsData){
            if(!profileDetailsData.user){
                setOpenModal(true);
            }
            else{
                // orderService.getOrderDetails(id, profileDetailsData.user.id)
            }
        }
    }, [id, profileDetailsData]);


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

    return (
            <div className={className} style={style}>
                <div className="container mx-auto px-4 my-10">
                    <div className="max-w-5xl mx-auto bg-white p-4 md:p-8 border border-green-600 rounded-md shadow">
                        {/* Header */}
                        <div className="text-center border-b border-green-600 pb-4 mb-6">
                            <div className="text-green-600 text-4xl flex items-center justify-center mb-2">
                                <FaRegCheckCircle className="w-10 h-10 text-green-500" />
                            </div>
                            <div className="space-y-2">
                                <h1 className="text-xl font-bold text-red-600">ধন্যবাদ !</h1>
                                <p className="text-green-600 font-semibold">আপনার অর্ডারটি গ্রহণ করা হয়েছে ।</p>
                                <p className="text-md font-normal text-gray-800">
                                    আমাদের একজন বিক্রয় প্রতিনিধি অর্ডারটি নিশ্চিত করার জন্য শীঘ্রই আপনাকে কল করবে!
                                </p>
                            </div>
                        </div>

                        {/* Customer & Invoice Info */}
                        <div className="grid md:grid-cols-2 gap-4 text-sm border-b pb-4 mb-6">
                            <div>
                                <p><span className="font-semibold">Name :</span> {deliveryData?.name}</p>
                                <p><span className="font-semibold">Address:</span> {deliveryData.address}</p>
                                <p><span className="font-semibold">Phone :</span> {deliveryData.phone}</p>
                            </div>
                            <div className="text-end">
                                {/*<p><span className="font-semibold">Invoice</span></p>*/}
                                <p><span className="font-semibold">ID:</span> {orderDetailsData?.order.order_ref}</p>
                                <p><span className="font-semibold">Date:</span> {orderDetailsData?.order?.logs[0].created_at.slice(0, 10)}</p>
                            </div>
                        </div>

                        {/* Product Section */}
                        <div className="bg-gray-100 rounded-md p-4 mb-4">
                            <div className="hidden sm:flex flex-wrap items-center justify-between font-semibold border-b pb-2 text-xs md:text-sm">
                                <span className="w-1/12">SL.</span>
                                <span className="w-4/12">ITEM</span>
                                <span className="w-2/12 text-center">COLOR</span>
                                <span className="w-2/12 text-center">PRICE</span>
                                <span className="w-1/12 text-center">QTY.</span>
                                <span className="w-2/12 text-end">TOTAL</span>
                            </div>

                            {
                                orderDetailsData?.order.items.map((item , index) => (
                                    <SimpleOrderItems
                                        key={item.id}
                                        item={item}
                                        id={id}
                                        index={index}
                                        userId={profileDetailsData?.user?.id}
                                        orderDetailsData={orderDetailsData}
                                        appSettings={appSettings}
                                    />
                                ))
                            }
                        </div>

                        {/*<div className="text-sm font-semibold mb-4">TEST Order from codexlab</div>*/}

                        {/* Totals */}
                        <div className="flex justify-end gap-14 text-sm mb-6 mt-4">
                            <div className="space-y-1">
                                <p>Sub Total: </p>
                                {orderDetailsData?.order?.coupon_id ?
                                    (<p>
                                        <span>Coupon Discount ({couponInfo?.coupon_code}) </span>
                                    </p>)
                                    : orderDetailsData?.order?.campaign_id ?
                                        (<p>
                                            <span>Campaign Discount </span>
                                        </p>)
                                        : orderDetailsData?.order?.discount ?
                                            (
                                                <p>
                                                    <span>Product Discount </span>
                                                </p>
                                            ): (
                                                <></>
                                            )
                                }
                                <p>Delivery Charge: </p>
                                <p className="text-lg font-bold">Total: </p>
                            </div>
                            <div className="space-y-1 text-right">
                                <p>৳{orderDetailsData?.order.subtotal?.toLocaleString("en-IN", {
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 2,
                                })}</p>
                                {orderDetailsData?.order?.coupon_id ?
                                    (<p>৳ {orderDetailsData?.order.discount?.toLocaleString("en-IN", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 2,
                                    })}
                                    </p>)
                                    : orderDetailsData?.order?.campaign_id ?
                                        (<p>৳ {orderDetailsData?.order.discount?.toLocaleString("en-IN", {
                                            minimumFractionDigits: 0,
                                            maximumFractionDigits: 2,
                                        })}
                                        </p>)
                                        : orderDetailsData?.order?.discount ?
                                            (
                                                <p>৳ {orderDetailsData?.order.discount?.toLocaleString("en-IN", {
                                                    minimumFractionDigits: 0,
                                                    maximumFractionDigits: 2,
                                                })}
                                                </p>
                                            ): (
                                                <></>
                                            )
                                }
                                <p>৳{orderDetailsData?.order.delivery_location_type.charge?.toLocaleString("en-IN", {
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 2,
                                })}</p>
                                <p className="text-lg font-bold">৳{orderDetailsData?.order.total?.toLocaleString("en-IN", {
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 2,
                                })}</p>
                            </div>
                        </div>

                        {/* Print Button */}
                        <div className="">
                            <GenerateInvoicePdf
                                className="flex justify-start"
                                orderDetailsData={orderDetailsData}
                                deliveryData={deliveryData}
                                customerData={customerData}
                                courierInfoData={courierInfoData}
                                appSettings={appSettings}
                            />
                        </div>
                    </div>
                </div>
            </div>
        );
}

export default SimpleOrderConfirmDetails;
