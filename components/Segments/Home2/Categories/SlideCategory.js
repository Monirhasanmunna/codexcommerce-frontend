"use client";

import React, {useEffect, useState} from 'react';
import "swiper/css";
import "swiper/css/navigation";
import {Swiper, SwiperSlide} from "swiper/react";
import Link from "next/link";
import Image from "next/image";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {Autoplay, Navigation} from "swiper/modules";
import ServerSlideCategory from "@/components/NoClient/Home2/Categories/ServerSlideCategory";



const SlideCategory = ({homepageCategory, filebase}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()

    const [isClient, setIsClient] = useState(false)
    const [categoryImageLoaded, setCategoryImageLoaded] = useState(false)

    useEffect(() => {
        setIsClient(true)
    }, [])

    return (
            <>
                {isClient && homepageCategory?.length ? (
                        <div className={`relative ${!categoryImageLoaded ? "h-0 overflow-y-hidden" : ""}`}>
                            {/* Left Arrow */}
                            {/*<div className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:flex">*/}
                            {/*    <button className="swiper-button-prev p-2 ">*/}
                            {/*        <FaChevronLeft className="text-gray-500 text-sm" />*/}
                            {/*    </button>*/}
                            {/*</div>*/}

                            {/* Swiper Carousel */}
                            <Swiper
                                slidesPerView={2}
                                spaceBetween={10}
                                loop={true}
                                freeMode={true}
                                speed={15000}
                                autoplay={{
                                    delay: 0,
                                    disableOnInteraction: false,
                                }}
                                modules={[Navigation, Autoplay]}
                                navigation={{
                                    nextEl: ".swiper-button-next",
                                    prevEl: ".swiper-button-prev",
                                }}
                                breakpoints={{
                                    640: { slidesPerView: 3 },
                                    768: { slidesPerView: 4 },
                                    1024: { slidesPerView: 5},
                                    1200: { slidesPerView: 6 },
                                    1400: { slidesPerView: 7 },
                                }}
                                className="swiper-container"
                            >
                                {homepageCategory.map((category, index) => (
                                    <SwiperSlide key={index}>
                                        <Link href={`/categories/${category.id}`}>
                                            <article className="bg-gray-100 rounded p-2">
                                                <div className={`w-full aspect-[1/1] flex flex-col justify-center items-center group overflow-hidden`}>
                                                    <Image
                                                        src={`${fileBase.replace(/\/$/, "")}/${category?.image}`}
                                                        alt={category.title}
                                                        width={500}
                                                        height={500}
                                                        className="w-full h-full object-cover rounded"
                                                        onLoad={() => setCategoryImageLoaded(true)}
                                                    />
                                                </div>
                                                <h3 className="mt-2 text-[0.8rem] font-bold text-center">{category.title}</h3>
                                            </article>
                                        </Link>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/*Right Arrow*/}
                            {/*<div className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:flex">*/}
                            {/*    <button className="swiper-button-next p-2 ">*/}
                            {/*        <FaChevronRight className="text-gray-500 text-lg" />*/}
                            {/*    </button>*/}
                            {/*</div>*/}
                        </div>
                    )
                    :<></>
                }
                {!(isClient && categoryImageLoaded) ?
                    <ServerSlideCategory
                        homepageCategory={homepageCategory}
                        filebase={filebase}
                    />
                    :<></>

                }
            </>
    )

};

export default SlideCategory;