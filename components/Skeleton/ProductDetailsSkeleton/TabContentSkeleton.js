"use client"

import React, {useState} from 'react';
import {FaStar} from "react-icons/fa";
import parse from 'html-react-parser';

const TabContentSkeleton = ({className, style, reviews, reviewCount, description, delivery_return_policy, appSettings}) => {
    const [selectedTab, setSelectedTab] = useState("description");
    return (
        <div className={className} style={style}>
            <div className="w-full border-b overflow-x-scroll scrollbar-hide bg-gray-200 h-8 animate-pulse mb-2">
            </div>

            {/* Tab Content */}
            <div className="p-2 lg:p-4 border rounded-b-lg xl:h-[500px] overflow-y-auto scrollbar-hide bg-gray-200 h-10 animate-pulse">
            </div>
        </div>
    );
};

export default TabContentSkeleton;