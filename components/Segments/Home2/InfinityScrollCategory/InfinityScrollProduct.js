"use client"

import React, {useEffect, useState, useRef} from 'react';
import {useSelector} from "react-redux";

import productService from "@/services/utils/product/productService";
import Loader from "@/components/Utilities/Loader/Loader";
import {SECONDARY_COLOR} from "@/helpers/consts";
import ProductCard2 from "@/components/Segments/ProductCard/ProductCard2";
import {useRouter} from "next/navigation";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import InfinityScrollProductSkeleton
    from "@/components/Skeleton/Home2/InfinityScrollCategory/InfinityScrollProductSkeleton";

const InfinityScrollProduct = ({className, style, category, appSettings}) => {
    const maxLength = 30;
    const productListData = useSelector(state => state.product.categoryWiseInfinityProductList)
    const [pagination, setPagination] = useState({page: 1, length: 10, categoryId: category.id});
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [products, setProducts] = useState([]);
    const [isClient, setIsClient] = useState(false)

    const {apiBase, fileBase} = getRuntimeBaseUrls()
    const router = useRouter();
    const firstRowRef = useRef(null);


    useEffect(() => {
        setIsClient(true)
    }, [])

    useEffect(() => {
        fetchScrollProducts()
    }, [pagination]);

    useEffect(() => {
        if(productListData){
            const data = productListData[category.id]

            if(data?.products){
                setProducts(data.products)
                setHasMore(data.products.length < maxLength);
            }
        }
    }, [productListData]);



    const fetchScrollProducts = async () => {
        if (loading || !hasMore) return;
        setLoading(true);
        await productService.getListForHomePage(pagination);

        setLoading(false);
    };

    const handleScroll = () => {
        if (loading || !hasMore) return;

        const firstRow = firstRowRef.current;
        if (!firstRow) return;

        const rect = firstRow.getBoundingClientRect();


        if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            setPagination(prevState => {
                const nextLength = prevState.length + 10;

                if (nextLength <= maxLength) {
                    return { ...prevState, length: nextLength };
                }

                setHasMore(false);
                return prevState;
            });
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [loading, hasMore]);



    // useEffect(() => {
    //     setInterval(() => {
    //         setPagination(state => {
    //             return {...state, length: state.length < maxLength ? state.length + 10 : state.length}
    //         })
    //     }, 10000)
    // }, []);

    // console.log(category)


    return isClient && products?.length ? (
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
                    {products.map((product, index)  => (
                            <div key={product.id} ref={index < 10 ? firstRowRef : null}>
                                <ProductCard2 product={product} appSettings={appSettings}/>
                            </div>
                        ))
                    }
                </div>
                {loading && <p className="text-center text-gray-400 mt-4">Loading...</p>}

            </div>
        </section>
    )
        : <InfinityScrollProductSkeleton
            className={className}
            style={style}
            category={category}
            appSettings={appSettings}
        />;
};

export default InfinityScrollProduct;