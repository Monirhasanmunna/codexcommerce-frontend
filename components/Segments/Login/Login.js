"use client"

import React, {Suspense, useEffect, useState} from 'react';
import {useSelector} from "react-redux";
import profileService from "@/services/utils/profile/profileService";
import authService from "@/services/utils/auth/authService";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {useRouter} from "next/navigation";
import MatchOtpBtnForLogin from "@/components/Utilities/MatchOtpBtnForLogin/MatchOtpBtnForLogin";
import Button from "@/components/Utilities/Button/Button";
import Link from "next/link";
import Image from "next/image";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const Login = ({className, style, appSettings}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()

    const sendOtpResponseData = useSelector(state => state?.auth?.sendOtpResponse)
    const matchOtpResponse = useSelector(state => state?.auth?.matchOtpResponse)
    const [otpId, setOtpId] = useState("")
    const [phoneNumber, setPhoneNumber] = useState("")
    const [matchOtp, setMatchOtp] = useState("")
    const [loader, setLoader] = useState(false)
    const router = useRouter();
    const [isClient, setIsClient] = useState(false)


    useEffect(() => {
        setIsClient(true)
    }, [])

    useEffect(() => {
        setOtpId(sendOtpResponseData?.user?.id)
    }, [sendOtpResponseData])

    useEffect(() => {
        if(matchOtpResponse?.authorization?.token){
            const userToken = matchOtpResponse?.authorization?.token_type.concat(" ",matchOtpResponse?.authorization?.token)
            localStorage.setItem("user_token", userToken)
            profileService.getProfileDetails()
        }
    }, [matchOtpResponse])

    const handleSendOtp = async (e) => {
        setLoader(true)
        e.preventDefault()

        const payload = {phone: phoneNumber}

        await authService.sendOtp(payload)
        setLoader(false)
    }

    return isClient ? (
        <div className={className} style={style}>
            <div className=" flex justify-center items-center min-h-[500px]">
                <div
                    className="bg-white p-8 rounded-lg shadow-lg w-96 relative"
                    onClick={(e) => e.stopPropagation()}
                >

                    {/*<h2 className="font-semibold text-2xl  text-center text-black mb-6">CodexCommerce</h2>*/}
                    <div>
                        {
                            appSettings.logo.type === "text" ? (
                                <>
                                    <h1 className="font-semibold text-2xl  text-center text-black mb-6"> <Link href='/'>{appSettings.logo.content}</Link> </h1>
                                </>
                            ) : (
                                <div className="flex justify-center items-center mb-4">
                                    <Link href="/" className="">
                                        <Image
                                            src={`${fileBase.replace(/\/$/, "")}/${appSettings.logo.content}`}
                                            alt="header"
                                            width={250}
                                            height={100}
                                            className="max-w-[160px] sm:max-w-[200px] md:max-w-[220px] lg:max-w-[250px] xl:max-w-[280px] h-auto"
                                        />
                                    </Link>
                                </div>
                            )
                        }
                    </div>

                    {
                        otpId ? (
                            <div>

                                <input value={matchOtp} onChange={(e) => setMatchOtp(e.target.value)} className="w-full px-4 py-2 border-none outline-none bg-gray-200 text-black rounded-md mb-5" placeholder="Enter your OTP" />
                                <div className="flex justify-end">
                                    <Suspense fallback={""}>
                                        <MatchOtpBtnForLogin matchOtp={matchOtp} otpId={otpId} appSettings={appSettings} />
                                    </Suspense>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={(e) => handleSendOtp(e)}>

                                <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="w-full px-4 py-2 border-none outline-none bg-gray-200 text-black rounded-md mb-5" placeholder="Enter your phone number" />
                                <div className="flex justify-end">
                                    {appSettings?.login_register?.register?.status === "active" ?
                                        (
                                            <Button
                                                className=" w-full flex justify-center items-center gap-1 px-4 text-[16px] rounded-md"
                                                buttonSettings={appSettings.login_register.register}
                                                defaultContent="Get Your OTP"
                                                loader={loader}
                                            />
                                        ) : (
                                            <></>
                                        )
                                    }
                                </div>
                            </form>
                        )
                    }


                </div>
            </div>
        </div>
    )
        : <></>;
};

export default Login;

