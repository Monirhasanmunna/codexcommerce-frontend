"use client"

import React, {useEffect, useState} from 'react';
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, Navigation} from "swiper/modules";
import ProductCard2 from "@/components/Segments/ProductCard/ProductCard2";
import ServerBestSellingProductSlider
    from "@/components/NoClient/Home2/BestSellingProducts/ServerBestSellingProductSlider";

const BestSellingProductSlider = ({className, style, bestSellingProducts, appSettings, fileBase}) => {
    const [isClient, setIsClient] = useState(false)
    const [imageLoaded, setImageLoaded] = useState(false)


    useEffect(() => {
        setIsClient(true)
    }, []);


    return (
        <>
            {isClient && bestSellingProducts?.data?.products?.length ? (
                    <section className={className} style={style}>
                        <div className="py-[10px] md:py-[40px]">
                            <h2 className="text-2xl font-bold mb-5 uppercase">Best Selling Products</h2>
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
                                {bestSellingProducts.data.products.map((product) => (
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
                <ServerBestSellingProductSlider
                    className={className}
                    style={style}
                    bestSellingProducts={bestSellingProducts}
                    appSettings={appSettings}
                    fileBase={fileBase}
                />
                :<></>
            }
        </>
    )
};

export default BestSellingProductSlider;