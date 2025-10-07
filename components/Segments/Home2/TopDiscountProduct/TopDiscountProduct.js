"use client";

import React, {useEffect, useState} from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {Autoplay, Navigation} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import {FaHeart, FaShoppingCart} from "react-icons/fa";
import { GoGitCompare } from "react-icons/go";
import ProductCard from "@/components/Segments/ProductCard/ProductCard";
import {useSelector} from "react-redux";
import productService from "@/services/utils/product/productService";
import searchService from "@/services/utils/search/searchService";
import ProductCard2 from "@/components/Segments/ProductCard/ProductCard2";
import Loader from "@/components/Utilities/Loader/Loader";
import ServerTopDiscountProduct from "@/components/NoClient/Home2/TopDiscountProduct/ServerTopDiscountProduct";


const TopDiscountProduct = ({className, style, appSettings, products, fileBase}) => {
    const [isClient, setIsClient] = useState(false)
    const [imageLoaded, setImageLoaded] = useState(false)

    useEffect(() => {
        setIsClient(true)
    }, []);


    return (
        <>
            {isClient && products?.length ?(
                <section className={className} style={style}>
                    <div className="py-[10px] md:py-[40px]">
                        <h2 className="text-2xl font-bold mb-5">Top Discount Products</h2>
                        <Swiper
                            modules={[Navigation, Autoplay]}
                            autoplay={{ delay: 5000, disableOnInteraction: false }}
                            spaceBetween={15}
                            slidesPerView={6}
                            breakpoints={{
                                0: { slidesPerView: 2, spaceBetween: 5 },
                                640: { slidesPerView: 3, spaceBetween: 5 },
                                768: { slidesPerView: 3, spaceBetween: 5 },
                                1024: { slidesPerView: 4, spaceBetween: 15 },
                                1280: { slidesPerView: 5, spaceBetween: 15 },
                                1400: { slidesPerView: 6, spaceBetween: 15 },
                            }}

                            className="w-full"
                        >
                            {products && products?.map((product) => (
                                <SwiperSlide key={product.id}>
                                    {/*<ProductCard product={product} />*/}
                                    <ProductCard2
                                        product={product}
                                        appSettings={appSettings}
                                        imageLoaded={imageLoaded}
                                        setImageLoaded={setImageLoaded}
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </section>
            )
                :<></>
            }
            {!(isClient && imageLoaded) ?
                <ServerTopDiscountProduct
                    className={className}
                    style={style}
                    appSettings={appSettings}
                    products={products}
                    fileBase={fileBase}
                />
                :<></>
            }
        </>
    )



};

export default TopDiscountProduct;
