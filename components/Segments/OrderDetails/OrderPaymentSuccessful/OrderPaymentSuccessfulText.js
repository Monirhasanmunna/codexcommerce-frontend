import React from 'react';
import {FaRegCheckCircle} from "react-icons/fa";
import Link from "next/link";

const OrderPaymentSuccessfulText = () => {
    return (
        <div>
            <div className="pt-[40px] pb-[20px] flex items-center justify-center gap-2">
                <FaRegCheckCircle className="w-10 h-10 text-green-500" />
                <h2 className="text-center text-4xl font-bold text-green-600">Payment Successful</h2>
            </div>
        </div>
    );
};

export default OrderPaymentSuccessfulText;