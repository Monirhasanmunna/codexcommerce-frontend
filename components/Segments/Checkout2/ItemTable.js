"use client"

import React, {useEffect, useState} from 'react';
import Image from "next/image";
import {useSelector} from "react-redux";
import cartService from "@/services/utils/cart/cartService";
import {FaRegTrashAlt, FaSquare} from "react-icons/fa";
import { IoIosCheckboxOutline, IoIosCheckbox } from "react-icons/io";
import {useSearchParams} from "next/navigation";
import profileService from "@/services/utils/profile/profileService";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import couponService from "@/services/utils/coupon/couponService";
import {notify} from "@/services/root/notification_service";


const {apiBase, fileBase} = getRuntimeBaseUrls()

const ItemTable = ({className, style, cartItems, setCartItems, selectedDeliveryCharge, updatePrice, setUpdatePrice, cartItemListData, checkedItems, setCheckedItems, appSettings, phone}) => {
    const searchParams = useSearchParams()
    const profileDetailsData = useSelector(state => state.profile.profileDetails);
    const couponData = useSelector(state => state.coupon.couponDetails);
    const buyNowId = searchParams.get("buy-now");
    const [quantities, setQuantities] = useState({});
    const [quantityDebounce, setQuantityDebounce] = useState([])
    const [isCheck, setIsCheck] = useState(true)
    const [filteredItems, setFilteredItems] = useState([]);
    const [subTotalPrice, setSubTotalPrice] = useState(0)
    const [discount, setDiscount] = useState(0)
    const [total, setTotal] = useState(0)
    const [couponText, setCouponText] = useState("")
    const [updateDiscountPrice, setUpdateDiscountPrice] = useState({})



    useEffect(() => {

        const subtotalPrice = cartItems.filter(item => item.selected).reduce((acc, item) => acc + item.quantity*item.product_variation.regular_price, 0);
        const discount = cartItems.filter(item => item.selected).reduce((acc, item) => acc + item.quantity*(
            item?.product?.discount_type==='cash' ? item?.product?.discount : item.product_variation.regular_price*(item.product.discount/100)
        ), 0);
        const subTotal = subtotalPrice - discount;
        setSubTotalPrice(subTotal)
        setTotal(subTotal + Number(selectedDeliveryCharge?.charge ?? 0) - Number(couponData?.discountApply ?? 0))
        //Old Calculation
        // setDiscount(discount)
        // setTotal(subtotalPrice + Number(selectedDeliveryCharge?.charge ?? 0) - (discount) - Number(couponData?.discountApply ?? 0))

    }, [cartItems, selectedDeliveryCharge, couponData]);


    useEffect(() => {
        cartService.getItems()
        profileService.getProfileDetails()
    }, []);


    useEffect(() => {

        // NOTE:: when click order now btn show only that product
        // if (buyNowId) {
        //
        //     setFilteredItems(cartItems?.filter(item => item.product_variation_id === buyNowId));
        // } else {
        //
        //     setFilteredItems(cartItems);
        // }
        setFilteredItems(cartItems);

        // if (cartItems) {
        //     const initialCheckedState = {};
        //     cartItems.forEach(item => {
        //         initialCheckedState[item.id] = true;
        //     });
        //     setCheckedItems(initialCheckedState);
        // }

    }, [cartItems]);


    const handleQuantityAndPriceChange = async (itemId, newQuantity,discountPrice, price) => {
        if (newQuantity < 1) return;

        const debounce = quantityDebounce.find(qd => qd.item_id === itemId);

        if (debounce) {
            clearTimeout(debounce.timeout);
            await setQuantityDebounce(state => state.filter(qd => qd.item_id !== itemId));
        }

        const timeout = setTimeout(async () => {
            await cartService.updateQuantity({ cart_item_id: itemId, quantity: newQuantity });
            await cartService.getItems(false, true);
        }, 888)

        await setQuantityDebounce(state => [...state, { item_id: itemId, timeout }]);

        await setQuantities(prev => ({ ...prev, [itemId]: newQuantity }));
        const updatedPrice = newQuantity * price;
        const updatedDiscountPrice = newQuantity * discountPrice;
        await setUpdatePrice(prev => ({ ...prev, [itemId]: updatedPrice }));
        await setUpdateDiscountPrice(prev => ({ ...prev, [itemId]: updatedDiscountPrice }));
    };

    // Remove data using productId
    const handleRemoveItem = async (id) => {
        await cartService.removeItem(id);
        await cartService.getItems(false);
    }


    const toggleItemCheck = (itemId) => {

        setCartItems((prev) => {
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

    const handleApplyCoupon = async () => {
        if(!couponText){
            notify({message: "Please enter coupon code", })
            return
        }
        const payload = {
            couponCode: couponText,
            totalAmount: total,
        }
        if(profileDetailsData){
            payload.userId = profileDetailsData?.user?.id;
        }
        else {
            if(phone){
                payload.phone = phone;
            }
            else {
                notify({message: "Please login or enter your phone number", })
            }
        }

        if(payload.userId || payload.phone){
            await couponService.applyCoupon(payload)
            setCouponText("")
        }

    }

    const getProductImage = (item, fileBase) => {
        const base = fileBase.replace(/\/$/, "");

        if (item?.product_variation?.image) {
            return `${base}/${item.product_variation.image}`;
        }

        try {
            const productImages = Array.isArray(item?.product?.images)
                ? item.product.images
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


    return !cartItems ?
        <div>Loader</div>
        :(
            <div className={className} style={style}>
                {/* Cart Table */}
                <div className="">
                    <div className="p-4">
                        <h2
                            className="mb-4 pb-2"
                            style={{
                                color: appSettings.checkout.table_title?.text_color ?? "black",
                                fontSize: (appSettings.checkout.table_title?.font_size ?? 16) + "px",
                                fontWeight: appSettings.checkout.table_title?.font_weight ?? "normal",
                            }}
                        >
                            অর্ডারের তথ্য
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse border border-gray-300 text-sm">
                                <thead
                                    className="bg-gray-100"
                                    style={{
                                        backgroundColor: appSettings.checkout.table_head?.bg_color ?? "#FFFFFF",
                                        color: appSettings.checkout.table_head?.text_color ?? "black",
                                        fontSize: (appSettings.checkout.table_head?.font_size ?? 16) + "px",
                                        fontWeight: appSettings.checkout.table_head?.font_weight ?? "normal",
                                    }}
                                >
                                <tr>
                                    <th className="border p-2">ডিলিট</th>
                                    <th className="border p-2">প্রোডাক্ট</th>
                                    <th className="border p-2">পরিমাণ</th>
                                    <th className="border p-2">মূল্য</th>
                                </tr>
                                </thead>
                                <tbody>
                                {filteredItems?.map((item) => {
                                    const imageUrl = getProductImage(item, fileBase);
                                    const discountAmount = item.product.discount_type === 'cash' ? item.product.discount :  item?.product_variation?.regular_price * item?.product.discount/100
                                    const discountPrice = Number(item?.product_variation?.regular_price) - Number(discountAmount);

                                    return (
                                        <tr
                                            key={item.id}
                                            className="even:bg-gray-50"
                                            style={{
                                                backgroundColor: appSettings.checkout.table_item?.bg_color ?? "#FFFFFF",
                                                color: appSettings.checkout.table_item?.text_color ?? "black",
                                                fontSize: (appSettings.checkout.table_item?.font_size ?? 16) + "px",
                                                fontWeight: appSettings.checkout.table_item?.font_weight ?? "normal",
                                            }}
                                        >
                                            <td className="border p-2 text-center text-gray-600">
                                                <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-2">
                                                    <button onClick={() => toggleItemCheck(item.id)}>
                                                        {item.selected ? (
                                                            <IoIosCheckbox className="w-5 h-5 text-green-500" />
                                                        ) : (
                                                            <FaSquare className="w-5 h-5" />
                                                        )}
                                                    </button>
                                                    <FaRegTrashAlt
                                                        onClick={() => handleRemoveItem(item.id)}
                                                        className="w-4 h-4 cursor-pointer hover:text-red-500"
                                                    />
                                                </div>
                                            </td>
                                            <td className="border p-2 overflow-x-auto">
                                                <div className="flex flex-col md:flex-row items-center gap-2">
                                                    <Image
                                                        src={imageUrl}
                                                        alt={item.name}
                                                        width={150}
                                                        height={150}
                                                        className="w-12 h-12 object-cover rounded"
                                                    />
                                                    <div className="">
                                                        <p className="truncate w-32">
                                                            {item?.product?.name}
                                                        </p>
                                                        <p className="text-gray-400 text-xs hidden">Size: {item?.product_variation?.size?.name}</p>
                                                        {item?.product_variation?.color?.name !== "Default" ?
                                                            (<p className="text-gray-400 text-xs">Color: {item?.product_variation?.color?.name}</p>)
                                                            :(<></>)
                                                        }
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border p-1 md:p-2 text-center">
                                                <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-2">
                                                    <button
                                                        onClick={() =>
                                                            handleQuantityAndPriceChange(
                                                                item.id,
                                                                (quantities[item.id] || item.quantity) - 1,
                                                                discountPrice,
                                                                item?.product_variation?.regular_price
                                                            )
                                                        }
                                                        className="border px-2 py-1 rounded"
                                                        style={{
                                                            backgroundColor: appSettings.checkout.quantity_button?.bg_color ?? "#FFFFFF",
                                                            color: appSettings.checkout.quantity_button?.text_color ?? "black",
                                                        }}
                                                    >
                                                        -
                                                    </button>
                                                    <span>{quantities[item.id] || item.quantity}</span>
                                                    <button
                                                        onClick={() =>
                                                            handleQuantityAndPriceChange(
                                                                item.id,
                                                                (quantities[item.id] || item.quantity) + 1,
                                                                discountPrice,
                                                                item?.product_variation?.regular_price)
                                                        }
                                                        className="border px-2 py-1 rounded"
                                                        style={{
                                                            backgroundColor: appSettings.checkout.quantity_button?.bg_color ?? "#FFFFFF",
                                                            color: appSettings.checkout.quantity_button?.text_color ?? "black",
                                                        }}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="border p-2 text-center space-y-2  text-right">
                                                <div>
                                                    ৳  {(updateDiscountPrice[item.id])?.toLocaleString("en-IN", {
                                                    minimumFractionDigits: 0,
                                                    maximumFractionDigits: 2,
                                                }) ?? (item.quantity * discountPrice)?.toLocaleString("en-IN", {
                                                    minimumFractionDigits: 0,
                                                    maximumFractionDigits: 2,
                                                })}
                                                </div>
                                                {appSettings.checkout.regular_price.status === "active" ?
                                                    <div className="text-gray-600 text-sm line-through  text-right">
                                                        ৳  { (updatePrice[item.id])?.toLocaleString("en-IN", {
                                                        minimumFractionDigits: 0,
                                                        maximumFractionDigits: 2,
                                                    }) ?? (item.quantity * item?.product_variation?.regular_price)?.toLocaleString("en-IN", {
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

                                <tr
                                    style={{
                                        backgroundColor: appSettings.checkout.subtotal?.bg_color ?? "#FFFFFF",
                                        color: appSettings.checkout.subtotal?.text_color ?? "black",
                                        fontSize: (appSettings.checkout.subtotal?.font_size ?? 16) + "px",
                                        fontWeight: appSettings.checkout.subtotal?.font_weight ?? "normal",
                                    }}
                                >
                                    <td colSpan="3" className="px-4 py-2 border text-end">মোট</td>
                                    <td className="px-4 py-2 border text-right">৳ {Number(subTotalPrice)?.toLocaleString("en-IN", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 2,
                                    })}</td>
                                </tr>
                                <tr
                                    style={{
                                        backgroundColor: appSettings.checkout.delivery_charge?.bg_color ?? "#FFFFFF",
                                        color: appSettings.checkout.delivery_charge?.text_color ?? "black",
                                        fontSize: (appSettings.checkout.delivery_charge?.font_size ?? 16) + "px",
                                        fontWeight: appSettings.checkout.delivery_charge?.font_weight ?? "normal",
                                    }}
                                >
                                    <td colSpan="3" className="px-4 py-2 border text-end">ডেলিভারি চার্জ</td>
                                    <td className="px-4 py-2 border text-right">৳ {selectedDeliveryCharge?.charge?.toLocaleString("en-IN", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 2,
                                    })}</td>
                                </tr>
                                {/*<tr*/}
                                {/*    style={{*/}
                                {/*        backgroundColor: appSettings.checkout.discount?.bg_color ?? "#FFFFFF",*/}
                                {/*        color: appSettings.checkout.discount?.text_color ?? "black",*/}
                                {/*        fontSize: (appSettings.checkout.discount?.font_size ?? 16) + "px",*/}
                                {/*        fontWeight: appSettings.checkout.discount?.font_weight ?? "normal",*/}
                                {/*    }}*/}
                                {/*>*/}
                                {/*    <td colSpan="3" className="px-4 py-2 border text-end">ডিসকাউন্ট</td>*/}
                                {/*    <td className="px-4 py-2 border">৳ {Number(discount)?.toLocaleString("en-IN", {*/}
                                {/*        minimumFractionDigits: 0,*/}
                                {/*        maximumFractionDigits: 2,*/}
                                {/*    })}</td>*/}
                                {/*</tr>*/}
                                {couponData?.discountApply  ?
                                    <tr
                                        style={{
                                            backgroundColor: appSettings.checkout.discount?.bg_color ?? "#FFFFFF",
                                            color: appSettings.checkout.discount?.text_color ?? "black",
                                            fontSize: (appSettings.checkout.discount?.font_size ?? 16) + "px",
                                            fontWeight: appSettings.checkout.discount?.font_weight ?? "normal",
                                        }}
                                    >
                                        <td colSpan="3" className="px-4 py-2 border text-end">কুপন ({couponData?.coupon?.coupon_code}) ডিসকাউন্ট</td>
                                        <td className="px-4 py-2 border text-right">৳ {Number(couponData?.discountApply ?? 0)?.toLocaleString("en-IN", {
                                            minimumFractionDigits: 0,
                                            maximumFractionDigits: 2,
                                        })}</td>
                                    </tr>
                                    : <></>
                                }
                                <tr
                                    style={{
                                        backgroundColor: appSettings.checkout.total?.bg_color ?? "#FFFFFF",
                                        color: appSettings.checkout.total?.text_color ?? "black",
                                        fontSize: (appSettings.checkout.total?.font_size ?? 16) + "px",
                                        fontWeight: appSettings.checkout.total?.font_weight ?? "normal",
                                    }}
                                >
                                    <td colSpan="3" className="px-4 py-2 border font-bold text-end">সর্বমোট</td>
                                    <td className="px-4 py-2 border font-bold text-right">৳ {Number(total)?.toLocaleString("en-IN", {
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 2,
                                    })}</td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                        {appSettings?.coupon?.status === "active" ?
                            <div className="bg-[#C4E6D0] p-4 rounded-b-lg">
                                <div className="flex relative z-0">
                                    <input
                                        type="text"
                                        placeholder="Apply Coupon"
                                        className="flex-grow px-3 py-2 rounded-full border border-green-300 focus:outline-none"
                                        onChange={(e) => setCouponText(e.target.value)}
                                    />
                                    <button onClick={handleApplyCoupon} className="absolute right-2 top-1.5 bg-green-500 hover:bg-green-600 text-white text-[12px] font-semibold px-5 py-1.5 rounded-full">
                                        APPLY
                                    </button>
                                </div>
                            </div>
                            :<></>
                        }
                    </div>
                </div>
            </div>
        );
};

export default ItemTable;