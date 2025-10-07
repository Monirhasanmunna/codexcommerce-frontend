import React from 'react';

const ButtonLoader = () => {
    return (
        <div className="flex space-x-1">
            <div className="w-1 h-1 bg-white border rounded-full animate-ping"></div>
            <div className="w-1 h-1 bg-white border rounded-full animate-ping [animation-delay:.2s]"></div>
            <div className="w-1 h-1 bg-white border rounded-full animate-ping [animation-delay:.3s]"></div>
            <div className="w-1 h-1 bg-white border rounded-full animate-ping [animation-delay:.4s]"></div>
        </div>
    );
};

export default ButtonLoader;