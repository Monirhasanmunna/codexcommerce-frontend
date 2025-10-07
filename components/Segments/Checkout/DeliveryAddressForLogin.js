import React, {useEffect, useState} from 'react';
import {useSelector} from "react-redux";
import addressService from "@/services/utils/address/addressService";
import {notify} from "@/services/root/notification_service";
import orderService from "@/services/utils/order/orderService";
import {useRouter} from "next/navigation";
import cartService from "@/services/utils/cart/cartService";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {pushToDataLayer} from "@/helpers/gtm";



const DeliveryAddressForLogin = ({setIsAddressModalOpen, pagination, checkedItems, cartItems}) => {
    const addressListData = useSelector((state) => state.address.addressList);

    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [debounceTimeoutId, setDebounceTimeoutId] = useState(null)
    const [partialOrderApiCalled, setPartialOrderApiCalled] = useState(false)

    const router = useRouter();


    const filteredIds = Object.keys(checkedItems).filter(id => checkedItems[id] === true);
    const cartItemIds = filteredIds?.map(item => item).join(',');

    const filterSelectedCartItemListData = cartItems?.filter(item => filteredIds.includes(item.id));

    // const debouncePartialOrderApiCall = () => {
    //     if(debounceTimeoutId) {
    //         clearTimeout(debounceTimeoutId)
    //     }
    //     if(!partialOrderApiCalled){
    //         setDebounceTimeoutId(setTimeout(() => {
    //             callAPIForPartialOrder()
    //         }, 8000))
    //     }
    // }

    const callAPIForPartialOrder = async () => {
        setPartialOrderApiCalled(true)
        const payload = {
            address_id: selectedAddressId,
            cart_item_ids: cartItemIds,
        }
        await orderService.partialOrder(payload);

    };

    useEffect(() => {
        if (partialOrderApiCalled) return;

        if (debounceTimeoutId) {
            clearTimeout(debounceTimeoutId);
        }

        const timeout = setTimeout(() => {
            if (!partialOrderApiCalled) {
                callAPIForPartialOrder();
            }
        }, 8000);

        setDebounceTimeoutId(timeout);

        return () => clearTimeout(timeout);
    }, [selectedAddressId]);

    // useEffect(() => {
    //     if(selectedAddressId) debouncePartialOrderApiCall();
    //
    // }, [selectedAddressId])

    useEffect(() => {
        addressService.getAddressList(pagination)
    }, [])


    const handleOrder = async () => {
        if (debounceTimeoutId) {
            clearTimeout(debounceTimeoutId);
            setDebounceTimeoutId(null);
        }

        setPartialOrderApiCalled(true);

        if(filteredIds.length === 0 ){
            return notify({message: "Please select an item"});
        }

        const payload = {
            address_id: selectedAddressId,
            cart_item_ids: cartItemIds,
        }
        const res = await orderService.orderPlace(payload);

        if(res.success){
            router.push("/orders");



            pushToDataLayer(window, {
                event: 'purchase',
                ecommerce: {
                    items: filterSelectedCartItemListData.map(item => ({
                        item_id: item.product.id,
                        item_name: item.product.name,
                        item_category: item.product.category.title,
                        item_size: item.product_variation.size.name,
                        item_color: item.product_variation.color.name,
                        currency: 'BDT',
                        quantity: item.quantity,
                    })),
                }
            })
        }

        await cartService.getItems(false)

    }


    return (
        <div className="lg:col-span-3">
            <div className="border rounded-lg p-4 md:p-6 shadow-sm bg-white">
                <div className="mb-4">
                    <h2 className="text-lg font-bold">Delivery Address</h2>
                    <button onClick={() => setIsAddressModalOpen(true)} className="text-red-700 font-semibold cursor-pointer">+ Add Your Address</button>
                </div>
                <div className="border p-2 max-h-60 overflow-y-auto rounded">
                    {addressListData?.addresses?.map((addr, index) => (
                        <div key={index} className={`p-3 mb-2 rounded shadow-sm cursor-pointer bg-gray-100 ${selectedAddressId === addr.id ? 'border border-red-700' : ''}`}
                             onClick={() => setSelectedAddressId(addr.id)}>
                            <p className="font-bold">Division: <span className="font-normal">{addr.division.name}</span>
                                <span className="float-right font-bold">District: <span className="font-normal">{addr.district.name}</span></span></p>
                            <p className="font-bold">Area: <span className="font-normal">{addr.area.name}</span></p>
                            <p className="font-bold">Address: <span className="font-normal">{addr.address}</span></p>
                        </div>
                    ))}
                </div>
                <button onClick={handleOrder} className="w-full text-white py-2 mt-4 rounded-lg" style={{backgroundColor: PRIMARY_COLOR}}>Order Now</button>
            </div>
        </div>
    );
};

export default DeliveryAddressForLogin;