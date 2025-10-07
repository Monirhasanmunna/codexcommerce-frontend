"use client"

import React, {useEffect, useState} from 'react';
import {useRouter} from "next/navigation";
import {notify} from "@/services/root/notification_service";
import cartService from "@/services/utils/cart/cartService";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {createPortal} from "react-dom";
import {pushToDataLayer} from "@/helpers/gtm";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";



const ProductDetailsModal = ({showProductDetailsModal, setShowProductDetailsModal, product, appSettings, isOrderNowBtn}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()
    const {name, variations} = product;

    const colorIds = [...new Set(variations?.map(variant => variant.color.id))]
    const sizeIds = [...new Set(variations?.map(variant => variant.size.id))]
    const [isColorDefault, setIsColorDefault] = useState(false)
    const [isSizeDefault, setIsSizeDefault] = useState(false)

    const [selectedVariation, setSelectedVariation] = useState(variations && variations[0]);
    const [attributes, setAttributes] = useState([])
    const router = useRouter()



    const discountAmount = product.discount_type==='cash' ?  product.discount : selectedVariation.regular_price * product.discount / 100;
    const discountedPrice = Number(selectedVariation.regular_price) - discountAmount;


    useEffect(() => {
        if(variations?.length) {
            const notDefaultColor  = variations.find(v => v.color.name !== "Default")
            setIsColorDefault(!Boolean(notDefaultColor))
            const notDefaultSize  = variations.find(v => v.size.name !== "Default")
            setIsSizeDefault(!Boolean(notDefaultSize))
        }
    }, [])

    useEffect(() => {
        if(product.attributes){

            const result =  product.attributes.map(attribute => {
                const values = product.variations.map((variation) => {
                    return variation.attribute_values.find(a_v => a_v.attribute_id === attribute.id)
                })
                const value_ids = [...new Set(values.filter(v => v).map(v => v.id))]
                const uniqueValues = []
                for (const value of values) {
                    if(value && !uniqueValues.find(u_v => u_v.id === value.id)){
                        uniqueValues.push(value)
                    }
                }
                return {...attribute, value_ids, values: uniqueValues}
            })

            setAttributes(result)
        }
    },[])


    const getVariation = ({colorId, sizeId, value}) => {
        colorId = colorId ?? selectedVariation.color_id
        sizeId = sizeId ?? selectedVariation.size_id

        let temp = variations.filter(variant => variant.color.id === colorId && variant.size.id === sizeId)
        for (const attribute of attributes) {
            const selectedAttributeValue = selectedVariation.attribute_values.find(a_v => a_v.attribute_id === attribute.id)
            let valueId = selectedAttributeValue ? selectedAttributeValue.id : null
            if(value?.attribute_id === attribute.id){
                valueId = value.id
            }

            temp = temp.filter(variant => variant.attribute_values.find(a_v => a_v.attribute_id === attribute.id && a_v.id === valueId))
        }

        return temp.length ? temp[0] : null
    };

    // Handle Color Change
    const handleColorChange = (colorId) => {
        let newVariation = getVariation({colorId});
        if(!newVariation) {
            newVariation = variations.find(variant => variant.color.id === colorId);
        }
        setSelectedVariation(newVariation);

    };

    // Handle Size Change
    const handleSizeChange = (sizeId) => {
        let newVariation = getVariation({sizeId});
        if(!newVariation) {
            newVariation = variations.find(variant => variant.size.id === sizeId);
            // notify({message: `This size is not available for selected color`});
            // return;
        }
        setSelectedVariation(newVariation);
    };

    const handleAttributeValueChange = (value) => {
        let newVariation = getVariation({value});
        if(!newVariation) {
            newVariation = variations.find(variant => variant.attribute_values.find(a_v => a_v.attribute_id === value.attribute_id && a_v.id === value.id));
            // notify({message: `This size is not available for selected color`});
            // return;
        }
        setSelectedVariation(newVariation);
    };


    const handleAddToCart = async () => {

        if (!selectedVariation) {
            notify({ message: "Selected variation is out of stock" });
            return;
        }

        const item = {
            id: product.id,
            name: product.name,
            price: discountedPrice,
            currency: "BDT"
        };
        const eventId = `addtocart_${item.id}_${Date.now()}`;

        // --- Facebook Pixel (browser-side) ---
        if (window.fbq) {
            window.fbq('track', 'AddToCart', {
                content_ids: [item.id],
                content_name: item.name,
                currency: item.currency,
                value: item.price * 1,
                contents: [{
                    id: item.id,
                    quantity: 1,
                    item_price: item.price
                }]
            }, {
                eventID: eventId
            });
        }

        // --- Facebook Conversion API (server-side) ---
        fetch('/api/facebook/add-to-cart-capi', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                event_id: eventId,
                product_id: product.id,
                quantity: 1,
                pixelId: appSettings?.facebook_pixel?.pixel_id,
                accessToken: appSettings?.facebook_pixel?.access_token,
                apiBase: apiBase
            }),
        })
            .then(response => response.json())
            .then(data => console.log('CAPI AddToCart success response:', data))
            .catch(error => console.error('CAPI AddToCart fetch error:', error));

        // Construct payload
        const payload = {
            product_variation_id: selectedVariation.id,
            quantity: 1,
        };

        // Call cartService
        const res = await cartService.addToCart(payload);
        if(res.success){
            if(product && selectedVariation){
                pushToDataLayer( window, {
                    event: "add_to_cart",
                    ecommerce: {
                        value: discountedPrice * quantity,
                        currency: "BDT",
                        items: [{
                            item_id: product.id,
                            item_name: product.name,
                            item_category: product.category.title,
                            item_size: selectedVariation.size.name,
                            item_color: selectedVariation.color.name,
                            currency: 'BDT',
                            quantity: quantity,
                            price: discountedPrice,
                        }]
                    }
                })
            }
            // router.push(`/checkout`)
        }
        // await cartService.getItems(false)
    };



    const handleOrderNowBtn = async () => {

        if (!selectedVariation) {
            notify({ message: "Selected variation is out of stock" });
            return;
        }

        const item = {
            id: product.id,
            name: product.name,
            price: discountedPrice,
            currency: "BDT"
        };
        const eventId = `addtocart_${item.id}_${Date.now()}`;

        // --- Facebook Pixel (browser-side) ---
        if (window.fbq) {
            window.fbq('track', 'AddToCart', {
                content_ids: [item.id],
                content_name: item.name,
                currency: item.currency,
                value: item.price * 1,
                contents: [{
                    id: item.id,
                    quantity: 1,
                    item_price: item.price
                }]
            }, {
                eventID: eventId
            });
        }

        // --- Facebook Conversion API (server-side) ---
        fetch('/api/facebook/add-to-cart-capi', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                event_id: eventId,
                product_id: product.id,
                quantity: 1,
                pixelId: appSettings?.facebook_pixel?.pixel_id,
                accessToken: appSettings?.facebook_pixel?.access_token,
                apiBase: apiBase
            }),
        })
            .then(response => response.json())
            .then(data => console.log('CAPI AddToCart success response:', data))
            .catch(error => console.error('CAPI AddToCart fetch error:', error));

        // Construct payload
        const payload = {
            product_variation_id: selectedVariation.id,
            quantity: 1,
        };

        // Call cartService
        const res = await cartService.addToCart(payload);
        if(res.success){
            if(product && selectedVariation){
                pushToDataLayer( window, {
                    event: "add_to_cart",
                    ecommerce: {
                        value: discountedPrice,
                        currency: "BDT",
                        items: [{
                            item_id: product.id,
                            item_name: product.name,
                            item_category: product.category.title,
                            item_size: selectedVariation.size.name,
                            item_color: selectedVariation.color.name,
                            currency: 'BDT',
                            quantity: 1,
                            price: discountedPrice,
                        }]
                    }
                })
            }
            router.push(`/checkout`)
        }
        await cartService.getItems(false, true)
    }





    return createPortal(
        <>

                showProductDetailsModal && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
                        <div className="bg-white p-3 rounded shadow-lg w-[80%] sm:w-[60%] md:w-[400px] lg:w-[400px] xl:w-[450px]">
                            <div className="flex justify-between items-center mb-1">
                                <h2 className="text-xl font-bold"></h2>
                                <button onClick={() => setShowProductDetailsModal(false)} className="text-gray-500 text-lg">X</button>
                            </div>
                            <div className="">
                                <div className="flex flex-col lg:flex-row gap-4 bg-white">
                                    <div className="overflow-hidden">
                                        <h2 className="text-lg lg:text-[20px] font-bold">
                                            {name}
                                        </h2>
                                        {
                                            product?.discount > 0 ? (
                                                <div className="flex items-center gap-2 my-2">
                                                    <span className="line-through text-gray-400 text-[16px]">৳ {selectedVariation.regular_price}</span>
                                                    <span className="text-[20px] font-bold " style={{color: PRIMARY_COLOR}}>৳ {Number(discountedPrice.toFixed(2))}</span>
                                                </div>
                                            ): (
                                                <div className="flex items-center gap-2 my-2">
                                                    {/*<span className="line-through text-gray-400 text-[20px]">৳ {selectedVariation.regular_price}</span>*/}
                                                    <span className="text-[22px] font-bold " style={{color: PRIMARY_COLOR}}>৳ {selectedVariation.regular_price}</span>
                                                </div>
                                            )
                                        }



                                        {!isColorDefault ?
                                            (
                                                <div className="mt-2">
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-semibold">Color:</p>
                                                        <div className="flex flex-wrap gap-2 mt-2">
                                                            {colorIds.map((colorId) => {
                                                                const variation = variations.find(variant => variant.color_id === colorId);

                                                                return (
                                                                    <button
                                                                        key={colorId}
                                                                        className={`px-4 py-1 border rounded flex items-center gap-2 ${selectedVariation.color_id === colorId ? ` text-white` : ""}`}
                                                                        style={{backgroundColor: selectedVariation.color_id === colorId && PRIMARY_COLOR}}
                                                                        onClick={() => handleColorChange(colorId)}
                                                                    >
                                                                        <div className={`w-4 h-4 rounded-full`} style={{backgroundColor: variation?.color.color_code}}>

                                                                        </div>
                                                                        <div className="text-[15px]">{variation?.color.name}</div>

                                                                    </button>
                                                                )
                                                            })}
                                                        </div>
                                                    </div>

                                                </div>
                                            )
                                            : (
                                                <></>
                                            )
                                        }


                                        {!isSizeDefault ?
                                            <div className="hidden">

                                                <div className="mt-[2px]">
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-semibold">Size:</p>
                                                        <div className="flex flex-wrap gap-2 mt-2">
                                                            {sizeIds.map((sizeId) => {
                                                                const variation = variations.find(variant => variant.size_id === sizeId);
                                                                return (
                                                                    <button
                                                                        key={sizeId}
                                                                        className={`px-4 py-1 border rounded ${selectedVariation.size_id === sizeId ? "text-white" : ""}`}
                                                                        style={{backgroundColor: selectedVariation.size_id === sizeId && PRIMARY_COLOR}}
                                                                        onClick={() => handleSizeChange(sizeId)}
                                                                    >
                                                                        <div className="text-[15px]">{variation?.size.name}</div>
                                                                    </button>
                                                                )
                                                            })}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            : <></>
                                        }

                                        {attributes.map((attribute, index) => {
                                            return <div key={attribute.id}>

                                                <div className="mt-[2px]">
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-semibold">{attribute.title}:</p>
                                                        <div className="flex flex-wrap gap-2 mt-2">
                                                            {attribute.values.map((value) => {
                                                                const selectedValue = selectedVariation.attribute_values.find(a_v => a_v.id === value.id)
                                                                return (
                                                                    <button
                                                                        key={value.id}
                                                                        className={`px-4 py-1 border rounded ${selectedValue ? "text-white" : ""}`}
                                                                        style={{backgroundColor: selectedValue && PRIMARY_COLOR}}
                                                                        onClick={() => handleAttributeValueChange(value)}
                                                                    >
                                                                        <div className="text-[15px]">{value.title}</div>

                                                                    </button>
                                                                )
                                                            })}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        })}
                                    </div>

                                </div>

                                {/* Submit button */}
                                <div className="flex justify-between gap-4 mt-3">
                                    {
                                        isOrderNowBtn ?
                                            (
                                                <button
                                                    type="button"
                                                    onClick={handleOrderNowBtn}
                                                    className={`py-1.5 px-1 md:py-2.5 flex justify-center text-[11px] md:text-sm font-medium rounded  text-black w-full`}
                                                    style={{
                                                        backgroundColor: appSettings?.product_card?.order_now_button?.bg_color ?? "white",
                                                        color: appSettings?.product_card?.order_now_button?.text_color ?? "black"
                                                    }}
                                                >

                                                    <div className="font-semibold">{appSettings?.product_card?.order_now_button?.button_text ?? "Order Now"}</div>

                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={handleAddToCart}
                                                    className={`py-1.5 px-1 md:py-2.5 flex justify-center text-[11px] md:text-sm font-medium rounded text-white w-full`}
                                                    style={{
                                                        backgroundColor: appSettings?.product_card?.add_to_cart_button?.bg_color ?? "white",
                                                        color: appSettings?.product_card?.add_to_cart_button?.text_color ?? "black"
                                                    }}

                                                >


                                                    <div className="font-semibold">{appSettings?.product_card?.add_to_cart_button?.button_text ?? "Add To Cart"}</div>

                                                </button>
                                            )
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                );

        </>,
        document.body
    )


};

export default ProductDetailsModal;