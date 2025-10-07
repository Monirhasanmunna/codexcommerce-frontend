'use client'

import React, {useEffect, useState} from 'react';
import {FaRegTrashAlt, FaTimes, FaTrash} from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import {CART_DRAWER_COLOR, PRIMARY_COLOR, TERTIARY_COLOR, TEXT_COLOR} from "@/helpers/consts";
import cartService from "@/services/utils/cart/cartService";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {useSelector} from "react-redux";
import Button from "@/components/Utilities/Button/Button";
import {useRouter} from "next/navigation";


const {apiBase, fileBase} = getRuntimeBaseUrls()

const CartDrawer = ({className, style, isCartDrawerOpen, setIsCartDrawerOpen, appSettings}) => {
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const [quantities, setQuantities] = useState({});
    const [updatePrice, setUpdatePrice] = useState({});
    const [updateRegularPrice, setUpdateRegularPrice] =  useState({});
    const [quantityDebounce, setQuantityDebounce] = useState([])


    const router = useRouter();

    useEffect(() => {
        cartService.getItems()
    }, []);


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

            // pushToDataLayer(window, {
            //     event: 'view_cart',
            //     ecommerce: {
            //         items: cartItems.map(item => ({
            //             item_id: item.product.id,
            //             item_name: item.product.name,
            //             item_category: item.product.category.title,
            //             item_size: item.product_variation.size.name,
            //             item_color: item.product_variation.color.name,
            //             currency: 'BDT',
            //             quantity: item.quantity,
            //         })),
            //     }
            // })
        }
    }, [cartItemListData]);



    const handleQuantityAndPriceChange = async (itemId, newQuantity, price, regularPrice) => {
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
        const updatedRegularPrice = newQuantity * regularPrice;
        await setUpdatePrice(prev => ({ ...prev, [itemId]: updatedPrice }));
        await setUpdateRegularPrice(prev => ({ ...prev, [itemId]: updatedRegularPrice }));
    };

    // Remove data using productId
    const handleRemoveItem = async (id) => {
        await cartService.removeItem(id);
        await cartService.getItems(false);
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



    return cartItemListData?.cartItems && (

        <div className={className} style={style}>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={() => setIsCartDrawerOpen(false)}
            ></div>

            {/* Drawer */}

            <div
                className={`fixed right-0 top-0 bottom-0 z-50  text-white w-[93%] sm:w-[50%] md:w-[40%] lg:w-[35%] xl:w-[25%] transform ${isCartDrawerOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-300`} style={{backgroundColor: CART_DRAWER_COLOR}}
            >
                <div className="flex justify-between p-4">
                    <h2 className="text-xl font-bold " style={{color: TEXT_COLOR}}>Your Cart</h2>
                    <button onClick={() => setIsCartDrawerOpen(false)}>
                        <FaTimes className="text-2xl" style={{color: TEXT_COLOR}} />
                    </button>
                </div>
                <div className="px-4 py-6 overflow-y-scroll scrollbar-hide h-[60%] md:h-[78%]">
                     Cart Items
                    <div className="flex flex-col gap-6">
                        {cartItemListData.cartItems.map(item => {
                            const imageUrl = getProductImage(item, fileBase);
                            const discountAmount = item.product.discount_type === 'cash' ? item.product.discount :  item?.product_variation?.regular_price * item?.product.discount/100
                            const discountPrice = Number(item?.product_variation?.regular_price) - Number(discountAmount);
                            return (
                                <div key={item.id} className="flex items-center justify-between border-t border-b py-2">
                                    <div className="flex items-center justify-between w-full">
                                        <div className="flex items-center gap-4">
                                            <div className="w-[60px] sm:w-[70px] md:w-[80px] lg:w-[90px] aspect-[1/1] flex items-center justify-center gap-2">
                                                <Image src={imageUrl} alt="cart image" width={500} height={500} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex flex-col gap-2 w-[70%] md:w-[80%] lg:w-[90%] xl:w-[95%]">
                                                <p className="text-[14px]" style={{color: TEXT_COLOR}}>{item.product.name.slice(0, 50)}</p>
                                                {item.product_variation.color.name !== "Default" ?
                                                    (<p className="text-gray-400 text-[12px]">Color: {item.product_variation.color.name}</p>)
                                                    :(<></>)
                                                }
                                                <p className="text-gray-400 text-[12px] hidden">Size: {item.product_variation.size.name}</p>
                                                <div className="flex gap-2 items-center">
                                                    <p className="text-gray-400">৳ {
                                                        (updatePrice[item.id])?.toLocaleString("en-IN", {
                                                            minimumFractionDigits: 0,
                                                            maximumFractionDigits: 2,
                                                        }) || (item?.product_variation?.regular_price - (
                                                            item.product.discount_type==='cash' ?
                                                                item.product.discount
                                                                : item.product_variation.regular_price * item.product.discount / 100
                                                        ))?.toLocaleString("en-IN", {
                                                            minimumFractionDigits: 0,
                                                            maximumFractionDigits: 2,
                                                        })
                                                    } </p>
                                                    <p className="text-gray-400 line-through text-sm">
                                                         {(updateRegularPrice[item.id])?.toLocaleString("en-IN", {
                                                        minimumFractionDigits: 0,
                                                        maximumFractionDigits: 2,
                                                    }) ?? (item.quantity * item?.product_variation?.regular_price)?.toLocaleString("en-IN", {
                                                        minimumFractionDigits: 0,
                                                        maximumFractionDigits: 2,
                                                    })}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        handleQuantityAndPriceChange(
                                                            item.id,
                                                            (quantities[item.id] || item.quantity) - 1,
                                                            discountPrice,
                                                            item.product_variation.regular_price
                                                        )
                                                    }
                                                    className="border px-2 py-1 rounded bg-gray-200 text-black"
                                                >
                                                    -
                                                </button>
                                                <span className="text-black">{quantities[item.id] || item.quantity}</span>
                                                <button
                                                    onClick={() =>
                                                        handleQuantityAndPriceChange(
                                                            item.id,
                                                            (quantities[item.id] || item.quantity) + 1,
                                                            item.product_variation.regular_price - (
                                                                item.product.discount_type==='cash' ?
                                                                    item.product.discount
                                                                    : item.product_variation.regular_price * item.product.discount / 100
                                                            ),
                                                            item.product_variation.regular_price
                                                        )
                                                    }
                                                    className="border px-2 py-1 rounded bg-gray-200 text-black"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <div className="flex items-center justify-end gap-2 mt-3">
                                                <div className="bg-red-600 hover:bg-red-800 p-2 rounded text-white">
                                                    <FaRegTrashAlt
                                                        onClick={() => handleRemoveItem(item.id)}
                                                        className="w-4 h-4 cursor-pointer"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                    {/*<button onClick={() => removeItemFromCart(item.id)} className="text-red-500">*/}
                                    {/*    <FaTrash />*/}
                                    {/*</button>*/}
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="px-4 flex mt-5">
                    <h3 className="font-semibold text-lg">SubTotal: ৳  00</h3>

                </div>

                {/* Bottom Buttons */}
                <div className="absolute bottom-3 left-0 w-full flex flex-col md:flex-row justify-between p-4">
                    {/*<Link href="/checkout" className="block w-full mb-5 md:mb-0 md:mr-5"><button onClick={() => setIsCartDrawerOpen(false)} className=" hover:bg-gray-500 py-3 px-6 text-black font-bold w-full rounded-lg mr-4 mb-4 md:mb-0" style={{backgroundColor: TERTIARY_COLOR}}>View Cart</button></Link>*/}
                    <div onClick={() => router.push("/checkout")} className="block w-full ">
                        {appSettings?.cart_drawer?.view_cart_button?.status === 'active' ?
                            <Button
                                onClick={() => setIsCartDrawerOpen(false)}
                                className="px-6 text-[16px] font-bold w-full rounded-lg"
                                buttonSettings={appSettings.cart_drawer.view_cart_button}
                                defaultContent="View Cart"
                            />
                            :
                            <></>
                        }
                    </div>
                </div>
            </div>

        </div>
    );
};

export default CartDrawer;