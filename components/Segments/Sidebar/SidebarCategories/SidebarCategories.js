"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const SidebarCategories = ({ categories, appSettings }) => {
    const [activeCategoryId, setActiveCategoryId] = useState(null);
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();

    const menuCategories = categories.filter((category) => category.menubar_view === 1);
    const parentCategories = menuCategories.filter((category) => category.parent_id === null);




    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleClick = (category, hasChildren) => {
        if (!hasChildren) {
            router.push(`/categories/${category.id}`);
        } else {
            setActiveCategoryId(activeCategoryId === category.id ? null : category.id);
        }
    };

    return isClient ? (
        <div className="space-y-2 mt-4">
            {parentCategories.map((category) => {
                const childCategories = menuCategories.filter((child) => child.parent_id === category.id);

                return (
                    <div key={category.id} className="border-b pb-2">
                        <div
                            className="cursor-pointer font-medium text-[15px] flex justify-between items-center hover:text-blue-600"
                            onClick={() => handleClick(category, childCategories.length > 0)}
                        >
                            <span>{category.title}</span>
                            {childCategories.length > 0 && (
                                <span>
                  {activeCategoryId === category.id ? (
                      <FaChevronUp className="w-3 h-3" />
                  ) : (
                      <FaChevronDown className="w-3 h-3" />
                  )}
                </span>
                            )}
                        </div>

                        {/* Show children if active */}
                        {activeCategoryId === category.id && childCategories.length > 0 && (
                            <div className="ml-2 mt-2 space-y-1">
                                {childCategories.map((child) => (
                                    <Link key={child.id} href={`/categories/${child.id}`}>
                                        <div className="text-[15px] hover:text-blue-500 py-1">
                                            {child.title}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    ) : null;
};

export default SidebarCategories;