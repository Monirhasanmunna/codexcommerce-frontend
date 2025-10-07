"use client"

import React, {useEffect, useState} from 'react';
import YouTubeEmbed from "@/components/Utilities/YouTubeEmbed/YouTubeEmbed";
import ProductZoom from "@/components/Segments/ProductImageZoom/ProductZoom";
import Image from "next/image";
import {extractYouTubeId} from "@/helpers/extractYouTubeId";
import {FaPlayCircle} from "react-icons/fa";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import MobileMediaGallery from "@/components/Segments/ProductDetails/MobileMediaGallery";

const MediaGallery = ({className, style, images, productYoutubeLinks, variations, fileBase, smFlexCol=true}) => {

    const [parsedImages, setParsedImages] = useState([]);
    const [selectedMainImage, setSelectedMainImage] = useState({})
    const [youtubeLinks, setYoutubeLinks] = useState([]);
    const [showVideo, setShowVideo] = useState({})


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
        if (parsedImages.length > 0) {
            setSelectedMainImage({
                id: parsedImages[0].id,
                src: `${fileBase.replace(/\/$/, "")}/${parsedImages[0].path}`
            });
        }
        else if (variations && variations.filter(v => v.image).length > 0) {
            setSelectedMainImage({
                id: variations[0].id,
                src: `${fileBase.replace(/\/$/, "")}/${variations[0].image}`
            });
        }
    }, [variations, parsedImages, fileBase]);


    useEffect(() => {
        if (productYoutubeLinks) {
            const links = productYoutubeLinks.split(",").map(link => link.trim());
            setYoutubeLinks(links);
        }
    }, [productYoutubeLinks]);

    return (
        <div className={className} style={style}>
            <div className="hidden md:block">
                <div className="sm:flex sm:gap-5 lg:flex-col lg:gap-0 space-y-4">
                    {/* Main Image with Zoom Effect */}
                    <div
                        className="sm:order-2 lg:order-1 relative w-full aspect-[1/1] border border-gray-300 rounded-lg overflow-hidden"
                    >
                        {
                            showVideo.type === "video" ?
                                (
                                    <YouTubeEmbed
                                        className={`w-full h-full`}
                                        embedId={showVideo.embedId}
                                    />
                                ) : selectedMainImage ? (
                                    <ProductZoom
                                        className="relative overflow-hidden cursor-crosshair rounded-lg"
                                        src={selectedMainImage.src}
                                        alt="main image"
                                    />
                                ): null
                        }
                    </div>

                    {/* Thumbnails */}
                    <div className={`sm:order-1 lg:order-2 flex lg:flex-row gap-2 overflow-auto lg:overflow-y-hidden hiden-scrollbar ${smFlexCol ? "sm:flex-col sm:h-[370px] lg:h-24 sm:overflow-y-scroll" : "sm:flex-row"}`}>
                        {parsedImages.map((image, index) => (
                            <Image
                                key={image.id}
                                src={`${fileBase.replace(/\/$/, "")}/${image.path}`}
                                alt={image.path}
                                width={500}
                                height={500}
                                className={`w-16 h-16 border cursor-pointer ${
                                    selectedMainImage?.id === image.id && Object.keys(showVideo).length === 0 ? "border-red-700 border-2" : "border-gray-300"
                                }`}
                                onClick={() => {
                                    setSelectedMainImage({
                                        id: image.id,
                                        src: `${fileBase.replace(/\/$/, "")}/${image.path}`
                                    });
                                    setShowVideo({});
                                }}
                            />
                        ))}
                        {variations && variations.filter(v => v.image).map((variant, index) => (
                            <Image
                                key={variant.id}
                                src={`${fileBase.replace(/\/$/, "")}/${variant.image}`}
                                alt={variant.name}
                                width={500}
                                height={500}
                                className={`w-16 h-16 border cursor-pointer ${
                                    selectedMainImage?.id === variant.id && Object.keys(showVideo).length === 0 ? "border-red-700 border-2" : "border-gray-300"
                                }`}
                                onClick={() => {
                                    setSelectedMainImage({
                                        id: variant.id,
                                        src: `${fileBase.replace(/\/$/, "")}/${variant.image}`
                                    });
                                    setShowVideo({});
                                }}
                            />
                        ))}
                        {
                            productYoutubeLinks ?
                                (
                                    <>
                                        {youtubeLinks.map((link, index) => {
                                            const videoId = extractYouTubeId(link);
                                            return (
                                                <Image
                                                    key={index}
                                                    src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                                                    height={500}
                                                    width={500}
                                                    className={`w-16 h-16 border cursor-pointer bg-black relative ${
                                                        showVideo.id === `youtube-video-${index}` ? "border-red-700 border-2" : "border-gray-300"
                                                    }`}

                                                    onClick={() => setShowVideo({
                                                        id: `youtube-video-${index}`,
                                                        type: 'video',
                                                        embedId: videoId
                                                    })}
                                                />
                                                //     <Image
                                                //         src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                                                //         height={500}
                                                //         width={500}
                                                //         alt="Video Thumbnail"
                                                //         className="w-full h-full object-cover rounded"
                                                //     />
                                                //
                                                //     <div className="absolute inset-0 flex items-center justify-center">
                                                //         {/*<FaYoutube className="w-6 h-6 text-red-600"/>*/}
                                                //         <FaPlayCircle className="w-6 h-6 text-white bg-red-600 rounded-full" />
                                                //     </div>
                                                // </Image>
                                            )
                                        })

                                        }
                                    </>
                                ) : (
                                    <></>
                                )
                        }

                    </div>
                </div>
            </div>
            <div className="block md:hidden">
                <MobileMediaGallery
                    className="block md:hidden"
                    images={images}
                    productYoutubeLinks={productYoutubeLinks}
                    variations={variations}
                    smFlexCol={smFlexCol}/>
            </div>
        </div>
    );
};

export default MediaGallery;