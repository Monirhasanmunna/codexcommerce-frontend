import React from 'react';
import Image from "next/image";
import {PRIMARY_COLOR} from "@/helpers/consts";
import Link from "next/link";
import MediaGallery from "@/components/Segments/ProductDetails/MediaGallery";

const SingleVariation = ({variant, fileBase, product}) => {
    const {images, youtube_links, variations} = product
    return (
        <div>
            <div
                className="relative rounded-lg overflow-hidden"
            >
                <MediaGallery
                    className="flex-col lg:gap-0 space-y-4"
                    images={images}
                    productYoutubeLinks={youtube_links}
                    variations={variations}
                    smFlexCol= "false"
                    fileBase={fileBase}
                />
                {/*<Image*/}
                {/*    src={`${fileBase.replace(/\/$/, "")}/${variant.image}`}*/}
                {/*    alt={variant.name}*/}
                {/*    width={500}*/}
                {/*    height={500}*/}
                {/*    className="w-full h-full object-cover"*/}
                {/*/>*/}
            </div>
            <div className="p-4 bg-black my-3">
                <p className="text-xl lg:text-2xl font-bold text-white text-center">Price: {variant.regular_price} Taka</p>
            </div>

            <div className="text-center">
                <Link href={`#checkout`}>
                    <button className=" text-white text-xl lg:text-2xl mt-2  rounded px-8 py-2.5 active:bg-gray-700 cursor-pointer" style={{backgroundColor: PRIMARY_COLOR}}>অর্ডার  করুন</button>
                </Link>
            </div>
        </div>
    );
};

export default SingleVariation;