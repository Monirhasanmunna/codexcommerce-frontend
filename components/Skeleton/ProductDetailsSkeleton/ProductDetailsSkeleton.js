import React, {useState} from 'react';
import MediaGallery from "@/components/Segments/ProductDetails/MediaGallery";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {FaRegStar, FaStar, FaStarHalfAlt} from "react-icons/fa";
import Button from "@/components/Utilities/Button/Button";
import Link from "next/link";
import TabContent from "@/components/Segments/ProductDetails/TabContent";
import RelatedProducts from "@/components/Segments/ProductDetails/RelatedProducts";
import MediaGallerySkeleton from "@/components/Skeleton/ProductDetailsSkeleton/MediaGallerySkeleton";
import TabContentSkeleton from "@/components/Skeleton/ProductDetailsSkeleton/TabContentSkeleton";
import RelatedProductsSkeleton from "@/components/Skeleton/ProductDetailsSkeleton/ReletedProductsSkeleton";

const ProductDetailsSkeleton = ({className, style, singleProduct, appSettings}) => {
    const {id, name, images, thumbnail, variations, reviews_count, reviews, reviews_sum_rating, description, delivery_return_policy, youtube_links} = singleProduct.data.product;

    const reviewsSum = singleProduct?.data?.product?.reviews_sum_rating ?? 0;
    const reviewsCount = singleProduct?.data?.product?.reviews_count ?? 0;

    const avgRating = reviewsCount > 0 ? reviewsSum / reviewsCount : 0;

    const fullStars = Math.floor(avgRating);
    const hasHalf = avgRating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

    const [attributes, setAttributes] = useState([1])

    return (
        <div className={className} style={style}>

            <div className="bg-white mb-5">
                <div className="container  md:px-4 py-5">
                    <div className="flex flex-col lg:flex-row gap-4 bg-white p-1.5 xl:p-5">
                        {/*Product Gallery*/}
                        <MediaGallerySkeleton
                            className="lg:w-[50%] xl:w-[500px]"
                            images={images}
                            productYoutubeLinks={youtube_links}
                            variations={variations}
                        />

                        {/* Product Info */}
                        <div className="flex-1 p-1.5 xl:p-5 rounded overflow-hidden">
                            <h2 className="text-xl lg:text-[24px] font-extrabold h-8 bg-gray-200 animate-pulse">

                            </h2>
                            {
                                singleProduct?.data?.product?.discount > 0 ? (
                                    <div className="flex items-center gap-2 my-2 bg-gray-200 h-8  animate-pulse">
                                        {/*    <span className="line-through text-gray-400 text-[16px]">৳ {"00.00"}</span>*/}
                                        {/*<span className="text-[20px] font-bold " style={{color: PRIMARY_COLOR}}>৳ {"00.00"}</span>*/}
                                    </div>
                                ): (
                                    <div className="flex items-center gap-2 my-2 h-8  animate-pulse">
                                        {/*<span className="line-through text-gray-400 text-[20px]">৳ {selectedVariation.regular_price}</span>*/}
                                        {/*<span className="text-[22px] font-bold " style={{color: PRIMARY_COLOR}}>৳ {"00.00"}</span>*/}
                                    </div>
                                )
                            }
                            <div>
                                {appSettings?.product_details?.stock?.status === "active" ?
                                    (
                                        <div className="bg-gray-200 h-6  animate-pulse">
                                        </div>
                                    )
                                    :
                                    (
                                        <></>
                                    )
                                }
                            </div>

                            {
                                appSettings?.review?.status === "active" ? (
                                    <div className="flex items-center gap-1 my-2 bg-gray-200 h-6  animate-pulse">
                                        {/*<div className="flex items-center">*/}
                                        {/*    {[...Array(fullStars)].map((_, i) => (*/}
                                        {/*        <FaStar key={`full-${i}`} className="text-yellow-400 text-md" />*/}
                                        {/*    ))}*/}

                                        {/*    {hasHalf && <FaStarHalfAlt className="text-yellow-400 text-md" />}*/}

                                        {/*    {[...Array(emptyStars)].map((_, i) => (*/}
                                        {/*        <FaRegStar key={`empty-${i}`} className="text-gray-300 text-md" />*/}
                                        {/*    ))}*/}

                                        {/*    <span className="ml-2 text-sm text-gray-600">{avgRating} / 5</span>*/}
                                        {/*</div>*/}
                                        {/*<div>*/}
                                        {/*    <p className="underline">See Review</p>*/}
                                        {/*</div>*/}
                                    </div>
                                ): (
                                    <></>
                                )
                            }

                            <div>
                                {
                                    appSettings?.product_details?.sku?.status === "active" ? (
                                        <div className="mt-2">
                                            <p className="product-sku text-[13px] bg-gray-200 h-8 animate-pulse"></p>
                                        </div>
                                    ): (
                                        <></>
                                    )
                                }
                            </div>

                            {/*{!isColorDefault ?*/}
                            {/*    (*/}
                            {/*        <div className="mt-2">*/}
                            {/*            <div className="flex items-center gap-2">*/}
                            {/*                <p className="font-semibold">Color:</p>*/}
                            {/*                <div className="flex flex-wrap gap-2 mt-2">*/}
                            {/*                    {colorIds.map((colorId) => {*/}
                            {/*                        const variation = variations.find(variant => variant.color_id === colorId);*/}

                            {/*                        return (*/}
                            {/*                            <button*/}
                            {/*                                key={colorId}*/}
                            {/*                                className={`px-4 py-1 border rounded flex items-center gap-2 ${selectedVariation.color_id === colorId ? ` text-white` : ""}`}*/}
                            {/*                                style={{backgroundColor: selectedVariation.color_id === colorId && PRIMARY_COLOR}}*/}
                            {/*                                onClick={() => handleColorChange(colorId)}*/}
                            {/*                            >*/}
                            {/*                                <div className={`w-4 h-4 rounded-full`} style={{backgroundColor: variation?.color.color_code}}>*/}

                            {/*                                </div>*/}
                            {/*                                <div className="text-[15px]">{variation?.color.name}</div>*/}

                            {/*                            </button>*/}
                            {/*                        )*/}
                            {/*                    })}*/}
                            {/*                </div>*/}
                            {/*            </div>*/}

                            {/*        </div>*/}
                            {/*    )*/}
                            {/*    : (*/}
                            {/*        <></>*/}
                            {/*    )*/}
                            {/*}*/}


                            {/*{!isSizeDefault ?*/}
                            {/*    <div className="hidden">*/}
                            {/*        <div className="mt-[2px]">*/}
                            {/*            <div className="flex items-center gap-2">*/}
                            {/*                <p className="font-semibold">Size:</p>*/}
                            {/*                <div className="flex flex-wrap gap-2 mt-2">*/}
                            {/*                    {sizeIds.map((sizeId) => {*/}
                            {/*                        const variation = variations.find(variant => variant.size_id === sizeId);*/}
                            {/*                        return (*/}
                            {/*                            <button*/}
                            {/*                                key={sizeId}*/}
                            {/*                                className={`px-4 py-1 border rounded ${selectedVariation.size_id === sizeId ? "text-white" : ""}`}*/}
                            {/*                                style={{backgroundColor: selectedVariation.size_id === sizeId && PRIMARY_COLOR}}*/}
                            {/*                                onClick={() => handleSizeChange(sizeId)}*/}
                            {/*                            >*/}
                            {/*                                <div className="text-[15px]">{variation?.size.name}</div>*/}
                            {/*                            </button>*/}
                            {/*                        )*/}
                            {/*                    })}*/}
                            {/*                </div>*/}
                            {/*            </div>*/}
                            {/*        </div>*/}
                            {/*    </div>*/}
                            {/*    : <></>*/}
                            {/*}*/}

                            {attributes.map((attribute, index) => {
                                return <div key={attribute}>

                                    <div className="mt-[2px] bg-gray-200 h-8 animate-pulse">
                                        <div className="flex items-center gap-2">

                                            </div>
                                    </div>
                                </div>
                            })}


                            <div className="flex items-center text-[16px] border  w-fit mt-4 bg-gray-200 h-10 animate-pulse">
                                <button
                                    onClick={""}
                                    className="px-4 py-1.5 text-xl"
                                >

                                </button>
                                <span className="px-4 py-1.5 font-bold text-xl"></span>
                                <button
                                    onClick={""}
                                    className="px-4 py-1.5 text-xl"
                                >
                                </button>
                            </div>


                            {/* Buttons */}
                            <div className="mt-6 flex flex-col md:flex-row gap-2 lg:gap-4">
                                {
                                    appSettings.product_details.order_now_button.status === "active" ? (
                                        <button
                                            onClick={""}
                                            className="md:w-1/2 rounded  bg-gray-200 h-8 animate-pulse"
                                        ></button>
                                    ):(
                                        <></>
                                    )
                                }
                                {
                                    appSettings?.product_details?.add_to_cart_button?.status === "active" ? (
                                        <button
                                            onClick={""}
                                            className="md:w-1/2 rounded  bg-gray-200 h-8 animate-pulse"
                                        ></button>
                                    ):(
                                        <></>
                                    )
                                }
                            </div>

                            {/*{*/}
                            {/*    getQuoteFlag ?*/}
                            {/*        (appSettings?.product_details?.add_to_quotation_button?.status === "active" ?*/}
                            {/*            (<Button*/}
                            {/*                    onClick={""}*/}
                            {/*                    className={`px-2 lg:px-4 mt-2 flex justify-center text-[16px] font-medium rounded w-full`}*/}
                            {/*                    buttonSettings={appSettings.product_details.add_to_quotation_button}*/}
                            {/*                    defaultContent="Add To Quote"*/}
                            {/*                    buttonIcon={{icon: "FaFileInvoice", className: "w-4 h-4"}}*/}
                            {/*                />*/}
                            {/*            ):(<></>))*/}
                            {/*        : <></>*/}
                            {/*}*/}

                            {/*WhatsApp Button*/}
                            {
                                appSettings?.product_details?.phone_call_button?.status === "active" ? (
                                    <button
                                        className="mt-2 w-full text-[16px] rounded flex items-center justify-center gap-2 bg-gray-200 h-8 animate-pulse"
                                    >
                                    </button>
                                ):(
                                    <></>
                                )
                            }
                            {
                                appSettings?.product_details?.whatsapp_button?.status === "active" ? (
                                    <button
                                        onClick={""}
                                        className="mt-2 w-full text-[16px] rounded bg-gray-200 h-8 animate-pulse"
                                    ></button>

                                ):(
                                    <></>
                                )
                            }
                        </div>

                        <TabContentSkeleton className="hidden xl:block flex-1 min-w-0" reviewCount={reviews_count} reviews={reviews} description={description} delivery_return_policy={delivery_return_policy} appSettings={appSettings}/>

                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white xl:hidden">
                <div className="container mx-auto md:px-4 py-5">
                    <TabContentSkeleton className="" reviewCount={reviews_count} reviews={reviews} description={description} delivery_return_policy={delivery_return_policy} appSettings={appSettings}/>
                </div>
            </div>
            {/*Related Products*/}
            <div className="bg-white">
                <div className="mt-5">
                    <RelatedProductsSkeleton
                        className="container"
                        productId={id}
                        appSettings={appSettings}
                        product={singleProduct.data.product}
                    />
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsSkeleton;