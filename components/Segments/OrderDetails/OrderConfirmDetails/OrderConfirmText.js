import React from 'react';
import {FaRegCheckCircle} from "react-icons/fa";
import Link from "next/link";

const OrderConfirmText = () => {
    return (
        <div>
            <div className="pt-[40px] pb-[20px] flex items-center justify-center gap-2">
                <FaRegCheckCircle className="w-10 h-10 text-green-500" />
                <h2 className="text-center text-4xl font-bold">Thank You For Your Order</h2>
            </div>
            <div className="flex justify-center">
                <Link href={"/"} className="text-sm bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600">
                    Back To Home
                </Link>
            </div>
        </div>
    );
};

export default OrderConfirmText;