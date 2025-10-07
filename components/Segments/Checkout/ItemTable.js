"use client"

import React, {useEffect, useState} from 'react';
import Image from "next/image";
import {useSelector} from "react-redux";
import cartService from "@/services/utils/cart/cartService";
import { FaRegTrashAlt } from "react-icons/fa";
import { IoIosCheckboxOutline, IoIosCheckbox } from "react-icons/io";
import {useSearchParams} from "next/navigation";
import profileService from "@/services/utils/profile/profileService";
import {pushToDataLayer} from "@/helpers/gtm";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const ItemTable = ({updatePrice, setUpdatePrice, checkedItems, setCheckedItems}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()
    const searchParams = useSearchParams()
    const profileDetailsData = useSelector(state => state.profile.profileDetails);
    const buyNowId = searchParams.get("buy-now");
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const [quantities, setQuantities] = useState({});
    const [quantityDebounce, setQuantityDebounce] = useState([])
    const [isCheck, setIsCheck] = useState(true)
    const [filteredItems, setFilteredItems] = useState([]);



    useEffect(() => {
        cartService.getItems()
        profileService.getProfileDetails()
    }, []);


    useEffect(() => {
        if (buyNowId) {

            setFilteredItems(cartItemListData?.cartItems?.filter(item => item.product_variation_id === buyNowId));
        } else {

            setFilteredItems(cartItemListData?.cartItems);
        }
        //checked data
        if (cartItemListData?.cartItems) {
            const initialCheckedState = {};
            cartItemListData.cartItems.forEach(item => {
                initialCheckedState[item.id] = true;
            });
            setCheckedItems(initialCheckedState);
        }
    }, [buyNowId, cartItemListData]);



    useEffect(() => {
        if (cartItemListData?.cartItems) {
            const initialQuantities = {};
            const initialPrices = {};

            cartItemListData.cartItems.forEach(item => {
                initialQuantities[item.id] = item.quantity;
                initialPrices[item.id] = item.quantity * (
                    item?.product_variation?.regular_price - (
                        item?.product?.discount_type==='cash' ?
                            item?.product?.discount
                            : item?.product_variation?.regular_price * item?.product?.discount/100
                    )
                );
            });

            setQuantities(initialQuantities);
            setUpdatePrice(initialPrices);

        }
    }, [cartItemListData]);


    const handleQuantityAndPriceChange = async (itemId, newQuantity, price) => {
        if (newQuantity < 1) return;

        const debounce = quantityDebounce.find(qd => qd.item_id === itemId);

        if (debounce) {
            clearTimeout(debounce.timeout);
            await setQuantityDebounce(state => state.filter(qd => qd.item_id !== itemId));
        }

        const timeout = setTimeout(async () => {
            await cartService.updateQuantity({ cart_item_id: itemId, quantity: newQuantity });
            await cartService.getItems(false);
        }, 888)

        await setQuantityDebounce(state => [...state, { item_id: itemId, timeout }]);

        await setQuantities(prev => ({ ...prev, [itemId]: newQuantity }));
        const updatedPrice = newQuantity * price;
        await setUpdatePrice(prev => ({ ...prev, [itemId]: updatedPrice }));
    };

    // Remove data using productId
    const handleRemoveItem = async (id) => {
       await cartService.removeItem(id);
        await cartService.getItems(false);
    }

    //Toggle check Item
    const toggleItemCheck = (itemId) => {
        setCheckedItems(prev => ({
            ...prev,
            [itemId]: !prev[itemId]
        }));
    };


    return !cartItemListData?.cartItems ?
        <div>Loader</div>
    :(
        <div>
            <h2 className="text-lg font-semibold mb-4">Order Information</h2>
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
                        filteredItems?.map((item) => {
                            return (
                                <tr key={item.id}>
                                    <td className="border p-2 text-center text-gray-600">
                                        <div className="flex items-center justify-center gsp-6">
                                            <button onClick={() => toggleItemCheck(item.id)}>
                                                {checkedItems[item.id] ? (
                                                    <IoIosCheckbox className="w-6 h-6 text-green-500" />
                                                ) : (
                                                    <IoIosCheckboxOutline className="w-6 h-6" />
                                                )}
                                            </button>
                                            <FaRegTrashAlt onClick={() => handleRemoveItem(item.id)} className="w-5 h-5 cursor-pointer hover:text-red-500 ml-2" />
                                        </div>
                                    </td>
                                    <td className="border p-2 flex items-center gap-2">
                                        <div className="flex flex-col md:flex-row items-center gap-2">
                                            <Image
                                                src={`${fileBase.replace(/\/$/, "")}/${item?.product_variation?.image}`}
                                                alt={item.name}
                                                width={300}
                                                height={300}
                                                className="w-12 h-12 object-cover"
                                            />
                                            <div>
                                                <p className="text-sm">{item?.product?.name}</p>
                                                <p className="text-gray-400 text-sm">Size: {item?.product_variation?.size?.name}</p>
                                                <p className="text-gray-400 text-sm">Color: {item?.product_variation?.color?.name}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="border p-2 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                onClick={() => handleQuantityAndPriceChange(item.id, quantities[item.id] - 1, item?.product_variation?.regular_price - (item?.product?.discount_type==='cash' ? item?.product?.discount : item?.product_variation?.regular_price * item?.product?.discount/100))}
                                                className="border px-2 py-1 rounded bg-gray-200"
                                            >
                                                -
                                            </button>
                                            <span>{quantities[item.id] || item.quantity}</span>
                                            <button
                                                onClick={() => handleQuantityAndPriceChange(item.id, quantities[item.id] + 1, item?.product_variation?.regular_price - (item?.product?.discount_type==='cash' ? item?.product?.discount : item?.product_variation?.regular_price * item?.product?.discount/100))}
                                                className="border px-2 py-1 rounded bg-gray-200"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </td>
                                    <td className="border p-2 text-center">৳ {updatePrice[item.id] || (item?.product_variation?.regular_price - (item?.product?.discount_type==='cash' ? item?.product?.discount : item?.product_variation?.regular_price * item?.product?.discount/100)).toFixed(2)}</td>
                                </tr>
                            )
                        })
                    }


                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default ItemTable;