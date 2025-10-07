"use client"

import React, {Suspense, useEffect, useState} from 'react';
import BillingDetails from "@/components/Segments/Quote/BillingDetails";
import ItemTable from "@/components/Segments/Quote/ItemTable";
import dynamic from "next/dynamic";
import {PRIMARY_COLOR, TERTIARY_COLOR} from "@/helpers/consts";
import {useSelector} from "react-redux";
import {notify} from "@/services/root/notification_service";
import quoteService from "@/services/utils/Quote/quoteService";
import {useRouter} from "next/navigation";
import Loader from "@/components/Utilities/Loader/Loader";
import Button from "@/components/Utilities/Button/Button";


const Quote = ({className, style, logoData, appSettings}) => {
    const getQuoteListData = useSelector((state) => state.quote.quoteList);

    const [updatePrice, setUpdatePrice] = useState({});
    const [updateRegularPrice, setUpdateRegularPrice] =  useState({});
    const [quantities, setQuantities] = useState({});
    const [checkedItems, setCheckedItems] = useState({});
    const [showQuoteForm, setShowQuoteForm] = useState(false)
    const [isClient, setIsClient] = useState(false)

    const router =  useRouter();

    const MakeQuote = dynamic(() => import('./MakeQuote'), { ssr: false });


    useEffect(() => {
        setIsClient(true)
    }, [])

    const handleDraft = async () => {
        await quoteService.disableQuoteMode()
        router.push("/")
    }

    return isClient ? (
            <div>
                <div className={className}  style={style}>
                    {/*<div className="container mx-auto px-4 py-[20px]">*/}
                    {/*    <h2 className="text-2xl font-semibold">Product Quotation</h2>*/}
                    {/*    <p className="text-gray-500">Very us move be blessed multiply night</p>*/}
                    {/*</div>*/}
                </div>
                <div className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-5 gap-10 pt-[40px] pb-[80px]">
                    {/*Left Section: Billing Details*/}
                    <div className="lg:col-span-3">
                        <Suspense fallback={<div>Loading...</div>}>
                            <ItemTable
                                className=""
                                updatePrice={updatePrice}
                                setUpdatePrice={setUpdatePrice}
                                checkedItems={checkedItems}
                                setCheckedItems={setCheckedItems}
                                quantities={quantities}
                                setQuantities={setQuantities}
                                updateRegularPrice={updateRegularPrice}
                                setUpdateRegularPrice={setUpdateRegularPrice}
                                appSettings={appSettings}
                            />
                        </Suspense>
                        {showQuoteForm ?
                            <div className="">
                                <MakeQuote className="" setShowQuoteForm={setShowQuoteForm} logoData={logoData} appSettings={appSettings} quantities={quantities}/>
                            </div>
                            :<div className="flex gap-2">
                                {appSettings?.quotation?.make_quote_button?.status === "active" ?
                                    (
                                        <Button
                                            onClick={() => {

                                                if(!getQuoteListData?.quotations?.length){
                                                    notify({message: "Please add at least 1 item to quote."})
                                                }
                                                else if(!getQuoteListData?.quotations[0]?.items?.length) {
                                                    notify({message: "Please add at least 1 item to quote."})
                                                }
                                                else {
                                                    setShowQuoteForm(true)
                                                }
                                            }}
                                            className="mt-5 rounded px-4 text-[16px] cursor-pointer"
                                            buttonSettings={appSettings.quotation.make_quote_button}
                                            defaultContent="Make Quote"
                                        />
                                    ):(
                                        <></>
                                    )
                                }

                                {appSettings?.quotation?.save_draft_button?.status === "active" ?
                                    (
                                        <Button
                                            onClick={handleDraft}
                                            className="mt-5  rounded px-4 text-[16px] ml-2 cursor-pointer"
                                            buttonSettings={appSettings.quotation.save_draft_button}
                                            defaultContent="Save a draft"
                                        />
                                    ):(
                                     <></>
                                    )
                                }
                            </div>

                        }


                    </div>

                    {/*Right Section: Order Summary*/}
                    <div className="lg:col-span-2">

                        <BillingDetails updatePrice={updatePrice} quantities={quantities}/>
                        {/*{*/}
                        {/*    profileDetailsData?.user ? (*/}
                        {/*        <div className="mt-5">*/}
                        {/*            <DeliveryAddressForLogin setIsAddressModalOpen={setIsAddressModalOpen} pagination={pagination} cartItems*/}
                        {/*                ={cartItemListData?.cartItems*/}
                        {/*            } checkedItems={checkedItems}/>*/}
                        {/*            <div>*/}
                        {/*                {*/}
                        {/*                    isAddressModalOpen && <AddressModal appSettings={appSettings} isAddressModalOpen={isAddressModalOpen} setIsAddressModalOpen={setIsAddressModalOpen} divisions={divisionListData?.divisions} districts={districtListData?.districts} areas={areaListData?.areas} pagination={pagination} />*/}
                        {/*                }*/}
                        {/*            </div>*/}
                        {/*        </div>*/}
                        {/*    ) : (*/}
                        {/*        <div className="mt-5">*/}
                        {/*            <DeliveryDetails divisions={divisionListData?.divisions} districts={districtListData?.districts} areas={areaListData?.areas} cartItems*/}
                        {/*                ={cartItemListData?.cartItems*/}
                        {/*            } checkedItems={checkedItems}/>*/}
                        {/*        </div>*/}
                        {/*    )*/}
                        {/*}*/}

                    </div>

                </div>



            </div>
        )
        : (
           <>
               <Loader />
           </>
        );
};

export default Quote;