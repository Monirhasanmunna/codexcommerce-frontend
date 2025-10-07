import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaFacebookF,
    FaWhatsapp,
    FaTelegramPlane,
    FaTwitter, FaYoutube, FaTiktok
} from "react-icons/fa";
import Image from "next/image";
import {FOOTER_COLOR, PRIMARY_COLOR} from "@/helpers/consts";
import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import Link from "next/link";
import FacebookEmbed from "@/components/Utilities/FacebookEmbed/FacebookEmbed";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";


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

const Footer3 = async () => {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const getFooterMenuListData = await getFooterMenu(apiBase);
    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null
    if(appSettingData?.success){
        appSettings = formatAppSettings(appSettingData.data.appSetting, ['footer','logo','contact_info','social_links', 'bottom_bar'])
    }

    return (
        <footer
            className="text-white py-[30px] lg:pb-[10px] border-t"
            style={{
                backgroundColor: appSettings?.footer?.bg_color?? FOOTER_COLOR,
                borderTopWidth: (appSettings?.footer?.border?.thickness ?? 3) + "px",
                borderTopColor: appSettings?.footer?.border?.color ?? PRIMARY_COLOR,
                color: appSettings?.footer?.text_color ?? "#000"
        }}
        >
            <div className="container mx-auto px-5 py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* About Us */}
                    <div>
                        {
                            appSettings?.logo?.type === "text" ? (
                                <>
                                    <h3 className="text-5xl font-bold mb-4">{appSettings?.logo?.content}</h3>
                                </>
                            ):(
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
                            )
                        }
                        <p className="text-md mb-4">
                            The Most Popular Online Shop. We Sell Mobile Phone, Fashion, Electronics & Game Products
                        </p>

                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">Contact Us</h3>
                        <div className="space-y-3 text-lg">
                            <p className="flex items-center gap-2">
                                <FaMapMarkerAlt className="text-lg" style={{color: PRIMARY_COLOR}}/> {appSettings.contact_info?.address}
                            </p>
                            <p className="flex items-center gap-2">
                                <FaPhoneAlt className="" style={{color: PRIMARY_COLOR}}/> {appSettings.contact_info?.phone}
                            </p>
                            <p className="flex items-center gap-2">
                                <FaEnvelope className="" style={{color: PRIMARY_COLOR}}/> {appSettings.contact_info?.email}
                            </p>
                        </div>
                    </div>

                    {/* Information */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">Useful Link</h3>
                        <ul className="space-y-3 text-lg">
                            {
                                getFooterMenuListData?.data?.pages?.map((item, index) => (
                                    <li key={item.id}>
                                        <Link href={`/${item.slug}`}>{item.name}</Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-4">Stay Connected</h3>
                        <div className="flex gap-3">
                            {
                                appSettings.social_links?.facebook && (<div className="bg-[#1E88EB] w-8 h-8 rounded-full text-white flex justify-center items-center ">
                                    <Link target='_blank' href={`https://www.facebook.com/people/`+appSettings.social_links?.facebook+`?ref=embed_page`}>
                                        <FaFacebookF />
                                    </Link>
                                </div>)
                            }
                            {
                                appSettings.social_links?.youtube && (<div className="bg-[#FF0033] w-8 h-8 rounded-full text-white flex justify-center items-center">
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
                                        <FaTwitter />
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

                    {/* Service */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">Our Facebook Page</h3>
                        <div>
                            {/*<Image src={`https://www.facebook.com/people/ERS-Fashions/61557057573876/?ref=embed_page`} width={300} height={300} alt="footer"/>*/}
                            <FacebookEmbed facebookLink={appSettings?.social_links?.facebook} />
                        </div>
                    </div>
                </div>
            </div>
            <div
                className="mt-6 border-t border-gray-700"

            >
                <div
                    style={{
                        backgroundColor: appSettings?.bottom_bar?.bg_color?? FOOTER_COLOR,
                        color: appSettings?.bottom_bar?.text_color ?? "#000"
                    }}
                >
                    <div className="container mx-auto ">
                        <div className="flex flex-col lg:flex-row  justify-between items-center my-5">
                            <p className="mb-5 lg:mb-0">© {appSettings?.bottom_bar?.content ?? "All rights reserved"}. Developed by Codexlabbd.</p>
                            <div className="flex justify-between items-center gap-3">

                                <div className="bg-white text-white flex justify-center items-center px-2">
                                    <Image src={"/images/payment.png"} width={300} height={300} alt="footer"/>
                                </div>
                                {/*<div className="bg-white text-white flex justify-center items-center px-2">*/}
                                {/*    <Image src={"/images/stripe.png"} width={40} height={20} alt="footer"/>*/}
                                {/*</div>*/}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer3;
