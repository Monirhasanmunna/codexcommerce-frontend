import React from 'react';
import {getHeaderMenu} from "@/components/Utilities/FetchHeaderMenus/FetchHeaderMenus";
import Navbar3 from "@/components/Segments/Common/Header3/Navbar3";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";

const NavbarWrapper = async () => {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const getHeaderMenuData = await getHeaderMenu(apiBase);
    return <Navbar3 getHeaderMenuData={getHeaderMenuData}/>
};

export default NavbarWrapper;