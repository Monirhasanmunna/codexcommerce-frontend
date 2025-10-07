"use client";

import React, { useEffect, useRef, useState } from "react";
import FilterOptions from "@/components/Segments/Shop/FilterOptions";
import { useSelector } from "react-redux";
import searchService from "@/services/utils/search/searchService";
import Loader from "@/components/Utilities/Loader/Loader";
import ProductCard2 from "@/components/Segments/ProductCard/ProductCard2";
import FilterOptionsDrawer from "@/components/Segments/Shop/FilterOptionsDrawer";
import { FaFilter } from "react-icons/fa";
import {TERTIARY_COLOR} from "@/helpers/consts";
import ShopProducts from "@/components/Segments/Shop/ShopProducts";

const Shop = ({className, style, searchParams, appSettings }) => {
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
    const [isClient, setIsClient] = useState(false)

    const firstRowRef = useRef(null);
    const didMountRef = useRef(false);
    const maxLength = searchListData?.products?.length + 20;

    const selectedCategory = checkedCategoryIds.map((category) => category).join(",");
    const selectedBrand = checkedBrandIds.map((brand) => brand).join(",");
    const selectedColor = checkedColorIds.map((color) => color).join(",");

    useEffect(() => {
        setIsClient(true)
    }, []);


    useEffect(() => {
        if (categoryId) {
            setCheckedCategoryIds([categoryId])
        }
        else {
            setCheckedCategoryIds([]);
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
            }, 300);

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


    return !(searchListData&& isClient) ? (
        <Loader/>
    ) : (
        <div>
            {/* Header */}
            <div className={className} style={style}>
                <div className={`${
                    appSettings.sidebar.status === "active"
                        ? ""
                        : appSettings.shop_page.filter.status === "active"
                            ? "grid grid-cols-1 lg:grid-cols-5 gap-8"
                            : ""
                }`}>
                    {/* Sidebar - Filters */}
                    <div className={`${
                        appSettings.sidebar.status === "active"
                            ? "hidden"
                            : appSettings.shop_page.filter.status === "active"
                                ? ""
                                : "hidden"
                    }`}>
                        <div className="hidden lg:block">
                            <FilterOptions
                                className="hidden lg:block col-span-1 overflow-y-auto"
                                productListData={searchListData}
                                checkedCategoryIds={checkedCategoryIds}
                                setCheckedCategoryIds={setCheckedCategoryIds}
                                checkedBrandIds={checkedBrandIds}
                                setCheckedBrandIds={setCheckedBrandIds}
                                selectedRange={selectedRange}
                                setSelectedRange={setSelectedRange}
                                checkedColorIds={checkedColorIds}
                                setCheckedColorIds={setCheckedColorIds}
                                appSettings={appSettings}
                            />
                        </div>
                        <div className="lg:hidden">
                            <FilterOptionsDrawer
                                className={`fixed inset-0 z-50 transition-opacity duration-300 ${isFilterOptionOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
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
                                appSettings={appSettings}
                            />
                        </div>
                    </div>

                    {/* Products Grid */}
                    <ShopProducts
                        appSettings={appSettings}
                        searchListData={searchListData}
                        firstRowRef={firstRowRef}
                        isFilterOptionOpen={isFilterOptionOpen}
                        setIsFilterOptionOpen={setIsFilterOptionOpen}
                        loading={loading}
                    />
                </div>
            </div>
        </div>
    );
};

export default Shop;
