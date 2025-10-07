import React, {useState} from 'react';
import Image from "next/image";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {FaStar} from "react-icons/fa";
import ReviewModal from "@/components/Segments/Modal/ReviewModal";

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

const MobileOrderItems = ({item, id, appSettings, index, userId}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()
    const imageUrl = getProductImage(item, fileBase);

    const [openReviewModal, setOpenReviewModal] = useState(false)

    const discountAmount = item.product_variation.product.discount_type === 'cash' ? item.product_variation.product.discount :  item?.product_variation?.regular_price * item.product_variation.product.discount/100
    const discountPrice = Number(item?.product_variation?.regular_price) - Number(discountAmount);

    return (
        <>
            <div className="sm:hidden bg-slate-200 mb-2 rounded">
                <div className="flex items-center gap-3 p-4 border-b border-slate-200">
                    <div className="w-[20%] aspect-square">
                        <Image
                            src={imageUrl}
                            alt="Product"
                            width={100}
                            height={100}
                            className="w-full h-full object-cover border rounded"
                        />
                    </div>
                    <div className="w-[80%] space-y-1">
                        <div className="text-[14px] text-gray-700 truncate w-full">
                            <span className="">{item?.product_variation?.product?.name}</span>
                        </div>
                        <div className="text-xs">
                            {
                                appSettings?.review?.status === "active" ? (
                                    <>
                                        {
                                            item?.product_variation?.product?.reviews?.length > 0 ? (
                                                <div className="flex items-center gap-1 ">
                                                    {[...Array(5)].map((_, i) => {
                                                        const starValue = i + 1;
                                                        return (
                                                            <FaStar
                                                                key={i}
                                                                className={`text-xs ${
                                                                    starValue <= item?.product_variation?.product?.reviews[0]?.rating ? 'text-yellow-400' : 'text-gray-300'
                                                                }`}
                                                            />
                                                        );
                                                    })}
                                                </div>
                                            ) : (
                                                <button onClick={() => setOpenReviewModal(!openReviewModal)} className="text-blue-500 text-xs underline">Review</button>
                                            )
                                        }
                                    </>
                                ) : (
                                    <></>
                                )
                            }
                        </div>
                        <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                            <p>Color: <span>{item?.product_variation?.color?.name}</span></p>
                            <p>Qty: <span>{item?.quantity}</span></p>
                        </div>
                        <div className="text-xs">
                            <p>Price: <span>৳ {Number(discountPrice)?.toLocaleString("en-IN", {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                            })}</span></p>
                        </div>
                        <div className="text-xs">
                            <p>Total: <span>৳ {Number(discountPrice * item?.quantity)?.toLocaleString("en-IN", {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                            })}</span></p>
                        </div>
                    </div>
                </div>

            </div>
            <ReviewModal className="fixed inset-0 bg-black bg-opacity-50" openReviewModal={openReviewModal} setOpenReviewModal={setOpenReviewModal} productId={item?.product_variation?.product?.id} id={id} userId={userId} appSettings={appSettings}/>
        </>
    );
};

export default MobileOrderItems;