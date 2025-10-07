import ServerProductCard from "@/components/NoClient/ProductCard/ServerProductCard";

const ServerBestSellingProductSlider = ({className, style, bestSellingProducts, appSettings, fileBase}) => {


    return (
            <section className={className} style={style}>
                <div className="py-[10px] md:py-[40px]">
                    <h2 className="text-2xl font-bold mb-5 uppercase">Best Selling Products</h2>
                    <div
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5 lg:gap-15
                        max-[639px]:[&>*:nth-child(n+3)]:hidden
                        sm:max-[767px]:[&>*:nth-child(n+4)]:hidden
                        md:max-[1023px]:[&>*:nth-child(n+4)]:hidden
                        lg:max-[1279px]:[&>*:nth-child(n+5)]:hidden
                        xl:max-[1535px]:[&>*:nth-child(n+6)]:hidden
                        2xl:[&>*:nth-child(n+7)]:hidden
                        "

                    >
                        {bestSellingProducts?.data?.products && bestSellingProducts.data.products.map((product) => (
                            <div key={product.id}>
                                <ServerProductCard product={product} appSettings={appSettings} fileBaseServer={fileBase}/>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        )
};

export default ServerBestSellingProductSlider;