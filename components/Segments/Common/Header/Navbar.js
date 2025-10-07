import React from 'react';
import NavbarOld from "@/components/Segments/Common/Header/NavbarOld";
import {getHeaderMenu} from "@/components/Utilities/FetchHeaderMenus/FetchHeaderMenus";
import TopBar from "@/components/Segments/Common/Header/TopBar";
import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import {NAVBAR_COLOR, PRIMARY_COLOR, SECONDARY_COLOR} from "@/helpers/consts";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import Midbar from "@/components/Segments/Common/Header/Midbar";
import Menubar from "@/components/Segments/Common/Header/Menubar";
import AllowedDomain from "@/components/Utilities/AllowedDomain/AllowedDomain";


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

const getHeaderMenuCategoryList = async (apiBase) => {


    let graph = `{*,children(status=active){*},children(status=active).count}`

    try {
        const res = await fetch(`${apiBase}/category/list?page=1&length=100&menubar_view=1&graph=${encrypt(graph, graphSqlSecret)}`, {next: { revalidate: 300 }});
        return res.json();
    }
    catch(error){
        console.log(error)

        return null;
    }
}


const Navbar = async ({categoryListResponse}) => {
const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    const getHeaderMenuData = await getHeaderMenu(apiBase);
    const getHeaderCategoryMenuData = await getHeaderMenuCategoryList(apiBase);
    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null
    if(appSettingData?.success){
        appSettings = formatAppSettings(appSettingData.data.appSetting, ['topbar','midbar','footer','menubar','logo','contact_info','social_links', 'sidebar', 'mobile_bottom_nav', 'cart_drawer'])
    }

    return appSettings ? (
        <div
            className={`${appSettings.sidebar.status === "active" ? "fixed top-0 w-full z-50" : ""}`}
        >

            {/*<NavbarOld*/}
            {/*    className=""*/}
            {/*    getHeaderMenuData={getHeaderMenuData}*/}
            {/*    appSettings={appSettings}*/}
            {/*    getHeaderCategoryMenuData={getHeaderCategoryMenuData}*/}
            {/*    categoryListResponse={categoryListResponse}*/}
            {/*/>*/}
            <header className="w-full text-white"
                style={{
                    borderBottomWidth: (appSettings.midbar.border.thickness ?? 3) + "px",
                    borderBottomColor: appSettings.midbar.border.color ?? PRIMARY_COLOR,
                }}
            >
                {
                    appSettings.topbar.status === "active" ? (
                        <TopBar
                            className="text-sm"
                            style={{
                                backgroundColor: appSettings.topbar.bg_color ?? SECONDARY_COLOR,
                                color: appSettings.topbar.text_color ?? "#fff",
                            }}
                            appSettings={appSettings} />
                    ): (
                        <></>
                    )
                }
                <Midbar
                    className={""}
                    appSettings={appSettings}
                    categoryListResponse={categoryListResponse}
                    getHeaderMenuData={getHeaderMenuData}
                    getHeaderCategoryMenuData={getHeaderCategoryMenuData}
                />
                {appSettings.menubar.status === "active" ?
                    (
                        <Menubar
                            appSettings={appSettings}
                            getHeaderMenuData={getHeaderMenuData}
                            getHeaderCategoryMenuData={getHeaderCategoryMenuData}
                        />
                    ) :
                    (
                        <></>
                    )
                }
                <AllowedDomain/>
            </header>
        </div>
    )
        :<></>
};

export default Navbar;