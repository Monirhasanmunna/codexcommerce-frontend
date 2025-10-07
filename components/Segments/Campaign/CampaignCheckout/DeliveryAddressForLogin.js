"use client"

import React, {useEffect, useState} from 'react';
import {useSelector} from "react-redux";
import addressService from "@/services/utils/address/addressService";
import {notify} from "@/services/root/notification_service";
import orderService from "@/services/utils/order/orderService";
import {useRouter} from "next/navigation";
import cartService from "@/services/utils/cart/cartService";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {pushToDataLayer} from "@/helpers/gtm";
import Button from "@/components/Utilities/Button/Button";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";



const DeliveryAddressForLogin = ({appSettings, setIsAddressModalOpen, pagination, selectedProductVariations, selectedDeliveryCharge, setSelectedDeliveryCharge, productDetailsResponse, deliveryChargesData, userInfo}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()
    const addressListData = useSelector((state) => state.address.addressList);

    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [debounceTimeoutId, setDebounceTimeoutId] = useState(null)
    const [partialOrderApiCalled, setPartialOrderApiCalled] = useState(false)
    const [instruction, setInstruction] = useState('')
    const [loader, setLoader] = useState(false);


    let deliveryCharge = {}

    try {
        if (typeof productDetailsResponse?.data?.campaign?.delivery_charge === "string" && productDetailsResponse?.data?.campaign?.delivery_charge.trim() !== "") {
            deliveryCharge = JSON.parse(productDetailsResponse.data.campaign.delivery_charge);
        } else {
            console.error("Invalid JSON string");
        }
    } catch (error) {
        console.error("Error parsing JSON:", error);

    }

    const router = useRouter();

    useEffect(() => {
        addressService.getAddressList(pagination)
    }, [])

    useEffect(() => {
        if(userInfo.default_address_id && addressListData){
            setSelectedAddressId(userInfo.default_address_id)
        }
    }, [userInfo, addressListData]);


    // const debouncePartialOrderApiCall = () => {
    //     if(debounceTimeoutId) {
    //         clearTimeout(debounceTimeoutId)
    //     }
    //     if(!partialOrderApiCalled){
    //         setDebounceTimeoutId(setTimeout(() => {
    //             callAPIForPartialOrder()
    //         }, 8000))
    //     }
    // }

    // const callAPIForPartialOrder = async () => {
    //     setPartialOrderApiCalled(true)
    //     const payload = {
    //         address_id: selectedAddressId,
    //         cart_item_ids: cartItemIds,
    //     }
    //     await orderService.partialOrder(payload);
    //
    // };

    // useEffect(() => {
    //     if (partialOrderApiCalled) return;
    //
    //     if (debounceTimeoutId) {
    //         clearTimeout(debounceTimeoutId);
    //     }
    //
    //     const timeout = setTimeout(() => {
    //         if (!partialOrderApiCalled) {
    //             callAPIForPartialOrder();
    //         }
    //     }, 8000);
    //
    //     setDebounceTimeoutId(timeout);
    //
    //     return () => clearTimeout(timeout);
    // }, [selectedAddressId]);

    // useEffect(() => {
    //     if(selectedAddressId) debouncePartialOrderApiCall();
    //
    // }, [selectedAddressId])


    const handleChange = (data) => {
        setSelectedDeliveryCharge(data);
    };


    const handleOrder = async () => {
        setLoader(true)

        if (debounceTimeoutId) {
            clearTimeout(debounceTimeoutId);
            setDebounceTimeoutId(null);
        }

        setPartialOrderApiCalled(true);

        if(selectedProductVariations.filter(item => item.selected).length === 0){
            return notify({message: "Please select an item"});
        }
        if(!selectedDeliveryCharge?.delivery_location_type){
            return notify({message: "Please select inside/outside dhaka"});
        }

        // pushToDataLayer(window, {
        //     event: 'purchase',
        //     ecommerce: {
        //         items: selectedProductVariations.filter(item => item.selected).map(item => ({
        //             item_id: item.product_id,
        //             item_name: productDetailsResponse.data.campaign.product.name,
        //             item_category: productDetailsResponse.data.campaign.product.category.title,
        //             item_size: item.size.name,
        //             item_color: item.color.name,
        //             currency: 'BDT',
        //             quantity: item.quantity,
        //         })),
        //     }
        // })


        const payload = {
            address_id: selectedAddressId,
            instruction,
            campaign_id: productDetailsResponse?.data?.campaign.id,
            delivery_location_type_id: selectedDeliveryCharge.id,
            items: selectedProductVariations.filter(item => item.selected).map(item => ({
                variation_id: item.id,
                quantity: item.quantity,
            })),
        }
        const res = await orderService.campaignOrder(payload);
        setLoader(false)
        if(res.success){
            const selectedAddress = addressListData?.addresses?.find(addr => addr.id === selectedAddressId);
            pushToDataLayer(window, {
                event: 'purchase',
                ecommerce: {
                    currency: "BDT",
                    value: selectedProductVariations.filter(item => item.selected).reduce((acc, item) => acc + item.quantity * (item.regular_price - (productDetailsResponse.data.campaign.product.discount_type === 'cash' ? productDetailsResponse.data.campaign.product.discount :  item?.regular_price * productDetailsResponse.data.campaign.product.discount/100)), 0),
                    tax: 0,
                    shipping: selectedDeliveryCharge.charge,
                    items: selectedProductVariations.filter(item => item.selected).map(item => ({
                        item_id: item.product_id,
                        item_name: productDetailsResponse.data.campaign.product.name,
                        item_category: productDetailsResponse.data.campaign.product.category.title,
                        item_size: item.size.name,
                        item_color: item.color.name,
                        currency: 'BDT',
                        price: item.regular_price - (productDetailsResponse.data.campaign.product.discount_type === 'cash' ? productDetailsResponse.data.campaign.product.discount :  item?.regular_price * productDetailsResponse.data.campaign.product.discount/100),
                        quantity: item.quantity,
                    })),
                    user_data: {
                        name: selectedAddress?.name,
                        phone: selectedAddress?.phone,
                        address: selectedAddress?.address,
                        division: selectedAddress?.division?.name,
                        district: selectedAddress?.district?.name,
                        area: selectedAddress?.area?.name,
                    }
                }
            })

            const eventId = `purchase_${res?.data?.order.id}_${Date.now()}`;

            const contents = selectedProductVariations.filter(item => item.selected).map(item => ({
                id: item.product_id,
                name: productDetailsResponse.data.campaign.product.name,
                category: productDetailsResponse.data.campaign.product.category.title,
                size: item.size.name,
                color: item.color.name,
                currency: 'BDT',
                price: item.regular_price - (productDetailsResponse.data.campaign.product.discount_type === 'cash' ? productDetailsResponse.data.campaign.product.discount :  item?.regular_price * productDetailsResponse.data.campaign.product.discount/100),
                quantity: item.quantity,
            }));

            const value = selectedProductVariations.filter(item => item.selected).reduce((acc, item) => acc + item.quantity * (item.regular_price - (productDetailsResponse.data.campaign.product.discount_type === 'cash' ? productDetailsResponse.data.campaign.product.discount :  item?.regular_price * productDetailsResponse.data.campaign.product.discount/100)), 0)


            // --- Facebook Pixel (browser-side) ---
            if (window.fbq) {
                window.fbq('track', 'Purchase', {
                    currency: "BDT",
                    value: value,
                    contents: contents,
                    order_id: res?.data?.order.id
                }, {
                    eventID: eventId
                });
            }

            // --- Facebook Conversion API (server-side) ---
            fetch('/api/facebook/purchase-capi', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    event_id: eventId,
                    order_id: res?.data?.order.id,
                    items: selectedProductVariations.filter(item => item.selected),
                    value: value,
                    user_data: {
                        name: selectedAddress?.name,
                        phone: selectedAddress?.phone,
                        address: selectedAddress?.address,
                        division: selectedAddress?.division?.name,
                        district: selectedAddress?.district?.name,
                        area: selectedAddress?.area?.name,
                    },
                    pixelId: appSettings?.facebook_pixel?.pixel_id,
                    accessToken: appSettings?.facebook_pixel?.access_token,
                    apiBase: apiBase
                }),
            })
                .then(response => response.json())
                .then(data => console.log('CAPI Purchase success response:', data))
                .catch(error => console.error('CAPI Purchase fetch error:', error));

            router.push(`/order-confirmation/${res?.data?.order.id}`);
        }

    }


    return (
        <div className="lg:col-span-3">
            <div className="border rounded-lg p-4 md:p-6 shadow-sm bg-white">
                {
                    appSettings?.checkout?.form_top?.status === "active" ?
                        ( <p
                            className="mb-4"
                            style={{
                                color: appSettings.checkout.form_top?.text_color ?? "black",
                                fontSize: (appSettings.checkout.form_top?.font_size ?? 14) + "px",
                                fontWeight: appSettings.checkout.form_top?.font_weight ?? "normal",
                            }}
                        >
                            {appSettings.checkout?.form_top_text ?? ""}
                        </p>)
                        : (
                            <></>
                        )
                }
                <div className="mb-4">
                    <h2 className="text-lg font-bold">Delivery Address</h2>
                    <button onClick={() => setIsAddressModalOpen(true)} className="text-red-700 font-semibold cursor-pointer">+ Add Your Address</button>
                </div>

                {/*<div className="border p-2 max-h-60 overflow-y-auto rounded">*/}
                {/*    {addressListData?.addresses?.map((addr, index) => (*/}
                {/*        <div key={index} className={`p-3 mb-2 rounded shadow-sm cursor-pointer bg-gray-100 ${selectedAddressId === addr.id ? 'border border-red-700' : ''}`}*/}
                {/*             onClick={() => setSelectedAddressId(addr.id)}>*/}

                {/*            {appSettings?.address?.location_dropdowns?.status === "active" ?*/}
                {/*                <>*/}
                {/*                    <p className="font-bold">Division: <span className="font-normal">{addr.division?.name}</span>*/}
                {/*                        <span className="float-right font-bold">District: <span className="font-normal">{addr.district?.name}</span></span></p>*/}
                {/*                    <p className="font-bold">Area: <span className="font-normal">{addr.area?.name}</span></p>*/}
                {/*                </>*/}
                {/*                : <></>*/}
                {/*            }*/}
                {/*            <p className="font-bold">Address: <span className="font-normal">{addr.address}</span></p>*/}
                {/*        </div>*/}
                {/*    ))}*/}
                {/*</div>*/}
                <div
                    className="relative"
                     style={{
                         color: appSettings.checkout.form?.text_color ?? "black",
                         fontSize: (appSettings.checkout.form?.font_size ?? 14) + "px",
                         fontWeight: appSettings.checkout.form?.font_weight ?? "normal",
                     }}
                >
                    <label className="absolute -top-3 left-3 bg-white px-1 z-10">
                        আপনার সম্পূর্ণ ঠিকানা
                    </label>
                    <div
                        className="border border-red-500 p-2 max-h-56 rounded"

                    >

                        <div className="mt-3 max-h-48 overflow-y-auto">
                            {addressListData?.addresses?.map((addr, index) => (
                                <div key={index} className={`p-3 mb-2 rounded shadow-sm cursor-pointer bg-gray-100 ${selectedAddressId === addr.id ? 'border border-red-700' : ''}`} onClick={() => setSelectedAddressId(addr.id)}>

                                    {appSettings?.address?.location_dropdowns?.status === "active" ?
                                        <>
                                            <p className="font-bold">Division: <span className="font-normal">{addr.division?.name}</span>
                                                <span className="float-right font-bold">District: <span className="font-normal">{addr.district?.name}</span></span></p>
                                            <p className="font-bold">Area: <span className="font-normal">{addr.area?.name}</span></p>
                                        </>
                                        : <></>
                                    }
                                    <p className="font-semibold text-sm">Name: <span className="font-normal">{addr.name}</span></p>
                                    <p className="font-semibold text-sm">Phone: <span className="font-normal">{addr.phone}</span></p>
                                    <p className="font-semibold text-sm">Address: <span className="font-normal">{addr.address}</span></p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-4 md:mt-6 space-y-4 md:space-y-6">
                    <div
                        className="relative"
                        style={{
                            color: appSettings.checkout.form?.text_color ?? "black",
                            fontSize: (appSettings.checkout.form?.font_size ?? 14) + "px",
                            fontWeight: appSettings.checkout.form?.font_weight ?? "normal",
                        }}
                    >
                        <label htmlFor="delivery" className="absolute -top-3 left-3 bg-white px-1 z-10">
                            ডেলিভারি এলাকা নির্বাচন করুন
                        </label>
                        <select
                            id="delivery"
                            name="delivery"
                            value={selectedDeliveryCharge?.id || ""}
                            onChange={(e) => {
                                const selectedId = e.target.value;
                                const selectedLocation = deliveryChargesData.find(loc => loc.id === selectedId)
                                if(selectedLocation){
                                    handleChange({
                                        delivery_location_type: selectedLocation.title,
                                        charge: selectedLocation.charge,
                                        id: selectedLocation.id,
                                    });
                                }
                            }}
                            className="appearance-none w-full px-4 py-3 md:py-4 border border-red-500 rounded placeholder-transparent focus:outline-none"
                        >
                            <option value="" disabled hidden>যেকোনো একটি নির্বাচন করুন</option>
                            {deliveryChargesData?.map((loc) => (
                                <option key={loc.id} value={loc.id}>
                                    {loc.title} - {loc.charge} টাকা
                                </option>
                            ))}

                        </select>
                    </div>
                    {/* Instruction */}
                    <div
                        className={`relative`}
                        style={{
                            color: appSettings.checkout.form?.text_color ?? "black",
                            fontSize: (appSettings.checkout.form?.font_size ?? 14) + "px",
                            fontWeight: appSettings.checkout.form?.font_weight ?? "normal",
                        }}
                    >
                        <label htmlFor="instruction" className="absolute -top-3 left-3 bg-white px-1 z-10"> ডেলিভারি নোট/কাস্টমার নোট </label>
                        {/*<label htmlFor="instruction" className="block mb-1 ">নাম *</label>*/}
                        <textarea
                            id="instruction"
                            rows="2"
                            value={instruction}
                            onChange={(e) => setInstruction(e.target.value)}
                            // placeholder="আপনার ডেলিভারি সংক্রান্ত নোট এখানে লিখুন যেমন - কখন রিসিভ করতে পারবেন, কলার, সাইজ"
                            className="w-full px-4 py-2 md:py-3 border border-red-500 rounded focus:outline-none"
                        ></textarea>
                    </div>
                </div>

                {/* Instruction */}
                {/*<div className={`mt-2`}>*/}
                {/*    <label htmlFor="instruction" className="block mb-1 font-medium"> নির্দেশনা / নোট লিখুন </label>*/}
                {/*    /!*<label htmlFor="instruction" className="block mb-1 font-medium">নাম *</label>*!/*/}
                {/*    <textarea*/}
                {/*        id="instruction"*/}
                {/*        value={instruction}*/}
                {/*        onChange={(e) => setInstruction(e.target.value)}*/}
                {/*        placeholder="Enter your instruction"*/}
                {/*        className="w-full border p-2 rounded-lg"*/}
                {/*    ></textarea>*/}
                {/*</div>*/}

                {/*<div className="mt-2">*/}
                {/*    <label htmlFor="delivery" className="block mb-1 font-medium">ডেলিভারি এরিয়া নিবার্চন করুন *</label>*/}
                {/*    <select*/}
                {/*        id="delivery"*/}
                {/*        name="delivery"*/}
                {/*        value={selectedDeliveryCharge.charge || ""}*/}
                {/*        onChange={(e) => {*/}
                {/*            const value = e.target.value;*/}
                {/*            const isInsideDhaka = value === deliveryCharge.inside_dhaka;*/}
                {/*            handleChange({*/}
                {/*                delivery_location_type: isInsideDhaka ? "inside_dhaka" : "outside_dhaka",*/}
                {/*                charge: value*/}
                {/*            });*/}
                {/*        }}*/}
                {/*        className="border border-gray-300 rounded-lg px-3 py-2 w-full"*/}
                {/*    >*/}
                {/*        <option value="" disabled hidden>Select your delivery area</option>*/}
                {/*        <option value={deliveryCharge.inside_dhaka}>*/}
                {/*            ঢাকার ভিতরে {deliveryCharge.inside_dhaka} টাকা*/}
                {/*        </option>*/}
                {/*        <option value={deliveryCharge.outside_dhaka}>*/}
                {/*            ঢাকার বাহিরে {deliveryCharge.outside_dhaka} টাকা*/}
                {/*        </option>*/}
                {/*    </select>*/}
                {/*</div>*/}
                {/*<div className="mt-2">*/}
                {/*    <label htmlFor="delivery" className="block mb-1 font-medium">ডেলিভারি এরিয়া নিবার্চন করুন *</label>*/}
                {/*    <select*/}
                {/*        id="delivery"*/}
                {/*        name="delivery"*/}
                {/*        value={selectedDeliveryCharge?.id || ""}*/}
                {/*        onChange={(e) => {*/}
                {/*            const selectedId = e.target.value;*/}
                {/*            const selectedLocation = deliveryChargesData.find(loc => loc.id === selectedId)*/}
                {/*            if(selectedLocation){*/}
                {/*                handleChange({*/}
                {/*                    delivery_location_type: selectedLocation.title,*/}
                {/*                    charge: selectedLocation.charge,*/}
                {/*                    id: selectedLocation.id,*/}
                {/*                });*/}
                {/*            }*/}
                {/*        }}*/}
                {/*        className="border border-gray-300 rounded-lg px-3 py-2 w-full"*/}
                {/*    >*/}
                {/*        <option value="" disabled hidden>Select your delivery area</option>*/}
                {/*        {deliveryChargesData?.map((loc) => (*/}
                {/*            <option key={loc.id} value={loc.id}>*/}
                {/*                {loc.title} - {loc.charge} টাকা*/}
                {/*            </option>*/}
                {/*        ))}*/}
                {/*    </select>*/}
                {/*</div>*/}

                {/*<div>*/}
                {/*    <div onClick={() => {*/}
                {/*        handleChange({delivery_location_type: "inside_dhaka", charge: deliveryCharge.inside_dhaka})*/}
                {/*    }} className="mt-2">*/}
                {/*        <input*/}
                {/*            type="radio"*/}
                {/*            id="inside"*/}
                {/*            name="delivery"*/}
                {/*            value={deliveryCharge.inside_dhaka}*/}
                {/*            checked={selectedDeliveryCharge.delivery_location_type === "inside_dhaka"}*/}
                {/*            className="mr-2"*/}
                {/*        />*/}
                {/*        <label htmlFor="inside">ঢাকার ভিতরে {deliveryCharge.inside_dhaka} টাকা</label>*/}
                {/*    </div>*/}

                {/*    <div onClick={() => {*/}
                {/*        handleChange({delivery_location_type: "outside_dhaka", charge: deliveryCharge.outside_dhaka})*/}
                {/*    }}   className="mt-2">*/}
                {/*        <input*/}
                {/*            type="radio"*/}
                {/*            id="outside"*/}
                {/*            name="delivery"*/}
                {/*            value={deliveryCharge.outside_dhaka}*/}
                {/*            checked={selectedDeliveryCharge.delivery_location_type === "outside_dhaka"}*/}
                {/*            className="mr-2"*/}
                {/*        />*/}
                {/*        <label htmlFor="outside">ঢাকার বাহিরে {deliveryCharge.outside_dhaka} টাকা</label>*/}
                {/*    </div>*/}
                {/*</div>*/}
                {
                    appSettings?.checkout?.form_bottom?.status === "active" ?
                        (
                            <p
                                className="mt-5"
                                style={{
                                    color: appSettings.checkout.form_bottom?.text_color ?? "black",
                                    fontSize: (appSettings.checkout.form_bottom?.font_size ?? 14) + "px",
                                    fontWeight: appSettings.checkout.form_bottom?.font_weight ?? "normal",
                                }}
                            >
                                {appSettings.checkout.form_bottom_text ?? ""}
                            </p>

                        )
                        : (
                            <></>
                        )
                }
                {/*<button*/}
                {/*    onClick={handleOrder}*/}
                {/*    className="w-full text-white py-2 mt-4 rounded-lg"*/}
                {/*    style={{*/}
                {/*        backgroundColor: appSettings?.checkout?.order_now_button?.bg_color ?? "white",*/}
                {/*        color: appSettings?.checkout?.order_now_button?.text_color ?? "black"*/}
                {/*    }}*/}
                {/*>*/}
                {/*    {appSettings?.checkout?.order_now_button?.button_text ?? "Order Now"}*/}
                {/*</button>*/}
                {appSettings?.checkout?.order_now_button?.status === "active" ?
                    (
                        <Button
                            onClick={handleOrder}
                            className="w-full text-[16px] mt-4 flex justify-center gap-1 items-center rounded-lg animate-bounce"
                            buttonSettings={appSettings.checkout.order_now_button}
                            defaultContent="Order Now"
                            loader={loader}
                        />
                    ) : (
                        <></>
                    )
                }
            </div>
        </div>
    );
};

export default DeliveryAddressForLogin;