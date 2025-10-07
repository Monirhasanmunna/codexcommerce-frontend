"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import {Autoplay, Navigation} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Link from "next/link";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {useEffect, useState} from "react";
import ServerChildCategorySection from "@/components/NoClient/Categories/ServerChildCategorySection";



const ChildCategorySection = ({categories, serverFileBase}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()
    const [isClient, setIsClient] = useState(false)
    const [imageLoaded, setImageLoaded] = useState(false)



    useEffect(() => {
        setIsClient(true)
    }, [])

    return (
        <>
            {isClient && categories?.length ? (
                <section className="py-[10px] md:px-4">

                    <div className="flex justify-center items-center mb-6">
                        <h2 className="text-2xl font-bold">Categories</h2>
                    </div>

                    <div className="relative">
                        {/* Left Arrow */}
                        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:flex">
                            <button className="swiper-button-prev p-2 ">
                                <FaChevronLeft className="text-gray-500 text-sm" />
                            </button>
                        </div>

                        {/* Swiper Carousel */}
                        <Swiper
                            slidesPerView={2}
                            spaceBetween={14}
                            navigation={{
                                nextEl: ".swiper-button-next",
                                prevEl: ".swiper-button-prev",
                            }}
                            modules={[Navigation, Autoplay]}
                            autoplay={{ delay: 5000, disableOnInteraction: false }}
                            breakpoints={{
                                640: { slidesPerView: 3 },
                                768: { slidesPerView: 4 },
                                1024: { slidesPerView: 5},
                                1200: { slidesPerView: 6 },
                                1400: { slidesPerView: 7 },
                            }}
                            className="swiper-container"
                        >
                            {categories.map((category, index) => (
                                <SwiperSlide key={index}>
                                    <Link href={`/categories/${category.id}`}>
                                        <div className={`w-full h-[180px] md:h-[250px] p-2 flex flex-col justify-center items-center group overflow-hidden bg-gray-100 rounded `}>
                                            <Image
                                                src={`${fileBase.replace(/\/$/, "")}/${category?.image}`}
                                                alt={category.title}
                                                width={800}
                                                height={800}
                                                className="w-full h-full object-cover"
                                                onLoad={() => setImageLoaded(true)}
                                            />
                                            <p className="mt-2 text-[0.8rem] font-bold">{category.title}</p>
                                        </div>
                                    </Link>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/*Right Arrow*/}
                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:flex">
                            <button className="swiper-button-next p-2 ">
                                <FaChevronRight className="text-gray-500 text-lg" />
                            </button>
                        </div>
                    </div>
                </section>
            )
                :<></>
            }
            {!(isClient && imageLoaded) ?
                <ServerChildCategorySection categories={categories} serverFileBase={serverFileBase}/>
                :<></>
            }
        </>
    )
};

export default ChildCategorySection;