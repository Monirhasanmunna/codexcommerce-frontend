import SlideCategory from "@/components/Segments/Home2/Categories/SlideCategory";


const CategorySection = ({className, style, categoryListResponse, filebase}) => {

    const slideCategories = categoryListResponse?.data?.categories.filter(category => category.homepage_view === 1);


    return (
        <section className={className} style={style}>
            <div className="py-[20px] md:pt-[60px] md:pb-[40px]">
                <div className="flex justify-center items-center mb-6">
                    <h2 className="text-2xl font-bold uppercase">Categories</h2>
                </div>
                <SlideCategory homepageCategory={slideCategories} filebase={filebase}/>
            </div>
        </section>
    );
};

export default CategorySection;