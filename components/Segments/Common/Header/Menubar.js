import React from 'react';
import DesktopHeaderMenus from "@/components/Segments/Common/Header/DesktopHeaderMenus";

const Menubar = ({appSettings, getHeaderMenuData, getHeaderCategoryMenuData}) => {
    return (
        <>
            <DesktopHeaderMenus
                className="hidden lg:block shadow"
                style={{
                    backgroundColor: appSettings.menubar?.bg_color ?? "white",
                    color: appSettings.menubar?.text_color ?? "#000",
                }}
                getHeaderMenuData={getHeaderMenuData}
                appSettings={appSettings}
            />
        </>
    );
};

export default Menubar;