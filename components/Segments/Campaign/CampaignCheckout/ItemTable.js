"use client"

import React, {useEffect, useState} from 'react';
import Image from "next/image";
import {useSelector} from "react-redux";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const ItemTable = ({productDetailsResponse, selectedDeliveryCharge, selectedProductVariations, appSettings}) => {

    const {apiBase, fileBase} = getRuntimeBaseUrls()

    const profileDetailsData = useSelector(state => state.profile.profileDetails);
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const [updatedTotalPrice, setUpdatedTotalPrice] = useState(0)
    const [totalPrice, setTotalPrice] = useState(0)
    const [discount, setDiscount] = useState(0)


    useEffect(() => {

        if(selectedProductVariations && selectedDeliveryCharge){
            const amount = selectedProductVariations.filter(item => item.selected).reduce((acc, item) => acc + item.quantity*item.regular_price, 0);
            const productDiscount = selectedProductVariations.filter(item => item.selected).reduce((acc, item) => acc + item.quantity*(
                productDetailsResponse?.data?.campaign.product?.discount_type==='cash' ? productDetailsResponse?.data?.campaign.product?.discount : item.regular_price*(productDetailsResponse?.data?.campaign.product.discount/100)
            ), 0);

            const subTotal = amount - productDiscount;

            let campaignDiscountAmount =  productDetailsResponse?.data?.campaign.discount_type === 'cash' ?
                            Number(productDetailsResponse?.data?.campaign.discount )
                            : subTotal * (Number(productDetailsResponse?.data?.campaign.discount ) / 100)

            const total = subTotal - campaignDiscountAmount + Number(selectedDeliveryCharge.charge);

            setUpdatedTotalPrice(subTotal);
            setDiscount(campaignDiscountAmount);
            setTotalPrice(total);
        }

    }, [selectedProductVariations, selectedDeliveryCharge]);


    // const updatedTotalPrice = selectedProductVariations ? selectedProductVariations?.reducer((acc, price) => acc + price, 0) : 0;




    // useEffect(() => {
    //     cartService.getItems()
    //     profileService.getProfileDetails()
    // }, []);


    // useEffect(() => {
    //     if (buyNowId) {
    //
    //         setFilteredItems(cartItemListData?.cartItems?.filter(item => item.product_variation_id === buyNowId));
    //     } else {
    //
    //         setFilteredItems(cartItemListData?.cartItems);
    //     }
    //     //checked data
    //     if (cartItemListData?.cartItems) {
    //         const initialCheckedState = {};
    //         cartItemListData.cartItems.forEach(item => {
    //             initialCheckedState[item.id] = true;
    //         });
    //         setCheckedItems(initialCheckedState);
    //     }
    // }, [buyNowId, cartItemListData]);

    // useEffect(() => {
    //     setFilteredItems(productDetailsResponse?.data?.campaign?.product?.variations)
    // }, [])



    // useEffect(() => {
    //     if (cartItemListData?.cartItems) {
    //         const initialQuantities = {};
    //         const initialPrices = {};
    //
    //         cartItemListData.cartItems.forEach(item => {
    //             initialQuantities[item.id] = item.quantity;
    //             initialPrices[item.id] = item.quantity * (item?.product_variation?.regular_price - (item?.product_variation?.regular_price * item?.product?.discount/100));
    //         });
    //
    //         setQuantities(initialQuantities);
    //         setUpdatePrice(initialPrices);
    //
    //         pushToDataLayer(window, {
    //             event: 'view_cart',
    //             ecommerce: {
    //                 items: cartItemListData.cartItems.map(item => ({
    //                     item_id: item.product.id,
    //                     item_name: item.product.name,
    //                     item_category: item.product.category.title,
    //                     item_size: item.product_variation.size.name,
    //                     item_color: item.product_variation.color.name,
    //                     currency: 'BDT',
    //                     quantity: item.quantity,
    //                 })),
    //             }
    //         })
    //     }
    // }, [cartItemListData]);


    // const handleQuantityAndPriceChange = async (itemId, newQuantity, price) => {
    //     if (newQuantity < 1) return;
    //
    //     const debounce = quantityDebounce.find(qd => qd.item_id === itemId);
    //
    //     if (debounce) {
    //         clearTimeout(debounce.timeout);
    //         await setQuantityDebounce(state => state.filter(qd => qd.item_id !== itemId));
    //     }
    //
    //     const timeout = setTimeout(async () => {
    //         await cartService.updateQuantity({ cart_item_id: itemId, quantity: newQuantity });
    //         await cartService.getItems(false);
    //     }, 888)
    //
    //     await setQuantityDebounce(state => [...state, { item_id: itemId, timeout }]);
    //
    //     await setQuantities(prev => ({ ...prev, [itemId]: newQuantity }));
    //     const updatedPrice = newQuantity * price;
    //     await setUpdatePrice(prev => ({ ...prev, [itemId]: updatedPrice }));
    // };
    //
    // // Remove data using productId
    // const handleRemoveItem = async (id) => {
    //    await cartService.removeItem(id);
    //     await cartService.getItems(false);
    // }
    //
    // //Toggle check Item
    // const toggleItemCheck = (itemId) => {
    //     setCheckedItems(prev => ({
    //         ...prev,
    //         [itemId]: !prev[itemId]
    //     }));
    // };
    //
    //

    const getProductImage = (item, variant, fileBase) => {
        const base = fileBase.replace(/\/$/, "");

        if (variant?.image) {
            return `${base}/${variant.image}`;
        }

        try {
            const productImages = Array.isArray(item?.images)
                ? item.images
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


    return (
            <div className="">
                {/* Cart Table */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg shadow-sm p-4">
                        <h2 className="text-md font-bold mb-4 pb-2">অর্ডারের তথ্য</h2>
                        <div className="overflow-x-auto pb-2">
                            <table className="w-full border-collapse border border-gray-300 text-sm">
                                <thead className="bg-gray-100">
                                <tr>
                                    <th className="border p-2">প্রোডাক্ট</th>
                                    <th className="border p-2">পরিমাণ</th>
                                    <th className="border p-2">মূল্য</th>
                                </tr>
                                </thead>
                                <tbody>
                                {selectedProductVariations?.filter(item => item.selected).map((item, index) => {
                                    const imageUrl = getProductImage(productDetailsResponse?.data?.campaign?.product, item, fileBase);
                                    // const unitPrice = item?.regular_price * item.quantity;
                                    // const discountAmount = productDetailsResponse?.data?.campaign.product.discount_type==='cash' ? productDetailsResponse?.data?.campaign.product.discount : item.regular_price * (productDetailsResponse?.data?.campaign.product.discount / 100)
                                    // const afterDiscountPrice = unitPrice - discountAmount;

                                    const discountAmount = productDetailsResponse?.data?.campaign.product.discount_type==='cash' ? productDetailsResponse?.data?.campaign.product.discount : item.regular_price * (productDetailsResponse?.data?.campaign.product.discount / 100)
                                    const discountedPrice = item?.regular_price - discountAmount

                                    return (
                                        <tr key={item.id} className="even:bg-gray-50">

                                            <td className="border p-2 overflow-x-auto">
                                                <div className="flex items-center gap-2">
                                                    <Image
                                                        src={imageUrl}
                                                        alt={item.name}
                                                        width={150}
                                                        height={150}
                                                        className="w-12 h-12 object-cover rounded"
                                                    />
                                                    <div>
                                                        <p className="truncate w-32">{productDetailsResponse?.data?.campaign?.product?.name}</p>
                                                        <p className="text-gray-400 text-xs hidden">Size: {item?.size?.name}</p>
                                                        {item?.color?.name !== "Default" ?
                                                            <p className="text-gray-400 text-xs">Color: {item?.color?.name}</p>
                                                            :
                                                            <></>
                                                        }
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border p-2 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    {/*<button*/}
                                                    {/*    onClick={() =>*/}
                                                    {/*        handleQuantityAndPriceChange(*/}
                                                    {/*            item.id,*/}
                                                    {/*            (quantities[item.id] || item.quantity) - 1,*/}
                                                    {/*            item?.product_variation?.regular_price - (item?.product_variation?.regular_price * item?.product?.discount / 100)*/}
                                                    {/*        )*/}
                                                    {/*    }*/}
                                                    {/*    className="border px-2 py-1 rounded bg-gray-200"*/}
                                                    {/*>*/}
                                                    {/*    -*/}
                                                    {/*</button>*/}
                                                    <span>{item.quantity}</span>
                                                    {/*<button*/}
                                                    {/*    onClick={() =>*/}
                                                    {/*        handleQuantityAndPriceChange(*/}
                                                    {/*            item.id,*/}
                                                    {/*            (quantities[item.id] || item.quantity) + 1,*/}
                                                    {/*            item?.product_variation?.regular_price - (item?.product_variation?.regular_price * item?.product?.discount / 100)*/}
                                                    {/*        )*/}
                                                    {/*    }*/}
                                                    {/*    className="border px-2 py-1 rounded bg-gray-200"*/}
                                                    {/*>*/}
                                                    {/*    +*/}
                                                    {/*</button>*/}
                                                </div>
                                            </td>
                                            <td className="border p-2 text-center">
                                                {
                                                    discountAmount > 0 ?
                                                        (
                                                          <>
                                                              <p>৳{(discountedPrice * item.quantity)?.toLocaleString("en-IN", {
                                                                  minimumFractionDigits: 0,
                                                                  maximumFractionDigits: 2,
                                                              })}</p>
                                                              {appSettings.checkout.regular_price.status === "active" ?
                                                                  <p className="line-through">৳ {(item?.regular_price * item.quantity)?.toLocaleString("en-IN", {
                                                                      minimumFractionDigits: 0,
                                                                      maximumFractionDigits: 2,
                                                                  })}</p>
                                                                  :<></>
                                                              }
                                                          </>
                                                        ):(
                                                            <>
                                                                {appSettings.checkout.regular_price.status === "active" ?
                                                                    <p>৳{(item?.regular_price * item.quantity)?.toLocaleString("en-IN", {
                                                                        minimumFractionDigits: 0,
                                                                        maximumFractionDigits: 2,
                                                                    })}</p>
                                                                    :<></>
                                                                }
                                                            </>
                                                        )
                                                }
                                            </td>
                                        </tr>
                                    )
                                })}
                                <tr>
                                    <td colSpan="2" className="px-4 py-2 border text-end">মোট</td>
                                    <td className="px-4 py-2 border">৳ {updatedTotalPrice?.toLocaleString("en-IN", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 2,
                                    })}</td>
                                </tr>
                                <tr>
                                    <td colSpan="2" className="px-4 py-2 border text-end">ডেলিভারি চার্জ</td>
                                    <td className="px-4 py-2 border">৳ {selectedDeliveryCharge?.charge?.toLocaleString("en-IN", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 2,
                                    })}</td>
                                </tr>
                                <tr>
                                    <td colSpan="2" className="px-4 py-2 border text-end">ডিসকাউন্ট</td>
                                    <td className="px-4 py-2 border">৳ {Number(discount)?.toLocaleString("en-IN", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 2,
                                    })}</td>
                                </tr>
                                <tr>
                                    <td colSpan="2" className="px-4 py-2 border font-bold text-end">সর্বমোট</td>
                                    <td className="px-4 py-2 border font-bold">৳ {Number(totalPrice)?.toLocaleString("en-IN", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 2,
                                    })}</td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                        {/*<div className="bg-[#C4E6D0] p-4 rounded-b-lg">*/}
                        {/*    <div className="flex relative">*/}
                        {/*        <input*/}
                        {/*            type="text"*/}
                        {/*            placeholder="Apply Coupon"*/}
                        {/*            className="flex-grow px-3 py-2 rounded-full border border-green-300 focus:outline-none"*/}
                        {/*        />*/}
                        {/*        <button className="absolute right-2 top-1.5 bg-green-500 hover:bg-green-600 text-white text-[12px] font-semibold px-5 py-1.5 rounded-full">*/}
                        {/*            APPLY*/}
                        {/*        </button>*/}
                        {/*    </div>*/}
                        {/*</div>*/}
                    </div>
                </div>
            </div>
    );
};

export default ItemTable;