"use client"

import React, {useEffect, useState, useRef} from 'react';
import {useSelector} from "react-redux";

import productService from "@/services/utils/product/productService";
import Loader from "@/components/Utilities/Loader/Loader";
import {SECONDARY_COLOR} from "@/helpers/consts";
import ProductCard2 from "@/components/Segments/ProductCard/ProductCard2";
import {useRouter} from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import ServerChildCategorySliderProduct from "@/components/NoClient/Categories/ServerChildCategorySliderProduct";

const SliderProduct = ({categories, appSettings, fileBaseServer}) => {
    const [isClient, setIsClient] = useState(false)
    const [loading, setLoading] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false)

    const router = useRouter();

    useEffect(() => {
        setIsClient(true)
    }, [])

    return (
        <>
            {isClient ? (
                <>
                    {
                        categories?.map(category => (
                            <div key={category.id} className="">
                                {
                                    category.products.length > 0
                                        ? (
                                            <div className="flex items-center justify-between mb-5">
                                                <h2 className="text-2xl font-bold">{category.title}</h2>
                                                <div>
                                                    <button type="button"
                                                            className={`py-1.5 px-4 md:py-2 flex justify-center text-sm font-medium  text-white w-full mt-2`} style={{backgroundColor: SECONDARY_COLOR}}>

                                                        <div onClick={() => router.push(`/categories/${category.id}`)}>View All</div>

                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <></>
                                        )
                                }

                                <Swiper
                                    modules={[Navigation]}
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
                                    {category.products.map((product, index) => (
                                        <SwiperSlide key={product.id}>
                                            <ProductCard2
                                                product={product}
                                                appSettings={appSettings}
                                                imageLoaded={imageLoaded}
                                                setImageLoaded={setImageLoaded}
                                            />
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                                {loading && <p className="text-center text-gray-400 mt-4">Loading...</p>}

                            </div>
                        ))
                    }
                </>
            )
                :<></>
            }

            {!(isClient && imageLoaded) ?
                <ServerChildCategorySliderProduct
                    categories={categories}
                    appSettings={appSettings}
                    fileBaseServer={fileBaseServer}
                />
                :<></>
            }
        </>
    )
};

export default SliderProduct;