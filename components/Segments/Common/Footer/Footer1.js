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

export default async function Footer1({className}) {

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
                    <div className=" grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {/* Head Office */}
                        <div className="md:col-span-2 lg:border-r rounded-lg">
                            <h2 className="font-bold text-lg mb-2 flex items-center gap-2">
                                <FaHome /> HEAD OFFICE
                            </h2>
                            <div className="flex items-center gap-6">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold flex items-center gap-2">
                                            <MdLocationOn />
                                            Address:
                                        </p>
                                        <p className="w-[75%]">{appSettings.contact_info?.address}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold flex items-center gap-2">
                                            <FaPhone />
                                            Hotline:
                                        </p>
                                        <p className="">{appSettings.contact_info?.phone}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <p className=" font-semibold flex items-center gap-2">
                                            <FaEnvelope />
                                            Email:
                                        </p>
                                        <p className="">{appSettings.contact_info?.email}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Pages */}
                        <div className="lg:border-r rounded-lg">
                            <h2 className="font-bold text-lg mb-2">Pages</h2>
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

                        {/* Payment Partner */}
                        <div className="lg:border-r rounded-lg pr-4">
                            <h2 className="font-bold text-lg mb-2">PAYMENT PARTNER</h2>
                            <div className="">
                                <Image src="/images/payment.png" alt="bKash" width={500} height={500} className="w-full h-full" />
                            </div>

                            <h2 className="font-bold text-lg mt-4 mb-2">DELIVERY PARTNER</h2>
                            <div className="">
                                <Image src="/images/allcurier.png" alt="bKash" width={500} height={500} className="w-full h-full" />
                            </div>
                        </div>



                        {/* Follow Us */}
                        <div>
                            {/* Live Chat */}
                            <div>
                                <h2 className="font-bold text-lg mb-2">LIVE CHAT</h2>
                                <div className="w-[250px] h-[70px]">
                                    {
                                        appSettings.social_links?.whatsapp && (<Link target='_blank' href={`https://wa.me/${appSettings.social_links?.whatsapp}`}>
                                            <Image src="/images/whatsappbtn.png" alt="WhatsApp" width={500} height={500} className="w-full h-full rounded"/>
                                        </Link>)
                                    }

                                </div>
                            </div>

                            <h2 className="font-bold text-lg mt-5 mb-2">FOLLOW US</h2>
                            <div className="flex gap-3">
                                {
                                    appSettings.social_links?.facebook && (<div className="bg-[#1E88EB] w-8 h-8 rounded-full text-white flex justify-center items-center ">
                                        <Link target='_blank' href={`https://www.facebook.com/people/`+appSettings.social_links?.facebook+`?ref=embed_page`}>
                                            <FaFacebookF />
                                        </Link>
                                    </div>)
                                }
                                {
                                    appSettings.social_links?.youtube && (<div className="bg-[#FF0033] w-8 h-8 rounded-full text-white flex justify-center items-center ">
                                        <Link target='_blank' href={appSettings.social_links.youtube}>
                                            <FaYoutube />
                                        </Link>
                                    </div>)
                                }

                                {
                                    appSettings.social_links?.whatsapp && (<div className="bg-[#28E68D] w-8 h-8 rounded-full text-white flex justify-center items-center ">
                                        <Link target='_blank' href={`https://wa.me/${appSettings.social_links?.whatsapp}`}>
                                            <FaWhatsapp />
                                        </Link>

                                    </div>)
                                }
                                {
                                    appSettings.social_links?.x && (<div className="bg-[#1AD4F9] w-8 h-8 rounded-full text-white flex justify-center items-center ">
                                        <Link target='_blank' href={appSettings.social_links?.x}>
                                            <FaXTwitter />
                                        </Link>
                                    </div>)
                                }
                                {
                                    appSettings.social_links?.tiktok && (<div className="bg-[#000000] w-8 h-8 rounded-full text-white flex justify-center items-center ">
                                        <Link target='_blank' href={appSettings.social_links?.tiktok}>
                                            <FaTiktok />
                                        </Link>
                                    </div>)
                                }

                                {
                                    appSettings.social_links?.telegram && (<div className="bg-[#1E88EB] w-8 h-8 rounded-full text-white flex justify-center items-center ">
                                        <Link target='_blank' href={appSettings.social_links?.telegram}>
                                            <FaTelegramPlane />
                                        </Link>
                                    </div>)
                                }

                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer3 Bottom */}
                <div
                    className="bg-pink-700 text-center text-white py-4 text-xs"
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
