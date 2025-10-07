"use client";

import React, {useEffect, useState} from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {Autoplay, Navigation} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import {FaHeart, FaRegStar, FaShoppingCart, FaStar, FaStarHalfAlt} from "react-icons/fa";
import { GoGitCompare } from "react-icons/go";
import ProductCard from "@/components/Segments/ProductCard/ProductCard";
import {useSelector} from "react-redux";
import productService from "@/services/utils/product/productService";
import searchService from "@/services/utils/search/searchService";
import ProductCard2 from "@/components/Segments/ProductCard/ProductCard2";
import Link from "next/link";
import Button from "@/components/Utilities/Button/Button";
import ProductDetailsModal from "@/components/Segments/Modal/ProductDetailsModal";


const RelatedProductsSkeleton = ({className, style, productId, appReviewData, appSettings}) => {
    // const productListData = useSelector((state) => state.product.productList);
    //
    // const [pagination, setPagination] = useState({page: 1, length: 20, relatedProductId: ""})
    //
    //
    // useEffect(() => {
    //     setPagination((prev) => ({
    //         ...prev,
    //         relatedProductId: productId,
    //     }));
    // }, [productId]);
    //
    // useEffect(() => {
    //     const delay = setTimeout(() => {
    //         if (pagination?.page && pagination?.length) {
    //             productService.getList(pagination)
    //         }
    //     }, 100);
    //
    //     return () => clearTimeout(delay);
    // }, [pagination]);
    return (
        <section className={className} style={style}>
            <div className="py-[10px] md:py-[40px]">
                <h2 className="text-2xl font-bold mb-5 h-10 bg-gray-200 animate-pulse"></h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5 lg:gap-15">
                    {[1,2,3,4,5,6].map((product, index) => (
                        <div key={index}>
                            <Link href={`/`} className="">
                                <div
                                    className={`overflow-hidden rounded p-1 ${appSettings.product_card.border.status === "active" ? "border shadow" : ""}`}
                                    style={{
                                        backgroundColor: appSettings.product_card?.bg_color ?? "white",
                                        borderWidth: (appSettings.product_card.border?.thickness ?? 1) + "px",
                                        borderColor: (appSettings.product_card.border?.color ?? 1) + "px",
                                        borderRadius: (appSettings.product_card.border?.radius ?? 3) + "px"
                                    }}
                                >
                                    <div className="relative">
                                        <div className="relative w-full aspect-[1/1] flex justify-center items-center group overflow-hidden bg-gray-200 animate-pulse">
                                        </div>
                                    </div>

                                    <div className="pt-2">
                                        <h2
                                            className="font-semibold text-[14px] md:text-[15px] lg:text-[16px] h-8 overflow-hidden bg-gray-200 animate-pulse"
                                        ></h2>


                                        <div className="">

                                            <div className="w-[80%] flex items-center gap-2 mt-2 h-6 bg-gray-200 animate-pulse">
                                                <span className="text-[14px] md:text-[16px] lg:text-[18px] font-bold"></span>
                                            </div>

                                            <div>
                                                {appSettings?.product_card?.stock?.status === "active" ?
                                                    (
                                                        <div className="mt-2 bg-gray-200 h-5 w-[50%] animate-pulse">
                                                        </div>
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
                                                    <div className="w-[70%] flex items-center gap-6 my-2 h-5 bg-gray-200 animate-pulse">

                                                    </div>
                                                ) : (
                                                    <></>
                                                )
                                            }
                                            <div className={`md:mt-0 flex justify-center gap-1.5 lg:gap-2`}>
                                                {
                                                    appSettings?.product_card?.add_to_cart_button?.status === "active" ? (
                                                        <button
                                                            className={`px-1 flex justify-center text-sm font-semibold rounded h-8 w-full bg-gray-200 animate-pulse`}
                                                        ></button>

                                                    ):(
                                                        <></>
                                                    )
                                                }
                                                {
                                                    appSettings?.product_card?.order_now_button?.status === "active" ? (
                                                        <button
                                                            className={`px-1 flex justify-center text-sm font-semibold rounded h-8 w-full bg-gray-200 animate-pulse`}
                                                        ></button>

                                                    ):(
                                                        <></>
                                                    )
                                                }

                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
};

export default RelatedProductsSkeleton;
