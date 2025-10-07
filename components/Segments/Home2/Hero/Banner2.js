"use client";

import React, {useEffect, useState} from 'react';
import { Navigation, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import Image from "next/image";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import Loader from "@/components/Utilities/Loader/Loader";
import {FaChevronLeft, FaChevronRight} from "react-icons/fa";
import ServerBanner from "@/components/NoClient/Home2/Hero/ServerBanner";




const Banner2 = ({className, style, sliders, appSettings, src, smallSrc}) => {
    const [isClient, setIsClient] = useState(false)
    const [sliderImageLoaded, setSliderImageLoaded] = useState(false)

    const {apiBase, fileBase} = getRuntimeBaseUrls()

    useEffect(() => {
        setIsClient(true)
    }, [])

    return (
        <section>
            {isClient ? (
                    <section className={className} style={style}>
                        <div className={`hidden md:block ${!sliderImageLoaded ? "h-0 overflow-y-hidden mt-0" : "mt-5"} ${appSettings.slider.large_image.coverage === 'container' ? "md:container md:mx-auto" : ""}`}>
                            <Swiper
                                autoplay={{ delay: 5000, disableOnInteraction: false }}
                                loop={true} // Ensures continuous sliding
                                loopFillGroupWithBlank={false} // Prevents blank slides
                                modules={[Navigation, Autoplay]}
                                navigation={{
                                    nextEl: '.custom-swiper-button-next',
                                    prevEl: '.custom-swiper-button-prev',
                                }}
                                className="swiper-container"
                                style={{
                                    aspectRatio: (appSettings.slider.large_image.aspect_ratio?.w/appSettings.slider.large_image.aspect_ratio?.h) ?? "16/9",
                                    borderWidth: (appSettings.slider.large_image.border?.thickness ?? 1) + 'px',
                                    borderColor: appSettings.slider.large_image.border?.color ?? "#000",
                                    borderRadius: (appSettings.slider.large_image.border?.radius ?? 1) + 'px',
                                }}
                            >
                                {/*{!sliders?.length ?*/}
                                {/*    <SwiperSlide>*/}
                                {/*        <div className="w-full h-full">*/}
                                {/*            <Image src="/images/organicBanner1.jpg" fill  alt="Banner 1" className="object-cover h-full" />*/}
                                {/*        </div>*/}
                                {/*    </SwiperSlide>*/}
                                {/*    : <></>*/}
                                {/*}*/}
                                {sliders?.length ?
                                    <>
                                        {sliders.map(banner => (
                                            <SwiperSlide key={banner.id}>
                                                <div className="w-full h-full">
                                                    <Image
                                                        src={`${fileBase.replace(/\/$/, "")}/${banner?.image}`}
                                                        fill
                                                        alt={banner.title}
                                                        className="object-cover h-full hidden md:block"
                                                        onLoad={() => setSliderImageLoaded(true)}
                                                    />
                                                </div>
                                            </SwiperSlide>
                                        ))}
                                    </>
                                    :
                                    <>
                                        <div className="w-full h-full">
                                            <Image  src={src} width={1200} height={1200} alt="banner image" className="object-cover w-full h-full hidden md:block" />
                                        </div>
                                    </>

                                }

                                <div className="custom-swiper-button-prev text-white text-2xl lg:text-3xl font-bold w-12 h-12 flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
                                    <FaChevronLeft />
                                </div>
                                <div className="custom-swiper-button-next text-white text-2xl lg:text-3xl font-bold w-12 h-12 flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
                                    <FaChevronRight />
                                </div>
                            </Swiper>
                        </div>
                        <div className={`md:hidden ${!sliderImageLoaded ? "h-0 overflow-y-hidden mt-0" : "mt-5"} ${appSettings.slider.small_image.coverage === 'container' ? "container mx-auto" : ""}`}>
                            <Swiper
                                autoplay={{ delay: 5000, disableOnInteraction: false }}
                                loop={true} // Ensures continuous sliding
                                loopFillGroupWithBlank={false} // Prevents blank slides
                                modules={[Navigation, Autoplay]}
                                navigation={{
                                    nextEl: '.custom-swiper-button-next',
                                    prevEl: '.custom-swiper-button-prev',
                                }}
                                style={{
                                    aspectRatio: (appSettings.slider.small_image.aspect_ratio?.w/appSettings.slider.small_image.aspect_ratio?.h) ?? "10/5",
                                    borderWidth: (appSettings.slider.small_image.border?.thickness ?? 1) + 'px',
                                    borderColor: appSettings.slider.small_image.border?.color ?? "#000",
                                    borderRadius: (appSettings.slider.small_image.border?.radius ?? 1) + 'px',
                                }}
                            >
                                {/*{!sliders?.length ?*/}
                                {/*    <SwiperSlide>*/}
                                {/*        <div className={`w-full h-full ${appSettings.slider.small_image.border.status === "active" ? "border" : ""}`}>*/}
                                {/*            <Image src="/images/organicBanner1.jpg" fill  alt="Banner 1" className="object-cover h-full" />*/}
                                {/*        </div>*/}
                                {/*    </SwiperSlide>*/}
                                {/*    : <></>*/}
                                {/*}*/}

                                {sliders?.length ?
                                    <>
                                        {sliders.map(banner => (
                                            <SwiperSlide key={banner.id}>
                                                <div className={`w-full h-full ${appSettings.slider.small_image.border.status === "active" ? "border" : ""}`}>
                                                    <Image
                                                        src={`${fileBase.replace(/\/$/, "")}/${banner?.small_image}`}
                                                        fill
                                                        alt="banner image"
                                                        className="object-cover h-full md:hidden"
                                                        onLoad={() => setSliderImageLoaded(true)}
                                                    />
                                                </div>
                                            </SwiperSlide>
                                        ))}
                                    </>
                                    :
                                    <div className={`w-full h-full ${appSettings.slider.small_image.border.status === "active" ? "border" : ""}`}>
                                        <Image src={smallSrc} width={1200} height={1200}  alt="banner image" className="object-cover w-full h-full md:hidden" />
                                    </div>
                                }

                                <div className="custom-swiper-button-prev text-white text-2xl lg:text-3xl font-bold w-12 h-12 flex items-center justify-center absolute left-[-8px] top-1/2 -translate-y-1/2 z-10 cursor-pointer">
                                    <FaChevronLeft />
                                </div>
                                <div className="custom-swiper-button-next text-white text-2xl lg:text-3xl font-bold w-12 h-12 flex items-center justify-center absolute right-[-8px] md:right-6 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
                                    <FaChevronRight />
                                </div>
                            </Swiper>
                        </div>
                    </section>
                )
                :<></>
            }
            {!(isClient && sliderImageLoaded) ?
                <ServerBanner
                    className={className}
                    style={style}
                    sliders={sliders}
                    appSettings={appSettings}
                    src={src}
                    smallSrc={smallSrc}
                />
                : <></>
            }
        </section>
    )

}

export default Banner2;