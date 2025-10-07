import React from 'react';
import {SECONDARY_COLOR} from "@/helpers/consts";
import ProductCard2 from "@/components/Segments/ProductCard/ProductCard2";
import ProductCardSkeleton from "@/components/Skeleton/ProductCard/ProductCardSkeleton";

const InfinityScrollProductSkeleton = ({className, style, category, appSettings}) => {
    return  category.products_count > 0 ?(
        <section className={className} style={style}>
            <div className="py-[20px]">
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-2xl font-bold uppercase">{category.title}</h2>
                    <div>
                        <button type="button"
                                className={`py-1.5 px-4 md:py-2 flex justify-center text-sm font-medium  text-white w-full mt-2`} style={{backgroundColor: SECONDARY_COLOR}}>

                            <div onClick={() => router.push(`/categories/${category.id}`)}>View All</div>

                        </button>
                    </div>
                </div>

                <div
                    className="grid  grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
                    style={{
                        gap: (appSettings?.product_card?.gap ?? 5) + 'px'
                    }}
                >
                    {
                        [1,2,3,4,5,6].map((product, index)  => (
                            <div key={product.id}>
                                <ProductCardSkeleton product={product} appSettings={appSettings}/>
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>
    )
        :<></>
};

export default InfinityScrollProductSkeleton;