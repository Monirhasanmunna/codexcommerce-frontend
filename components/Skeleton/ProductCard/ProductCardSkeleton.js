import Link from "next/link"



const ProductCardSkeleton = ({appSettings}) => {

    return  (
        <>
            <Link href={`/`} className="">
                <div
                    className={`overflow-hidden rounded p-1 ${appSettings.product_card.border.status === "active" ? "border shadow" : ""}`}
                    style={{
                        backgroundColor: appSettings.product_card?.bg_color ?? "white",
                        borderWidth: (appSettings.product_card.border?.thickness ?? 1) + "px",
                        borderColor: (appSettings.product_card.border?.color ?? 1) + "px",
                        borderRadius: (appSettings.product_card.border?.radius ?? 3) + "px"
                    }}
                >
                    <div className="relative">
                        <div className="relative w-full aspect-[1/1] flex justify-center items-center group overflow-hidden bg-gray-200 animate-pulse rounded">
                        </div>
                    </div>

                    <div className="pt-2">
                        <h2
                            className="font-semibold text-[14px] md:text-[15px] lg:text-[16px] h-7 overflow-hidden bg-gray-200 animate-pulse rounded"
                        ></h2>


                        <div className="">

                            <div className="w-[80%] flex items-center gap-2 mt-2 h-6 bg-gray-200 animate-pulse rounded">
                                <span className="text-[14px] md:text-[16px] lg:text-[18px] font-bold"></span>
                            </div>

                            <div>
                                {appSettings?.product_card?.stock?.status === "active" ?
                                    (
                                        <div className="mt-2 bg-gray-200 h-5 w-[50%] animate-pulse rounded">
                                        </div>
                                    )
                                    :
                                    (
                                        <></>
                                    )
                                }
                            </div>

                            <div className="h-2"></div>
                            {
                                appSettings?.review?.status === "active" ? (
                                    <div className="w-[70%] flex items-center gap-6 my-2 h-5 bg-gray-200 animate-pulse rounded">

                                    </div>
                                ) : (
                                    <></>
                                )
                            }
                            <div className={`md:mt-0 flex justify-center gap-1.5 lg:gap-2`}>
                                {
                                    appSettings?.product_card?.add_to_cart_button?.status === "active" ? (
                                        <button
                                            className={`px-1 flex justify-center text-sm font-semibold rounded h-7 w-full bg-gray-200 animate-pulse`}
                                        ></button>

                                    ):(
                                        <></>
                                    )
                                }
                                {
                                    appSettings?.product_card?.order_now_button?.status === "active" ? (
                                        <button
                                            className={`px-1 flex justify-center text-sm font-semibold rounded h-7 w-full bg-gray-200 animate-pulse`}
                                        ></button>

                                    ):(
                                        <></>
                                    )
                                }
                            </div>
                        </div>
                    </div>

                </div>
            </Link>
        </>
    );
};

export default ProductCardSkeleton;