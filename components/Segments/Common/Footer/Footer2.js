import {
    FaFacebookF,
    FaYoutube,
    FaWhatsapp,
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaHome,
    FaTwitter, FaTelegramPlane, FaTiktok
} from 'react-icons/fa';
import { SiTiktok, SiMastercard, SiVisa, SiAmericanexpress } from 'react-icons/si';
import Image from 'next/image';
import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import Link from "next/link";
import {FOOTER_COLOR, PRIMARY_COLOR} from "@/helpers/consts";
import {MdLocationOn} from "react-icons/md";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import {FaXTwitter} from "react-icons/fa6";
import React from "react";

const getFooterMenu = async (apiBase) => {
    let graph = `{name,slug}`
    try {

        const res = await fetch(`${apiBase}/page/list?page=1&length=100&graph=${encrypt(graph, graphSqlSecret)}`,{next: { revalidate: 600 }});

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

export default async function Footer2({className}) {

    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    const getFooterMenuListData = await getFooterMenu(apiBase);
    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null
    if(appSettingData?.success){
        appSettings = formatAppSettings(appSettingData.data.appSetting, ['footer','logo','contact_info','social_links', 'bottom_bar'])
    }




    return appSettings ? (
            <footer
                className={className}
                style={{
                    backgroundColor: appSettings.footer?.bg_color?? FOOTER_COLOR,
                    borderTopWidth: (appSettings.footer?.border?.thickness ?? 3) + "px",
                    borderTopColor: appSettings.footer?.border?.color ?? PRIMARY_COLOR,
                    color: appSettings.footer?.text_color ?? "#000"
                }}
            >
                <div className="container mx-auto px-5 py-10">
                    <div className=" grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
                        <div className=" flex justify-center md:justify-items-start">
                            <div className="text-center">
                                <div>
                                    {
                                        appSettings?.logo?.type === "text" ? (
                                            <>
                                                <h3 className="text-5xl font-bold mb-4">{appSettings?.logo?.content}</h3>
                                            </>
                                        ):(
                                            <div className="flex justify-center">
                                                <Link href="/">
                                                    <Image
                                                        src={`${fileBase.replace(/\/$/, "")}/${appSettings?.logo?.content}`}
                                                        alt="footer"
                                                        width={250}
                                                        height={100}
                                                        sizes="100vw"
                                                        className="h-[60px] w-auto object-contain"
                                                    />
                                                </Link>
                                            </div>
                                        )
                                    }
                                    <div className="text-md mb-4 space-y-2 mt-2">
                                        <div>{appSettings.contact_info?.address}</div>
                                        <div>{appSettings.contact_info?.email}</div>
                                        {
                                            appSettings?.contact_info?.phone && <Link
                                                href={`tel:${appSettings?.contact_info?.phone}`}
                                                className="font-bold text-lg cursor-pointer"
                                                target="_blank"
                                            >
                                                {appSettings.contact_info?.phone}
                                            </Link>
                                        }
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div className=" flex justify-between">
                            {/* Pages */}
                            <div className="">
                                <h2 className="font-bold text-lg mb-2">Useful Links</h2>
                                <ul className="space-y-1">
                                    {
                                        getFooterMenuListData?.data?.pages?.map((item, index) => (
                                            <li key={item.id}>
                                                <Link href={`/${item.slug}`}>{item.name}</Link>
                                            </li>
                                        ))
                                    }
                                </ul>
                            </div>

                            {/* Follow Us */}
                            <div className="">
                                <div>
                                    <h2 className="font-bold text-lg mb-2">Stay Connected</h2>
                                    <div className="flex gap-3">
                                        {
                                            appSettings.social_links?.facebook && (<div className="text-blue-600 text-xl">
                                                <Link target='_blank' href={`https://www.facebook.com/people/`+appSettings.social_links?.facebook+`?ref=embed_page`}>
                                                    <FaFacebookF />
                                                </Link>
                                            </div>)
                                        }
                                        {
                                            appSettings.social_links?.youtube && (<div className="text-[#FF0033] text-xl">
                                                <Link target='_blank' href={appSettings.social_links.youtube}>
                                                    <FaYoutube/>
                                                </Link>
                                            </div>)
                                        }

                                        {
                                            appSettings.social_links?.whatsapp && (<div className=" text-green-500  text-xl">
                                                <Link target='_blank' href={`https://wa.me/${appSettings.social_links?.whatsapp}`}>
                                                    <FaWhatsapp />
                                                </Link>

                                            </div>)
                                        }
                                        {
                                            appSettings.social_links?.x && (<div className=" text-white  text-xl">
                                                <Link target='_blank' href={appSettings.social_links?.x}>
                                                    <FaXTwitter />
                                                </Link>
                                            </div>)
                                        }

                                        {
                                            appSettings.social_links?.tiktok && (<div className="text-white  text-xl">
                                                <Link target='_blank' href={appSettings.social_links?.tiktok}>
                                                    <FaTiktok />
                                                </Link>
                                            </div>)
                                        }
                                        {
                                            appSettings.social_links?.telegram  && (<div className="text-[#1E88EB]  text-xl">
                                                <Link target='_blank' href={appSettings.social_links?.telegram }>
                                                    <FaTelegramPlane />
                                                </Link>
                                            </div>)
                                        }

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer3 Bottom */}
                <div
                    className="bg-pink-700 text-center text-white pt-4 pb-10 lg:pt-4 lg:pb-4 text-xs"
                    style={{
                        backgroundColor: appSettings.bottom_bar?.bg_color?? FOOTER_COLOR,
                        color: appSettings.bottom_bar?.text_color ?? "#000"
                    }}
                >
                    © 2024-2025. {appSettings.bottom_bar?.content ?? "All rights reserved"}. Design & Developed by Codexlabbd
                </div>
            </footer>
        )
        : <></>
}
