"use client"

import React, {useEffect, useState} from 'react';
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import YouTubeEmbed from "@/components/Utilities/YouTubeEmbed/YouTubeEmbed";
import ProductZoom from "@/components/Segments/ProductImageZoom/ProductZoom";
import Image from "next/image";
import {extractYouTubeId} from "@/helpers/extractYouTubeId";
import MobileMediaGallery from "@/components/Segments/ProductDetails/MobileMediaGallery";

const MediaGallerySkeleton = ({className, style, images, variations, productYoutubeLinks, smFlexCol= true}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()

    return (
        <div className={className} style={style}>
            <div className="">
                <div className="sm:flex sm:gap-5 lg:flex-col lg:gap-0 space-y-4">
                    {/* Main Image with Zoom Effect */}
                    <div
                        className="sm:order-2 lg:order-1 relative w-full aspect-[1/1] border border-gray-300 rounded-lg overflow-hidden bg-gray-200 animate-pulse"
                    >

                    </div>

                    {/* Thumbnails */}
                    <div className={`sm:order-1 lg:order-2 flex lg:flex-row gap-2 overflow-auto lg:overflow-y-hidden hiden-scrollbar ${smFlexCol ? "sm:flex-col sm:overflow-y-scroll" : "sm:flex-row"}`}>
                        {[1,2,3].map((variant, index) => (
                            <div key={index} className="w-16 h-16 border cursor-pointer bg-gray-200 animate-pulse"></div>
                        ))}
                    </div>
                </div>
            </div>
            {/*<div className="block md:hidden">*/}
            {/*    <MobileMediaGallery*/}
            {/*        className="block md:hidden"*/}
            {/*        images={images}*/}
            {/*        productYoutubeLinks={productYoutubeLinks}*/}
            {/*        variations={variations}*/}
            {/*        smFlexCol={smFlexCol}/>*/}
            {/*</div>*/}
        </div>
    );
};

export default MediaGallerySkeleton;