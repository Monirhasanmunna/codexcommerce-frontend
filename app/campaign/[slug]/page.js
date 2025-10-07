import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import React from "react";
import {FOOTER_COLOR, PRIMARY_COLOR} from "@/helpers/consts";
import SliderImage from "@/components/Segments/Campaign/SliderImage/SliderImage";
import Checkout from "@/components/Segments/Campaign/CampaignCheckout/Checkout";
import SingleVariation from "@/components/Segments/Campaign/SingleVariation/SingleVariation";
import CampaignProductDetails from "@/components/Segments/Campaign/CampaignProductDetails/CampaignProductDetails";
import parse from 'html-react-parser';
import YouTubeEmbed from "@/components/Utilities/YouTubeEmbed/YouTubeEmbed";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import {extractYouTubeId} from "@/helpers/extractYouTubeId";


const getProductDetails = async (productSlug, apiBase) => {
    let graph = `{*,product{*,attributes{*},variations{*,size{*},color{*},attributeValues{*}},category{title}}}`
    try {
        const res = await fetch(`${apiBase}/campaign/${productSlug}?graph=${encrypt(graph, graphSqlSecret)}`, {next: { revalidate: 120 }});
        return res.json();
    }
    catch(error){
        console.log(error)

        return null;
    }
}

const getAppSettings = async (apiBase) => {

    try {
        const res = await fetch(`${apiBase}/app-setting/list?page=1&length=250`, {next: { revalidate: 200 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

const fetchDeliveryCharges = async (apiBase) => {
    try {
        const res = await fetch(`${apiBase}/delivery-location-type/list?page=1&length=100`, {next: { revalidate: 200 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

export default async function CampaignPage({params}) {
    const {slug} = params;
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const productDetailsResponse = await getProductDetails(slug, apiBase);
    const deliveryChargesData = await fetchDeliveryCharges(apiBase);
    const appSettingData = await getAppSettings(apiBase);
    const appSettings = appSettingData?.success ?
        formatAppSettings(
            appSettingData.data.appSetting,
            ['address', 'checkout', 'bottom_bar', 'facebook_pixel']
        )
        : null

    return (
        <>
            <div className="w-[95%] sm:w-[90%] lg:w-[85%] xl:w-[70%] mx-auto">
                <div className="mt-5">
                    <h2 className="text-4xl bg-black text-white p-4 text-center">{productDetailsResponse?.data?.campaign?.campaign_title}</h2>
                    <h1 className="text-2xl text-center py-4 ">{parse(productDetailsResponse?.data?.campaign?.short_description)}</h1>
                    {/*<h1 className="text-xl md:text-2xl lg:text-3xl xl:text-5xl text-center py-4 font-bold">প্রচন্ড গরমে এই পোলো শার্টটি ╰┈➤ হতে পারে╰┈➤ আপনার সেরা সলিউশন!!</h1>*/}
                </div>

                {
                    productDetailsResponse?.data?.campaign?.video_link ? (
                        <div className="py-[40px]">
                            <div className={`flex justify-center`}>
                                <YouTubeEmbed className={`w-full h-[400px]`} embedId={extractYouTubeId(productDetailsResponse?.data?.campaign?.video_link)} />
                            </div>
                        </div>
                    ) : (
                        <></>
                    )
                }

                {/*single product variation*/}
                {/*<div className="py-[40px]">*/}
                {/*    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">*/}
                {/*        {*/}
                {/*            productDetailsResponse?.data?.campaign?.product?.variations.map((variant) => (*/}
                {/*                <SingleVariation key={variant.id} variant={variant} product={productDetailsResponse?.data?.campaign?.product} fileBase={fileBase}/>*/}
                {/*            ))*/}
                {/*        }*/}
                {/*    </div>*/}
                {/*</div>*/}
                {/*slider image*/}
                <div className="py-[40px] text-center bg-gray-100">
                    <h2 className="font-bold text-xl mb-2">{productDetailsResponse?.data?.campaign?.description_title}</h2>
                    <p>{parse(productDetailsResponse?.data?.campaign?.description)}</p>
                </div>
                <div className="py-[40px]">
                    <SliderImage productDetailsResponse={productDetailsResponse} fileBase={fileBase}/>
                </div>
                <div className="py-[40px]">
                    {/*<h2 className="text-lg lg:text-2xl  p-4 text-center">রেগুলার প্রাইসঃ <span className="line-through">2100</span> টাকা</h2>*/}
                    {/*<h1 className="text-xl md:text-2xl lg:text-3xl xl:text-5xl text-center py-4 font-bold">অফার প্রাইস মাত্রঃ 1099 টাকা</h1>*/}
                    <div className="text-center">
                        <button className=" text-white text-xl lg:text-2xl mt-2  rounded px-8 py-4 active:bg-gray-700 cursor-pointer mr-2"  style={{backgroundColor: PRIMARY_COLOR}}>অর্ডার করতে ক্লিক করুন</button>
                        <button className=" text-white text-xl lg:text-2xl mt-2  rounded px-8 py-4 active:bg-gray-700 cursor-pointer bg-red-700">কল করুনঃ 01907517538</button>
                    </div>
                    {/*<div>*/}
                    {/*    <h2 className="text-md lg:text-xl bg-black text-white p-4 text-center my-3">যদি ইউনিক ডিজাইন ও প্রিমিয়াম কোয়ালিটির এবং ব্র্যান্ডের পোলো শার্ট একসাথে পেয়ে যান তাহলে অর্ডার কেন নয় .</h2>*/}
                    {/*</div>*/}
                    <div className="text-center">

                    </div>
                </div>
                {/*<CampaignProductDetails productDetailsResponse={productDetailsResponse}/>*/}
                {productDetailsResponse?.data?.campaign?.why_choose_us !== null ? (
                    <div className="py-[40px] text-center bg-amber-100/50">
                        <h2 className="font-bold text-xl mb-2">Why Choose Us</h2>
                        <p>{parse(productDetailsResponse?.data?.campaign?.why_choose_us)}</p>
                    </div>
                )
                    :<></>
                }


                {/*checkout*/}
                <div id={"checkout"} className="my-5">
                    <Checkout
                        appSettings={appSettings}
                        productDetailsResponse={productDetailsResponse}
                        deliveryChargesData={deliveryChargesData?.data.deliveryLocationTypes}
                    />
                </div>



            </div>
            <div className="bg-black pt-10 text-white">
                <div className="flex justify-center gap-4">
                    <span>Return Policy</span>
                    <span>Return Policy</span>
                    <span>Return Policy</span>
                </div>

                 {/*TODO::change the app name to dynamic*/}
                <div
                    className="text-center text-white py-5 text-xs"
                    style={{
                        color: appSettings.bottom_bar?.text_color ?? "#000"
                    }}
                >
                    © 2024-2025. {appSettings.bottom_bar?.content ?? "All rights reserved"}. Design & Developed by Codexlabbd
                </div>

            </div>
        </>
    );
}