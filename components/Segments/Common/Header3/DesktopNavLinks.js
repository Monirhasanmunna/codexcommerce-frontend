"use client"

import React from 'react';
import Link from "next/link";
import {usePathname} from "next/navigation";

const DesktopNavLinks = () => {
    const pathname = usePathname()
    return (
        <div className="hidden md:block bg-white border-b">
            <div className="container">
                <ul className="flex gap-8 py-6 text-black font-semibold text-sm">
                    <li className=""><Link className={`link ${pathname === '/' ? 'text-[#D10024] border-b-2 border-[#D10024]' : ''}`} href="/">Home</Link></li>
                    <li><Link className={`link ${pathname === '/categories' ? 'text-[#D10024] border-b-2 border-[#D10024]' : ''}`} href="/categories">Categories</Link></li>
                    <li><Link className={`link ${pathname === '/shop2' ? 'text-[#D10024] border-b-2 border-[#D10024]' : ''}`} href="/shop2">Shop</Link></li>
                </ul>
            </div>
        </div>
    );
};

export default DesktopNavLinks;