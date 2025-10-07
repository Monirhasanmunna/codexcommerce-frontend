import React from "react";

const Loader = () => {
    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <div className="relative w-16 h-16 border-4 border-gray-300 border-t-red-700 rounded-full animate-spin"></div>
        </div>
    );
};

export default Loader;