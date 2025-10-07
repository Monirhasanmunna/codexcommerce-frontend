"use client"

import React, {useEffect, useState} from "react";
import ProductImageZoom from "@/components/Segments/ProductImageZoom/ProductImageZoom";
import TabContent from "@/components/Segments/ProductDetails/TabContent";
import {toast} from "react-toastify";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {notify} from "@/services/root/notification_service";
import cartService from "@/services/utils/cart/cartService";
import RelatedProducts from "@/components/Segments/ProductDetails/RelatedProducts";
import ProductZoom from "@/components/Segments/ProductImageZoom/ProductZoom";
import {FaPhone, FaPlayCircle, FaRegStar, FaStar, FaStarHalfAlt,} from "react-icons/fa";
import {BsCart3} from "react-icons/bs";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {useSelector} from "react-redux";
import quoteService from "@/services/utils/Quote/quoteService";
import {pushToDataLayer} from "@/helpers/gtm";
import Link from "next/link";
import YouTubeEmbed from "@/components/Utilities/YouTubeEmbed/YouTubeEmbed";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import Button from "@/components/Utilities/Button/Button";
import {extractYouTubeId} from "@/helpers/extractYouTubeId";
import MediaGallery from "@/components/Segments/ProductDetails/MediaGallery";
import Loader from "@/components/Utilities/Loader/Loader";
import ProductDetailsSkeleton from "@/components/Skeleton/ProductDetailsSkeleton/ProductDetailsSkeleton";

const ProductDetails = ({className, style, singleProduct, relatedProducts, appSettings}) => {

    const {apiBase, fileBase} = getRuntimeBaseUrls()

    const {id, name, name_bn, images, thumbnail, variations, reviews_count, reviews, reviews_sum_rating, description, delivery_return_policy, youtube_links} = singleProduct.data.product;
    const getQuoteFlag = useSelector((state) => state.quote.quoteMode);
    const colorIds = [...new Set(variations.map(variant => variant.color.id))]
    const sizeIds = [...new Set(variations.map(variant => variant.size.id))]
    const [isColorDefault, setIsColorDefault] = useState(false)
    const [isSizeDefault, setIsSizeDefault] = useState(false)
    const [trackingEventFired, setTrackingEventFired] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [selectedVariation, setSelectedVariation] = useState(variations[0]);
    const [attributes, setAttributes] = useState([])
    const [stock, setStock] = useState(0)
    const [isClient, setIsClient] = useState(false)
    const router = useRouter()



    const discountAmount = singleProduct.data.product.discount_type==='cash' ?  singleProduct.data.product.discount : selectedVariation.regular_price * singleProduct.data.product.discount / 100;
    const discountedPrice = Number(selectedVariation.regular_price) - discountAmount;


    const reviewsSum = singleProduct?.data?.product?.reviews_sum_rating ?? 0;
    const reviewsCount = singleProduct?.data?.product?.reviews_count ?? 0;

    const avgRating = reviewsCount > 0 ? reviewsSum / reviewsCount : 0;

    const fullStars = Math.floor(avgRating);
    const hasHalf = avgRating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);



    useEffect(() => {
        if( singleProduct?.data?.product){
            singleProduct.data.product.variations.forEach((variant) => {
                const stockCount = variant.stocks.reduce((acc, stock) => acc + stock.quantity, 0)
                setStock(stockCount)
            })
        }
        setIsClient(true)
    }, [])

    useEffect(() => {
        if(variations?.length) {
            const notDefaultColor  = variations.find(v => v.color.name !== "Default")
            setIsColorDefault(!Boolean(notDefaultColor))
            const notDefaultSize  = variations.find(v => v.size.name !== "Default")
            setIsSizeDefault(!Boolean(notDefaultSize))
        }
    }, [])

    useEffect(() => {
        if(singleProduct.data.product.attributes){

            const result =  singleProduct.data.product.attributes.map(attribute => {
                const values = singleProduct.data.product.variations.map((variation) => {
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


    useEffect(() => {
        if (singleProduct?.data?.product && selectedVariation && !trackingEventFired) {

            setTrackingEventFired(true);

            pushToDataLayer( window, {
                event: "view_item",
                ecommerce: {
                    value: discountedPrice,
                    currency: "BDT",
                    items: [{
                        item_id: singleProduct.data.product.id,
                        item_name: singleProduct.data.product.name,
                        item_category: singleProduct.data.product.category.title,
                        item_size: selectedVariation.size.name,
                        item_color: selectedVariation.color.name,
                        currency: 'BDT',
                        quantity: 1,
                        price: discountedPrice,
                    }],
                    impression: relatedProducts?.data?.products?.map(product => (
                        {
                            item_id: product.id,
                            item_name: product.name,
                            item_category: product.category.title,
                            item_size: product.variations[0].size.name,
                            item_color: product.variations[0].color.name,
                            currency: 'BDT',
                            // quantity: singleProduct.data.quantity,
                            price: product.variations[0].regular_price - (product.discount_type==='cash' ? product.discount : product.variations[0].regular_price * product.discount / 100),
                        }
                    ))
                }
            })

            const product = {
                id: singleProduct.data.product.id,
                name: singleProduct.data.product.name,
                brand: singleProduct.data.product.brand ? singleProduct.data.product.brand.name : 'N/A',
                category: singleProduct.data.product.category ? singleProduct.data.product.category.title : 'N/A',
                price: discountedPrice,
                currency: "BDT"
            };

            const eventId = `viewcontent_${product.id}_${Date.now()}`;

            // --- Facebook Pixel (browser-side) ---
            if (window.fbq) {
                window.fbq('track', 'ViewContent', {
                    content_ids: [product.id],
                    content_name: product.name,
                    content_category: product.category,
                    content_brand: product.brand,
                    currency: product.currency,
                    value: product.price
                }, {
                    eventID: eventId
                });
            }

            // --- Facebook Conversion API (server-side) ---
            fetch('/api/facebook/view-content-capi', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    event_id: eventId,
                    product_id: product.id,
                    pixelId: appSettings?.facebook_pixel?.pixel_id,
                    accessToken: appSettings?.facebook_pixel?.access_token,
                    apiBase: apiBase
                }),
            })
            .then(response => response.json())
            .then(data => console.log('CAPI ViewContent success response:', data))
            .catch(error => console.error('CAPI ViewContent fetch error:', error));
        }
    }, [singleProduct, selectedVariation]);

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

        const product = {
            id: singleProduct.data.product.id,
            name: singleProduct.data.product.name,
            price: discountedPrice,
            currency: "BDT"
        };
        const eventId = `addtocart_${product.id}_${Date.now()}`;

        // --- Facebook Pixel (browser-side) ---
        if (window.fbq) {
            window.fbq('track', 'AddToCart', {
                content_ids: [product.id],
                content_name: product.name,
                currency: product.currency,
                value: product.price * quantity,
                contents: [{
                    id: product.id,
                    quantity: quantity,
                    item_price: product.price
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
                quantity: quantity,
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
            quantity: quantity,
        };

        // Call cartService
        const res = await cartService.addToCart(payload);

        if(res.success){
            if(singleProduct.data.product && selectedVariation){
                console.log("Add To Cart event hit")
                pushToDataLayer( window, {
                    event: "add_to_cart",
                    ecommerce: {
                        value: discountedPrice * quantity,
                        currency: "BDT",
                        items: [{
                            item_id: singleProduct.data.product.id,
                            item_name: singleProduct.data.product.name,
                            item_category: singleProduct.data.product.category.title,
                            item_size: selectedVariation.size.name,
                            item_color: selectedVariation.color.name,
                            currency: 'BDT',
                            quantity: quantity,
                            price: discountedPrice,
                        }]
                    }
                })
            }
            router.push(`/checkout`)
        }
        // await cartService.getItems(false)
    };


    const handleAddToQuote = async (e) => {
        e.preventDefault();

        if (!selectedVariation) {
            notify({ message: "Selected variation is out of stock" });
            return;
        }

        // if (!profileDetailsData) {
        //     router.push('/login');
        //     return;
        // }

        // Construct payload
        const payload = {
            product_variation_id: selectedVariation.id,
            quantity: quantity,
        };

        // Call cartService
        await quoteService.addToQuote(payload, router)
        await quoteService.getQuotes(false)
    }



    const handleOrderNowBtn = async () => {

        if (!selectedVariation) {
            notify({ message: "Selected variation is out of stock" });
            return;
        }

        const product = {
            id: singleProduct.data.product.id,
            name: singleProduct.data.product.name,
            price: discountedPrice,
            currency: "BDT"
        };
        const eventId = `addtocart_${product.id}_${Date.now()}`;

        // --- Facebook Pixel (browser-side) ---
        if (window.fbq) {
            window.fbq('track', 'AddToCart', {
                content_ids: [product.id],
                content_name: product.name,
                currency: product.currency,
                value: product.price * quantity,
                contents: [{
                    id: product.id,
                    quantity: quantity,
                    item_price: product.price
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
                quantity: quantity,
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
            quantity: quantity,
        };

        // Call cartService
        const res = await cartService.addToCart(payload);

        if(res.success){
            if(singleProduct.data.product && selectedVariation){
                console.log("Add To Cart event hit from order now button")
                pushToDataLayer( window, {
                    event: "add_to_cart",
                    ecommerce: {
                        value: discountedPrice * quantity,
                        currency: "BDT",
                        items: [{
                            item_id: singleProduct.data.product.id,
                            item_name: singleProduct.data.product.name,
                            item_category: singleProduct.data.product.category.title,
                            item_size: selectedVariation.size.name,
                            item_color: selectedVariation.color.name,
                            currency: 'BDT',
                            quantity: quantity,
                            price: discountedPrice,
                        }]
                    }
                })
            }
            router.push(`/checkout`)
        }
        await cartService.getItems(false, true)

        const variationId = selectedVariation.id;


        //redirect to check out page
        // router.push(`/checkout?buy-now=${variationId}`);
        await router.push(`/checkout`);

    }

    // Quantity increase/decrease
    const increaseQuantity = () => setQuantity(quantity + 1);
    const decreaseQuantity = () => quantity > 1 && setQuantity(quantity - 1);

    const handleWhatsappClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const phoneNumber = `${appSettings?.social_links?.whatsapp}`;
        const cleanedNumber = phoneNumber.replace(/\D/g, ''); // remove non-digit characters
        const url = `https://wa.me/${cleanedNumber}?text=${encodeURIComponent(`Hi, I am interested in your product ${name}`)}`;
        window.open(url, '_blank');
    };


    return isClient ? (
            <div className={className} style={style}>

                <div className="bg-white mb-5">
                    <div className="container  md:px-4 py-5">
                        <div className="flex flex-col lg:flex-row gap-4 bg-white p-1.5 xl:p-5">
                            {/*Product Gallery*/}
                            <MediaGallery
                                className="lg:w-[50%] xl:w-[500px]"
                                images={images}
                                productYoutubeLinks={youtube_links}
                                variations={variations}
                                fileBase={fileBase}
                            />

                            {/* Product Info */}
                            <div className="flex-1 p-1.5 xl:p-5 rounded overflow-hidden">
                                <div className="flex gap-2">
                                    <h2 className="text-xl lg:text-[24px] font-extrabold">
                                        {name} {name_bn ? <span className="text-gray-400 text-[16px]">({name_bn})</span> : null}
                                    </h2>

                                </div>
                                {
                                    singleProduct?.data?.product?.discount > 0 ? (
                                        <div className="flex items-center gap-2 my-2">
                                            <span className="line-through text-gray-400 text-[16px]">৳ {selectedVariation.regular_price?.toLocaleString("en-IN", {
                                                minimumFractionDigits: 0,
                                                maximumFractionDigits: 2,
                                            })}</span>
                                            <span className="text-[20px] font-bold " style={{color: PRIMARY_COLOR}}>৳ {Number(discountedPrice)?.toLocaleString("en-IN", {
                                                minimumFractionDigits: 0,
                                                maximumFractionDigits: 2,
                                            })}</span>
                                        </div>
                                    ): (
                                        <div className="flex items-center gap-2 my-2">
                                            {/*<span className="line-through text-gray-400 text-[20px]">৳ {selectedVariation.regular_price}</span>*/}
                                            <span className="text-[22px] font-bold " style={{color: PRIMARY_COLOR}}>৳ {selectedVariation.regular_price?.toLocaleString("en-IN", {
                                                minimumFractionDigits: 0,
                                                maximumFractionDigits: 2,
                                            })}</span>
                                        </div>
                                    )
                                }

                                <div>
                                    {appSettings?.stock?.status === "active" ?
                                        (
                                            <>
                                                {
                                                    stock > 0 ? (
                                                        <div className="my-2">
                                                            <p
                                                                className=""
                                                                style={{
                                                                    color: appSettings.product_details.stock?.text_color ?? "#000000",
                                                                    fontSize: (appSettings.product_details.stock?.font_size ?? 16) + "px",
                                                                    fontWeight: appSettings.product_details.stock?.font_weight ?? "normal",
                                                                }}
                                                            >
                                                                In Stock<span className="hidden">: {stock}</span>
                                                            </p>
                                                        </div>
                                                    ): (
                                                        <div className="my-2">
                                                            <p
                                                                className=""
                                                                style={{
                                                                    color: appSettings.product_details.stock?.text_color ?? "#000000",
                                                                    fontSize: (appSettings.product_details.stock?.font_size ?? 16) + "px",
                                                                    fontWeight: appSettings.product_details.stock?.font_weight ?? "normal",
                                                                }}
                                                            >
                                                                Out of Stock
                                                            </p>
                                                        </div>
                                                    )
                                                }
                                            </>
                                        )
                                        :
                                        (
                                            <></>
                                        )
                                    }
                                </div>
                                {
                                    appSettings?.review?.status === "active" ? (
                                        <div className="flex items-center gap-1 my-2">
                                            <div className="flex items-center">
                                                {[...Array(fullStars)].map((_, i) => (
                                                    <FaStar key={`full-${i}`} className="text-yellow-400 text-md" />
                                                ))}

                                                {hasHalf && <FaStarHalfAlt className="text-yellow-400 text-md" />}

                                                {[...Array(emptyStars)].map((_, i) => (
                                                    <FaRegStar key={`empty-${i}`} className="text-gray-300 text-md" />
                                                ))}

                                                <span className="ml-2 text-sm text-gray-600">{avgRating} / 5</span>
                                            </div>
                                            {/*<div className="flex items-center gap-1 my-3">*/}
                                            {/*    <span className="line-through text-gray-400 text-[18px]"><FaRegStar /></span>*/}
                                            {/*    <span className="text-[16px] font-bold text-gray-400"><FaRegStar /></span>*/}
                                            {/*    <span className="text-[16px] font-bold text-gray-400"><FaRegStar /></span>*/}
                                            {/*    <span className="text-[16px] font-bold text-gray-400"><FaRegStar /></span>*/}
                                            {/*    <span className="text-[16px] font-bold text-gray-400"><FaRegStar /></span>*/}
                                            {/*    <span className="text-[16px] font-bold ">0.00/5</span>*/}
                                            {/*</div>*/}
                                            <div>
                                                <p className="underline">See Review</p>
                                            </div>
                                        </div>
                                    ): (
                                        <></>
                                    )
                                }

                                <div>
                                    {
                                        appSettings?.product_details?.sku?.status === "active" ? (
                                            <div className="mt-2">
                                                <p className="product-sku text-[13px]">SKU: {selectedVariation?.sku}</p>
                                            </div>
                                        ): (
                                            <></>
                                        )
                                    }
                                </div>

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


                                <div className="flex items-center text-[16px] border border-black w-fit mt-4">
                                    <button
                                        onClick={decreaseQuantity}
                                        className="px-4 py-1.5 border-r border-black text-xl"
                                    >
                                        -
                                    </button>
                                    <span className="px-4 py-1.5 font-bold text-xl">{quantity}</span>
                                    <button
                                        onClick={increaseQuantity}
                                        className="px-4 py-1.5 border-l border-black text-xl"
                                    >
                                        +
                                    </button>
                                </div>


                                {/* Buttons */}
                                <div className="mt-6 flex flex-col md:flex-row gap-2 lg:gap-4">
                                    {
                                        appSettings.product_details.order_now_button.status === "active" ? (
                                            <Button
                                                onClick={handleOrderNowBtn}
                                                className="md:w-1/2 text-[16px] rounded animate-bounce"
                                                buttonSettings={appSettings.product_details.order_now_button}
                                                defaultContent="Order Now"
                                                buttonIcon={{icon: "BsCart3", className: "w-4 h-4"}}
                                            />
                                        ):(
                                            <></>
                                        )
                                    }
                                    {
                                        appSettings?.product_details?.add_to_cart_button?.status === "active" ? (
                                            <Button
                                                onClick={handleAddToCart}
                                                className="md:w-1/2 text-[16px] rounded"
                                                buttonSettings={appSettings.product_details.add_to_cart_button}
                                                defaultContent="Add To Cart"
                                                buttonIcon={{icon: "BsCart3", className: "w-4 h-4"}}
                                            />
                                        ):(
                                            <></>
                                        )
                                    }
                                </div>

                                {
                                    getQuoteFlag ?
                                        (appSettings?.product_details?.add_to_quotation_button?.status === "active" ?
                                            (<Button
                                                    onClick={handleAddToQuote}
                                                    className={`px-2 lg:px-4 mt-2 flex justify-center text-[16px] font-medium rounded w-full`}
                                                    buttonSettings={appSettings.product_details.add_to_quotation_button}
                                                    defaultContent="Add To Quote"
                                                    buttonIcon={{icon: "FaFileInvoice", className: "w-4 h-4"}}
                                                />
                                            ):(<></>))
                                        : <></>
                                }

                                {/*WhatsApp Button*/}
                                {
                                    appSettings?.product_details?.phone_call_button?.status === "active" ? (
                                        <Button
                                            className="mt-2 w-full text-[16px] rounded flex items-center justify-center gap-2"
                                            buttonSettings={appSettings.product_details.phone_call_button}
                                        >
                                            {
                                                appSettings?.contact_info?.phone && <Link
                                                    href={`tel:${appSettings?.contact_info?.phone}`}
                                                target="_blank"
                                                >
                                                    📞 {appSettings?.contact_info?.phone}
                                                </Link>
                                            }
                                        </Button>
                                    ):(
                                        <></>
                                    )
                                }
                                {
                                    appSettings?.product_details?.whatsapp_button?.status === "active" ? (
                                        <Button
                                            onClick={(e) => handleWhatsappClick(e)}
                                            className="mt-2 w-full text-[16px] rounded"
                                            buttonSettings={appSettings.product_details.whatsapp_button}
                                            defaultContent="Message on WhatsApp"
                                            buttonIcon={{icon: "FaWhatsapp", className: "w-4 h-4"}}
                                        />

                                    ):(
                                        <></>
                                    )
                                }
                            </div>

                            <TabContent className="hidden xl:block flex-1 min-w-0" reviewCount={reviews_count} reviews={reviews} description={description} delivery_return_policy={delivery_return_policy} appSettings={appSettings}/>

                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="bg-white xl:hidden">
                    <div className="container mx-auto md:px-4 py-5">
                        <TabContent className="" reviewCount={reviews_count} reviews={reviews} description={description} delivery_return_policy={delivery_return_policy} appSettings={appSettings}/>
                    </div>
                </div>
                {/*Related Products*/}
                <div className="bg-white">
                    <div className="mt-5">
                        <RelatedProducts
                            className="container"
                            productId={id}
                            appSettings={appSettings}
                            relatedProducts={relatedProducts?.data?.products}
                        />
                    </div>
                </div>
            </div>
        )
        : <>
        <ProductDetailsSkeleton
            className={className}
            style={style}
            singleProduct={singleProduct}
            appSettings={appSettings}
        />
        </>
};

export default ProductDetails;
