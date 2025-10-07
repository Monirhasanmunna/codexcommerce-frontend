"use client"

import React, {Suspense, useEffect, useState} from 'react';
import Image from "next/image";
import DeliveryDetails from "@/components/Segments/Checkout/DeliveryDetails";
import BillingDetails from "@/components/Segments/Checkout/BillingDetails";
import ItemTable from "@/components/Segments/Checkout/ItemTable";
import {useSelector} from "react-redux";
import productService from "@/services/utils/product/productService";
import divisionService from "@/services/utils/location/divisionService";
import districtService from "@/services/utils/location/districtService";
import areaService from "@/services/utils/location/areaService";
import DeliveryAddressForLogin from "@/components/Segments/Checkout/DeliveryAddressForLogin";
import AddressModal from "@/components/Segments/Modal/AddressModal";

const Checkout = () => {
    const [trackingEventFired, setTrackingEventFired] = useState(false);
    const [updatePrice, setUpdatePrice] = useState({});
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [pagination, setPagination] = useState({page: 1, length: 100});
    const divisionListData = useSelector((state) => state.division.divisionList);
    const districtListData = useSelector((state) => state.district.districtList);
    const areaListData = useSelector((state) => state.area.areaList);
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const [checkedItems, setCheckedItems] = useState({});
    const [cartItems, setCartItems] = useState([]);


    const profileDetailsData = useSelector(state => state.profile.profileDetails);




    useEffect(() => {
        divisionService.getDivisionList(pagination)
        districtService.getDistrictList(pagination)
        areaService.getAreaList(pagination)
    }, [])

    useEffect(() => {
        if (cartItemListData?.cartItems) {
            let items = cartItemListData.cartItems.map(item => ({...item, selected: !checkedItems.length || cartItemListData.cartItems.length > cartItems.length || checkedItems.includes(item.id) }))
            items.sort((a, b) => a.id.localeCompare(b.id));
            setCartItems(items);
        }
    }, [cartItemListData]);


    useEffect(() => {
        if (cartItems?.length && !trackingEventFired) {
            setTrackingEventFired(true);

            pushToDataLayer(window, {
                event: 'initial_checkout',
                ecommerce: {
                    currency: "BDT",
                    value: cartItems.filter(item => item.selected).reduce((acc, item) => acc + item.quantity * item.product_variation.regular_price, 0),
                    items: cartItems.filter(item => item.selected).map(item => ({
                        item_id: item.product.id,
                        item_name: item.product.name,
                        item_category: item.product.category.title,
                        item_size: item.product_variation.size.name,
                        item_color: item.product_variation.color.name,
                        currency: 'BDT',
                        price: item.product_variation.regular_price,
                        quantity: item.quantity,
                    })),
                }
            })

            const eventId = `initiatecheckout_${Date.now()}`;
            const contents = cartItems.filter(item => item.selected).map(item => ({
                id: item.product.id,
                quantity: item.quantity,
            }));
            const value = cartItems.filter(item => item.selected).reduce((acc, item) => acc + (item.product_variation.regular_price * item.quantity), 0);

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
                }),
            })
            .then(response => response.json())
            .then(data => console.log('CAPI InitiateCheckout success response:', data))
            .catch(error => console.error('CAPI InitiateCheckout fetch error:', error));
        }
    }, [cartItems]);

    return (
        <div>
            <div className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-5 gap-10 pt-[40px] pb-[80px]">
                {/*Left Section: Billing Details*/}
               <div className="lg:col-span-3">
                   <Suspense fallback={<div>Loading...</div>}>
                       <ItemTable updatePrice={updatePrice} setUpdatePrice={setUpdatePrice} checkedItems={checkedItems} setCheckedItems={setCheckedItems} />
                   </Suspense>

               </div>

                {/*Right Section: Order Summary*/}
                <div className="lg:col-span-2">

                    <BillingDetails updatePrice={updatePrice}/>
                    {
                        profileDetailsData?.user ? (
                            <div className="mt-5">
                                <DeliveryAddressForLogin setIsAddressModalOpen={setIsAddressModalOpen} pagination={pagination} cartItems
                                    ={cartItemListData?.cartItems
                                } checkedItems={checkedItems}/>
                                <div>
                                    {
                                        isAddressModalOpen && <AddressModal appSettings={appSettings} isAddressModalOpen={isAddressModalOpen} setIsAddressModalOpen={setIsAddressModalOpen} divisions={divisionListData?.divisions} districts={districtListData?.districts} areas={areaListData?.areas} pagination={pagination} />
                                    }
                                </div>
                            </div>
                        ) : (
                            <div className="mt-5">
                                <DeliveryDetails divisions={divisionListData?.divisions} districts={districtListData?.districts} areas={areaListData?.areas} cartItems
                                    ={cartItemListData?.cartItems
                                } checkedItems={checkedItems}/>
                            </div>
                        )
                    }

                </div>
            </div>
        </div>
    );
};

export default Checkout;