import {NAVBAR_COLOR, PRIMARY_COLOR} from "@/helpers/consts";
import Link from "next/link";
import Image from "next/image";
import SearchBar from "@/components/Segments/Common/Header/SearchBar";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import NavbarCartAccount from "@/components/Segments/Common/Header/NavbarCartAccount";
import MobileMidbar from "@/components/Segments/Common/Header/MobileMidbar";
import {headers} from "next/headers";
import DesktopMidbar from "@/components/Segments/Common/Header/DesktopMidbar";



const Midbar = ({className, style, appSettings, categoryListResponse, getHeaderCategoryMenuData, getHeaderMenuData}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    return (
        <nav className={className} style={style}>
            {/*Desktop Screen*/}
           <DesktopMidbar
               className=""
               style={{
                   backgroundColor: appSettings.midbar.bg_color ?? NAVBAR_COLOR,
               }}
               appSettings={appSettings}
           />

            {/*Mobile Screen*/}
            <MobileMidbar
                className=" lg:hidden"
                style={{
                    backgroundColor: appSettings.midbar.bg_color ?? NAVBAR_COLOR,
                }}
                appSettings={appSettings}
                categoryListResponse={categoryListResponse}
                getHeaderMenuData={getHeaderMenuData}
            />


        </nav>
    );
};

export default Midbar;