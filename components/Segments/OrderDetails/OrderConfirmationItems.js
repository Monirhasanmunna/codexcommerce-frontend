'use client'

import React, {useState} from 'react';
import {FaStar} from "react-icons/fa";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const OrderConfirmationItems = ({item, id, userId}) => {

    const {apiBase, fileBase} = getRuntimeBaseUrls()

    const [openReviewModal, setOpenReviewModal] = useState(false)

    return (
        <div className="mt-3 p-4 bg-white rounded-lg border border-gray-300">
            <div className="flex gap-3">
                <img
                    src={`${fileBase.replace(/\/$/, "")}/${item?.product_variation?.product?.thumbnail}`} width={500} height={500}
                    alt="Product"
                    className="w-20 h-20 object-cover border rounded"
                />
                <div className="flex-1">
                    <h3 className="font-semibold text-gray-700">{item?.product_variation?.product?.name}</h3>
                    <p className="text-xs text-gray-500">Color: {item?.product_variation?.color?.name}</p>
                    <p className="text-xs text-gray-500">Size: {item?.product_variation?.size?.name}</p>
                </div>
                <div className="text-right">
                    <p className="font-semibold">৳ {item?.unit_price}</p>
                    <p className="text-gray-500 text-sm">Qty: {item?.quantity}</p>
                    {
                        item?.product_variation?.product?.reviews?.length > 0 ? (
                            <div className="flex items-center gap-1 my-3">
                                {[...Array(5)].map((_, i) => {
                                    const starValue = i + 1;
                                    return (
                                        <FaStar
                                            key={i}
                                            className={`text-lg ${
                                                starValue <= item?.product_variation?.product?.reviews[0]?.rating ? 'text-yellow-400' : 'text-gray-300'
                                            }`}
                                        />
                                    );
                                })}
                            </div>
                        ) : (
                            // <>
                            //     {orderDetailsData?.order?.status === "delivered" && <button onClick={() => setOpenReviewModal(!openReviewModal)} className="text-blue-500 text-sm hover:underline">Write a Review</button>
                            //
                            //     }
                            // </>
                            <button onClick={() => setOpenReviewModal(!openReviewModal)} className="text-blue-500 text-sm hover:underline">Write a Review</button>
                        )
                    }
                </div>
            </div>
          </div>
    );
};

export default OrderConfirmationItems;