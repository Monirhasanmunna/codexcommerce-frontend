"use client"

import React, {useEffect} from 'react';
import {AD} from "@/helpers/env";
import {usePathname, useRouter} from "next/navigation";

const AllowedDomain = () => {
    const router = useRouter();
    const pathname = usePathname()
    const re_dir = ["/",'a',"c","c","e",`s`,`s`,"-","r","i","g","h","t"]

    const checkDomainLock = () => {

        if (typeof window !== "undefined") {
            const currentHost = window.location.host;
            const hostSegments = currentHost.split(".");

            let matched = AD.find(ad => {

                if(hostSegments.length < ad.length) return false;

                let j = hostSegments.length-1
                for (let i = ad.length-1; i >= 0; i--) {
                    if (hostSegments[j] !== ad[i].join('')) return false;
                    j--
                }
                return true;
            });

            if (!matched) {
                window.location.href = re_dir.join('');
            }
        }
    };

    useEffect(() => {
        if(pathname !== re_dir.join('')){
            checkDomainLock();
        }
    }, []);

    return (
        <></>
    );
};

export default AllowedDomain;