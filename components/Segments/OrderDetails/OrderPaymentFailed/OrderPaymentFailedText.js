import React from 'react';
import {FaRegCheckCircle} from "react-icons/fa";
import Link from "next/link";
import {ImCancelCircle} from "react-icons/im";

const OrderPaymentFailedText = () => {
    return (
        <div>
            <div className="pt-[40px] pb-[20px] flex items-center justify-center gap-2">
                <ImCancelCircle  className="w-10 h-10 text-red-500" />
                <h2 className="text-center text-4xl font-bold text-red-600">Payment Failed</h2>
            </div>
        </div>
    );
};

export default OrderPaymentFailedText;