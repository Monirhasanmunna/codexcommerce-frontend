import Link from "next/link";
import Image from "next/image";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";



const ServerSlideCategory = ({homepageCategory, filebase}) => {


    return (
            <div className="relative">
                {/* Left Arrow */}
                {/*<div className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:flex">*/}
                {/*    <button className="swiper-button-prev p-2 ">*/}
                {/*        <FaChevronLeft className="text-gray-500 text-sm" />*/}
                {/*    </button>*/}
                {/*</div>*/}

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-5
                max-[639px]:[&>*:nth-child(n+3)]:hidden
                        sm:max-[767px]:[&>*:nth-child(n+4)]:hidden
                        md:max-[1023px]:[&>*:nth-child(n+5)]:hidden
                        lg:max-[1279px]:[&>*:nth-child(n+6)]:hidden
                        xl:max-[1535px]:[&>*:nth-child(n+7)]:hidden
                        2xl:[&>*:nth-child(n+8)]:hidden
                "
                >
                    {homepageCategory && homepageCategory.map((category, index) => (
                        <div key={index}>
                            <Link href={`/categories/${category.id}`}>
                                <article className="bg-gray-100 rounded p-2">
                                    <div className={`w-full aspect-[1/1] flex flex-col justify-center items-center group overflow-hidden`}>
                                        <Image
                                            src={`${filebase}/${category?.image}`}
                                            alt={category.title}
                                            width={500}
                                            height={500}
                                            className="w-full h-full object-cover rounded"
                                        />
                                    </div>
                                    <h3 className="mt-2 text-[0.8rem] font-bold text-center">{category.title}</h3>
                                </article>

                            </Link>
                        </div>
                    ))}
                </div>

                {/*Right Arrow*/}
                {/*<div className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:flex">*/}
                {/*    <button className="swiper-button-next p-2 ">*/}
                {/*        <FaChevronRight className="text-gray-500 text-lg" />*/}
                {/*    </button>*/}
                {/*</div>*/}
            </div>
        )
};

export default ServerSlideCategory;