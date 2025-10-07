"use client"

import React, {useEffect, useState} from 'react';
import {authAction} from "@/reduxtk/slicers/auth/authSlicer";
import authService from "@/services/utils/auth/authService";
import {useSelector} from "react-redux";
import {get} from "axios";
import {notify} from "@/services/root/notification_service";
import profileService from "@/services/utils/profile/profileService";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {useRouter} from "next/navigation";

const LoginModal = ({className, isOpen, setIsOpen}) => {
    const sendOtpResponseData = useSelector(state => state?.auth?.sendOtpResponse)
    const matchOtpResponse = useSelector(state => state?.auth?.matchOtpResponse)
    const [otpId, setOtpId] = useState("")
    const [phoneNumber, setPhoneNumber] = useState("")
    const [matchOtp, setMatchOtp] = useState("")




    useEffect(() => {
        setOtpId(sendOtpResponseData?.user?.id)
    }, [sendOtpResponseData])

    useEffect(() => {
        if(matchOtpResponse?.authorization?.token){
            const userToken = matchOtpResponse?.authorization?.token_type.concat(" ",matchOtpResponse?.authorization?.token)
            localStorage.setItem("user_token", userToken)
            setIsOpen(false)
            profileService.getProfileDetails()
        }
    }, [matchOtpResponse])

    const handleSendOtp = async (e) => {
        e.preventDefault()

        const payload = {phone: phoneNumber}

        await authService.sendOtp(payload)
    }

    const handleMatchOtp = async (e) => {
        e.preventDefault()
        const payload = {user_id: otpId, otp: matchOtp}

        await authService.matchOtp(payload)
    }

    return isOpen && (
                <div className={`${className} flex justify-center items-center`}>

                        <div
                            className="bg-white p-8 rounded-lg shadow-lg w-96 relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
                            >
                                X
                            </button>
                            <h2 className="font-semibold text-2xl  text-center text-black mb-6">CodexCommerce</h2>

                            {
                                otpId ? (
                                    <form onSubmit={(e) => handleMatchOtp(e)}>

                                        <input value={matchOtp} onChange={(e) => setMatchOtp(e.target.value)} className="w-full px-4 py-2 border-none outline-none bg-gray-200 text-black rounded-md mb-5" placeholder="Enter your OTP" />
                                        <div className="flex justify-end">
                                            <button
                                                type="submit"
                                                className=" w-full text-white px-4 py-2 rounded-md" style={{backgroundColor: PRIMARY_COLOR}}
                                            >
                                                Login
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <form onSubmit={(e) => handleSendOtp(e)}>

                                        <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="w-full px-4 py-2 border-none outline-none bg-gray-200 text-black rounded-md mb-5" placeholder="Enter your phone number" />
                                        <div className="flex justify-end">
                                            <button

                                                className=" w-full text-white px-4 py-2 rounded-md" style={{backgroundColor: PRIMARY_COLOR}}
                                            >
                                                Get Your OTP
                                            </button>
                                        </div>
                                    </form>
                                )
                            }


                        </div>

                </div>
    )

};

export default LoginModal;