import React from 'react';
import {SECONDARY_COLOR} from "@/helpers/consts";
import ServerProductCard from "@/components/NoClient/ProductCard/ServerProductCard";

const ServerChildCategorySliderProduct = ({categories, appSettings, fileBaseServer}) => {
    return (
        <>
            {
                categories?.map(category => (
                    <div key={category.id} className="">
                        {
                            category.products.length > 0
                                ? (
                                    <div className="flex items-center justify-between mb-5">
                                        <h2 className="text-2xl font-bold">{category.title}</h2>
                                        <div>
                                            <button type="button"
                                                    className={`py-1.5 px-4 md:py-2 flex justify-center text-sm font-medium  text-white w-full mt-2`} style={{backgroundColor: SECONDARY_COLOR}}>

                                                <div onClick={() => router.push(`/categories/${category.id}`)}>View All</div>

                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <></>
                                )
                        }

                        <div
                            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5 lg:gap-15"
                        >
                            {category?.products?.map((product, index) => (
                                <div key={product.id}>
                                    <ServerProductCard product={product} appSettings={appSettings} fileBaseServer={fileBaseServer}/>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            }
        </>
    );
};

export default ServerChildCategorySliderProduct;