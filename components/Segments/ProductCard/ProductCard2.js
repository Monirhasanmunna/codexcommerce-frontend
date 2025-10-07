"use client"

import React, {useEffect, useState} from 'react';
import Image from "next/image";
import {FaHeart, FaRegStar, FaShoppingCart, FaStar, FaStarHalfAlt} from "react-icons/fa";
import {GoGitCompare} from "react-icons/go";
import Link from "next/link";
import {calculatePercentage} from "@/helpers/calculatePercentage";
import { BsCart3 } from "react-icons/bs";
import {PRIMARY_COLOR, TERTIARY_COLOR} from "@/helpers/consts";
import quoteService from "@/services/utils/Quote/quoteService";
import {useRouter} from "next/navigation";
import QuoteModal from "@/components/Segments/Modal/QuoteModal";
import {useSelector} from "react-redux";
import {notify} from "@/services/root/notification_service";
import cartService from "@/services/utils/cart/cartService";
import ProductDetailsModal from "@/components/Segments/Modal/ProductDetailsModal";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import Button from "@/components/Utilities/Button/Button";


const getProductImage = (item, fileBase) => {
    const base = fileBase.replace(/\/$/, "");

    try {
        const productImages = Array.isArray(item?.images)
            ? item?.images
            : JSON.parse(item?.images ?? "[]");

        if (productImages?.[0]?.path) {
            return `${base}/${productImages[0].path}`;
        }
    } catch (e) {
        console.warn("Invalid product images JSON:", e);
    }

    if (item?.variations?.[0]?.image) {
        return `${base}/${item?.variations?.[0]?.image}`;
    }

    if (item?.thumbnail) {
        return `${base}/${item.thumbnail}`;
    }
    return null;
};


const {apiBase, fileBase} = getRuntimeBaseUrls()

const ProductCard = ({product, appSettings, imageLoaded, setImageLoaded}) => {
    const discountAmount = product?.discount_type === 'cash' ? product?.discount : product?.variations[0]?.regular_price * product?.discount / 100;
    const discountPrice = Number(product?.variations[0]?.regular_price) - discountAmount;

    const imageUrl = getProductImage(product, fileBase);
    // const productImages = JSON.parse(product?.images ?? JSON.stringify([{"path":""}]))
    // const productImage = product?.thumbnail ? `${fileBase.replace(/\/$/, "")}/${product?.thumbnail}` : `${fileBase.replace(/\/$/, "")}/${productImages?.[0]?.path}`
    const reviewsSum = product?.reviews_sum_rating ?? 0;
    const reviewsCount = product?.reviews_count ?? 0;

    const avgRating = reviewsCount > 0 ? reviewsSum / reviewsCount : 0;

    const fullStars = Math.floor(avgRating);
    const hasHalf = avgRating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

    const getQuoteFlag = useSelector((state) => state.quote.quoteMode);

    const [showProductDetailsModal, setShowProductDetailsModal] = useState(false)
    const [isOrderNowBtn, setIsOrderNowBtn] = useState(false)
    const [windowWidth, setWindowWidth] = useState(999)
    const [stock, setStock] = useState(0)

    const router = useRouter();


    useEffect(() => {
        if (window) {
            setWindowWidth(window.innerWidth)
        }
        if(product){
            product.variations.forEach((variant) => {
                const stockCount = variant?.stocks?.reduce((acc, stock) => acc + stock.quantity, 0)
                setStock(stockCount)
            })
        }
    }, []);


    const handleAddToCart = async (e, variationLength) => {
        e.preventDefault();
        e.stopPropagation();

        if(variationLength === 1){
            const payload = {
                product_variation_id: product?.variations[0]?.id,
                quantity: 1,
            };
            // Call cartService
            await cartService.addToCart(payload);
            // await cartService.getItems(false)
        }
        else {
            setIsOrderNowBtn(false)
            setShowProductDetailsModal(true)
        }

    };

    const handleOrderNowBtn = async (e, variationLength) => {
        e.preventDefault();
        e.stopPropagation();

       if(variationLength === 1){
           const payload = {
               product_variation_id: product?.variations[0]?.id,
               quantity: 1,
           };
           // Call cartService
           const res = await cartService.addToCart(payload, router);
           if(res.success){
               await cartService.getItems(false, true)
               router.push('/checkout')
           }
       }else {
           setIsOrderNowBtn(true)
           setShowProductDetailsModal(true)
       }
    }


    const handleAddToQuote = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        const payload = {
            product_variation_id: product?.variations[0]?.id,
            quantity: 1
        }
        await quoteService.addToQuote(payload, router)
    }



    return  (
        <>
            <Link href={`/product/${product.slug}`} className="">
                <article
                    className={`overflow-hidden rounded p-1 ${appSettings.product_card.border.status === "active" ? "border shadow" : ""}`}
                    style={{
                        backgroundColor: appSettings.product_card?.bg_color ?? "white",
                        borderWidth: (appSettings.product_card.border?.thickness ?? 1) + "px",
                        borderColor: (appSettings.product_card.border?.color ?? 1) + "px",
                        borderRadius: (appSettings.product_card.border?.radius ?? 3) + "px"
                    }}
                >
                    <div className="relative">
                        <div className="relative w-full aspect-[1/1] flex justify-center items-center group overflow-hidden">
                            <Image
                                src={imageUrl}
                                width={400}
                                height={400}
                                alt="product image"
                                className="w-full h-full object-cover transition-transform duration-500 ease-in-out"
                                onLoad={()=> {
                                    if(typeof setImageLoaded === "function" && !imageLoaded){
                                        setImageLoaded(true)
                                    }
                                }}
                                style={{
                                    borderRadius: (appSettings.product_card.image?.border_radius ?? 3) + "px"
                                }}
                            />
                        </div>
                        {appSettings.product_card.save_price?.status === "active" ?
                            (<div
                                className="absolute top-[30%]  py-1.5 px-2 text-[10px]"
                                style={{
                                    [appSettings.product_card.save_price.alignment === 'left' ? 'left' : 'right']: '0px',
                                    backgroundColor: appSettings.product_card.save_price?.bg_color ?? "green",
                                    color: appSettings.product_card.save_price?.text_color ?? "white",
                                }}
                            >
                                <span>SAVE {parseInt(discountAmount)} ৳ </span>
                            </div>)
                            : <></>
                        }

                    </div>

                    <div className="pt-2">
                        {
                            windowWidth < 770 ?
                                (<h2
                                    className="font-semibold text-[14px] md:text-[15px] lg:text-[16px] h-[43px] sm:h-[50px] overflow-hidden"
                                    style={{
                                        color: appSettings.product_card.title?.color ?? "black",
                                    }}
                                >
                                    {product.name.slice(0, 22)}...
                                </h2>)
                                : (<h2
                                    className="font-semibold text-[14px] md:text-[16px] h-[43px] sm:h-[50px] overflow-hidden"
                                    style={{
                                        color: appSettings.product_card.title?.color ?? "black",
                                    }}
                                >
                                    {product.name.slice(0, 40)}...
                                </h2>)
                        }

                        <div className="">
                            {
                                product?.discount > 0 ? (

                                    <div
                                        className="mt-2"
                                        style={{
                                            textAlign: appSettings.product_card?.price_alignment ?? "left"
                                        }}
                                    >
                                        <span
                                            className="text-[14px] md:text-[16px] lg:text-[18px] font-bold mr-2"
                                            style={{
                                                color: appSettings?.product_card?.price?.text_color ?? "black"
                                            }}
                                        >
                                            ৳  {Number(discountPrice)?.toLocaleString("en-IN", {
                                            minimumFractionDigits: 0,
                                            maximumFractionDigits: 2,
                                        })}
                                        </span>
                                        <span
                                            className="line-through text-[14px] lg:text-[16px]"
                                            style={{
                                                color: appSettings?.product_card?.regular_price?.text_color ?? "black"
                                            }}
                                        >
                                            {product?.variations[0]?.regular_price?.toLocaleString("en-IN", {
                                                minimumFractionDigits: 0,
                                                maximumFractionDigits: 2,
                                            })}
                                        </span>

                                    </div>
                                ): (
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-[14px] md:text-[16px] lg:text-[18px] font-bold">৳  {product?.variations[0]?.regular_price}</span>
                                        {/*<span className="text-gray-500 line-through text-[14px] lg:text-[16px]">{product?.variations[0]?.regular_price}</span>*/}
                                    </div>
                                )
                            }
                            <div>
                                {appSettings?.stock?.status === "active" ?
                                    (
                                        <>
                                            {
                                                stock > 0 ? (
                                                    <div className="h-3 mt-2">
                                                        <p
                                                            className=""
                                                            style={{
                                                                color: appSettings.product_card.stock?.text_color ?? "#000000",
                                                                fontSize: (appSettings.product_card.stock?.font_size ?? 16) + "px",
                                                                fontWeight: appSettings.product_card.stock?.font_weight ?? "normal",
                                                            }}
                                                        >
                                                            In Stock<span className="hidden">: {stock}</span>
                                                        </p>
                                                    </div>
                                                ): (
                                                    <div className="h-3 mt-2">
                                                        <p
                                                            className=""
                                                            style={{
                                                                color: appSettings.product_card.stock?.text_color ?? "#000000",
                                                                fontSize: (appSettings.product_card.stock?.font_size ?? 16) + "px",
                                                                fontWeight: appSettings.product_card.stock?.font_weight ?? "normal",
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
                            <div className="h-2"></div>
                            {
                                appSettings?.review?.status === "active" ? (
                                    <div className="flex items-center gap-6 my-2">
                                        {/*<div className="flex items-center gap-1 my-3">*/}
                                        {/*    <span className="text-[13px] md:text-[14px] lg:text-[17px] font-bold text-[#037768]"><FaRegStar /></span>*/}
                                        {/*    <span className="text-[13px] md:text-[14px] lg:text-[17px] font-bold text-[#037768]"><FaRegStar /></span>*/}
                                        {/*    <span className="text-[13px] md:text-[14px] lg:text-[17px] font-bold text-[#037768]"><FaRegStar /></span>*/}
                                        {/*    <span className="text-[13px] md:text-[14px] lg:text-[17px] font-bold text-[#037768]"><FaRegStar /></span>*/}
                                        {/*    <span className="text-[13px] md:text-[14px] lg:text-[17px] font-bold text-[#037768]"><FaRegStar /></span>*/}
                                        {/*    <span className="text-[13px] md:text-[14px] lg:text-[17px] font-bold ">(0) Reviews</span>*/}
                                        {/*</div>*/}
                                        <div className="flex items-center gap-1">
                                            <div className="flex items-center">
                                                {[...Array(fullStars)].map((_, i) => (
                                                    <FaStar key={`full-${i}`} className="text-yellow-400 text-md" />
                                                ))}

                                                {hasHalf && <FaStarHalfAlt className="text-yellow-400 text-md" />}

                                                {[...Array(emptyStars)].map((_, i) => (
                                                    <FaRegStar key={`empty-${i}`} className="text-gray-300 text-md" />
                                                ))}
                                                <span className="text-sm font-bold ">({avgRating}) Reviews</span>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <></>
                                )
                            }
                            <div className={`mt-2 flex justify-center gap-1.5 lg:gap-2`}>
                                {
                                    appSettings?.product_card?.add_to_cart_button?.status === "active" ? (
                                        <Button
                                            onClick={(e) => handleAddToCart(e, product.variations.length)}
                                            className={`px-1 flex justify-center text-sm font-semibold rounded`}
                                            buttonSettings={appSettings.product_card.add_to_cart_button}
                                            defaultContent="Add To Cart"
                                        />

                                    ):(
                                        <></>
                                    )
                                }
                                {
                                    appSettings?.product_card?.order_now_button?.status === "active" ? (
                                        <Button
                                            onClick={(e) => handleOrderNowBtn(e, product.variations.length)}
                                            className={`px-1 flex justify-center text-sm font-semibold rounded`}
                                            buttonSettings={appSettings.product_card.order_now_button}
                                            defaultContent="Order Now"
                                        />

                                    ):(
                                        <></>
                                    )
                                }


                            </div>
                            {
                                getQuoteFlag ?
                                    (<>
                                        {appSettings?.product_card?.add_to_quotation_button.status === "active" ?
                                            (
                                                <Button
                                                    onClick={handleAddToQuote}
                                                    className={`px-1 mt-2 flex justify-center text-sm font-semibold rounded`}
                                                    buttonSettings={appSettings.product_card.add_to_quotation_button}
                                                    defaultContent="Add To Quotation"
                                                />
                                            ) : (<></>)
                                        }
                                    </>)
                                    : <></>
                            }
                        </div>
                    </div>

                </article>
            </Link>
            {
                showProductDetailsModal && <ProductDetailsModal showProductDetailsModal={showProductDetailsModal} setShowProductDetailsModal={setShowProductDetailsModal} product={product} appSettings={appSettings} isOrderNowBtn={isOrderNowBtn}/>
            }
        </>
    );
};

export default ProductCard;