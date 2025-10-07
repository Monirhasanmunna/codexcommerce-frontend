'use client'

import React from 'react';
import Image from "next/image";
import Link from "next/link";
import {calculatePercentage} from "@/helpers/calculatePercentage";
import { BsCart3 } from "react-icons/bs";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const ProductCard = ({product}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()

    const discountPrice = product.discount_type==='cash' ? product.discount : calculatePercentage(product.discount, product?.variations[0]?.regular_price)

    const afterDiscountPrice = Number(product?.variations[0]?.regular_price) - discountPrice;

    return  (
        <Link href={`/product/${product.id}`}>
            <div className="group bg-white border rounded overflow-hidden">
                <div className="relative w-full md:h-[280px] p-2 flex justify-center items-center group overflow-hidden">

                    <Image
                        src={`${fileBase.replace(/\/$/, "")}/${product?.thumbnail}`}
                        width={400}
                        height={300}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                    />
                    {/*<div className="absolute bottom-0 w-full opacity-0 translate-y-full group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-in-out">*/}
                    {/*    <div className="bg-[#d10024]/80 py-5">*/}
                    {/*        <div className="flex justify-center gap-5">*/}
                    {/*            <FaHeart className="text-white text-center mb-2 text-xl cursor-pointer" />*/}
                    {/*            <FaShoppingCart className="text-white text-center mb-2 text-xl cursor-pointer" />*/}
                    {/*            <GoGitCompare className="text-white text-center mb-2 text-xl cursor-pointer" />*/}
                    {/*        </div>*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                </div>
                <div className="py-2 px-1 md:p-2">
                    <h2 className="text-gray-700 font-medium text-center text-[14px] md:text-[16px]">{product.name.slice(0, 40)}...</h2>
                    <div className="">
                        <div className="flex items-center justify-center gap-2 mt-2">
                            <span className="text-[14px] md:text-[16px] font-bold" style={{color: PRIMARY_COLOR}}>৳  {Number(afterDiscountPrice.toFixed(2))}</span>
                            <span className="text-gray-500 line-through text-[12px] md:text-sm">{product?.variations[0]?.regular_price}</span>
                        </div>
                        <div className="mt-2 md:mt-0">
                            <button type="button"
                                    className="py-1.5 px-4 md:py-2 flex justify-center text-sm font-medium rounded border text-white w-full mt-2" style={{backgroundColor: PRIMARY_COLOR}}>
                                <div className="flex gap-2">
                                    <BsCart3  className="w-4 h-4"/>
                                    <div>Order Now</div>
                                </div>
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;