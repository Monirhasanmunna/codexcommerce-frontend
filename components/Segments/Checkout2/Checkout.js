"use client"

import React, {Suspense, useEffect, useState} from 'react';
import Image from "next/image";
import DeliveryDetails from "@/components/Segments/Checkout2/DeliveryDetails";
import BillingDetails from "@/components/Segments/Checkout/BillingDetails";
import ItemTable from "@/components/Segments/Checkout2/ItemTable";
import {useSelector} from "react-redux";
import productService from "@/services/utils/product/productService";
import divisionService from "@/services/utils/location/divisionService";
import districtService from "@/services/utils/location/districtService";
import areaService from "@/services/utils/location/areaService";
import DeliveryAddressForLogin from "@/components/Segments/Checkout2/DeliveryAddressForLogin";
import AddressModal from "@/components/Segments/Modal/AddressModal";
import cartService from "@/services/utils/cart/cartService";
import Loader from "@/components/Utilities/Loader/Loader";
import {pushToDataLayer} from "@/helpers/gtm";
import orderService from "@/services/utils/order/orderService";

const Checkout = ({className, style, appSettings, apiBase, deliveryChargesData}) => {
    const [trackingEventFired, setTrackingEventFired] = useState(false);
    const [updatePrice, setUpdatePrice] = useState({});
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [pagination, setPagination] = useState({page: 1, length: 100});
    const divisionListData = useSelector((state) => state.division.divisionList);
    const districtListData = useSelector((state) => state.district.districtList);
    const areaListData = useSelector((state) => state.area.areaList);
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const [checkedItems, setCheckedItems] = useState([]);
    const [selectedDeliveryCharge, setSelectedDeliveryCharge] = useState({charge: 0, id: ""});
    const [cartItems, setCartItems] = useState([]);
    const [phone, setPhone] = useState("")
    const [isClient, setIsClient] = useState(false)
    const [totalValue, setTotalValue] = useState(0)


    const profileDetailsData = useSelector(state => state.profile.profileDetails);


    useEffect(() => {
        divisionService.getDivisionList(pagination)
        districtService.getDistrictList(pagination)
        areaService.getAreaList(pagination)
        cartService.getItems()
        setIsClient(true)
    }, [])


    useEffect(() => {
        if (cartItemListData?.cartItems) {
            let items = cartItemListData.cartItems.map(item => ({...item, selected: !checkedItems.length || cartItemListData.cartItems.length > cartItems.length || checkedItems.includes(item.id) }))
            items.sort((a, b) => a.id.localeCompare(b.id));
            setCartItems(items);
        }
    }, [cartItemListData]);

    useEffect(() => {
        if (cartItems?.length > 0) {
            setCheckedItems(cartItems.filter(item => item.selected).map((item) => item.id))
        }
    }, [cartItems]);

    // useEffect(() => {
    //     if(cartItems.length){
    //         const total = cartItems.filter(item => item.selected).reduce((acc, item) => acc + item.quantity * (item.product_variation.regular_price - (item.product.discount_type === 'cash' ? item.product.discount :  item?.product_variation?.regular_price * item?.product.discount/100)), 0)
    //         setTotalValue(total)
    //     }
    // }, [cartItems]);

    // console.log("Total Value", totalValue)

    useEffect(() => {
        if (!cartItems?.length) return;
            setTrackingEventFired(true);
            console.log("Event Fired")
            pushToDataLayer(window, {
                event: 'initial_checkout',
                ecommerce: {
                    currency: "BDT",
                    value: cartItems.filter(item => item.selected).reduce((acc, item) => acc + item.quantity * (item.product_variation.regular_price - (item.product.discount_type === 'cash' ? item.product.discount :  item?.product_variation?.regular_price * item?.product.discount/100)), 0),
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
                }
            })

        const timer = setTimeout(() => {
            const eventId = `initiatecheckout_${Date.now()}`;
            const contents = cartItems.filter(item => item.selected).map(item => ({
                id: item.product.id,
                name: item.product.name,
                category: item.product.category.title,
                size: item.product_variation.size.name,
                color: item.product_variation.color.name,
                currency: 'BDT',
                price: item.product_variation.regular_price - (item.product.discount_type === 'cash' ? item.product.discount : item?.product_variation?.regular_price * item?.product.discount / 100),
                quantity: item.quantity,
            }));
            const value = cartItems.filter(item => item.selected).reduce((acc, item) => acc + ((item.product_variation.regular_price - (item.product.discount_type === 'cash' ? item.product.discount : item?.product_variation?.regular_price * item?.product.discount / 100)) * item.quantity), 0);
            console.log("Value", value)
            // --- Facebook Pixel (browser-side) ---
            if (window.fbq) {
                window.fbq('track', 'InitiateCheckout', {
                    currency: "BDT",
                    value: value,
                    contents: contents,
                }, {
                    eventID: eventId
                });
            }

            // --- Facebook Conversion API (server-side) ---
            fetch('/api/facebook/initiate-checkout-capi', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    event_id: eventId,
                    items: cartItems.filter(item => item.selected),
                    value: value,
                    pixelId: appSettings?.facebook_pixel?.pixel_id,
                    accessToken: appSettings?.facebook_pixel?.access_token,
                    apiBase: apiBase
                }),
            })
                .then(response => response.json())
                .then(data => console.log('CAPI InitiateCheckout success response:', data))
                .catch(error => console.error('CAPI InitiateCheckout fetch error:', error));
        }, 500)

        return () => clearTimeout(timer);
    }, [cartItems]);

    return isClient ?(
        <div className={className} style={style}>
            <div className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-5 gap-5 md:gap-10 pt-[10px] md:pt-[40px] md:pb-[80px]">

                {/*Left Section: Order Summary*/}
                <div className="lg:col-span-2">

                    {/*<BillingDetails updatePrice={updatePrice}/>*/}
                    {
                        profileDetailsData?.user ? (
                            <div className="">
                                <DeliveryAddressForLogin
                                    className="lg:col-span-3 shadow-sm bg-white border rounded-lg overflow-x-hidden"
                                    setIsAddressModalOpen={setIsAddressModalOpen}
                                    pagination={pagination} cartItems={cartItems}
                                    appSettings={appSettings}
                                    selectedDeliveryCharge={selectedDeliveryCharge}
                                    setSelectedDeliveryCharge={setSelectedDeliveryCharge}
                                    userInfo={profileDetailsData.user}
                                    deliveryChargesData={deliveryChargesData}
                                />
                                <div>
                                    {
                                        isAddressModalOpen && <AddressModal
                                            className="fixed inset-0 bg-black bg-opacity-50 z-50"
                                            appSettings={appSettings}
                                            isAddressModalOpen={isAddressModalOpen}
                                            setIsAddressModalOpen={setIsAddressModalOpen}
                                            divisions={divisionListData?.divisions}
                                            districts={districtListData?.districts}
                                            areas={areaListData?.areas}
                                            pagination={pagination}
                                        />
                                    }
                                </div>
                            </div>
                        ) : (
                            <div className="">
                                <DeliveryDetails
                                    className="lg:col-span-2 border rounded-lg shadow-sm bg-white"
                                    divisions={divisionListData?.divisions}
                                    districts={districtListData?.districts}
                                    areas={areaListData?.areas}
                                    cartItems={cartItems}
                                    appSettings={appSettings}
                                    selectedDeliveryCharge={selectedDeliveryCharge}
                                    setSelectedDeliveryCharge={setSelectedDeliveryCharge}
                                    deliveryChargesData={deliveryChargesData}
                                    phone={phone}
                                    setPhone={setPhone}
                                />
                            </div>
                        )
                    }

                </div>

                {/*Right Section: Billing Details*/}
                <div className="lg:col-span-3">
                    <Suspense fallback={<div>Loading...</div>}>
                        <ItemTable
                            className="lg:col-span-2 bg-white rounded-lg shadow-sm"
                            updatePrice={updatePrice}
                            setUpdatePrice={setUpdatePrice}
                            selectedDeliveryCharge={selectedDeliveryCharge}
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                            cartItemListData={cartItemListData}
                            setCheckedItems={setCheckedItems}
                            checkedItems={checkedItems}
                            appSettings={appSettings}
                            phone={phone}
                            setPhone={setPhone}
                        />
                    </Suspense>
                </div>
            </div>
        </div>
    )
        : <>
            <Loader />
        </>;
};

export default Checkout;