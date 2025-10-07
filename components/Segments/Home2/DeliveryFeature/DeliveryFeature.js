import React from 'react';
import Image from "next/image";

const DeliveryFeature = ({className, style}) => {
    return (
        <div className={className} style={style}>
            <div className="py-[40px] md:px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-gray-100 py-10 px-5 rounded flex items-center gap-4">
                        <div>
                            <Image src="/images/box.png" alt="Delivery" width={50} height={50}/>
                        </div>
                        <div>
                            <h3 className="font-semibold">Fast Delivery</h3>
                            <p className="text-gray-500">Anywhere in Bangladesh</p>
                        </div>
                    </div>
                    <div className="bg-gray-100 py-8 px-5 rounded flex items-center gap-4">
                        <div>
                            <Image src="/images/fresh.png" alt="Delivery" width={50} height={50}/>
                        </div>
                        <div>
                            <h3 className="font-semibold">100% Fresh Vegetables</h3>
                            <p className="text-gray-500">Within 7 days for an exchange</p>
                        </div>
                    </div>
                    <div className="bg-gray-100 py-8 px-5 rounded flex items-center gap-4">
                        <div>
                            <Image src="/images/gift.png" alt="Delivery" width={50} height={50}/>
                        </div>
                        <div>
                            <h3 className="font-semibold">24/7 Best Support</h3>
                            <p className="text-gray-500">Within 30 days money return</p>
                        </div>
                    </div>
                    <div className="bg-gray-100 py-8 px-5 rounded flex items-center gap-4">
                        <div>
                            <Image src="/images/cash-on-delivery.png" alt="Delivery" width={50} height={50}/>
                        </div>
                        <div>
                            <h3 className="font-semibold">Cash On Delevery</h3>
                            <p className="text-gray-500">Pay after receiving the product</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default DeliveryFeature;