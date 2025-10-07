import React, {useEffect, useState} from 'react';
import Image from "next/image";
import {useSelector} from "react-redux";

const BillingDetails = ({updatePrice, quantities}) => {
    const getQuoteListData = useSelector((state) => state.quote.quoteList);
    const [total,  setTotal] = useState(0);
    const [discount, setDiscount] = useState(0)



    useEffect(() => {
        if (getQuoteListData?.quotations?.[0]?.items) {
            let discountSum = 0;
            let totalSum = 0;
            getQuoteListData?.quotations?.[0]?.items.forEach((item) => {

                totalSum += item.quantity * item?.product_variation?.regular_price;
                discountSum += item.quantity * (item?.product?.discount_type==='cash' ? item?.product?.discount :item?.product_variation?.regular_price * item?.product?.discount/100);
            });
            setTotal(totalSum);
            setDiscount(discountSum)
        }
    }, [getQuoteListData]);

    return (
        <div className="lg:col-span-3">
            <div className="border rounded-lg p-4 md:p-6 shadow-sm bg-white">
                {/* Order Summary */}
                <div className="mt-4 space-y-2">
                    <p className="flex justify-between text-sm"><span>Total</span> <span>৳  {Number(total)?.toLocaleString("en-IN", {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 2,
                    })}</span></p>
                    {/*<p className="flex justify-between text-sm"><span>Delivary Charge</span> <span>৳  {deliveryCharge.toFixed(2)}</span></p>*/}
                    <p className="flex justify-between text-sm"><span>Discount</span> <span>৳  {Number(discount)?.toLocaleString("en-IN", {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 2,
                    })}</span></p>
                    <hr />
                    <p className="flex justify-between font-bold text-lg"><span>Net Total Amount</span> <span>৳  {Number((total - discount))?.toLocaleString("en-IN", {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 2,
                    })}</span></p>
                </div>

                {/* Coupon Input */}
                <div className="flex gap-2 mt-4 hidden">
                    <input type="text" placeholder="Apply Coupon" className="border p-2 flex-1 rounded-lg text-sm" />
                    <button className="bg-green-500 text-white px-4 py-2 rounded-lg">APPLY</button>
                </div>
            </div>
        </div>
    );
};

export default BillingDetails;