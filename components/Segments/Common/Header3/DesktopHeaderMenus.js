import React, {Suspense} from "react";
import CustomLink from "@/components/Utilities/CustomLink/CustomLink";


const DesktopHeaderMenus = ({getHeaderMenuData}) => {

    return (
        <div className="hidden md:block bg-white">
            <div className="container">
                <ul className="flex gap-8 py-6 text-black font-semibold text-sm">
                    <li className="">
                        <Suspense fallback={null}>
                        <CustomLink path="/">Home</CustomLink>
                        </Suspense>
                    </li>
                    <li>
                        <Suspense fallback={null}>
                        <CustomLink path="/categories">Categories</CustomLink>
                        </Suspense>
                    </li>
                    <li>
                        <Suspense fallback={null}>
                        <CustomLink path="/shop2">Shop</CustomLink>
                        </Suspense>
                    </li>
                    {
                        getHeaderMenuData?.data?.headerMenus?.map((item, index) => (
                            <li key={item.id}  className="">
                                <Suspense fallback={null}>
                                <CustomLink path={`/${item.link}`}>{item.title}</CustomLink>
                                </Suspense>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </div>
    );
};

export default DesktopHeaderMenus;
