import Image from "next/image";
import {FaChevronLeft, FaChevronRight} from "react-icons/fa";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";



const ServerBanner = ({className, style, sliders, appSettings, src, smallSrc}) => {

    return (
            <section className={className} style={style}>
                <div className={`hidden relative md:block mt-5 ${appSettings.slider.large_image.coverage === 'container' ? "md:container md:mx-auto" : ""}`}>
                    <div
                        style={{
                            aspectRatio: (appSettings.slider.large_image.aspect_ratio?.w/appSettings.slider.large_image.aspect_ratio?.h) ?? "16/9",
                            borderWidth: (appSettings.slider.large_image.border?.thickness ?? 1) + 'px',
                            borderColor: appSettings.slider.large_image.border?.color ?? "#000",
                            borderRadius: (appSettings.slider.large_image.border?.radius ?? 1) + 'px',
                        }}
                    >

                        <div className="w-full h-full">
                            <Image  src={src} width={1200} height={1200} alt="banner image" className="object-cover w-full h-full hidden md:block" />
                        </div>


                        <div className="custom-swiper-button-prev text-white text-2xl lg:text-3xl font-bold w-12 h-12 flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
                            <FaChevronLeft />
                        </div>
                        <div className="custom-swiper-button-next text-white text-2xl lg:text-3xl font-bold w-12 h-12 flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
                            <FaChevronRight />
                        </div>
                    </div>
                </div>
                <div className={`md:hidden relative mt-5 ${appSettings.slider.small_image.coverage === 'container' ? "container mx-auto" : ""}`}>
                    <div
                        style={{
                            aspectRatio: (appSettings.slider.small_image.aspect_ratio?.w/appSettings.slider.small_image.aspect_ratio?.h) ?? "10/5",
                            borderWidth: (appSettings.slider.small_image.border?.thickness ?? 1) + 'px',
                            borderColor: appSettings.slider.small_image.border?.color ?? "#000",
                            borderRadius: (appSettings.slider.small_image.border?.radius ?? 1) + 'px',
                        }}
                    >

                        <div className={`w-full h-full ${appSettings.slider.small_image.border.status === "active" ? "border" : ""}`}>
                            <Image src={smallSrc} width={1200} height={1200}  alt="banner image" className="object-cover w-full h-full md:hidden" />
                        </div>

                        <div className="custom-swiper-button-prev text-white text-2xl lg:text-3xl font-bold w-12 h-12 flex items-center justify-center absolute left-[-8px] top-1/2 -translate-y-1/2 z-10 cursor-pointer">
                            <FaChevronLeft />
                        </div>
                        <div className="custom-swiper-button-next text-white text-2xl lg:text-3xl font-bold w-12 h-12 flex items-center justify-center absolute right-[-8px] md:right-6 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
                            <FaChevronRight />
                        </div>
                    </div>
                </div>
            </section>
        )
}

export default ServerBanner;