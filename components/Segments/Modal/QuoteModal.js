"use client"

import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import reviewService from "@/services/utils/product/reviewService";
import orderService from "@/services/utils/order/orderService";
import quoteService from "@/services/utils/Quote/quoteService";
import {useRouter} from "next/navigation";

const QuoteModal = ({openQuoteModal, setOpenQuoteModal, product}) => {

    const router = useRouter();





    return openQuoteModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
            <div className="bg-white p-6 rounded shadow-lg w-[90%] md:w-[60%] lg:w-[30%]">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold"></h2>
                    <button onClick={() => setOpenQuoteModal(false)} className="text-gray-500 text-lg">X</button>
                </div>
                <div className="text-center">
                    <h2 className="text-lg font-semibold mb-2">Your Quotation is created</h2>



                    {/* Submit button */}
                    <div className="flex justify-between gap-4">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                router.push("/quote")
                            }}
                            className="mt-4 w-full bg-sky-400 hover:bg-sky-500 text-white font-semibold py-2 px-4 rounded-md transition-colors"
                        >
                            Quotation List
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setOpenQuoteModal(false)
                            }}
                            className="mt-4 w-full bg-sky-400 hover:bg-sky-500 text-white font-semibold py-2 px-4 rounded-md transition-colors"
                        >
                            Back to the Shopping
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuoteModal;
