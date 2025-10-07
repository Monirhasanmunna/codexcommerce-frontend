"use client";

import React, { useEffect, useRef, useState } from "react";
import ProductCard from "@/components/Segments/ProductCard/ProductCard";
import FilterOptions from "@/components/Segments/Shop/FilterOptions";
import { useSelector } from "react-redux";
import searchService from "@/services/utils/search/searchService";
import Loader from "@/components/Utilities/Loader/Loader";
import FilterOptionsDrawer from "@/components/Segments/Shop/FilterOptionsDrawer";
import {TERTIARY_COLOR} from "@/helpers/consts";
import {FaFilter} from "react-icons/fa";



const Shop = ({ searchParams }) => {
    const { search, categoryId } = searchParams;

    const searchListData = useSelector((state) => state.search.searchList);

    const [pagination, setPagination] = useState({
        page: 1,
        length: 20,
        searchText: "",
        categoryId: null,
        brandId: null,
        colorId: null,
        minPrice: null,
        maxPrice: null,
    });

    const [checkedCategoryIds, setCheckedCategoryIds] = useState([]);
    const [checkedBrandIds, setCheckedBrandIds] = useState([]);
    const [checkedColorIds, setCheckedColorIds] = useState([]);
    const [selectedRange, setSelectedRange] = useState([]);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [isFilterOptionOpen, setIsFilterOptionOpen] = useState(false);

    const firstRowRef = useRef(null);
    const didMountRef = useRef(false);
    const maxLength = searchListData?.products?.length + 20;

    const selectedCategory = checkedCategoryIds.map((category) => category).join(",");
    const selectedBrand = checkedBrandIds.map((brand) => brand).join(",");
    const selectedColor = checkedColorIds.map((color) => color).join(",");

    useEffect(() => {
        if (categoryId) {
            setCheckedCategoryIds((prev) =>
                prev.includes(categoryId) ? prev : [...prev, categoryId]
            );
        }
    }, [categoryId]);

    useEffect(() => {
        if (didMountRef.current) {
            setPagination((prev) => ({
                ...prev,
                page: 1,
                length: 20,
                searchText: search,
                categoryId: selectedCategory,
                brandId: selectedBrand,
                colorId: selectedColor,
                minPrice: selectedRange[0],
                maxPrice: selectedRange[1],
            }));
        }
    }, [search, selectedCategory, selectedBrand, selectedColor, selectedRange]);

    // Initial load
    useEffect(() => {
        const initialPagination = {
            page: 1,
            length: 20,
            searchText: search || "",
            categoryId: categoryId || null,
            brandId: null,
            colorId: null,
            minPrice: null,
            maxPrice: null,
        };

        setPagination(initialPagination);
        searchService.search(initialPagination);
        didMountRef.current = true;
    }, []);

    // Call search API when pagination updates
    useEffect(() => {
        if (pagination?.page && pagination?.length) {
            const delay = setTimeout(() => {
                searchService.search(pagination);
            }, 0);

            return () => clearTimeout(delay);
        }
    }, [pagination]);

    const fetchScrollProducts = async () => {
        if (loading || !hasMore) return;

        setLoading(true);


        if(pagination.length <= maxLength){
            const newLength = pagination.length + 10;

            await searchService.getSearchProductList({
                ...pagination,
                length: newLength,
            });
            setPagination((prev) => ({
                ...prev,
                length: newLength,
            }));
        }

        setLoading(false);
    };

    const handleScroll = () => {
        if (loading || !hasMore) return;

        const firstRow = firstRowRef.current;
        if (!firstRow) return;

        const rect = firstRow.getBoundingClientRect();
        if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            fetchScrollProducts();
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [loading, hasMore, searchListData]);

    useEffect(() => {
        if (searchListData?.products?.length >= maxLength) {
            setHasMore(false);
        }
    }, [searchListData]);

    return !searchListData ? (
        <Loader />
    ) : (
        <div>
            {/* Header */}
            {/*<div className="bg-gray-200 mb-8">*/}
            {/*    <div className="container py-[60px]">*/}
            {/*        <h2 className="text-2xl font-semibold">Shop Category</h2>*/}
            {/*        <p className="text-gray-500">Very us move be blessed multiply night</p>*/}
            {/*    </div>*/}
            {/*</div>*/}

            <div className="container py-[80px]">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Sidebar - Filters */}
                    <div className="hidden lg:block">
                        <FilterOptions
                            productListData={searchListData}
                            checkedCategoryIds={checkedCategoryIds}
                            setCheckedCategoryIds={setCheckedCategoryIds}
                            checkedBrandIds={checkedBrandIds}
                            setCheckedBrandIds={setCheckedBrandIds}
                            selectedRange={selectedRange}
                            setSelectedRange={setSelectedRange}
                            checkedColorIds={checkedColorIds}
                            setCheckedColorIds={setCheckedColorIds}

                        />
                    </div>
                    <div className="lg:hidden">
                        <FilterOptionsDrawer
                            productListData={searchListData}
                            checkedCategoryIds={checkedCategoryIds}
                            setCheckedCategoryIds={setCheckedCategoryIds}
                            checkedBrandIds={checkedBrandIds}
                            setCheckedBrandIds={setCheckedBrandIds}
                            selectedRange={selectedRange}
                            setSelectedRange={setSelectedRange}
                            checkedColorIds={checkedColorIds}
                            setCheckedColorIds={setCheckedColorIds}
                            isFilterOpen={isFilterOptionOpen}
                            setIsFilterOpen={setIsFilterOptionOpen}
                        />
                    </div>

                    {/* Products Grid */}
                    <div className="col-span-4">
                        {/* Sorting Options */}

                        <div className="flex justify-between items-center mb-6">
                            <div className="lg:hidden flex items-center gap-2 px-4 py-2 rounded" style={{backgroundColor: TERTIARY_COLOR}} onClick={() => setIsFilterOptionOpen(!isFilterOptionOpen)}>
                                <FaFilter className="w-4 h-4"/>
                                <h2 className="">Filter</h2>
                            </div>
                            <select className="border border-gray-300 py-2 px-4 rounded">
                                <option>Default sorting</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>

                        </div>

                        {/* Product Items */}
                        <div>
                            {searchListData?.products?.length > 0 ? (
                                <div>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-[5px] md:gap-[15px]">
                                        {searchListData.products.map((product, index) => (
                                            <div key={product.id} ref={index < 30 ? firstRowRef : null}>
                                                <ProductCard  product={product} />
                                            </div>
                                        ))}
                                    </div>
                                    {loading && (
                                        <p className="text-center text-gray-400 mt-4">Loading...</p>
                                    )}
                                </div>
                            ) : (
                                <div>
                                    <h2 className="text-center">There is no product here</h2>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shop;
