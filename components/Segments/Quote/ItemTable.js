"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useSelector } from "react-redux";
import { useSearchParams } from "next/navigation";
import { FaRegTrashAlt } from "react-icons/fa";

import profileService from "@/services/utils/profile/profileService";
import quoteService from "@/services/utils/Quote/quoteService";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const getProductImage = (item, fileBase) => {
    const base = fileBase.replace(/\/$/, "");

    if (item?.product_variation?.image) {
        return `${base}/${item.product_variation.image}`;
    }

    try {
        const productImages = Array.isArray(item?.product?.images)
            ? item?.product?.images
            : JSON.parse(item?.product?.images ?? "[]");

        if (productImages?.[0]?.path) {
            return `${base}/${productImages[0].path}`;
        }
    } catch (e) {
        console.warn("Invalid product images JSON:", e);
    }

    if (item?.product?.thumbnail) {
        return `${base}/${item.product.thumbnail}`;
    }
    return null;
};

const ItemTable = ({className, style, updatePrice, setUpdatePrice, checkedItems, setCheckedItems, quantities, setQuantities, updateRegularPrice, setUpdateRegularPrice, appSettings }) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()
    const searchParams = useSearchParams();
    const buyNowId = searchParams.get("buy-now");
    const getQuoteListData = useSelector((state) => state.quote.quoteList);
    const [pagination] = useState({ page: 1, length: 100 });
    const [quantityDebounce, setQuantityDebounce] = useState([]);



    useEffect(() => {
        quoteService.getQuotes();
        profileService.getProfileDetails();
    }, []);

    useEffect(() => {
        if (getQuoteListData?.quotations?.[0]?.items) {
            const initialQuantities = {};
            const initialPrices = {};
            const initialRegularPrices = {};

            getQuoteListData?.quotations?.[0]?.items.forEach((item) => {
                initialQuantities[item.id] = item.quantity;
                initialPrices[item.id] = item.quantity * (
                    item?.product_variation?.regular_price - (
                        item?.product?.discount_type==='cash' ?
                            item?.product?.discount
                            : item?.product_variation?.regular_price * item?.product?.discount/100
                    )
                );
                initialRegularPrices[item.id] = item.quantity * item?.product_variation?.regular_price;
            });

            setQuantities(initialQuantities);
            setUpdatePrice(initialPrices);
            setUpdateRegularPrice(initialRegularPrices);
        }
    }, [getQuoteListData]);

    const handleQuantityAndPriceChange = async (itemId, newQuantity, price, regularPrice) => {
        if (newQuantity < 1) return;

        const debounce = quantityDebounce.find((qd) => qd.item_id === itemId);
        if (debounce) {
            clearTimeout(debounce.timeout);
            setQuantityDebounce((prev) => prev.filter((qd) => qd.item_id !== itemId));
        }

        const timeout = setTimeout(async () => {
            await quoteService.updateQuote({ quotation_item_id: itemId, quantity: newQuantity });
            await quoteService.getQuotes(false, true);
        }, 888);

        setQuantityDebounce((prev) => [...prev, { item_id: itemId, timeout }]);

        const updatedPrice = newQuantity * price;
        const updatedRegularPrice = newQuantity * regularPrice;
        setQuantities((prev) => ({ ...prev, [itemId]: newQuantity }));
        setUpdatePrice((prev) => {
            const newPrices = { ...prev, [itemId]: updatedPrice };
            return newPrices;
        });
        await setUpdateRegularPrice(prev => ({ ...prev, [itemId]: updatedRegularPrice }));
    };

    const handleRemoveItem = async (id) => {
        await quoteService.removeQuote(id);
        await quoteService.getQuotes(false);
    };

    return (
        <div className={className} style={style}>
            <h2 className="text-lg font-semibold mb-4">Quotation Information</h2>
            <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                    <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2">Actions</th>
                        <th className="border p-2">Product</th>
                        <th className="border p-2">Quantity</th>
                        <th className="border p-2">Amount</th>
                    </tr>
                    </thead>
                    <tbody>
                    {
                        !getQuoteListData?.quotations?.length ? (
                            <tr>
                                <td colSpan={4} className="text-center py-3">Empty</td>
                            </tr>
                        ):(
                            <>
                                {!getQuoteListData.quotations[0].items.length ?
                                    <tr>
                                        <td colSpan={4} className="text-center py-3">Empty</td>
                                    </tr>
                                    : <></>
                                }
                                {getQuoteListData.quotations[0].items.map((item) => {
                                    const imageUrl = getProductImage(item, fileBase);
                                    return (
                                        <tr key={item.id}>
                                            <td className="border p-2 text-center text-gray-600">
                                                <div className="flex justify-center items-center">
                                                    <FaRegTrashAlt
                                                        onClick={() => handleRemoveItem(item.id)}
                                                        className="w-5 h-5 cursor-pointer hover:text-red-500"
                                                    />
                                                </div>
                                            </td>
                                            <td className="border p-2 flex items-center gap-2">
                                                <div className="flex flex-col md:flex-row items-center gap-2">
                                                    <Image
                                                        src={imageUrl}
                                                        alt={item.name}
                                                        width={300}
                                                        height={300}
                                                        className="w-12 h-12 object-cover"
                                                    />
                                                    <div>
                                                        <p className="text-sm truncate w-40">{item?.product?.name}</p>
                                                        <p className="text-gray-400 text-sm hidden">Size: {item?.product_variation?.size?.name}</p>
                                                        <p className="text-gray-400 text-sm">Color: {item?.product_variation?.color?.name}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border p-2 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        onClick={() =>
                                                            handleQuantityAndPriceChange(
                                                                item.id,
                                                                (quantities[item.id] ?? item.quantity) - 1,
                                                                item?.product_variation?.regular_price - (
                                                                    item?.product?.discount_type==='cash' ?
                                                                        item?.product?.discount
                                                                        : item?.product_variation?.regular_price * item?.product?.discount/100
                                                                ),
                                                                item?.product_variation?.regular_price
                                                            )
                                                        }
                                                        className="border px-2 py-1 rounded bg-gray-200"
                                                    >
                                                        -
                                                    </button>
                                                    <span>{quantities[item.id] ?? item.quantity}</span>
                                                    <button
                                                        onClick={() =>
                                                            handleQuantityAndPriceChange(
                                                                item.id,
                                                                (quantities[item.id] ?? item.quantity) + 1,
                                                                item?.product_variation?.regular_price - (
                                                                    item?.product?.discount_type==='cash' ?
                                                                        item?.product?.discount
                                                                        : item?.product_variation?.regular_price * item?.product?.discount/100
                                                                ),
                                                                item?.product_variation?.regular_price

                                                            )
                                                        }
                                                        className="border px-2 py-1 rounded bg-gray-200"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="border p-2 text-center">
                                                <div>
                                                    ৳ {Number(updatePrice[item.id])?.toLocaleString("en-IN", {
                                                    minimumFractionDigits: 0,
                                                    maximumFractionDigits: 2,
                                                }) ?? Number((
                                                    item.quantity * item?.product_variation?.regular_price - (
                                                        item?.product?.discount_type==='cash' ?
                                                            item?.product?.discount
                                                            : item?.product_variation?.regular_price * item?.product?.discount/100
                                                    )
                                                )?.toLocaleString("en-IN", {
                                                    minimumFractionDigits: 0,
                                                    maximumFractionDigits: 2,
                                                }))}
                                                </div>
                                                {appSettings?.quotation?.regular_price?.status === "active" ?
                                                    <div className="text-gray-600 line-through">
                                                        ৳  { Number(updateRegularPrice[item.id])?.toLocaleString("en-IN", {
                                                        minimumFractionDigits: 0,
                                                        maximumFractionDigits: 2,
                                                    }) ?? Number(item.quantity * item?.product_variation?.regular_price)?.toLocaleString("en-IN", {
                                                        minimumFractionDigits: 0,
                                                        maximumFractionDigits: 2,
                                                    })}
                                                    </div>
                                                    :<></>
                                                }
                                            </td>
                                        </tr>
                                    )
                                })}
                            </>
                        )
                    }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ItemTable;
