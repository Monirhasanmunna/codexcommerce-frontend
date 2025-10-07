import ProductCardSkeleton from "@/components/Skeleton/ProductCard/ProductCardSkeleton";

const AllProductsSkeleton = ({appSettings}) => {
    return (
        <div className="container mx-auto px-4 py-[10px] md:py-[40px]">
            <h2 className="text-2xl font-bold mb-5 uppercase">All Products</h2>
            <div>
                <div>
                    <div
                        className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6`}
                        style={{ gap: (appSettings?.product_card?.gap ?? 5) + 'px' }}
                    >
                        {Array.from({length: 12}).map((_, index) => (
                            <div key={index}>
                                <ProductCardSkeleton product={index} appSettings={appSettings} />
                            </div>
                        ))}
                    </div>


                </div>
            </div>
        </div>
    );
};

export default AllProductsSkeleton;