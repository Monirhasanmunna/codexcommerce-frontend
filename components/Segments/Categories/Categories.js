import Image from "next/image";
import Link from "next/link";
import "swiper/css";
import "swiper/css/navigation";
import ChildCategorySection from "@/components/Segments/Home2/Categories/ChildCategorySection";
import CategoryWiseProductSlider from "@/components/Segments/Home2/CategoryWiseProductSlider/CategoryWiseProductSlider";
import TopDiscountProduct from "@/components/Segments/Home2/TopDiscountProduct/TopDiscountProduct";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";




const Categories = ({className, style, categories, categoryLayout, appSettings, topDiscountProductList}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    return categories ?
        (
            <div className={className} style={style} >
                <div className="">
                    {
                        categoryLayout === "normal" ?
                            (
                                <div>
                                    <div className="grid  grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-[5px] md:gap-[15px]">
                                        {categories?.map((category, index) => (
                                            <Link key={index} href={`/categories/${category.id}`}>
                                                <div

                                                    className="bg-white shadow-md rounded p-2 flex flex-col items-center"
                                                >
                                                    <div className="relative w-full aspect-[1/1] p-2 flex justify-center items-center group overflow-hidden">

                                                        <Image
                                                            src={`${fileBase.replace(/\/$/, "")}/${category?.image}`}
                                                            alt={category.title}
                                                            width={800}
                                                            height={800}
                                                            className="w-full h-full object-cover"
                                                        />

                                                    </div>


                                                    <div className="mt-2 bg-gray-200 px-2 lg:px-4 py-1 rounded-full text-sm font-medium">
                                                        {category.title.slice(0, 16)}
                                                    </div>

                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                    {topDiscountProductList?.data?.products.length > 0 &&
                                        <TopDiscountProduct
                                            className=""
                                            appSettings={appSettings}
                                            products={topDiscountProductList?.data?.products}
                                            fileBase={fileBase}
                                        />
                                    }
                                </div>
                            ) : (
                                <div>
                                    <ChildCategorySection categories={categories} serverFileBase={fileBase}/>
                                    <CategoryWiseProductSlider categories={categories} appSettings={appSettings} fileBaseServer={fileBase}/>
                                    {topDiscountProductList?.data?.products.length > 0 &&
                                        <TopDiscountProduct
                                            className=""
                                            appSettings={appSettings}
                                            products={topDiscountProductList?.data?.products}
                                            fileBase={fileBase}
                                        />
                                    }
                                </div>
                            )
                    }

                </div>
            </div>
    )
        :<></>
};

export default Categories;