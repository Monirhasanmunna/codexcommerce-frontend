"use client"

import React from 'react'

const AccessRight = () => {

    return (
        <div className={`w-full h-screen flex justify-center items-center`}>
            <div className="bg-white shadow-xl rounded-2xl p-10 max-w-3xl w-full border border-gray-200">
                <div className="flex justify-center mb-8">
                    <img src="/images/logo.png" alt="CodexLabBD Logo" className="h-16"/>
                </div>


                <div className="text-center">
                    <h1 className="text-2xl font-bold text-red-600 mb-3">Access Restricted</h1>
                    <p className="text-gray-600 text-base mb-6">
                        Please contact <a href="https://codexlabbd.com" className="text-blue-600 hover:underline font-medium">codexlabbd.com</a> to
                        request access rights.
                    </p>
                </div>


                <div className="border-t border-gray-200 my-6"></div>

                <div className="text-sm text-gray-700 space-y-3">
                    <div>
                        <span className="font-semibold">Mail: </span>
                        <span>codexlabbd@gmail.com</span>
                    </div>
                    <div>
                        <span className="font-semibold">Phone: </span>
                        <span>+8801305872130</span>
                    </div>
                    <div>
                        <span className="font-semibold">Address: </span>
                        <span>D Mirpur 1 , C-block ,road-2 , Dhaka</span>
                    </div>
                    <div>
                        <span className="font-semibold">Facebook: </span>
                        <a href="https://facebook.com/codexlabbd" className="text-blue-500 hover:underline"
                           target="_blank">facebook.com/codexlabbd</a>
                    </div>
                    <div>
                        <span className="font-semibold">LinkedIn: </span>
                        <a href="https://linkedin.com/company/codexlabbd" className="text-blue-500 hover:underline"
                           target="_blank">linkedin.com/company/codexlabbd</a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AccessRight