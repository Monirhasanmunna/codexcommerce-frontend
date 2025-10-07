"use client"

import React, {useEffect, useState} from 'react';
import orderService from "@/services/utils/order/orderService";
import {FaRegCopy} from "react-icons/fa";
import {notify} from "@/services/root/notification_service";
import Button from "@/components/Utilities/Button/Button";


const OrderList = ({className, style, order, pagination, loading, setLoading, handleDetailsBtn, appSettings}) => {


    const handleCancelOrder = async (id) => {
        setLoading(true);
        await orderService.cancelOrder({id});
        await orderService.getOrderList(pagination)
        setLoading(false);
    }


    return (
        <div className={className} style={style}>
            <div
                className="py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 "
            >
                <div className="md:w-1/2 flex items-start gap-6 text-sm">
                    <div>

                        <div className="flex items-center gap-1">
                            <div className="sm:text-base font-medium">{order.order_ref}</div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    navigator.clipboard.writeText(order.order_ref)
                                    notify({success: true, message: "Copied!"})
                                }}
                            ><FaRegCopy className={`text-lg`}/></button>
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-base text-gray-700 ">
                            <p className="text-lg">

                                {order.total?.toLocaleString("en-IN", {
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 2,
                                })} tk
                            </p>
                            <p>Quantity: {order.quantity}</p>

                        </div>
                        <p className="mt-1">
                            Date:{' '}
                            <span className="text-gray-400">
                    {new Date(order.items[0]?.created_at).toLocaleDateString()}
                  </span>
                        </p>
                        <p className="mt-1">
                            Payment:{' '}
                            <span className="text-gray-400">{order?.payment_method.split("_").join(" ")}</span>
                        </p>
                    </div>
                </div>
                <div className="md:w-1/2 flex justify-between">
                    <div className="flex items-center gap-2">
                        <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                        <p className="text-sm sm:text-base">{order.status}</p>
                    </div>
                    <div className="flex items-center gap-1">
                        {
                            order.status === "pending" && (
                                <>
                                    {appSettings?.orders?.cancel_button?.status === "active" ?
                                        (
                                            <Button
                                                onClick={() => handleCancelOrder(order.id)}
                                                className="border px-4 text-[16px] font-medium rounded-sm mr-2"
                                                buttonSettings={appSettings.orders.cancel_button}
                                                defaultContent="Cancel"
                                            />
                                        )
                                        : (<></>)
                                    }
                                </>
                            )
                        }
                        {appSettings?.orders?.details_button?.status === "active" ?
                            (
                                <Button
                                    onClick={() => handleDetailsBtn(order.id)}
                                    className="border px-4 text-[16px] font-medium rounded-sm mr-2"
                                    buttonSettings={appSettings.orders.details_button}
                                    defaultContent="Details"
                                />
                            )
                            : (<></>)
                        }

                    </div>
                </div>
            </div>

        </div>
    );
};

export default OrderList;