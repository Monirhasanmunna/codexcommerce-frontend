"use client"

import React, { useEffect, useState } from 'react';
import { FaUser } from "react-icons/fa";
import {useSelector} from "react-redux";
import {useRouter} from "next/navigation";
import quoteService from "@/services/utils/Quote/quoteService";

const MakeQuoteBtn = () => {
    const getQuoteFlag = useSelector((state) => state.quote.quoteMode);
    const router = useRouter();

    useEffect(() => {
        quoteService.syncQuoteMode()
    }, [])

    const handleMakeQuote = () => {
        quoteService.enableQuoteMode()

    };

    const handleQuotationList = () => {
        router.push("/quote")
    };

    return (
        <>
            {getQuoteFlag ? (
                <span onClick={handleQuotationList} className="flex items-center gap-1 cursor-pointer">
                    <FaUser /> Quotation List
                </span>
            ) : (
                <span onClick={handleMakeQuote} className="flex items-center gap-1 cursor-pointer">
                    <FaUser /> Make Quotation
                </span>
            )}
        </>
    );
};

export default MakeQuoteBtn;