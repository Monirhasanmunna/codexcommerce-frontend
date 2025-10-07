"use client"

import React, {useEffect, useRef, useState} from "react";
import OrderList from "@/components/Segments/Orders/OrderList";
import {useSelector} from "react-redux";
import orderService from "@/services/utils/order/orderService";
import productService from "@/services/utils/product/productService";
import searchService from "@/services/utils/search/searchService";
import Loader from "@/components/Utilities/Loader/Loader";
import LoginModal from "@/components/Segments/Modal/LoginModal";
import {useRouter} from "next/navigation";
import profileService from "@/services/utils/profile/profileService";


const Orders = ({className, style, appSettings}) => {
    const orderListData = useSelector((state) => state.order.orderList);
    const profileDetailsData = useSelector(state => state.profile.profileDetails);
    const [openModal, setOpenModal] = useState(false);
    const [pagination, setPagination] = useState({page: 1, length: 20});
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [isClient, setIsClient] = useState(false)
    const router = useRouter();

    const firstRowRef = useRef(null);
    const maxLength = orderListData?.orders?.length + 10;


    useEffect(() => {
        setIsClient(true)
    }, []);

    useEffect(() => {
        orderService.getOrderList(pagination)
    }, [pagination]);

    const fetchScrollOrderList = async () => {
        if (loading || !hasMore) return;

        setLoading(true);

        if(pagination.length <= maxLength){
            const newLength = pagination.length + 10;

            await searchService.getSearchProductList({
                ...pagination,
                length: newLength,
            });

            setPagination((prev) => ({
                ...prev,
                length: newLength,
            }));
        }

        setLoading(false);
    };

    const handleScroll = () => {
        if (loading || !hasMore) return;

        const firstRow = firstRowRef.current;
        if (!firstRow) return;

        const rect = firstRow.getBoundingClientRect();
        if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            fetchScrollOrderList();
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [loading, hasMore, orderListData]);

    useEffect(() => {
        if (orderListData?.orders?.length >= maxLength) {
            setHasMore(false);
        }
    }, [orderListData]);


    const handleDetailsBtn = (orderId) => {

        if(!profileDetailsData){
            router.push(`/login?redirectUrl=/order-details/${orderId}`);
        }
        else {
            router.push(`/order-details/${orderId}`);
        }
    }



    return isClient ?(
        <div className={className} style={ style}>
            {
                openModal && (<LoginModal className="fixed inset-0 bg-black bg-opacity-70 z-50" isOpen={openModal} setIsOpen={setOpenModal} />)
            }
            <div className="container mx-auto px-4">
                <div className=" py-10">
                    <div className="text-2xl">
                        <h2 className="mb-5">All Orders</h2>
                    </div>
                    {
                        orderListData?.orders?.map((order, index) => (
                            <div key={order.id} ref={index < 30 ? firstRowRef : null}>
                                <OrderList className="border-t border-b text-gary-700" order={order} pagination={pagination} loading={loading} setLoading={setLoading} handleDetailsBtn={handleDetailsBtn} appSettings={appSettings}/>
                            </div>
                        ))
                    }
                </div>
                {loading && (
                    <p className="text-center text-gray-400 mt-4">Loading...</p>
                )}
            </div>
        </div>
    )
        :
        <>
            <Loader />
        </>
}

export default Orders;