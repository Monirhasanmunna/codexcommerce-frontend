"use client"

import React, {useEffect, useRef, useState} from "react";
import orderService from "@/services/utils/order/orderService";
import {notify} from "@/services/root/notification_service";
import cartService from "@/services/utils/cart/cartService";
import {useRouter} from "next/navigation";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {useSelector} from "react-redux";
import {pushToDataLayer} from "@/helpers/gtm";
import OrderConfirmation from "@/components/Segments/OrderDetails/OrderConfirmation";
import Button from "@/components/Utilities/Button/Button";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";



const DeliveryDetails = ({className, style, appSettings,  divisions, districts, areas, cartItems, selectedDeliveryCharge, setSelectedDeliveryCharge, deliveryChargesData,phone, setPhone }) => {
    const { apiBase } = getRuntimeBaseUrls();
    const deliveryChargeData = appSettings.delivery_charges;

    const profileDetailsData = useSelector(state => state.profile.profileDetails);
    const couponData = useSelector(state => state.coupon.couponDetails);

    const [selectedDivision, setSelectedDivision] = useState(null);
    const [selectedDistrict, setSelectedDistrict] = useState(null);
    const [selectedArea, setSelectedArea] = useState(null);
    const [availableDistricts, setAvailableDistricts] = useState([]);
    const [availableAreas, setAvailableAreas] = useState([]);
    const [name, setName] = useState("");
    const [address, setAddress] = useState("")
    const [debounceTimeoutId, setDebounceTimeoutId] = useState(null)
    const [partialOrderApiCalled, setPartialOrderApiCalled] = useState(false)
    const [showConfirmationPage, setShowConfirmation] = useState(null)
    const [instruction, setInstruction] = useState('')
    const [loader, setLoader] = useState(false);

    const router = useRouter();

    console.log(selectedDeliveryCharge)

    // const debouncePartialOrderApiCall = () => {
    //     if(phone.length < 11 || partialOrderApiCalled) return;
    //
    //     if(debounceTimeoutId) {
    //         clearTimeout(debounceTimeoutId)
    //     }
    //     if(!partialOrderApiCalled){
    //         setDebounceTimeoutId(setTimeout(() => {
    //             callAPIForPartialOrder()
    //         }, 8000))
    //     }
    // }

    console.log(profileDetailsData)

    const callAPIForPartialOrder = async () => {
        setPartialOrderApiCalled(true)

        const payload = {
            phone: phone,
            name: name,
            cart_item_ids: cartItems.filter(item => item.selected).map(item => item.id).join(','),
        }
        if(selectedDivision){
            payload.division_id = selectedDivision.id;
        }
        if(selectedDistrict){
            payload.district_id = selectedDistrict.id;
        }
        if(selectedArea){
            payload.area_id = selectedArea;
        }
        if(address){
            payload.address = address;
        }

        await orderService.partialOrder(payload);
    };

    // useEffect(() => {
    //     if(phone.length < 11 || partialOrderApiCalled) return;
    //
    //     if(phone) debouncePartialOrderApiCall();
    //     if(selectedDivision) debouncePartialOrderApiCall();
    //     if(selectedDistrict) debouncePartialOrderApiCall();
    //     if(selectedArea) debouncePartialOrderApiCall();
    //     if(address) debouncePartialOrderApiCall();
    //
    // }, [phone, selectedDivision, selectedDistrict, selectedArea, address])

    useEffect(() => {
        if (phone.length < 11 || partialOrderApiCalled) return;

        if (debounceTimeoutId) {
            clearTimeout(debounceTimeoutId);
        }

        const timeout = setTimeout(() => {
            if (!partialOrderApiCalled) {
                callAPIForPartialOrder();
            }
        }, 8000);

        setDebounceTimeoutId(timeout);

        return () => clearTimeout(timeout);
    }, [phone, selectedDivision, selectedDistrict, selectedArea, address]);


    // useEffect(() => {
    //     if (deliveryChargeData?.inside_dhaka) {
    //         setSelectedDeliveryCharge(deliveryChargeData.inside_dhaka);
    //     }
    // }, [deliveryChargeData]);
    //



    const handleDivisionChange = (e) => {
        const divisionId = e.target.value;
        const division = divisions.find((div) => String(div.id) === divisionId);
        setSelectedDivision(division || null);
        setSelectedDistrict(null);
        setAvailableAreas([]);

        setAvailableDistricts(districts.filter((district) => String(district.division_id) === divisionId));
    };

    const handleDistrictChange = (e) => {
        const districtId = e.target.value;
        const district = districts.find((dist) => String(dist.id) === districtId);
        setSelectedDistrict(district || null);

        const filteredAreas = areas.filter((area) => String(area.district_id) === districtId);

        setAvailableAreas(filteredAreas);
    };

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

        if(!cartItems.filter(item => item.selected).map(item => item.id).length ){
            return notify({message: "Please select an item"});
        }

        if(!selectedDeliveryCharge?.delivery_location_type){
            return notify({message: "Please select inside/outside dhaka"});
        }

        const payload = {
            phone: phone,
            address: address,
            name: name,
            cart_item_ids: cartItems.filter(item => item.selected).map(item => item.id).join(','),
            delivery_location_type_id: selectedDeliveryCharge.id,
            instruction
        }

        if (appSettings?.address?.location_dropdowns?.status === "active") {
            payload.division_id = selectedDivision.id
            payload.district_id = selectedDistrict.id
            payload.area_id = selectedArea
        }

        if(couponData?.coupon){
            payload.coupon_code = couponData.coupon.coupon_code;
        }

        const res = await orderService.orderPlace(payload);
        setLoader(false)
        if(res.success){
            pushToDataLayer(window, {
                event: 'purchase',
                ecommerce: {
                    transaction_id: res?.data?.order.id,
                    value: cartItems.filter(item => item.selected).reduce((acc, item) => acc + item.quantity * (item.product_variation.regular_price - (item.product.discount_type === 'cash' ? item.product.discount :  item?.product_variation?.regular_price * item?.product.discount/100)), 0),
                    tax: 0,
                    shipping: selectedDeliveryCharge.charge,
                    currency: "BDT",
                    items: cartItems.filter(item => item.selected).map(item => ({
                        item_id: item.product.id,
                        item_name: item.product.name,
                        item_category: item.product.category.title,
                        item_size: item.product_variation.size.name,
                        item_color: item.product_variation.color.name,
                        currency: 'BDT',
                        price: item.product_variation.regular_price - (item.product.discount_type === 'cash' ? item.product.discount :  item?.product_variation?.regular_price * item?.product.discount/100),
                        quantity: item.quantity,
                    })),
                    user_data: {
                        name: name,
                        phone: phone,
                        address: address,
                    }
                }
            })

            const eventId = `purchase_${res?.data?.order.id}_${Date.now()}`;
            const contents = cartItems.filter(item => item.selected).map(item => ({
                id: item.product.id,
                name: item.product.name,
                category: item.product.category.title,
                size: item.product_variation.size.name,
                color: item.product_variation.color.name,
                currency: 'BDT',
                price: item.product_variation.regular_price - (item.product.discount_type === 'cash' ? item.product.discount :  item?.product_variation?.regular_price * item?.product.discount/100),
                quantity: item.quantity,
            }));
            const value = cartItems.filter(item => item.selected).reduce((acc, item) => acc + ((item.product_variation.regular_price - (item.product.discount_type === 'cash' ? item.product.discount :  item?.product_variation?.regular_price * item?.product.discount/100)) * item.quantity), 0);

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
                    items: cartItems.filter(item => item.selected),
                    value: value,
                    user_data: {
                        name: name,
                        phone: phone,
                        address: address,
                    },
                    pixelId: appSettings?.facebook_pixel?.pixel_id,
                    accessToken: appSettings?.facebook_pixel?.access_token,
                    apiBase: apiBase
                }),
            })
            .then(response => response.json())
            .then(data => console.log('CAPI Purchase success response:', data))
            .catch(error => console.error('CAPI Purchase fetch error:', error));

            // if(!profileDetailsData){
            //     setShowConfirmation(res?.data?.order)
            //     router.push(`/login?redirectUrl=/order-details/${res?.data?.order.id}`);
            // }
            // else {
            //
            // }

            router.push(`/order-confirmation/${res?.data?.order.id}`);

            setAddress("")
            setName("")
            setPhone("")
            setSelectedDivision(null);
            setSelectedDistrict(null);
            setSelectedArea(null);
        }

        await cartService.getItems(false)

    }



    return (
        <div className={className} style={style}>
            <div className="p-4 md:p-6 lg:p-12">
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
                            {appSettings.checkout.form_top_text ?? ""}
                        </p>)
                        : (
                            <></>
                        )
                }

                <div
                    className="mt-4 space-y-4 md:space-y-6"
                    style={{
                        color: appSettings.checkout.form?.text_color ?? "black",
                        fontSize: (appSettings.checkout.form?.font_size ?? 14) + "px",
                        fontWeight: appSettings.checkout.form?.font_weight ?? "normal",
                    }}
                >
                    {/* Name */}
                    {/*<div>*/}
                    {/*    <label htmlFor="name" className="block mb-1">আপনার নাম লিখুন *</label>*/}
                    {/*    /!*<label htmlFor="name" className="block mb-1">নাম *</label>*!/*/}
                    {/*    <input*/}
                    {/*        id="name"*/}
                    {/*        value={name}*/}
                    {/*        onChange={(e) => setName(e.target.value)}*/}
                    {/*        type="text"*/}
                    {/*        placeholder="Enter your name"*/}
                    {/*        className="w-full border p-2 rounded-lg"*/}
                    {/*    />*/}
                    {/*</div>*/}
                    <div className="relative w-full">
                        {/* Label inside border */}
                        <label className="absolute -top-3 left-3 bg-white px-1 z-10">
                            আপনার নাম
                        </label>
                        <input
                            id="name"
                            type="text"
                            className="w-full px-4 py-3 border border-red-500 rounded placeholder-transparent focus:outline-none"
                            placeholder="আপনার নাম"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    {/* Phone */}
                    {/*<div>*/}
                    {/*    <label htmlFor="phone" className="block mb-1">আপনার নাম্বার লিখুন *</label>*/}
                    {/*    /!*<label htmlFor="phone" className="block mb-1">নাম্বার *</label>*!/*/}
                    {/*    <input*/}
                    {/*        id="phone"*/}
                    {/*        value={phone}*/}
                    {/*        onChange={(e) => setPhone(e.target.value)}*/}
                    {/*        type="text"*/}
                    {/*        placeholder="Enter your number"*/}
                    {/*        className="w-full border p-2 rounded-lg"*/}
                    {/*    />*/}
                    {/*</div>*/}
                    <div className="relative w-full">
                        {/* Label inside border */}
                        <label className="absolute -top-3 left-3 bg-white px-1 z-10">
                            আপনার মোবাইল নাম্বার
                        </label>
                        <input
                            id="name"
                            type="text"
                            className="w-full px-4 py-3 border border-red-500 rounded placeholder-transparent focus:outline-none"
                            placeholder="আপনার মোবাইল নাম্বার"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>

                    {appSettings?.address?.location_dropdowns?.status === "active" ?
                        <>
                            {/* Division */}
                            <div>
                                {/*<label htmlFor="division" className="block mb-1 ">আপনার বিভাগ লিখুন *</label>*/}
                                <label htmlFor="division" className="block mb-1">বিভাগ *</label>
                                <select
                                    id="division"
                                    className="w-full border p-2 rounded-lg"
                                    onChange={handleDivisionChange}
                                >
                                    <option value="">Select division</option>
                                    {divisions && divisions.map((division) => (
                                        <option key={division.id} value={division.id}>{division.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* District */}
                            <div>
                                {/*<label htmlFor="district" className="block mb-1 ">*/}
                                {/*    আপনার জেলা লিখুন * </label>*/}
                                <label htmlFor="district" className="block mb-1 ">জেলা * </label>
                                <select
                                    id="district"
                                    className="w-full border p-2 rounded-lg"
                                    onChange={handleDistrictChange}
                                    disabled={!selectedDivision}
                                >
                                    <option value="">Select district</option>
                                    {availableDistricts.map((district) => (
                                        <option key={district.id} value={district.id}>{district.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Area */}
                            <div>
                                {/*<label htmlFor="area" className="block mb-1 ">আপনার এলাকা লিখুন *</label>*/}
                                <label htmlFor="area" className="block mb-1 ">এলাকা *</label>
                                <select
                                    id="area"
                                    className="w-full border p-2 rounded-lg"
                                    onChange={(e) => setSelectedArea(e.target.value)}
                                    disabled={!selectedDistrict}
                                >
                                    <option value="">Select area</option>
                                    {availableAreas.map((area) => (
                                        <option key={area.id} value={area.id}>{area.name}</option>
                                    ))}
                                </select>
                            </div>
                        </>
                        : <></>
                    }

                    {/* Address */}
                    {/*<div>*/}
                    {/*    /!*<label htmlFor="address" className="block mb-1 ">ঠিকানা লিখুন *</label>*!/*/}
                    {/*    <label htmlFor="address" className="block mb-1 ">ঠিকানা (জেলা + থানা + গ্রাম) লিখুন *</label>*/}
                    {/*    <input*/}
                    {/*        id="address"*/}
                    {/*        value={address}*/}
                    {/*        onChange={(e) => setAddress(e.target.value)}*/}
                    {/*        type="text"*/}
                    {/*        placeholder="Enter your address"*/}
                    {/*        className="w-full border p-2 rounded-lg"*/}
                    {/*    />*/}
                    {/*</div>*/}
                    <div className="relative w-full">
                        {/* Label inside border */}
                        <label className="absolute -top-3 left-3 bg-white px-1 z-10">
                            আপনার সম্পূর্ণ ঠিকানা
                        </label>
                        <input
                            id="name"
                            type="text"
                            className="w-full px-4 py-3 border border-red-500 rounded placeholder-transparent focus:outline-none"
                            placeholder="আপনার সম্পূর্ণ ঠিকানা"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>


                    {/*<div className="mt-1">*/}
                    {/*    <label htmlFor="delivery" className="block mb-1 ">ডেলিভারি এরিয়া নিবার্চন করুন *</label>*/}
                    {/*    <select*/}
                    {/*        id="delivery"*/}
                    {/*        name="delivery"*/}
                    {/*        value={selectedDeliveryCharge.charge || ""}*/}
                    {/*        onChange={(e) => {*/}
                    {/*            const value = e.target.value;*/}
                    {/*            const isInsideDhaka = value === deliveryChargeData.inside_dhaka;*/}
                    {/*            handleChange({*/}
                    {/*                delivery_location_type: isInsideDhaka ? "inside_dhaka" : "outside_dhaka",*/}
                    {/*                charge: value*/}
                    {/*            });*/}
                    {/*        }}*/}
                    {/*        className="border border-gray-300 rounded-lg px-3 py-2 w-full"*/}
                    {/*    >*/}
                    {/*        <option value="" disabled hidden>Select your delivery area</option>*/}
                    {/*        <option value={deliveryChargeData.inside_dhaka}>*/}
                    {/*            ঢাকার ভিতরে {deliveryChargeData.inside_dhaka} টাকা*/}
                    {/*        </option>*/}
                    {/*        <option value={deliveryChargeData.outside_dhaka}>*/}
                    {/*            ঢাকার বাহিরে {deliveryChargeData.outside_dhaka} টাকা*/}
                    {/*        </option>*/}
                    {/*    </select>*/}
                    {/*</div>*/}
                    <div className="relative w-full">
                        <label htmlFor="delivery" className="absolute -top-3 left-3 bg-white px-1 z-10">
                            ডেলিভারি এলাকা নির্বাচন করুন
                        </label>
                        <select
                            id="delivery"
                            name="delivery"
                            value={selectedDeliveryCharge?.id || ""}
                            onChange={(e) => {
                                const selectedId = e.target.value;
                                const selectedLocation = deliveryChargesData.find(
                                    (loc) => loc.id === selectedId
                                );

                                if (selectedLocation) {
                                    handleChange({
                                        delivery_location_type: selectedLocation.title,
                                        charge: selectedLocation.charge,
                                        id: selectedLocation.id,
                                    });
                                }
                            }}
                            className="appearance-none w-full px-4 py-3 md:py-4 border border-red-500 rounded placeholder-transparent focus:outline-none"
                        >
                            <option value="" disabled hidden>
                                যেকোনো একটি নির্বাচন করুন
                            </option>

                            {deliveryChargesData.map((location) => (
                                <option key={location.id} value={location.id}>
                                    {location.title} - {location.charge} টাকা
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Instruction */}
                    {/*<div className={`mt-2`}>*/}
                    {/*    <label htmlFor="instruction" className="block mb-1 "> নির্দেশনা / নোট লিখুন </label>*/}
                    {/*    /!*<label htmlFor="instruction" className="block mb-1 ">নাম *</label>*!/*/}
                    {/*    <textarea*/}
                    {/*        id="instruction"*/}
                    {/*        value={instruction}*/}
                    {/*        onChange={(e) => setInstruction(e.target.value)}*/}
                    {/*        placeholder="Enter your instruction"*/}
                    {/*        className="w-full border p-2 rounded-lg"*/}
                    {/*    ></textarea>*/}
                    {/*</div>*/}
                    <div className="relative w-full">
                        <label htmlFor="instruction" className="absolute -top-3 left-3 bg-white px-1 z-10"> ডেলিভারি নোট/কাস্টমার নোট </label>
                        {/*<label htmlFor="instruction" className="block mb-1 ">নাম *</label>*/}
                        <textarea
                            id="instruction"
                            rows="2"
                            value={instruction}
                            onChange={(e) => setInstruction(e.target.value)}
                            // placeholder="আপনার ডেলিভারি সংক্রান্ত নোট এখানে লিখুন যেমন - কখন রিসিভ করতে পারবেন, কলার, সাইজ"
                            className="w-full px-4 py-3 placeholder-transparent border border-red-500 rounded focus:outline-none"
                        ></textarea>
                    </div>
                </div>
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

                {/*<div>*/}
                {/*    <div onClick={() => {*/}
                {/*        handleChange({delivery_location_type: "inside_dhaka", charge: deliveryChargeData.inside_dhaka})*/}
                {/*    }} className="mt-2">*/}
                {/*        <input*/}
                {/*            type="radio"*/}
                {/*            id="inside"*/}
                {/*            name="delivery"*/}
                {/*            value={deliveryChargeData.inside_dhaka}*/}
                {/*            checked={selectedDeliveryCharge.charge === deliveryChargeData.inside_dhaka}*/}
                {/*            className="mr-2"*/}
                {/*        />*/}
                {/*        <label htmlFor="inside">ঢাকার ভিতরে {deliveryChargeData.inside_dhaka} টাকা</label>*/}
                {/*    </div>*/}

                {/*    <div onClick={() => {*/}
                {/*        handleChange({delivery_location_type: "outside_dhaka", charge: deliveryChargeData.outside_dhaka})*/}
                {/*    }}   className="mt-2">*/}
                {/*        <input*/}
                {/*            type="radio"*/}
                {/*            id="outside"*/}
                {/*            name="delivery"*/}
                {/*            value={deliveryChargeData.outside_dhaka}*/}
                {/*            checked={selectedDeliveryCharge.charge === deliveryChargeData.outside_dhaka}*/}
                {/*            className="mr-2"*/}
                {/*        />*/}
                {/*        <label htmlFor="outside">ঢাকার বাহিরে {deliveryChargeData.outside_dhaka} টাকা</label>*/}
                {/*    </div>*/}
                {/*</div>*/}
                {appSettings?.checkout?.order_now_button?.status === "active" ?
                    (
                        <Button
                            onClick={handleOrder}
                            className="w-full text-[16px] flex justify-center items-center gap-1 mt-4 rounded-lg animate-bounce"
                            buttonSettings={appSettings.checkout.order_now_button}
                            defaultContent="Order Now"
                            loader={loader}
                        />
                    ) : (
                        <></>
                    )

                }

                {showConfirmationPage ?
                    <div className={`fixed w-full top-0 left-0 p-10 flex justify-center bg-[#00000050] `} style={{zIndex:1000}}>
                        <OrderConfirmation order={showConfirmationPage}/>
                    </div>
                    : <></>
                }
            </div>
        </div>
    );
};

export default DeliveryDetails;

