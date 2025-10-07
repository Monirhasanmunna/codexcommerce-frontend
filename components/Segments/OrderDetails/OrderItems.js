
'use client'

import React, {useState} from 'react';
import {FaStar} from "react-icons/fa";
import ReviewModal from "@/components/Segments/Modal/ReviewModal";
import {PRIMARY_COLOR} from "@/helpers/consts";
import Image from "next/image";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const getProductImage = (item, fileBase) => {
    const base = fileBase.replace(/\/$/, "");

    if (item?.product_variation?.image) {
        return `${base}/${item.product_variation.image}`;
    }

    try {
        const productImages = Array.isArray(item?.product_variation?.product?.images)
            ? item?.product_variation?.product?.images
            : JSON.parse(item?.product_variation?.product?.images ?? "[]");

        if (productImages?.[0]?.path) {
            return `${base}/${productImages[0].path}`;
        }
    } catch (e) {
        console.warn("Invalid product images JSON:", e);
    }

    if (item?.product_variation?.product?.thumbnail) {
        return `${base}/${item.product.thumbnail}`;
    }
    return null;
};

const OrderItems = ({className, style, item, orderDetailsData, id, userId, appSettings}) => {

    const {apiBase, fileBase} = getRuntimeBaseUrls()
    const imageUrl = getProductImage(item, fileBase);
    const [openReviewModal, setOpenReviewModal] = useState(false)

    const discountAmount = item.product_variation.product.discount_type === 'cash' ? item.product_variation.product.discount :  item?.product_variation?.regular_price * item.product_variation.product.discount/100
    const discountPrice = Number(item?.product_variation?.regular_price) - Number(discountAmount);


    return (
        <>
            {/*<div className={className} style={style}>*/}
            {/*    <div className="p-4">*/}
            {/*        <div className="flex gap-3">*/}
            {/*            <Image*/}
            {/*                src={imageUrl} width={500} height={500}*/}
            {/*                alt="Product"*/}
            {/*                className="w-20 h-20 object-cover border rounded"*/}
            {/*            />*/}
            {/*            <div className="flex-1">*/}
            {/*                <h3 className="font-semibold text-gray-700">{item?.product_variation?.product?.name}</h3>*/}
            {/*                {item?.product_variation?.color?.name !== "Default" ?*/}
            {/*                    (<p className="text-xs text-gray-500">Color: {item?.product_variation?.color?.name}</p>)*/}
            {/*                    :(<></>)*/}
            {/*                }*/}
            {/*                <p className="text-xs text-gray-500 hidden">Size: {item?.product_variation?.size?.name}</p>*/}
            {/*            </div>*/}
            {/*            <div className="text-right">*/}
            {/*                /!*<div>*!/*/}
            {/*                /!*    <span className="text-[20px] font-bold mr-2" style={{color: PRIMARY_COLOR}}>৳ {Number(item?.unit_price.toFixed(2))}</span>*!/*/}
            {/*                /!*    <span className="line-through text-gray-400 text-[16px]">{item?.product_variation?.regular_price}</span>*!/*/}
            {/*                /!*</div>*!/*/}
            {/*                <div>*/}
            {/*            <span className="text-[20px] font-bold mr-2" style={{color: PRIMARY_COLOR}}>৳ {Number(discountPrice)?.toLocaleString("en-IN", {*/}
            {/*                minimumFractionDigits: 0,*/}
            {/*                maximumFractionDigits: 2,*/}
            {/*            })}</span>*/}
            {/*                    <span className="line-through text-gray-400 text-[16px]">{item?.product_variation?.regular_price?.toLocaleString("en-IN", {*/}
            {/*                        minimumFractionDigits: 0,*/}
            {/*                        maximumFractionDigits: 2,*/}
            {/*                    })}</span>*/}
            {/*                </div>*/}
            {/*                <p className="text-gray-500 text-sm">Qty: {item?.quantity}</p>*/}
            {/*                <div>*/}
            {/*                    {*/}
            {/*                        appSettings?.review?.status === "active" ? (*/}
            {/*                            <>*/}
            {/*                                {*/}
            {/*                                    item?.product_variation?.product?.reviews?.length > 0 ? (*/}
            {/*                                        <div className="flex items-center justify-end gap-1 my-3">*/}
            {/*                                            {[...Array(5)].map((_, i) => {*/}
            {/*                                                const starValue = i + 1;*/}
            {/*                                                return (*/}
            {/*                                                    <FaStar*/}
            {/*                                                        key={i}*/}
            {/*                                                        className={`text-lg ${*/}
            {/*                                                            starValue <= item?.product_variation?.product?.reviews[0]?.rating ? 'text-yellow-400' : 'text-gray-300'*/}
            {/*                                                        }`}*/}
            {/*                                                    />*/}
            {/*                                                );*/}
            {/*                                            })}*/}
            {/*                                        </div>*/}
            {/*                                    ) : (*/}
            {/*                                        // <>*/}
            {/*                                        //     {orderDetailsData?.order?.status === "delivered" && <button onClick={() => setOpenReviewModal(!openReviewModal)} className="text-blue-500 text-sm hover:underline">Write a Review</button>*/}
            {/*                                        //*/}
            {/*                                        //     }*/}
            {/*                                        // </>*/}
            {/*                                        <button onClick={() => setOpenReviewModal(!openReviewModal)} className="text-blue-500 text-sm hover:underline">Write a Review</button>*/}
            {/*                                    )*/}
            {/*                                }*/}
            {/*                            </>*/}
            {/*                        ) : (*/}
            {/*                            <></>*/}
            {/*                        )*/}
            {/*                    }*/}

            {/*                </div>*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*        <ReviewModal className="fixed inset-0 bg-black bg-opacity-50" openReviewModal={openReviewModal} setOpenReviewModal={setOpenReviewModal} productId={item?.product_variation?.product?.id} id={id} userId={userId} appSettings={appSettings}/>*/}
            {/*    </div>*/}
            {/*</div>*/}
            <tr className="border-b border-gray-200">
                {/* Image */}
                <td className="p-2 overflow-x-auto">
                    <div className="flex items-center gap-2">
                        <Image
                            src={imageUrl}
                            alt="Product"
                            width={60}
                            height={60}
                            className="w-12 h-12 object-cover border rounded"
                        />
                    </div>
                </td>

                {/* Product Info */}
                <td className="p-3">
                    <p className="font-medium text-gray-800 truncate w-20 md:w-60">{item?.product_variation?.product?.name}</p>
                    {item?.product_variation?.color?.name !== "Default" ?
                        (<p className="text-xs text-gray-500">Color: {item?.product_variation?.color?.name}</p>)
                        :(<></>)
                    }
                </td>

                {/* Quantity */}
                <td className="p-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                        <span className="font-semibold text-blue-600">{item?.quantity}</span>
                    </div>
                </td>

                {/* Price */}
                <td className="p-3 text-center text-gray-700">
                    ৳ {Number(discountPrice).toLocaleString("en-IN")}
                </td>

                {/* Total */}
                <td className="p-3 text-center font-semibold">
                    ৳ {(item?.quantity * discountPrice).toLocaleString("en-IN")}
                </td>

                {/* Review */}
                <td className="p-3 text-center">
                    {
                        appSettings?.review?.status === "active" ? (
                            <>
                                {
                                    item?.product_variation?.product?.reviews?.length > 0 ? (
                                        <div className="flex items-center justify-center gap-1 my-3">
                                            {[...Array(5)].map((_, i) => {
                                                const starValue = i + 1;
                                                return (
                                                    <FaStar
                                                        key={i}
                                                        className={`text-sm ${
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
                            </>
                        ) : (
                            <></>
                        )
                    }

                </td>
            </tr>
            <ReviewModal className="fixed inset-0 bg-black bg-opacity-50" openReviewModal={openReviewModal} setOpenReviewModal={setOpenReviewModal} productId={item?.product_variation?.product?.id} id={id} userId={userId} appSettings={appSettings}/>
        </>

    );
};

export default OrderItems;