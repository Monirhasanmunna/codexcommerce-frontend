import React from 'react';
import {FaChevronLeft, FaChevronRight} from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const ServerChildCategorySection = ({categories, serverFileBase}) => {
    return (
        <section className="py-[10px] md:px-4">

            <div className="flex justify-center items-center mb-6">
                <h2 className="text-2xl font-bold">Categories</h2>
            </div>

            <div className="relative">
                {/* Left Arrow */}
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:flex">
                    <button className="swiper-button-prev p-2 ">
                        <FaChevronLeft className="text-gray-500 text-sm" />
                    </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-5
                max-[639px]:[&>*:nth-child(n+3)]:hidden
                        sm:max-[767px]:[&>*:nth-child(n+4)]:hidden
                        md:max-[1023px]:[&>*:nth-child(n+5)]:hidden
                        lg:max-[1279px]:[&>*:nth-child(n+6)]:hidden
                        xl:max-[1535px]:[&>*:nth-child(n+7)]:hidden
                        2xl:[&>*:nth-child(n+8)]:hidden
                "
                >
                    {categories.map((category, index) => (
                        <div key={index}>
                            <Link href={`/categories/${category.id}`}>
                                <div className={`w-full h-[180px] md:h-[250px] p-2 flex flex-col justify-center items-center group overflow-hidden bg-gray-100 rounded `}>
                                    <Image
                                        src={`${serverFileBase.replace(/\/$/, "")}/${category?.image}`}
                                        alt="category image"
                                        width={800}
                                        height={800}
                                        className="w-full h-full object-cover"
                                    />
                                    <p className="mt-2 text-[0.8rem] font-bold">{category.title}</p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

                {/*Right Arrow*/}
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:flex">
                    <button className="swiper-button-next p-2 ">
                        <FaChevronRight className="text-gray-500 text-lg" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ServerChildCategorySection;