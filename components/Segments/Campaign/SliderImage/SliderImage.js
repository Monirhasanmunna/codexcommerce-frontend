"use client";

import React, {useEffect, useState} from 'react';
import {Navigation, Autoplay, Pagination} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import Image from "next/image";
import 'swiper/css/pagination';

const SliderImage = ({productDetailsResponse, fileBase}) => {

    return (
        <section className="w-full">
            <Swiper
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                loop={true}
                loopFillGroupWithBlank={false}
                pagination={{ clickable: true }} // Add this line
                modules={[Navigation, Autoplay, Pagination]}
                className="h-[30vw]"
            >
                {!productDetailsResponse?.data?.campaign?.banner_image?
                    <SwiperSlide>
                        <div className="w-full h-full">
                            <Image src="/images/organicBanner1.jpg" fill  alt="Banner 1" className="object-cover h-full" />
                        </div>
                    </SwiperSlide>
                    : <SwiperSlide>
                        <div className="w-full h-full">
                            <Image  src={`${fileBase.replace(/\/$/, "")}/${productDetailsResponse?.data?.campaign?.banner_image}`} fill  alt={productDetailsResponse?.data?.campaign?.campaign_title} className="object-cover h-full" />
                        </div>
                    </SwiperSlide>
                }

                {/*{bannerListData?.sliders.map(banner => (*/}
                {/*    <SwiperSlide key={banner.id}>*/}
                {/*        <div className="w-full h-full">*/}
                {/*            <Image  src={`${fileBase.replace(/\/$/, "")}/${banner?.image}`} fill  alt={banner.title} className="object-cover h-full" />*/}
                {/*        </div>*/}
                {/*    </SwiperSlide>*/}
                {/*))}*/}
            </Swiper>
        </section>
    );
}

export default SliderImage;