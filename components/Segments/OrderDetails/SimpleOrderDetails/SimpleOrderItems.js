import React from 'react';

const SimpleOrderItems = ({item, id, appSettings, index}) => {
    const discountAmount = item.product_variation.product.discount_type === 'cash' ? item.product_variation.product.discount :  item?.product_variation?.regular_price * item.product_variation.product.discount/100
    const discountPrice = Number(item?.product_variation?.regular_price) - Number(discountAmount);

    return (
        <>
            <div className="hidden sm:flex flex-wrap items-center justify-between py-2 text-xs md:text-sm">
                <span className="w-1/12">{index + 1}</span>
                <span className="w-4/12 truncate">{item?.product_variation?.product?.name}</span>
                <span className="w-2/12 text-center">{item?.product_variation?.color?.name}</span>
                <span className="w-2/12 text-center">৳ {Number(discountPrice)?.toLocaleString("en-IN", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 2,
                })}</span>
                <span className="w-1/12 text-center">{item?.quantity}</span>
                <span className="w-2/12 text-end font-medium">৳ {Number(discountPrice * item?.quantity)?.toLocaleString("en-IN", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 2,
                })}</span>
            </div>
            <div className="sm:hidden">
               <div className="p-4 border-b border-slate-200-200">
                   <div className="">
                       <span className="mr-2">{index + 1}.</span>
                       <span className="">{item?.product_variation?.product?.name}</span>
                   </div>
                   <div className="flex flex-wrap gap-4">
                       <p>Color: <span>{item?.product_variation?.color?.name}</span></p>
                       <p>Qty: <span>{item?.quantity}</span></p>
                   </div>
                   <div>
                       <p>Price: <span>৳ {Number(discountPrice)?.toLocaleString("en-IN", {
                           minimumFractionDigits: 0,
                           maximumFractionDigits: 2,
                       })}</span></p>
                   </div>
                   <div>
                       <p>Total: <span>৳ {Number(discountPrice * item?.quantity)?.toLocaleString("en-IN", {
                           minimumFractionDigits: 0,
                           maximumFractionDigits: 2,
                       })}</span></p>
                   </div>
               </div>
            </div>
        </>
    );
};

export default SimpleOrderItems;