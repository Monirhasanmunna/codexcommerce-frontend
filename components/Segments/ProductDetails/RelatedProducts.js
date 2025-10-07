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
import RelatedProductsSkeleton from "@/components/Skeleton/ProductDetailsSkeleton/ReletedProductsSkeleton";
import Link from "next/link";
import Button from "@/components/Utilities/Button/Button";
import ProductCardSkeleton from "@/components/Skeleton/ProductCard/ProductCardSkeleton";


const RelatedProducts = ({className, style,relatedProducts, productId, appReviewData, appSettings}) => {
    // const productListData = useSelector((state) => state.product.productList);
    //
    // const [pagination, setPagination] = useState({page: 1, length: 20, relatedProductId: ""})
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
    return  (
        <section className={className} style={style}>
            <div className="py-[10px] md:py-[40px]">
                <h2 className="text-2xl font-bold mb-5">Related Products</h2>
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
                    {relatedProducts ?
                        (
                         <>
                             {relatedProducts.map((product) => (
                             <SwiperSlide key={product.id}>
                                 {/*<ProductCard product={product} />*/}
                                 <ProductCard2 product={product} appReviewData={appReviewData} appSettings={appSettings}/>
                             </SwiperSlide>
                             ))}
                         </>
                        )
                        :(
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5 lg:gap-15">
                                {[1,2,3,4,5,6].map((product, index) => (
                                    <ProductCardSkeleton key={index} appSettings={appSettings}/>
                                ))}
                            </div>
                        )

                    }
                </Swiper>

            </div>
        </section>
    )
};

export default RelatedProducts;
