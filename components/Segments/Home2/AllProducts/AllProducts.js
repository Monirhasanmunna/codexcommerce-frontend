"use client"

import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from "react-redux";
import productService from "@/services/utils/product/productService";
import ProductCard2 from "@/components/Segments/ProductCard/ProductCard2";
import AllProductsSkeleton from "@/components/Skeleton/Home2/AllProducts/AllProductsSkeleton";

const AllProducts = ({ appSettings }) => {
    const productDataList = useSelector(state => state.product.infinityAllProductList);
    const [pagination, setPagination] = useState({ page: 1, length: 0 });
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [isClient, setIsClient] = useState(false)

    const observerRef = useRef(null);
    const bottomRef = useRef(null);

    useEffect(() => {
        let lengthData = localStorage.getItem('length_data');

        let initialLength = 30;
        if(lengthData){
           lengthData = JSON.parse(lengthData);
           const diff = lengthData.expired_at -  Date.now();
           if(diff < 30 * 60 * 1000){
               initialLength = lengthData.length;
           }
        }
        const initialPagination = { page: 1, length: initialLength };
        setPagination(initialPagination);
        productService.getListForHomePage(initialPagination);
        setIsClient(true)
    }, []);

    const fetchMoreProducts = async () => {
        if (loading || !hasMore) return;

        setLoading(true);

        const newLength = pagination.length * 2;
        localStorage.setItem('length_data', JSON.stringify({ length: newLength, expired_at: Date.now() + 30 * 60 * 1000 }));
        await productService.getListForHomePage({ ...pagination, length: newLength });

        setPagination(prev => ({ ...prev, length: newLength }));

        setLoading(false);
    };

    useEffect(() => {
        if (productDataList?.products?.length >= productDataList?.count) {
            setHasMore(false);
        }
    }, [productDataList]);

    // IntersectionObserver to trigger loading
    useEffect(() => {
        if (loading) return;
        if (observerRef.current) observerRef.current.disconnect();

        observerRef.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                fetchMoreProducts();
            }
        });

        if (bottomRef.current) observerRef.current.observe(bottomRef.current);
    }, [bottomRef.current, loading, hasMore]);

    return isClient && productDataList?.products?.length ?(
        <section className="container mx-auto px-4 py-[10px] md:py-[40px]">
            <h2 className="text-2xl font-bold mb-5 uppercase">All Products</h2>
            <div>
                    <div>
                        <div
                            className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6`}
                            style={{ gap: (appSettings?.product_card?.gap ?? 5) + 'px' }}
                        >
                            {productDataList.products.map((product) => (
                                <div key={product.id}>
                                    <ProductCard2 product={product} appSettings={appSettings} />
                                </div>
                            ))}
                        </div>

                        {/* Bottom observer trigger */}
                        <div ref={bottomRef} className="h-10 w-full"></div>

                        {loading && (
                            <p className="text-center text-gray-400 mt-4">Loading...</p>
                        )}
                    </div>
            </div>
        </section>
    )
        :
        <></>
        // <AllProductsSkeleton
        //     appSettings={appSettings}
        // />
};

export default AllProducts;
