'use client'

import React, {useState} from 'react';
import {PRIMARY_COLOR, TERTIARY_COLOR} from "@/helpers/consts";
import {useSelector} from "react-redux";
import quoteService from "@/services/utils/Quote/quoteService";
import html2pdf from 'html2pdf.js';
import { toWords } from 'number-to-words';
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import Button from "@/components/Utilities/Button/Button";
import {notify} from "@/services/root/notification_service";

const getProductImage = (item, fileBase) => {
    const base = fileBase.replace(/\/$/, "");

    if (item?.product_variation?.image) {
        return `${base}/${item.product_variation.image}`;
    }

    try {
        const productImages = Array.isArray(item?.product?.images)
            ? item?.product?.images
            : JSON.parse(item?.product?.images ?? "[]");

        if (productImages?.[0]?.path) {
            return `${base}/${productImages[0].path}`;
        }
    } catch (e) {
        console.warn("Invalid product images JSON:", e);
    }

    if (item?.product?.thumbnail) {
        return `${base}/${item.product.thumbnail}`;
    }
    return null;
};

const MakeQuote = ({className, style, setShowQuoteForm, logoData, quantities, appSettings}) => {

    const {apiBase, fileBase} = getRuntimeBaseUrls()

    const getQuoteListData = useSelector((state) => state.quote.quoteList);
    const [email, setEmail] = useState('')
    const [name, setName] = useState('')
    const [companyName, setCompanyName] = useState('')
    const [designation, setDesignation] = useState('')
    const [companyAddress, setCompanyAddress] = useState('')
    const [phone, setPhone] = useState('')



    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await quoteService.disableQuoteMode()
            // Now generate PDF
            handleGeneratePDF()
            setShowQuoteForm(false)

            // Save
            const payload = {
                quotation_id: getQuoteListData?.quotations?.[0]?.id,
                email,
                full_name: name,
                company_name: companyName,
                designation,
                company_address: companyAddress,
                phone,
            }
            await quoteService.makeQuote(payload)
        }
        catch (e) {
            console.log(e)
        }
    }



    const handleGeneratePDF = () => {
        const today = new Date();
        const expiryDate = new Date();
        expiryDate.setDate(today.getDate() + 7);

        const dateOnly = today.toLocaleDateString('en-GB');
        const expiryDateOnly = expiryDate.toLocaleDateString('en-GB');



        const items = getQuoteListData?.quotations?.[0]?.items || [];
        const total = items.reduce((sum, item) => sum + (item.quantity * item?.product_variation?.regular_price), 0);
        const discount = items.reduce((sum, item) => sum + (
            item.quantity * (
                item?.product?.discount_type==='cash' ?
                    item?.product?.discount
                    : item?.product_variation?.regular_price * item?.product?.discount/100
            )
        ), 0);
        const netAmount = total - discount;
        const netAmountInWords = toWords(netAmount);

        const logoHTML = appSettings?.logo?.type === "text"
            ? `<div style="padding-right: 5px;">
                <h1 style="font-size: 42px; font-weight: bold; margin-bottom: 5px;">${appSettings?.logo?.content}</h1>
                <p style="font-weight: bold;">Hotel, Restaurant, Catering Equipment</p>
           </div>`
            : `<div>
                <img
                    src="/api/image-proxy?imageUrl=${fileBase.replace(/\/$/, '')}/${appSettings?.logo?.content}"
                    alt="pdflogo"
                    width="250"
                    height="100"
                    style="height: 60px; width: auto; object-fit: contain;"
                />
                <p style="font-weight: bold;">Hotel, Restaurant, Catering Equipment</p>
           </div>`;


        const htmlContent = `
        <div style="font-family: Arial, sans-serif; font-size: 12px; color: #000; padding-bottom: 50px;">
            <div style="display: flex; justify-content: space-between; gap: 10px;">
                ${logoHTML}
                <div style="font-size: 10px;">
                    <p><strong>Mobile No:</strong>${appSettings?.contact_info?.phone || ""}</p>
                    <p><strong>Email Add:</strong> ${appSettings?.contact_info?.email || ""}</p>
                    <p><strong>Address:</strong> ${appSettings?.contact_info?.address || ""}</p>
                </div>
            </div>

            <h2 style="text-align: center; font-weight: bold; font-size: 24px; margin: 20px 0;">SALES QUOTATION</h2>

            <div style="width: 100%; margin-bottom: 10px;">
                <div style="display: flex; justify-content: space-between">
                    <div>
                    <p><strong>Quotation Reference:</strong> D4Q-001-${dateOnly.replace(/\//g, "-")}</p>
                    <p><strong>Company Name:</strong> ${name || ""}</p>
                    <p><strong>Mobile Number:</strong> ${phone || ""}</p>
                    <p><strong>Email:</strong> ${email || ""}</p>
                    
                </div>
                <div>
                    <p style=""><strong>Quote Date:</strong> ${dateOnly}</p>
                    <p style=""><strong>Quote Exp:</strong> ${expiryDateOnly}</p>
                    <p style=""><strong>Pty Terms:</strong> 100% Advance Payment</p>
                    <p style=""><strong>Currency:</strong> ৳ </p>
                </div>
                </div>
                
            </div>

            <p></p>
            <p></p>
            <p></p>

            <p style="margin: 10px 0; font-weight: bold"><strong>Subject:</strong> Request for Quotation</p>
            <p style="margin-bottom: 3px;">Dear Valued Customer,</p>
            <p style="margin-bottom: 20px;">Below is our price quotation for the requested items:</p>
            

            <table style="width: 100%; border-collapse: collapse; border: 1px solid #000;">
                <thead style="background: #1e40af; color: #fff;">
                    <tr>
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">S/N</th>
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">DESCRIPTION</th>
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">PHOTO</th>
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">UNIT PRICE</th> 
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">QTY</th>                     
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">DISCOUNT PRICE</th>
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">TOTAL PRICE</th>
                    </tr>
                </thead>
                <tbody>
                    ${items.map((item, index) => {
                        const imageUrl = getProductImage(item, fileBase);
                        return `
                        <tr style="page-break-inside: avoid;">
                            <td style="padding: 5px; text-align: center; border: 1px solid #000;">${index + 1}</td>
                            <td style="padding: 5px; border: 1px solid #000;">
                                <p><strong>${item.product?.name}</strong></p>
                                <p style="display: none">Size: ${item.product_variation?.size?.name}</p>
                                <p>Color: ${item.product_variation?.color?.name}</p>                          
                            </td>
                            <td style="padding: 5px; text-align: center; border: 1px solid #000;">           
                             <div style="display: flex; justify-content: center; align-items: center">
                             <img src="/api/image-proxy?imageUrl=${imageUrl}" alt="" width="60" height="60" />
                            </div>
                   
                            </td>
                            <td style="padding: 5px; text-align: center; border: 1px solid #000;">${item?.product_variation?.regular_price?.toLocaleString("en-IN", {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 2,
                        })}</td>   
                            <td style="padding: 5px; text-align: center; border: 1px solid #000;">${item.quantity}</td>             
                            <td style="padding: 5px; text-align: center; border: 1px solid #000;">${(item?.product_variation?.regular_price - (
                            item?.product?.discount_type==='cash' ?
                                item?.product?.discount
                                : item?.product_variation?.regular_price * item?.product?.discount/100
                        ))?.toLocaleString("en-IN", {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 2,
                        })}</td>
                            <td style="padding: 5px; text-align: center; border: 1px solid #000;">${(item.quantity * (
                            item?.product_variation?.regular_price - (
                                item?.product?.discount_type==='cash' ?
                                    item?.product?.discount
                                    : item?.product_variation?.regular_price * item?.product?.discount/100
                            )
                        ))?.toLocaleString("en-IN", {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 2,
                        })}</td>
                        </tr>
                    `
        }).join('')}
                </tbody>
            </table>

            <div style="margin-top: 20px; text-align: right;">
                <p><strong>Total Price:</strong> ৳  ${total?.toLocaleString("en-IN", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        })}</p>
                <p><strong>Discount:</strong> ৳  ${discount?.toLocaleString("en-IN", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        })}</p>
                <p><strong>Total Net Amount:</strong> ৳  ${netAmount?.toLocaleString("en-IN", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        })}</p>                     
            </div>

            <p style="margin-top: 10px;"><strong>Total Price:</strong> ৳  ${netAmount?.toLocaleString("en-IN", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        })} (${netAmountInWords.charAt(0).toUpperCase() + netAmountInWords.slice(1)} Taka Only)</p>

            <h4 style="margin-top: 20px; font-weight: bold">General Terms and Conditions</h4>
            <div>
                <p>-Stock levels change daily therefore stock availability can only be confirmed via our representatives in writing once the payment is received.</p>
                <p>-Installation is not included in the above quotation unless we agree otherwise.</p>
                <p>**This is a computer-generated receipt and it does not require any signature</p>
            </div>
        </div>
    `;

        const element = document.createElement('div');
        element.innerHTML = htmlContent;
        document.body.appendChild(element);

        const images = element.querySelectorAll('img');
        const loadPromises = Array.from(images).map(img =>
            new Promise(resolve => {
                if (img.complete) {
                    resolve();
                } else {
                    img.onload = img.onerror = () => resolve();
                }
            })
        );

        const options = {
            margin: 0.5,
            filename: 'quotation.pdf',
            image: { type: 'jpeg', quality: 0.98},
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
        };

        Promise.all(loadPromises).then(() => {
            html2pdf().from(element).set(options).save().then(() => {
                document.body.removeChild(element);
            });
        });
    };

    return (
        <div className={className} style={style}>
            <div className="">
                <div className="py-8">
                    <h1 className="text-center text-xl prata-regular font-semibold mt-3 mb-5">
                        Make a Quote
                    </h1>
                    <form onSubmit={handleSubmit} action="">
                        <div className="space-y-5">
                            <div className="w-full flex flex-col md:flex-row gap-4 md:gap-6">
                                <div className="w-full md:w-1/2">
                                    <input
                                        type="text"
                                        onChange={(e) => setName(e.target.value)}
                                        className="outline-none border py-2 px-4 rounded-lg w-full"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div className="w-full md:w-1/2">
                                    <input
                                        type="text"
                                        onChange={(e) => setCompanyName(e.target.value)}
                                        className="outline-none border py-2 px-4 rounded-lg w-full"
                                        placeholder="Enter your company name"
                                    />
                                </div>
                            </div>
                            <div className="w-full flex flex-col md:flex-row gap-4 md:gap-6">

                                <div className="w-full md:w-1/2">
                                    <input
                                        type="text"
                                        onChange={(e) => setDesignation(e.target.value)}
                                        className="outline-none border py-2 px-4 rounded-lg w-full"
                                        placeholder="Enter your designation"
                                    />
                                </div>
                                <div className="w-full md:w-1/2">
                                    <input
                                        type="email"
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="outline-none border py-2 px-4 rounded-lg w-full"
                                        placeholder="Enter your email address"
                                    />
                                </div>
                            </div>
                            <div className="w-full flex flex-col md:flex-row gap-4 md:gap-6">
                                <div className="w-full md:w-1/2">
                                    <input
                                        type="text"
                                        onChange={(e) => setPhone(e.target.value)}
                                        className="outline-none border py-2 px-4 rounded-lg w-full"
                                        placeholder="Enter your phone number"
                                    />
                                </div>
                                <div className="w-full md:w-1/2">
                                    <input
                                        type="text"
                                        onChange={(e) => setCompanyAddress(e.target.value)}
                                        className="outline-none border py-2 px-4 rounded-lg w-full"
                                        placeholder="Enter your company address"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2">
                                {appSettings?.quotation?.cancel_button.status === "active" ?
                                    (
                                        <Button
                                            onClick={() => setShowQuoteForm(false)}
                                            className="rounded px-4 text-[16px]"
                                            buttonSettings={appSettings.quotation.cancel_button}
                                            defaultContent="Cancel"
                                        />
                                    ) : (
                                        <></>
                                    )

                                }

                                {appSettings?.quotation?.make_quote_button?.status === "active" ?
                                    (
                                        <Button
                                            type="submit"
                                            className="rounded px-4 text-[16px]"
                                            buttonSettings={appSettings.quotation.make_quote_button}
                                            defaultContent="Make Quote"
                                        />
                                    ):(
                                        <></>
                                    )
                                }
                            </div>

                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MakeQuote;