import InfinityScrollProduct from "@/components/Segments/Home2/InfinityScrollCategory/InfinityScrollProduct";

const InfinityScrollCategory = ({className, style, appSettings, categoryListResponse}) => {

    const getCategoryListDataForHomePage = categoryListResponse?.data?.categories.filter(category => category.homepage_view === 1);


    return (
        <section className={className} style={style}>
            <div className="py-[20px] md:py-[40px]">
                {getCategoryListDataForHomePage && getCategoryListDataForHomePage.map(category => (
                            <InfinityScrollProduct key={category.id} className="" category={category} appSettings={appSettings}/>
                        )
                    )
                }
            </div>
        </section>
    );
};

export default InfinityScrollCategory;