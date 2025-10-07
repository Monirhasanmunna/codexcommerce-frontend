import React, { useState } from "react";
import Image from "next/image";

const ProductZoom = ({className, style, src, alt }) => {
    const [zoomStyle, setZoomStyle] = useState({});

    const handleZoom = (x, y) => {
        setZoomStyle({
            transformOrigin: `${x}% ${y}%`,
            transform: "scale(2)", // Adjust zoom level
        });
    };

    const handleMouseMove = (e) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        handleZoom(x, y);
    };

    const handleTouchMove = (e) => {
        if (e.touches.length === 1) { // Single touch
            const touch = e.touches[0];
            const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
            const x = ((touch.clientX - left) / width) * 100;
            const y = ((touch.clientY - top) / height) * 100;
            handleZoom(x, y);
        }
    };

    const handleMouseLeave = () => {
        setZoomStyle({ transform: "scale(1)" });
    };

    const handleResetZoom = () => {
        setZoomStyle({ transform: "scale(1)" });
    };

    return (
        <div
            className={className}
            style={style}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleResetZoom}
        >
            <Image
                src={src}
                alt={alt}
                width={800}
                height={800}
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out"
                style={zoomStyle}
            />
        </div>
    );
};

export default ProductZoom;