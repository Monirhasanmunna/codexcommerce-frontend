import React from 'react';
import parse from 'html-react-parser';
import {pushToDataLayer} from "@/helpers/gtm";
import productDetails from "@/components/Segments/ProductDetails/ProductDetails";

const CampaignProductDetails = ({productDetailsResponse}) => {
    const hasColorColumn = productDetailsResponse?.data?.campaign?.product?.variations?.some(
        variation => variation.color?.name && variation.color.name.toLowerCase() !== 'default'
    );

    return (
        <div className="py-[40px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="bg-gray-100/50 p-4">
                    <h2 className="text-xl font-semibold mb-2">Description: </h2>
                    {/*<div>*/}
                        {parse(productDetailsResponse?.data?.campaign?.product?.description)}
                    {/*</div>*/}
                </div>
                <div>
                    <table className="w-full border-collapse border border-gray-300 text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border p-2 hidden">Size</th>
                                {hasColorColumn && <th className="border p-2">Color</th>}
                                {/*<th className="border p-2">Color</th>*/}
                                {productDetailsResponse?.data?.campaign?.product?.attributes?.map((item) => (
                                    <th key={item.id} className="border p-2">{item.title}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                        {
                            productDetailsResponse?.data?.campaign?.product?.variations?.map((item) => (
                                <tr key={item.id}>
                                    <td className="px-4 py-2 border text-center hidden">{item.size.name}</td>
                                    {/*<td className="px-4 py-2 border text-center">*/}
                                    {/*    {item.color.name === 'Default' ?*/}
                                    {/*        <span className="hidden">{item.color.name}</span>*/}
                                    {/*        :<span>{item.color.name}</span>*/}
                                    {/*    }*/}
                                    {/*</td>*/}
                                    {hasColorColumn && (
                                        <td className="px-4 py-2 border text-center">
                                            {item.color?.name && item.color.name.toLowerCase() !== 'default' ? (
                                                <span>{item.color.name}</span>
                                            ) : (
                                                <span className="hidden">{item.color.name}</span>
                                            )}
                                        </td>
                                    )}
                                    {
                                        item.attribute_values.map(attribute => (
                                            <td key={attribute.id} className="px-4 py-2 border text-center">{attribute.title}</td>
                                        ))
                                    }
                                </tr>
                            ))
                        }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default CampaignProductDetails;