import React, {useEffect, useRef, useState} from 'react';
import {useSelector} from "react-redux";
import brandService from "@/services/utils/product/brandService";
import categoryService from "@/services/utils/product/categoryService";
import {IoIosCheckbox, IoIosSquareOutline} from "react-icons/io";
import ReactSlider from "react-slider";
import colorService from "@/services/utils/product/colorService";



const FilterOptions = ({className, style, productListData, checkedCategoryIds, setCheckedCategoryIds, setCheckedBrandIds, checkedBrandIds, selectedRange, setSelectedRange, checkedColorIds, setCheckedColorIds, appSettings}) => {
    const brandListData = useSelector(state => state.brand.brandList)
    const categoryListData = useSelector(state => state.category.categoryList)
    const colorListData = useSelector(state => state.color.colorList)
    const [pagination, setPagination] = useState({page: 1, length: 100});
    const [values, setValues] = useState([500, 5500]);
    const MIN = 50;
    const MAX = 20000;



    useEffect(() => {
        brandService.getBrandList(pagination)
        categoryService.getList(pagination)
        colorService.getColorList(pagination)
    },[])

    // Toggle Category Id
    const toggleCategoryId = (itemId) => {
        setCheckedCategoryIds((prev) =>
            prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
        );
    };

// Toggle Brand Id
    const toggleBrandId = (itemId) => {
        setCheckedBrandIds((prev) =>
            prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
        );
    };

// Toggle Color Id
    const toggleColorId = (itemId) => {
        setCheckedColorIds((prev) =>
            prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
        );
    };


    const handleAfterChange = (newValues) => {
        setSelectedRange([...newValues]);
    };



    return (
        <div className={className} style={style}>
            <div className="space-y-12">
                {(appSettings.shop_page.filter.status && appSettings.shop_page.filter.browse_categories.status) === "active" ?
                    <div className="p-5 border">
                        <h3 className="font-semibold mb-3 py-3 border-b border-[#D10024]">Browse Categories</h3>
                        <div className="text-gray-600 space-y-1">
                            {
                                categoryListData && categoryListData?.categories?.map(category => (
                                    <div  key={category.id} onClick={() => toggleCategoryId(category.id)} className="flex items-center gap-2 cursor-pointer">
                                        <button>
                                            {checkedCategoryIds.includes(category.id) ? (
                                                <IoIosCheckbox className="w-6 h-6 text-[#D10024] cursor-pointer" />
                                            ) : (
                                                <IoIosSquareOutline className="w-6 h-6 cursor-pointer" />
                                            )}
                                        </button>
                                        <p>{category.title}</p>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                    :<></>
                }

                {(appSettings.shop_page.filter.status && appSettings.shop_page.filter.product_brand.status) === "active" ?
                    <div className="p-5 border">
                        <h3 className="font-semibold mb-3 py-3 border-b border-[#D10024]">Product Brand</h3>
                        <div className="text-gray-600 space-y-1">
                            {
                                brandListData && brandListData?.brands?.map(brand => (
                                    <div  key={brand.id} onClick={() => toggleBrandId(brand.id)} className="flex items-center gap-2 cursor-pointer">
                                        <button >
                                            {checkedBrandIds.includes(brand.id) ? (
                                                <IoIosCheckbox className="w-6 h-6 text-[#D10024] cursor-pointer" />
                                            ) : (
                                                <IoIosSquareOutline className="w-6 h-6 cursor-pointer" />
                                            )}
                                        </button>
                                        <p>{brand.name}</p>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                    :<></>
                }

                {(appSettings.shop_page.filter.status && appSettings.shop_page.filter.color_filter.status) === "active" ?
                    <div className="p-5 border">
                        <h3 className="font-semibold mb-3 py-3 border-b border-[#D10024]">Color Filter</h3>
                        <div className="text-gray-600 space-y-1">
                            {
                                colorListData && colorListData?.colors?.map(color => (
                                    <div  key={color.id} onClick={() => toggleColorId(color.id)} className="flex items-center gap-2 cursor-pointer">
                                        <button >
                                            {checkedColorIds.includes(color.id) ? (
                                                <IoIosCheckbox className="w-6 h-6 text-[#D10024] cursor-pointer" />
                                            ) : (
                                                <IoIosSquareOutline className="w-6 h-6 cursor-pointer" />
                                            )}
                                        </button>
                                        <p>{color.name}</p>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                    :<></>
                }

                {(appSettings.shop_page.filter.status && appSettings.shop_page.filter.price_range.status) === "active" ?
                    <div className="p-5 border">
                        <div className="">
                            <h3 className="text-lg font-semibold mb-4">Price Range</h3>

                            {/* Slider Component */}
                            <ReactSlider
                                className="relative w-full h-2 bg-gray-300 rounded-lg"
                                thumbClassName="w-6 h-6 bg-white border-2 border-red-500 rounded-full mt-[-8px] focus:outline-none"
                                trackClassName="bg-red-500 h-2 rounded-full"
                                min={MIN}
                                max={MAX}
                                step={100}
                                value={values}
                                onChange={(newValues) => setValues(newValues)}
                                onAfterChange={handleAfterChange}
                                pearling
                                minDistance={200}
                            />

                            {/* Input Fields */}
                            <div className="flex justify-between items-center mt-4">
                                <input
                                    type="text"
                                    value={values[0].toLocaleString()}
                                    readOnly
                                    className="border p-2 rounded-md w-24 text-center"
                                />
                                <span className="mx-2">-</span>
                                <input
                                    type="text"
                                    value={values[1].toLocaleString()}
                                    readOnly
                                    className="border p-2 rounded-md w-24 text-center"
                                />
                            </div>
                        </div>
                    </div>
                    :<></>
                }

            </div>
        </div>
    );
};

export default FilterOptions;