import React from "react";
import ReactImageMagnify from "react-image-magnify";

const ProductImageZoom = ({ imageUrl }) => {
    return (

            <ReactImageMagnify
                {...{
                    smallImage: {
                        alt: "Product Image",
                        isFluidWidth: true,
                        src: imageUrl,
                    },
                    largeImage: {
                        src: imageUrl,
                        width: 1400,
                        height: 1400,
                    },
                    enlargedImagePosition: "over",
                    lensStyle: { background: "rgba(0,0,0,0.2)" },
                    isHintEnabled: true,
                    shouldUsePositiveSpaceLens: true,
                }}
            />
    );
};

export default ProductImageZoom;