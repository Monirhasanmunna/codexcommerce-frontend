import SliderProduct from "@/components/Segments/Home2/CategoryWiseProductSlider/SliderProduct";

const CategoryWiseProductSlider = ({categories, appSettings, fileBaseServer}) => {

    return (
        <section className="py-[40px]">
            <SliderProduct categories={categories} appSettings={appSettings} fileBaseServer={fileBaseServer}/>
        </section>
    );
};

export default CategoryWiseProductSlider;