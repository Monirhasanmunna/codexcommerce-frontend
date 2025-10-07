"use client"

import React, {useEffect, useState} from 'react';
import {FaCheckSquare, FaRegCheckSquare, FaSquare} from "react-icons/fa";
import Image from "next/image";
import {pushToDataLayer} from "@/helpers/gtm";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const getProductImage = (item, variant, fileBase) => {
    const base = fileBase.replace(/\/$/, "");

    if (variant?.image) {
        return `${base}/${variant?.image}`;
    }

    try {
        const productImages = Array.isArray(item?.images)
            ? item?.images
            : JSON.parse(item?.images ?? "[]");

        if (productImages?.[0]?.path) {
            return `${base}/${productImages[0].path}`;
        }
    } catch (e) {
        console.warn("Invalid product images JSON:", e);
    }

    if (item?.thumbnail) {
        return `${base}/${item.thumbnail}`;
    }
    return null;
};

const SelectedProductVariationInfo = ({productDetailsResponse, variant, setSelectedProductVariations, selectedProductVariations}) =>
{
    const {apiBase, fileBase} = getRuntimeBaseUrls()
    const imageUrl = getProductImage(productDetailsResponse?.data?.campaign?.product, variant, fileBase);
    // const discountAmount = productDetailsResponse?.data?.campaign.discount_type==='cash' ? productDetailsResponse?.data?.campaign.discount : variant.regular_price * (productDetailsResponse?.data?.campaign.discount / 100)
    // const discountedPrice = variant.regular_price - discountAmount

    const discountAmount = productDetailsResponse?.data?.campaign.product.discount_type==='cash' ? productDetailsResponse?.data?.campaign.product.discount : variant.regular_price * (productDetailsResponse?.data?.campaign.product.discount / 100)
    const discountedPrice = variant.regular_price - discountAmount
    const image = variant?.image ? `${fileBase.replace(/\/$/, "")}/${variant?.image}` : `${fileBase.replace(/\/$/, "")}/${productDetailsResponse?.data?.campaign?.product?.images?.[0]}`

    useEffect(() => {
        if(productDetailsResponse.data.campaign.product && variant){
            pushToDataLayer( window, {
                event: "view_item",
                ecommerce: {
                    items: [{
                        item_id:  productDetailsResponse.data.campaign.product.id,
                        item_name:  productDetailsResponse.data.campaign.product.name,
                        item_category:  productDetailsResponse.data.campaign.product.category.title,
                        item_size:  variant?.size?.name ?? 'Default',
                        item_color:  variant?.color?.name ?? 'Default',
                        currency: 'BDT',
                        // quantity: singleProduct.data.quantity,
                        price: variant.regular_price,
                    }],
                    impression: [
                        {
                            item_id:  productDetailsResponse.data.campaign.product.id,
                            item_name:  productDetailsResponse.data.campaign.product.name,
                            item_category:  productDetailsResponse.data.campaign.product.category.title,
                            item_size:  variant?.size?.name ?? 'Default',
                            item_color:  variant?.color?.name ?? 'Default',
                            currency: 'BDT',
                            // quantity: singleProduct.data.quantity,
                            price: variant.regular_price,
                        },
                    ]
                }
            })
        }
    })

    const updateVariationQuantity = (itemId, newQuantity) => {
        setSelectedProductVariations((prev) =>
            prev.map((item) =>
                item.id === itemId ? { ...item, quantity: newQuantity} : item
            )
        );
    };

    // Quantity increase/decrease
    const increaseQuantity = (e, itemId) => {
        e.stopPropagation();
        setSelectedProductVariations((prev) => {
            const exists = prev.find((item) => item.id === itemId);
            if (exists) {
                const others = prev.filter((item) => item.id !== itemId);
                const updatedItem = { ...exists, quantity: exists.quantity + 1 };
                let result =  [...others, updatedItem]
                result.sort((a, b) => a.id.localeCompare(b.id));
                return result
            }
            return prev
        });
    };
    const decreaseQuantity = (e, itemId) => {
        e.stopPropagation();
        setSelectedProductVariations((prev) => {
            const exists = prev.find((item) => item.id === itemId);
            if (exists) {
                const others = prev.filter((item) => item.id !== itemId);
                let  updatedItem;
                if(exists.quantity > 1){
                    updatedItem = { ...exists, quantity: exists.quantity - 1 };
                }
                let result =  [...others, updatedItem]
                result.sort((a, b) => a.id.localeCompare(b.id));
                return result
            }
            return prev
        });
    };

    const toggleItemCheck = (itemId) => {
        setSelectedProductVariations((prev) => {
            const exists = prev.find((item) => item.id === itemId);
            if (exists) {
                const others = prev.filter((item) => item.id !== itemId);
                const updatedItem = { ...exists, selected: !exists.selected };

                let result =  [...others, updatedItem]
                result.sort((a, b) => a.id.localeCompare(b.id));
                return result
            }
            return prev
        });
    };

    return (
            <div onClick={() => toggleItemCheck(variant.id)} className="bg-white rounded p-4 flex  gap-5 cursor-pointer">

                <div

                    className={`w-5 h-full rounded cursor-pointer flex items-center justify-center mt-1
                    }`}
                >
                    {variant.selected ? <FaCheckSquare className="w-6 h-6 sm:w-10 sm:h-10 text-black"/> : <FaSquare className="w-6 h-6 sm:w-10 sm:h-10 cursor-pointer" />}
                </div>


                    <div className="max-w-24 flex items-center">
                        <div className="flex items-center aspect-square">
                            <Image
                                src={imageUrl}
                                alt={image}
                                width={250}
                                height={250}
                                className="w-20 h-20 object-cover rounded"
                            />
                        </div>
                    </div>
                    <div className="flex-1">
                        <p className="text-base">{productDetailsResponse?.data?.campaign?.product?.name}</p>

                        <div className="text-gray-400 font-semibold text-sm mt-1">
                            {discountAmount > 0 ? (
                                    <>
                                        Price: ৳ {(discountedPrice * variant.quantity)?.toLocaleString("en-IN", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 2,
                                    })} <span className="line-through text-xs">{variant.regular_price * variant.quantity}</span>
                                    </>
                                )
                                :
                                (<span>Price: ৳ {variant.regular_price * variant.quantity}</span>)

                            }
                        </div>
                        <p className="text-gray-400 text-xs hidden">Size: {variant?.size?.name}</p>
                        {variant?.color?.name !== "Default" ?
                            (<p className="text-gray-400 text-xs">Color: {variant?.color?.name}</p>)
                            :
                            <></>
                        }
                        <div className="flex gap-2">
                            <div>
                                {productDetailsResponse?.data?.campaign?.product?.attributes?.map((attribute) => (
                                    <p key={attribute.id} className="text-gray-400 text-xs">{attribute.title}:</p>
                                ))}
                            </div>
                            <div>
                                {
                                    variant?.attribute_values.map(attribute => (
                                        <p key={attribute.id} className="text-gray-400 text-xs">{attribute.title}</p>
                                    ))
                                }
                            </div>
                        </div>


                        <div className="flex items-center text-[10px] border border-black w-fit mt-2">
                            <button
                                disabled={variant.quantity === 1}
                                onClick={(e) => decreaseQuantity(e, variant.id)}
                                className="px-4 border-r border-black text-xl"
                            >
                                -
                            </button>
                            <span className="px-4  font-bold text-lg">{variant.quantity}</span>
                            <button
                                onClick={(e) => increaseQuantity(e, variant.id)}
                                className="px-4 border-l border-black text-xl"
                            >
                                +
                            </button>
                        </div>
                    </div>


            </div>
    );
};

export default SelectedProductVariationInfo;