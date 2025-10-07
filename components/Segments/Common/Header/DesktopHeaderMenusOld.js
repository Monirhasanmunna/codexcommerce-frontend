import React, {Suspense} from "react";
import CustomLink from "@/components/Utilities/CustomLink/CustomLink";


const DesktopHeaderMenusOld = ({className, style, appSettings, getHeaderMenuData, getHeaderCategoryMenuData}) => {

    if(getHeaderCategoryMenuData?.data?.categories)  {
        getHeaderCategoryMenuData.data.categories = getHeaderCategoryMenuData.data.categories.filter(item => !item.parent_id)
    }


    return (
        <div
            className={className}
            style={style}
        >
            <div className="container">
                <ul
                    className="flex flex-wrap items-center gap-2 text-sm"
                    style={{
                        paddingTop: (appSettings?.menubar?.padding?.top) + "px",
                        paddingBottom: (appSettings?.menubar?.padding?.bottom) + "px",
                    }}
                >

                    <Suspense fallback={null}>
                        <CustomLink
                            menubarSettings={appSettings?.menubar}
                            path="/"
                        >
                            Home
                        </CustomLink>
                    </Suspense>


                    <Suspense fallback={null}>
                        <CustomLink
                            menubarSettings={appSettings?.menubar}
                            path="/categories"
                        >
                            Categories
                        </CustomLink>
                    </Suspense>


                    <Suspense fallback={null}>
                        <CustomLink
                            menubarSettings={appSettings?.menubar}
                            path="/shop"
                        >
                            Shop
                        </CustomLink>
                    </Suspense>

                    {
                        getHeaderCategoryMenuData?.data?.categories?.map((item, index) => (
                            <Suspense  key={index}  fallback={null}>
                                <CustomLink
                                    menubarSettings={appSettings?.menubar}
                                    path={`/categories/${item.id}`}
                                >
                                    {item.title}
                                </CustomLink>
                            </Suspense>
                        ))
                    }


                    {
                        getHeaderMenuData?.data?.headerMenus?.map((item, index) => (
                            <Suspense  key={index}  fallback={null}>
                                <CustomLink
                                    menubarSettings={appSettings?.menubar}
                                    path={`${item.link}`}
                                >
                                    {item.title}
                                </CustomLink>
                            </Suspense>
                        ))
                    }
                </ul>
            </div>
        </div>
    );
};

export default DesktopHeaderMenusOld;
