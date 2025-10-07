"use client"

import React, {useEffect, useState} from 'react';
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, Navigation} from "swiper/modules";
import ProductCard2 from "@/components/Segments/ProductCard/ProductCard2";
import ServerNewArrivalProductSlider
    from "@/components/NoClient/Home2/NewArrivalProducts/ServerNewArrivalProductSlider";

const NewArrivalProductSlider = ({className, style, newArrivalProducts, appSettings, fileBase}) => {
    const [isClient, setIsClient] = useState(false)
    const [imageLoaded, setImageLoaded] = useState(false)


    useEffect(() => {
        setIsClient(true)
    }, []);

    return (
        <>
            {isClient && newArrivalProducts?.data?.products?.length ? (
                <section className={className} style={style}>
                    <div className="py-[10px] md:py-[40px]">
                        <h2 className="text-2xl font-bold mb-5 uppercase">New Arrival Products</h2>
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
                            {newArrivalProducts.data.products.map((product) => (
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
                <ServerNewArrivalProductSlider
                    className={className}
                    style={style}
                    newArrivalProducts={newArrivalProducts}
                    appSettings={appSettings}
                    fileBase={fileBase}
                />
                :<></>
            }
        </>
    )
};

export default NewArrivalProductSlider;