"use client"

import React, {Suspense, useState} from 'react';
import Link from "next/link";
import {usePathname, useSearchParams} from "next/navigation";



const CustomLink = ({path, children, menubarSettings}) => {
    const pathname = usePathname()
    const searchParams = useSearchParams();


    const fullPath = `${pathname}?${searchParams.toString()}`;
    const active = pathname === path || pathname.startsWith(path + "/") || pathname === path + "/" || fullPath === path || fullPath.startsWith(path + "/") || fullPath === path + "/";

    const [hovered, setHovered] = useState(false)


    return (
        <Link className={`lg:border-r-[1px] lg:px-1.5 ${active ? "" : ""}`} href={path}>
            <li
                className={`lg:py-1.5 lg:px-4 hover:rounded ${active ? "lg:px-4 rounded" : ""}`}
                style={{
                    backgroundColor: active || hovered ? menubarSettings?.focus.bg_color : "",
                    color: active || hovered ? menubarSettings?.focus.text_color : ""
                }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {children}
            </li>
        </Link>
    )
};

export default CustomLink;