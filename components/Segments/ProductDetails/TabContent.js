"use client"

import React, {useState} from 'react';
import {FaStar} from "react-icons/fa";
import parse from 'html-react-parser';

const TabContent = ({className, style, reviews, reviewCount, description, delivery_return_policy, appSettings}) => {
    const [selectedTab, setSelectedTab] = useState("description");
    return (
        <div className={className} style={style}>
            <div className="w-full border-b overflow-x-scroll scrollbar-hide">
                <div className="flex">
                    <button
                        className={`px-3 py-2 ${
                            selectedTab === "description" ? "border-b-2 border-[#D10024]" : ""
                        }`}
                        onClick={() => setSelectedTab("description")}
                    >
                        Description
                    </button>
                    {
                        appSettings?.review?.status === "active" ? (
                            <button
                                className={`px-3 py-2 text-nowrap ${
                                    selectedTab === "reviews" ? "border-b-2 border-[#D10024]" : ""
                                }`}
                                onClick={() => setSelectedTab("reviews")}
                            >
                                Reviews ({reviewCount})
                            </button>
                        ): (
                            <></>
                        )
                    }
                    <button
                        className={`px-3 py-2 text-nowrap ${
                            selectedTab === "policy" ? "border-b-2 border-[#D10024]" : ""
                        }`}
                        onClick={() => setSelectedTab("policy")}
                    >
                        Delivery & Return Policy
                    </button>
                </div>
            </div>

            {/* Tab Content */}
            <div className="p-2 lg:p-4 border rounded-b-lg xl:h-[500px] overflow-y-auto scrollbar-hide">
                {selectedTab === "description" &&  description &&(
                    <div className="text-[15px]">
                        {parse(description)}
                    </div>
                )}

                {selectedTab === "reviews" && (
                    <>
                        {
                            reviews.length > 0 ? (
                                <div className="max-h-[450px] overflow-y-auto">
                                    <div>
                                        <h2 className="text-xl font-bold border-b pb-2">Product Review</h2>
                                    </div>
                                    {
                                        reviews.map(review =>
                                            <div key={review.id}>
                                                <div className="mt-1 py-3 border-b">
                                                    <div className="flex items-center gap-1 mb-2">
                                                        {[...Array(5)].map((_, i) => {
                                                            const starValue = i + 1;
                                                            return (
                                                                <FaStar
                                                                    key={i}
                                                                    className={`text-md ${
                                                                        starValue <= review.rating ? 'text-yellow-400' : 'text-gray-300'
                                                                    }`}
                                                                />
                                                            );
                                                        })}
                                                    </div>
                                                    <h2 className="font-bold mb-2">{review?.user?.name}</h2>
                                                    <p className="mb-2 text-[15px]">{review?.review}</p>
                                                </div>
                                            </div>
                                        )
                                    }
                                </div>
                            ) : (
                                <p className="text-gray-700 text-[15px]">No reviews yet. Be the first to review this product.</p>
                            )
                        }

                    </>

                )}

                {selectedTab === "policy" && delivery_return_policy &&  (
                    <div className="text-[15px]">
                        {parse(delivery_return_policy)}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TabContent;