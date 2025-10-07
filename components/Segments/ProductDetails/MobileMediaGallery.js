"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/thumbs";
import "swiper/css/navigation";
import Image from "next/image";
import ProductZoom from "@/components/Segments/ProductImageZoom/ProductZoom";
import { extractYouTubeId } from "@/helpers/extractYouTubeId";
import { getRuntimeBaseUrls } from "@/helpers/getRuntimeBaseUrls";
import {FaChevronLeft, FaChevronRight, FaPlayCircle} from "react-icons/fa";
import YouTubeEmbed from "@/components/Utilities/YouTubeEmbed/YouTubeEmbed";

const MediaGallery = ({ images, productYoutubeLinks, variations }) => {
    const { fileBase } = getRuntimeBaseUrls();

    const [parsedImages, setParsedImages] = useState([]);
    const [youtubeLinks, setYoutubeLinks] = useState([]);
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [videoStates, setVideoStates] = useState({});
    const [mainSwiper, setMainSwiper] = useState(null);
    const [allMedia, setAllMedia] = useState([])


    useEffect(() => {
        if (images) {
            try {
                const parsed = JSON.parse(images);
                setParsedImages(parsed);
            } catch (error) {
                console.error("Invalid JSON format:", error);
            }
        }
    }, [images]);


    useEffect(() => {
        if (productYoutubeLinks) {
            const links = productYoutubeLinks.split(",").map((link) => link.trim());
            setYoutubeLinks(links);
        }
    }, [productYoutubeLinks]);

    useEffect(() => {
        setAllMedia([
            ...parsedImages.map((img) => ({
                id: img.id,
                type: "image",
                src: `${fileBase.replace(/\/$/, "")}/${img.path}`,
            })),
            ...(variations?.filter((v) => v.image) || []).map((variant) => ({
                id: variant.id,
                type: "image",
                src: `${fileBase.replace(/\/$/, "")}/${variant.image}`,
            })),
            ...youtubeLinks.map((link, idx) => ({
                id: `youtube-${idx}`,
                type: "video",
                embedId: extractYouTubeId(link),
                thumbnail: `https://img.youtube.com/vi/${extractYouTubeId(link)}/hqdefault.jpg`,
            })),
        ])
    }, [variations, parsedImages, fileBase])

    const toggleVideo = (mediaId) => {
        setVideoStates((prev) => ({
            ...prev,
            [mediaId]: !prev[mediaId],
        }));
    };


    const handleSlideChange = (swiper) => {
        setActiveIndex(swiper.activeIndex);
        setVideoStates({});
    };

    return (
        <div className="relative w-full">

            <Swiper
                modules={[Thumbs, Navigation]}
                spaceBetween={10}
                slidesPerView={1}
                thumbs={{ swiper: thumbsSwiper }}
                onSlideChange={handleSlideChange}
                onSwiper={setMainSwiper}
                navigation={false}
                className="rounded-lg overflow-hidden border border-gray-300"
            >
                {allMedia.map((media) => (
                    <SwiperSlide key={media.id}>
                        {media.type === "image" ? (
                            <ProductZoom
                                src={media.src}
                                alt="Product"
                                className="w-full h-full"
                            />
                        ) : (
                            <div
                                className="relative w-full aspect-[1/1] bg-black flex justify-center items-center"
                                onClick={() => toggleVideo(media.id)}
                            >
                                {videoStates[media.id] ? (
                                    <YouTubeEmbed
                                        className={`w-full h-full object-cover`}
                                        embedId={media.embedId}
                                    />
                                ) : (

                                    <>
                                        <Image
                                            src={media.thumbnail}
                                            alt="Video Thumbnail"
                                            width={800}
                                            height={800}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="bg-black/50 p-3 rounded-full">
                                                <FaPlayCircle className="w-6 h-6 text-white bg-red-600 rounded-full" />
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>

            <div
                onClick={() => mainSwiper?.slidePrev()}
                className="custom-swiper-button-prev text-white text-xl lg:text-3xl bg-black/40 font-bold w-5 h-5 flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
            >
                <FaChevronLeft className="w-3 h-3"/>
            </div>
            <div
                onClick={() => mainSwiper?.slideNext()}
                className="custom-swiper-button-next text-white text-xl lg:text-3xl bg-black/40 font-bold w-5 h-5 flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
            >
                <FaChevronRight className="w-3 h-3"/>
            </div>

            {/* THUMBNAIL STRIP */}
            <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={8}
                slidesPerView={5}
                watchSlidesProgress
                className="mt-3"
                breakpoints={{
                    0: { slidesPerView: 5, spaceBetween: 5 },
                    640: { slidesPerView: 8, spaceBetween: 5 },
                }}
            >
                {allMedia.map((media, index) => (
                    <SwiperSlide key={`thumb-${media.id}`}>
                        <div
                            className={`border rounded-md overflow-hidden cursor-pointer ${
                                activeIndex === index ? "border-red-600 border-2" : "border-gray-300"
                            }`}
                        >
                            <div className="flex justify-center items-center">
                                {media.type === "image" ? (
                                    <Image
                                        src={media.src}
                                        alt="Thumb"
                                        width={100}
                                        height={100}
                                        className="w-12 h-12 object-cover"
                                    />
                                ) : (
                                    <Image
                                        src={media.thumbnail}
                                        alt="Video Thumb"
                                        width={100}
                                        height={100}
                                        className="w-12 h-12 object-cover"
                                    />
                                )}
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default MediaGallery;
