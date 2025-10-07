import React, {useEffect, useRef, useState} from "react";
import orderService from "@/services/utils/order/orderService";
import {notify} from "@/services/root/notification_service";
import cartService from "@/services/utils/cart/cartService";
import {useRouter} from "next/navigation";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {useSelector} from "react-redux";
import {pushToDataLayer} from "@/helpers/gtm";



const DeliveryDetails = ({ divisions, districts, areas, cartItems, checkedItems }) => {
    const profileDetailsData = useSelector(state => state.profile.profileDetails);

    const [selectedDivision, setSelectedDivision] = useState(null);
    const [selectedDistrict, setSelectedDistrict] = useState(null);
    const [selectedArea, setSelectedArea] = useState(null);
    const [availableDistricts, setAvailableDistricts] = useState([]);
    const [availableAreas, setAvailableAreas] = useState([]);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("")
    const [address, setAddress] = useState("")
    const [debounceTimeoutId, setDebounceTimeoutId] = useState(null)
    const [partialOrderApiCalled, setPartialOrderApiCalled] = useState(false)

    const router = useRouter();


    const filteredIds = Object.keys(checkedItems).filter(id => checkedItems[id] === true);
    const cartItemIds = filteredIds?.map(item => item).join(',');
    const filterSelectedCartItemListData = cartItems.filter(item => filteredIds.includes(item.id));

    // const debouncePartialOrderApiCall = () => {
    //     if(phone.length < 11 || partialOrderApiCalled) return;
    //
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
            phone: phone,
            name: name,
            cart_item_ids: cartItemIds,
        }
        if(selectedDivision){
            payload.division_id = selectedDivision.id;
        }
        if(selectedDistrict){
            payload.district_id = selectedDistrict.id;
        }
        if(selectedArea){
            payload.area_id = selectedArea;
        }
        if(address){
            payload.address = address;
        }

        await orderService.partialOrder(payload);
    };

    // useEffect(() => {
    //     if(phone.length < 11 || partialOrderApiCalled) return;
    //
    //     if(phone) debouncePartialOrderApiCall();
    //     if(selectedDivision) debouncePartialOrderApiCall();
    //     if(selectedDistrict) debouncePartialOrderApiCall();
    //     if(selectedArea) debouncePartialOrderApiCall();
    //     if(address) debouncePartialOrderApiCall();
    //
    // }, [phone, selectedDivision, selectedDistrict, selectedArea, address])

    useEffect(() => {
        if (phone.length < 11 || partialOrderApiCalled) return;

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
    }, [phone, selectedDivision, selectedDistrict, selectedArea, address]);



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
            phone: phone,
            address: address,
            name: name,
            division_id: selectedDivision.id,
            district_id: selectedDistrict.id,
            area_id: selectedArea,
            cart_item_ids: cartItemIds,
        }
        const res = await orderService.orderPlace(payload);

        if(res.success){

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

            if(!profileDetailsData){
                router.push(`/login?redirectUrl=/order-details/${res?.data?.order.id}`);
            }
            else {
                router.push(`/order-details/${res?.data?.order.id}`);
            }

            setAddress("")
            setName("")
            setPhone("")
            setSelectedDivision(null);
            setSelectedDistrict(null);
            setSelectedArea(null);
        }




        await cartService.getItems(false)

    }

    return (
        <div className="lg:col-span-2 border rounded-lg p-4 md:p-6 lg:p-12 shadow-sm bg-white">
            <p className="font-bold text-md text-gray-800 mb-4">
                Courier charges apply. Please do not place unnecessary orders unless you are 100% sure. If there is any issue, you can return the product by paying the courier charge. To place an order over the phone, click on this number:
                <a href="tel:+8801907517538" className="text-blue-500"> +880 17XXX XXX XXX</a>
            </p>
            <div className="mt-4 space-y-5">
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Enter your name *" className="w-full border p-2 rounded-lg"/>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} type="text" placeholder="Enter your number *" className="w-full border p-2 rounded-lg"/>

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

                <input value={address} onChange={(e) => setAddress(e.target.value)} type="text" placeholder="Enter your address *" className="w-full border p-2 rounded-lg"/>
            </div>
            <p className="text-gray-700 mt-5">
                The courier charge is initial. Please do not place an order unless you are 100% sure.
            </p>
            <button onClick={handleOrder} className="w-full text-white py-2 mt-4 rounded-lg" style={{backgroundColor: PRIMARY_COLOR}}>Order Now</button>
        </div>
    );
};

export default DeliveryDetails;