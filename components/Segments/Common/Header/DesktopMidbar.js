import Link from "next/link";
import Image from "next/image";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import SearchBar from "@/components/Segments/Common/Header/SearchBar";
import NavbarCartAccount from "@/components/Segments/Common/Header/NavbarCartAccount";
import {NAVBAR_COLOR, PRIMARY_COLOR} from "@/helpers/consts";



const DesktopMidbar = ({className, style, appSettings}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    return appSettings?.midbar ? (
        <div className={className} style={style}>
            <div
                className="hidden container lg:flex justify-between items-center"
                style={{
                    borderBottomColor: appSettings.midbar.border.color ?? PRIMARY_COLOR,
                    color: appSettings.midbar.text_color ?? "#fff",
                    paddingTop: (appSettings.midbar.padding.top) + "px",
                    paddingBottom: (appSettings.midbar.padding.bottom) + "px",
                }}
            >
                {/* Logo */}
                <div className="w-[30%]">
                    {
                        appSettings.logo.type === "text" ? (
                            <>
                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"> <Link href='/'>{appSettings.logo.content}</Link> </h1>
                            </>
                        ) : (
                            <Link href="/" className="">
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

                {/* Search Bar */}
                <div className="w-[40%]">
                    <SearchBar appSettings={appSettings} className="hidden lg:flex justify-center items-center relative"/>
                </div>



                {/* Icons */}
                <NavbarCartAccount className="w-[30%] flex justify-end" appSettings={appSettings}/>
            </div>
        </div>
    )
        : <></>;
};

export default DesktopMidbar;