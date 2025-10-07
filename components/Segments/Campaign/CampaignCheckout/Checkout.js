"use client"

import React, {Suspense, useEffect, useState} from 'react';
import Image from "next/image";
import DeliveryDetails from "@/components/Segments/Campaign/CampaignCheckout/DeliveryDetails";
import ItemTable from "@/components/Segments/Campaign/CampaignCheckout/ItemTable";
import {useSelector} from "react-redux";
import divisionService from "@/services/utils/location/divisionService";
import districtService from "@/services/utils/location/districtService";
import areaService from "@/services/utils/location/areaService";
import DeliveryAddressForLogin from "@/components/Segments/Campaign/CampaignCheckout/DeliveryAddressForLogin";
import AddressModal from "@/components/Segments/Modal/AddressModal";
import SelectedProductVariationInfo from "@/components/Segments/Campaign/SelectedProductVariationInfo/SelectedProductVariationInfo";
import profileService from "@/services/utils/profile/profileService";

const Checkout = ({appSettings, productDetailsResponse, deliveryChargesData}) => {
    const [updatePrice, setUpdatePrice] = useState({});
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [pagination, setPagination] = useState({page: 1, length: 2000});
    const divisionListData = useSelector((state) => state.division.divisionList);
    const districtListData = useSelector((state) => state.district.districtList);
    const areaListData = useSelector((state) => state.area.areaList);
    const cartItemListData = useSelector(state => state.addToCart.itemList);
    const [selectedProductVariations, setSelectedProductVariations] = useState([]);
    const [selectedDeliveryCharge, setSelectedDeliveryCharge] = useState({charge:0, id:""});
    const [quantity, setQuantity] = useState(1);

    const profileDetailsData = useSelector(state => state.profile.profileDetails);


    console.log("productDetailsResponse", productDetailsResponse)


    useEffect(() => {
        divisionService.getDivisionList(pagination)
        districtService.getDistrictList(pagination)
        areaService.getAreaList(pagination)
        profileService.getProfileDetails()
    }, [])

    useEffect(() => {
        if (productDetailsResponse?.data?.campaign?.product) {
            let items = productDetailsResponse.data.campaign.product.variations.map(item => ({...item, quantity: 1, selected:false }))
            items.sort((a, b) => a.id.localeCompare(b.id));
            setSelectedProductVariations(items);
        }
    }, [productDetailsResponse]);


    return productDetailsResponse && selectedProductVariations?.length ? (
        <div className="bg-gray-100 py-[40px] rounded-lg mb-5">
            <div className="">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-10 p-4">
                    {
                        selectedProductVariations.map((variant, index) => (
                            <SelectedProductVariationInfo key={variant.id} variant={variant} productDetailsResponse={productDetailsResponse} selectedProductVariations={selectedProductVariations} setSelectedProductVariations={setSelectedProductVariations}/>
                        ))
                    }
                </div>
            </div>

            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-5 gap-10 pt-[40px]">

                {/*Left Section: Order Summary*/}
                <div className="lg:col-span-2">

                    {/*<BillingDetails updatePrice={updatePrice}/>*/}
                    {
                        profileDetailsData?.user ? (
                            <div className="">
                                <DeliveryAddressForLogin
                                    appSettings={appSettings}
                                    setIsAddressModalOpen={setIsAddressModalOpen}
                                    pagination={pagination}
                                    selectedProductVariations={selectedProductVariations}
                                    productDetailsResponse={productDetailsResponse}
                                    selectedDeliveryCharge={selectedDeliveryCharge}
                                    setSelectedDeliveryCharge={setSelectedDeliveryCharge}
                                    deliveryChargesData={deliveryChargesData}
                                    userInfo={profileDetailsData.user}
                                />
                                <div>
                                    {
                                        isAddressModalOpen && <AddressModal
                                            appSettings={appSettings}
                                            isAddressModalOpen={isAddressModalOpen}
                                            setIsAddressModalOpen={setIsAddressModalOpen}
                                            divisions={divisionListData?.divisions}
                                            districts={districtListData?.districts}
                                            areas={areaListData?.areas}
                                            pagination={pagination}
                                        />
                                    }
                                </div>
                            </div>
                        ) : (
                            <div className="">
                                <DeliveryDetails
                                    appSettings={appSettings}
                                    divisions={divisionListData?.divisions}
                                    districts={districtListData?.districts}
                                    areas={areaListData?.areas}
                                    productDetailsResponse={productDetailsResponse}
                                    selectedDeliveryCharge={selectedDeliveryCharge}
                                    setSelectedDeliveryCharge={setSelectedDeliveryCharge}
                                    selectedProductVariations={selectedProductVariations}
                                    setSelectedProductVariations={setSelectedProductVariations}
                                    deliveryChargesData={deliveryChargesData}
                                />
                            </div>
                        )
                    }

                </div>

                {/*Right Section: Billing Details*/}
                <div className="lg:col-span-3">
                    <Suspense fallback={<div>Loading...</div>}>
                        <ItemTable
                            productDetailsResponse={productDetailsResponse}
                            selectedDeliveryCharge={selectedDeliveryCharge}
                            selectedProductVariations={selectedProductVariations}
                            appSettings={appSettings}
                        />
                    </Suspense>
                </div>

            </div>
        </div>
    )
        : <></>;
};

export default Checkout;