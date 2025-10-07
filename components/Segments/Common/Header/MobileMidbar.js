import Link from "next/link";
import Image from "next/image";
import MobileSearchbar from "@/components/Segments/Common/Header/MobileSearchbar";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import MobileMenuBtn from "@/components/Segments/Common/Header/MobileMenuBtn";
import MobileNavbarCart from "@/components/Segments/Common/Header/MobileNavbarCart";
import {headers} from "next/headers";
import {NAVBAR_COLOR, PRIMARY_COLOR} from "@/helpers/consts";



const MobileMidbar = ({className, style, appSettings, categoryListResponse, getHeaderMenuData}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)



    return (
        <div className={className} style={style}>
            <div
                className="container mx-auto flex justify-between items-center"
                style={{
                    backgroundColor: appSettings.midbar.bg_color ?? NAVBAR_COLOR,
                    color: appSettings.midbar.text_color ?? "#fff",
                    paddingTop: (appSettings.midbar.padding.top) + "px",
                    paddingBottom: (appSettings.midbar.padding.bottom) + "px",
                }}
            >
                <MobileMenuBtn
                    className="w-[20%]"
                    appSettings={appSettings}
                    categoryListResponse={categoryListResponse}
                    getHeaderMenuData={getHeaderMenuData}
                />
                <div className="w-[60%] flex justify-center items-center">
                    {
                        appSettings.logo.type === "text" ? (
                            <>
                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"> <Link href='/'>{appSettings.logo.content}</Link> </h1>
                            </>
                        ) : (
                            <Link href="/">
                                <Image
                                    src={`${fileBase.replace(/\/$/, "")}/${appSettings.logo.content}`}
                                    alt="header"
                                    width={250}
                                    height={100}
                                    sizes="100vw"
                                    className="h-[60px] w-auto object-contain"
                                />
                            </Link>
                        )
                    }
                </div>
                <MobileNavbarCart
                    className="w-[20%] flex justify-end pr-4"
                    appSettings={appSettings}
                />
            </div>
            <MobileSearchbar
                appSettings={appSettings}
                className={`w-full relative`}
                style={{
                    backgroundColor: (appSettings.midbar.mobile_search_bar.outer.bg_color) ?? "#ffffff",
                }}
            />
        </div>
    );
};

export default MobileMidbar;