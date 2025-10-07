import React from 'react';
import {FaFilter} from "react-icons/fa";
import ProductCard2 from "@/components/Segments/ProductCard/ProductCard2";
import {TERTIARY_COLOR} from "@/helpers/consts";

const ShopProducts = ({appSettings, searchListData, firstRowRef, loading, isFilterOptionOpen, setIsFilterOptionOpen}) => {
    return (
        <div className="col-span-4">
            {/* Sorting Options */}

            <div className={`${
                appSettings.sidebar.status === "active"
                    ? "hidden"
                    : appSettings.shop_page.filter.status === "active"
                        ? "flex justify-between items-center mb-6"
                        : "hidden"
            }`}>
                <div className="lg:hidden flex items-center gap-2 px-4 py-2 rounded" style={{backgroundColor: TERTIARY_COLOR}} onClick={() => setIsFilterOptionOpen(!isFilterOptionOpen)}>
                    <FaFilter className="w-4 h-4"/>
                    <h2 className="">Filter</h2>
                </div>
                <select className="border border-gray-300 py-2 px-4 rounded" style={{backgroundColor: TERTIARY_COLOR}}>
                    <option>Default sorting</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                </select>

            </div>

            {/* Product Items */}
            {/*<div>*/}
            {/*    {searchListData?.products?.length > 0 ? (*/}
            {/*        <div>*/}
            {/*            <div className={`${appSettings.sidebar.status === "active" ? "grid  grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-[5px] md:gap-[15px]" : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-[5px] md:gap-[10px]"}`}>*/}
            {/*                {searchListData.products.map((product, index) => (*/}
            {/*                    <div key={product.id} ref={index < 30 ? firstRowRef : null}>*/}
            {/*                        <ProductCard2  product={product} appSettings={appSettings}/>*/}
            {/*                    </div>*/}
            {/*                ))}*/}
            {/*            </div>*/}
            {/*            {loading && (*/}
            {/*                <p className="text-center text-gray-400 mt-4">Loading...</p>*/}
            {/*            )}*/}
            {/*        </div>*/}
            {/*    ) : (*/}
            {/*        <div className="flex justify-center items-center h-[80vh]">*/}
            {/*            <h2 className="text-center text-lg">There is no product here</h2>*/}
            {/*        </div>*/}
            {/*    )}*/}
            {/*</div>*/}
            <div className="relative">
                {/* Dim background when loading */}
                <div className={`${loading ? "opacity-40 pointer-events-none" : "opacity-100"} transition-opacity duration-200`}>
                    {searchListData?.products?.length > 0 ? (
                        <div className={`${
                            appSettings.sidebar.status === "active"
                                ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-[5px] md:gap-[10px]"
                                : appSettings.shop_page.filter.status === "active"
                                    ?"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-[5px] md:gap-[10px]"
                                    : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-[5px] md:gap-[15px]"
                        }`}>
                            {searchListData.products.map((product, index) => (
                                <div key={product.id} ref={index < 30 ? firstRowRef : null}>
                                    <ProductCard2 product={product} appSettings={appSettings} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="h-[50vh] flex items-center justify-center">
                            <h2 className="text-center">There is no product here</h2>
                        </div>
                    )}
                </div>

                {/* Loader Overlay */}
                {loading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10">
                        {/* Simple spinner */}
                        <div className="w-12 h-12 border-4 border-gray-300 border-t-green-500 rounded-full animate-spin"></div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShopProducts;