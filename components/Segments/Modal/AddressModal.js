import React, {useState} from 'react';
import {notify} from "@/services/root/notification_service";
import orderService from "@/services/utils/order/orderService";
import cartService from "@/services/utils/cart/cartService";
import addressService from "@/services/utils/address/addressService";
import {PRIMARY_COLOR, TERTIARY_COLOR} from "@/helpers/consts";
import profileService from "@/services/utils/profile/profileService";
import Button from "@/components/Utilities/Button/Button";

const AddressModal = ({className, style, appSettings, isAddressModalOpen, setIsAddressModalOpen, divisions, districts, areas, pagination}) => {
    const [selectedDivision, setSelectedDivision] = useState(null);
    const [selectedDistrict, setSelectedDistrict] = useState(null);
    const [selectedArea, setSelectedArea] = useState(null);
    const [availableDistricts, setAvailableDistricts] = useState([]);
    const [availableAreas, setAvailableAreas] = useState([]);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("")
    const [address, setAddress] = useState("")


    const handleDivisionChange = (e) => {
        const divisionId = e.target.value;
        const division = divisions.find((div) => String(div.id) === divisionId);
        setSelectedDivision(division || null);
        setSelectedDistrict(null);
        setAvailableAreas([]);

        setAvailableDistricts(districts.filter((district) => String(district.division_id) === divisionId));
    };

    const handleDistrictChange = (e) => {
        const districtId = e.target.value;
        const district = districts.find((dist) => String(dist.id) === districtId);
        setSelectedDistrict(district || null);

        const filteredAreas = areas.filter((area) => String(area.district_id) === districtId);

        setAvailableAreas(filteredAreas);
    };

    const handleAddress = async () => {

        const payload = {
            phone: phone,
            address: address,
            name: name,
        }

        if (appSettings?.address?.location_dropdowns?.status === "active") {
            payload.division_id = selectedDivision.id
            payload.district_id = selectedDistrict.id
            payload.area_id = selectedArea
        }

        await addressService.addAddress(payload, ()=>setIsAddressModalOpen(false));

        await addressService.getAddressList(pagination)
        await profileService.getProfileDetails();
    }

    return (
        <>
            {isAddressModalOpen && (
                <div className={className} style={style}>
                    <div className="flex items-center justify-center h-[100vh]">
                        <div className="bg-white p-6 rounded shadow-lg w-[90%] md:w-[60%] lg:w-[30%] ">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold">Add Address</h2>
                                <button onClick={() => setIsAddressModalOpen(false)} className="text-gray-500 text-lg">X</button>
                            </div>
                            <div className="mt-4 space-y-4 md:space-y-6">
                                <div className="flex space-x-2">
                                    <div className="relative w-full">
                                        <label className="absolute -top-3 left-3 bg-white px-1 z-10">
                                            আপনার নাম
                                        </label>
                                        <input
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            type="text"
                                            placeholder="আপনার নাম"
                                            className="w-full px-4 py-2 md:py-3 border border-red-500 rounded placeholder-transparent focus:outline-none"
                                        />
                                    </div>
                                    <div className="relative w-full">
                                        <label className="absolute -top-3 left-3 bg-white px-1 z-10">
                                            আপনার মোবাইল নাম্বার
                                        </label>
                                        <input
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            type="text"
                                            className="w-full px-4 py-2 md:py-3 border border-red-500 rounded placeholder-transparent focus:outline-none"
                                            placeholder="আপনার মোবাইল নাম্বার"
                                        />
                                    </div>
                                </div>

                                {appSettings?.address?.location_dropdowns?.status === "active" ?
                                    <>
                                        {/*Division*/}
                                        <select className="w-full border p-2 rounded-lg" onChange={handleDivisionChange}>
                                            <option value="">Select division *</option>
                                            {divisions && divisions.map((division) => (
                                                <option key={division.id} value={division.id}>{division.name}</option>
                                            ))}
                                        </select>

                                        {/*District*/}
                                        <select
                                            className="w-full border p-2 rounded-lg"
                                            onChange={handleDistrictChange}
                                            disabled={!selectedDivision}
                                        >
                                            <option value="">Select district *</option>
                                            {availableDistricts.map((district) => (
                                                <option key={district.id} value={district.id}>{district.name}</option>
                                            ))}
                                        </select>

                                        {/*Area*/}
                                        <select
                                            className="w-full border p-2 rounded-lg"
                                            onChange={(e) => setSelectedArea(e.target.value)}
                                            disabled={!selectedDistrict}
                                        >
                                            <option value="">Select area *</option>
                                            {availableAreas.map((area) => (
                                                <option key={area.id} value={area.id}>{area.name}</option>
                                            ))}
                                        </select>
                                    </>
                                    : <></>
                                }

                                <div className="relative w-full">
                                    <label className="absolute -top-3 left-3 bg-white px-1 z-10">
                                        আপনার সম্পূর্ণ ঠিকানা
                                    </label>
                                    <input
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        type="text"
                                        className="w-full px-4 py-2 md:py-3 border border-red-500 rounded placeholder-transparent focus:outline-none"
                                        placeholder="আপনার সম্পূর্ণ ঠিকানা"
                                    />
                                </div>

                                <div className="flex justify-end space-x-2">
                                    {
                                        appSettings?.address_modal?.close_button?.status === "active" ?
                                            (
                                                <Button
                                                    onClick={() => setIsAddressModalOpen(false)}
                                                    className="px-4 text-[16px] rounded cursor-pointer"
                                                    buttonSettings={appSettings.address_modal.close_button}
                                                    defaultContent="CLOSE"
                                                />
                                            ):(
                                                <></>
                                            )
                                    }
                                    {
                                        appSettings?.address_modal?.submit_button?.status === "active" ?
                                            (
                                                <Button
                                                    onClick={handleAddress}
                                                    className="px-4 text-[16px] rounded cursor-pointer"
                                                    buttonSettings={appSettings.address_modal.submit_button}
                                                    defaultContent="SUBMIT"
                                                />
                                            ):(
                                                <></>
                                            )
                                    }

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AddressModal;