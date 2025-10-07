"use client"

import React, {useState} from 'react';

import authService from "@/services/utils/auth/authService";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {useRouter, useSearchParams} from "next/navigation";
import Button from "@/components/Utilities/Button/Button";

export default function MatchOtpBtnForLogin({matchOtp, otpId, appSettings}) {
    const searchParams = useSearchParams()
    const [loader, setLoader] = useState(false)
    const router = useRouter();


    const handleMatchOtp = async (e) => {
        setLoader(true)
        e.preventDefault()
        const payload = {user_id: otpId, otp: matchOtp}

        await authService.matchOtp(payload, router, searchParams.get('redirectUrl'))
        setLoader(false)
    }

    return (
        <>
            {appSettings?.login_register?.login?.status === "active" ?
                (
                    <Button
                        type="button"
                        onClick={(e) => handleMatchOtp(e)}
                        className=" w-full flex justify-center items-center gap-1 px-4 text-[16px] rounded-md"
                        buttonSettings={appSettings.login_register.login}
                        defaultContent="Login"
                        loader={loader}
                    />
                ) : (
                    <></>
                )
            }
        </>
    );
};

