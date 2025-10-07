import React from 'react';
import Image from "next/image";

const BillingDetails = ({updatePrice}) => {
    const subTotalPrice = Object.values(updatePrice).reduce((acc, price) => acc + price, 0);
    const deliveryCharge = 70
    const total = subTotalPrice + deliveryCharge;
    return (
        <div className="lg:col-span-3">
            <div className="border rounded-lg p-4 md:p-6 shadow-sm bg-white">
                {/* Order Summary */}
                <div className="mt-4 space-y-2">
                    <p className="flex justify-between text-sm"><span>Sub Total</span> <span>৳ {Number(subTotalPrice.toFixed(2))}</span></p>
                    <p className="flex justify-between text-sm"><span>Delivary Charge</span> <span>৳ 70</span></p>
                    <p className="flex justify-between text-sm"><span>Discount</span> <span>৳ 0</span></p>
                    <hr />
                    <p className="flex justify-between font-bold text-lg"><span>Total</span> <span>৳ {Number(total.toFixed(2))}</span></p>
                </div>

                {/* Coupon Input */}
                <div className="flex gap-2 mt-4">
                    <input type="text" placeholder="Apply Coupon" className="border p-2 flex-1 rounded-lg text-sm" />
                    <button className="bg-green-500 text-white px-4 py-2 rounded-lg">APPLY</button>
                </div>
            </div>
        </div>
    );
};

export default BillingDetails;