'use client';

import React, { useEffect, useState } from 'react';
import Link from "next/link";
import {FaWhatsapp, FaPhone, FaEnvelope, FaCommentDots, FaFacebookMessenger} from "react-icons/fa";

const FloatingWhatsappBtn = ({appSettings}) => {
    const [isOpen, setIsOpen] = useState(false);



    const toggleButtons = () => {
        setIsOpen(prev => !prev);
    };

    return (
        <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-30 flex flex-col items-end space-y-2">

                <div className="flex flex-col items-end space-y-2 mb-2 transition-all duration-300">
                    {
                        appSettings?.contact_info?.phone && <Link
                            href={`tel:${appSettings?.contact_info?.phone}`}
                            className="bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition"
                            target="_blank"
                        >
                            <FaPhone size={20} />
                        </Link>
                    }

                    {
                        appSettings?.social_links?.whatsapp && <Link
                            href={`https://wa.me/${appSettings?.social_links?.whatsapp}`}
                            className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition"
                            target="_blank"
                        >
                            <FaWhatsapp size={20} />
                        </Link>
                    }

                    {
                        appSettings?.social_links?.facebook && <Link
                            href={`https://m.me/${appSettings?.social_links?.facebook.split('/')[1]}`}
                            className="bg-blue-900 text-white p-3 rounded-full shadow-lg hover:bg-blue-800 transition"
                            target="_blank"
                        >
                            <FaFacebookMessenger size={20} />
                        </Link>
                    }


                </div>

            {/*<button*/}
            {/*    onClick={toggleButtons}*/}
            {/*    className="bg-green-500 text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-green-600 transition"*/}
            {/*>*/}
            {/*    <FaWhatsapp size={24} />*/}
            {/*</button>*/}
        </div>
    );
};

export default FloatingWhatsappBtn;
