"use client"

import {useEffect, useState} from "react";
import AddressModal from "@/components/Segments/Modal/AddressModal";
import {useSelector} from "react-redux";
import divisionService from "@/services/utils/location/divisionService";
import districtService from "@/services/utils/location/districtService";
import areaService from "@/services/utils/location/areaService";
import addressService from "@/services/utils/address/addressService";
import {PRIMARY_COLOR} from "@/helpers/consts";
import Loader from "@/components/Utilities/Loader/Loader";



export default function Address({className, style, appSettings}) {
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

    const [pagination, setPagination] = useState({page: 1, length: 2000});
    const divisionListData = useSelector((state) => state.division.divisionList);
    const districtListData = useSelector((state) => state.district.districtList);
    const areaListData = useSelector((state) => state.area.areaList);
    const addressListData = useSelector((state) => state.address.addressList);
    const [isClient, setIsClient] = useState(false)

    useEffect(() => {
        divisionService.getDivisionList(pagination)
        districtService.getDistrictList(pagination)
        areaService.getAreaList(pagination)
        addressService.getAddressList(pagination)
        setIsClient(true)
    }, [])


    return isClient ?(
        <div className={className} style={style}>
            <div className="px-4 py-[40px]">
                <div className="p-3 md:p-4lg:p-6">
                    <div className="bg-white p-3 lg:p-6 rounded shadow">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">Address Book</h2>
                            <button onClick={() => setIsAddressModalOpen(true)} className="font-semibold" style={{color: PRIMARY_COLOR}}>+ Add New Address</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {addressListData?.addresses?.map((addr) => (
                                <div key={addr.id} className="bg-gray-100 p-4 rounded shadow-sm">
                                    <p className="font-bold">Name: <span className="font-normal">{addr.name}</span></p>
                                    <p className="font-bold">Phones: <span className="font-normal">{addr.phone}</span></p>

                                    {appSettings?.address?.location_dropdowns?.status === "active" ?
                                        <>
                                            <div className="flex flex-col lg:flex-row gap-5">
                                                <div className="w-full lg:w-[50%]">
                                                    <p className="font-bold">Division: <span className="font-normal">{addr.division?.name}</span></p>
                                                </div>
                                                <div className="w-full lg:w-[50%]">
                                                    <p className="font-bold">District: <span className="font-normal">{addr.district?.name}</span></p>
                                                </div>
                                            </div>
                                            <p className="font-bold">Area: <span className="font-normal">{addr.area?.name}</span></p>
                                        </>
                                        : <></>
                                    }

                                    <p className="font-bold">Address: <span className="font-normal">{addr.address}</span></p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div>
                    {
                        isAddressModalOpen && <AddressModal className="fixed inset-0 bg-black bg-opacity-50" appSettings={appSettings} isAddressModalOpen={isAddressModalOpen} setIsAddressModalOpen={setIsAddressModalOpen} divisions={divisionListData?.divisions} districts={districtListData?.districts} areas={areaListData?.areas} pagination={pagination} />
                    }
                </div>
            </div>
        </div>
    ):
        <>
            <Loader />
        </>;
}