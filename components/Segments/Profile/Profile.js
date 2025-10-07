"use client"

import {useSelector} from "react-redux";
import React, {useEffect, useState} from "react";
import profileService from "@/services/utils/profile/profileService";
import {PRIMARY_COLOR} from "@/helpers/consts";
import Image from "next/image";
import Loader from "@/components/Utilities/Loader/Loader";
import Button from "@/components/Utilities/Button/Button";

const Profile = ({className, style, appSettings}) => {
    const getProfileDetailsData = useSelector(state => state.profile.profileDetails)

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("")
    const [email, setEmail] = useState("")
    const [profileImage, setProfileImage] = useState(false)
    const [isClient, setIsClient] = useState(false)


    useEffect(() => {
        profileService.getProfileDetails()
        setIsClient(true)
    }, []);

    useEffect(() => {
        if (getProfileDetailsData?.user) {
            setName(getProfileDetailsData.user.name || "");
            setPhone(getProfileDetailsData.user.phone || "");
            setEmail(getProfileDetailsData.user.email || "");
        }
    }, [getProfileDetailsData]);

    const handleSubmitProfileInfo = async (e) => {
        e.preventDefault();
        const formData = new FormData()
        if (name)  formData.append("name", name)
        if (email) formData.append("email", email)
        if (profileImage)  formData.append(`image`, profileImage, profileImage.name)

        // for(let pair of formData.entries()){
        //     console.log(pair[0]+ ', '+ pair[1]);
        // }

        await profileService.updateProfileDetails(formData);
        await profileService.getProfileDetails()
    }


    return isClient ?(
        <div className={className} style={ style}>
            <div className="">
                <h2 className="text-xl font-bold text-center my-5">My Profile</h2>
            </div>
            <div className="w-full lg:w-[70%] xl:[60%] 2xl:[50%] mx-auto p-3 sm:p-4 md:p-5 lg:p-10 shadow-md">
                <form onSubmit={handleSubmitProfileInfo}>
                    <div className="w-full flex flex-col lg:flex-row gap-4">
                        <div className="w-full lg:w-[35%] xl:w-[25%]">
                            <p className="mb-3">Select Profile Image</p>
                            <div className="flex gap-4">
                                <div className="border border-1 border-gray-300 relative">
                                    <label htmlFor="profileImage">
                                        <div className="flex flex-col items-center justify-center cursor-pointer w-36 h-36 lg:w-48 lg:h-48">
                                            <Image
                                                src={
                                                    !profileImage
                                                        ? getProfileDetailsData?.user?.image ?
                                                            `${fileBase.replace(/\/$/, "")}/${getProfileDetailsData.user.image}`
                                                            : '/images/avatar.png'
                                                        : URL.createObjectURL(profileImage)
                                                }
                                                alt="profile-pic"
                                                width={100}
                                                height={100}

                                                className={`cursor-pointer ${
                                                    profileImage ? 'w-full object-cover h-36 lg:h-48' : 'w-[100px] h-[100px] object-cover'
                                                }`}
                                            />
                                            <input
                                                onChange={(e) => setProfileImage(e.target.files[0])}
                                                type="file"
                                                name="profileImage"
                                                id="profileImage"
                                                hidden
                                                required
                                            />
                                        </div>
                                    </label>
                                    {profileImage && (
                                        <p
                                            onClick={() => setProfileImage(false)}
                                            className="bg-gray-200 absolute top-[-5px] right-[-10px] rounded-full w-6 h-6 text-center cursor-pointer"
                                        >
                                            X
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4 md:space-y-6 w-full lg:w-[65%] xl:w-[75%]">
                            <div className="relative w-full">
                                <label className="absolute -top-3 left-3 bg-white px-1 z-10">
                                    আপনার নাম
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="আপনার নাম"
                                    className="w-full px-4 py-2 md:py-3 border border-red-500 rounded placeholder-transparent focus:outline-none"
                                />
                            </div>
                            <div className="relative w-full">
                                <label className="absolute -top-3 left-3 bg-white px-1 z-10">
                                    আপনার মোবাইল নাম্বার
                                </label>
                                <input
                                    type="text"
                                    value={getProfileDetailsData?.user?.phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="w-full px-4 py-2 md:py-3 border border-red-500 rounded placeholder-transparent focus:outline-none"
                                    placeholder="আপনার মোবাইল নাম্বার"
                                />
                            </div>
                            <div className="relative w-full">

                                <label className="absolute -top-3 left-3 bg-white px-1 z-10">
                                    আপনার ইমেইল
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-2 md:py-3 border border-red-500 rounded placeholder-transparent focus:outline-none"
                                    placeholder="আপনার ইমেইল"
                                />
                            </div>
                            <div>
                                {appSettings?.profile?.save_button?.status === "active" ?
                                    (
                                        <Button
                                            className="text-[16px] px-4 rounded cursor-pointer"
                                            buttonSettings={appSettings.profile.save_button}
                                            defaultContent="Save"
                                        />
                                    ):(
                                        <></>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
        : <>
        <Loader />
        </>;
}

export default Profile;