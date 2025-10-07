'use client'

import React from 'react';
import {toWords} from "number-to-words";
import html2pdf from "html2pdf.js";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {HiDownload} from "react-icons/hi";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import Button from "@/components/Utilities/Button/Button";

const getProductImage = (item, fileBase) => {
    const base = fileBase.replace(/\/$/, "");

    if (item?.product_variation?.image) {
        return `${base}/${item.product_variation.image}`;
    }

    try {
        const productImages = Array.isArray(item?.product_variation?.product?.images)
            ? item?.product_variation?.product?.images
            : JSON.parse(item?.product_variation?.product?.images ?? "[]");

        if (productImages?.[0]?.path) {
            return `${base}/${productImages[0].path}`;
        }
    } catch (e) {
        console.warn("Invalid product images JSON:", e);
    }

    if (item?.product_variation?.product?.thumbnail) {
        return `${base}/${item.product_variation.product.thumbnail}`;
    }
    return null;
};

const GenerateInvoicePdf = ({className, style, orderDetailsData, customerData, deliveryData, courierInfoData, appSettings}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls()


    const handleGenerateInvoicePDF = () => {
        const today = new Date();
        const expiryDate = new Date();
        expiryDate.setDate(today.getDate() + 7);

        const dateOnly = today.toLocaleDateString('en-GB');
        const expiryDateOnly = expiryDate.toLocaleDateString('en-GB');



        const items = orderDetailsData?.order?.items || [];
        // const total = items.reduce((sum, item) => sum + (item.quantity * item?.product_variation?.regular_price), 0);
        // const discount = items.reduce((sum, item) => sum + (
        //     item.quantity * (
        //         item?.product_variation?.product?.discount_type==='cash' ?
        //         item?.product_variation?.product?.discount
        //         : item?.product_variation?.regular_price * item?.product_variation?.product?.discount/100
        //     )
        // ), 0);
        // const deliveryCharge = orderDetailsData?.order.delivery_charge
        // const netAmount = total - discount + deliveryCharge;
        const netAmountInWords = toWords(orderDetailsData?.order.total);

        const logoHTML = appSettings?.logo?.type === "text"
            ? `<div style="padding-right: 5px;">
                <h1 style="font-size: 42px; font-weight: bold; margin-bottom: 5px;">${appSettings?.logo?.content}</h1>
           </div>`
            : `<div>
                <img
                    src="/api/image-proxy?imageUrl=${fileBase.replace(/\/$/, '')}/${appSettings?.logo?.content}"
                    alt="pdflogo"
                    width="250"
                    height="100"
                    style="height: 60px; width: auto; object-fit: contain;"
                />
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

            <h2 style="text-align: center; font-weight: bold; font-size: 24px; margin: 20px 0;">Invoice</h2>

            <div style="width: 100%; margin-bottom: 15px;">
                <div style="display: flex; justify-content: space-between">
                    <div>
                        <p><strong>Order Reference:</strong>${orderDetailsData?.order.order_ref}</p>                 
                        <div>
                            <h3 style="font-weight: bold; margin-top: 5px">Customer Info</h3>
                            <p><strong>Customer Name:</strong> ${customerData?.name || ""}</p>
                            <p><strong>Mobile Number:</strong> ${customerData.phone || ""}</p>
                            <p><strong>Address:</strong> ${customerData.address || ""}</p>    
                        </div>  
                                          
                </div>
                <div>
                    <p style=""><strong>Date:</strong> ${orderDetailsData?.order.created_at.slice(0, 10)}</p>             
                    <div>
                            <h3 style="font-weight: bold; margin-top: 5px">Delivery Info</h3>
                            <p><strong>Traking ID:</strong> ${(courierInfoData?.consignment_id ?? "") || ""}</p>
                            <p><strong>Customer Name:</strong> ${deliveryData?.name || ""}</p>
                            <p><strong>Mobile Number:</strong> ${deliveryData.phone || ""}</p>
                            <p><strong>Address:</strong> ${deliveryData.address || ""}</p>    
                        </div>  
                </div>
                </div>
                
            </div>

            <table style="width: 100%; border-collapse: collapse; border: 1px solid #000;">
                <thead style="background: #1e40af; color: #fff;">
                    <tr>
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">S/N</th>
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">DESCRIPTION</th>
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">PHOTO</th>
<!--                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">UNIT PRICE</th>   -->
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">QTY</th>               
                        <th style="padding: 6px; padding-bottom: 6px; border: 1px solid #000;">UNIT PRICE</th>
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
                                <p><strong>${item?.product_variation?.product?.name}</strong></p>
                                <p style="display: none">Size: ${item.product_variation?.size?.name}</p>
                                <p>Color: ${item.product_variation?.color?.name}</p>                            
                            </td>
                            <td style="padding: 5px; text-align: center; border: 1px solid #000;">           
                             <div style="display: flex; justify-content: center; align-items: center">
                             <img src="/api/image-proxy?imageUrl=${imageUrl}" alt="" width="60" height="60" />
                            </div>
                   
                            </td>
                            <td style="padding: 5px; text-align: center; border: 1px solid #000;">${item.quantity}</td>       
                                            
                            <td style="padding: 5px; text-align: center; border: 1px solid #000;">
                                <p>${(item?.product_variation?.regular_price - (
                            item?.product_variation?.product?.discount_type==='cash' ?
                                item?.product_variation?.product?.discount
                                : item?.product_variation?.regular_price * item?.product_variation?.product?.discount/100
                        ))?.toLocaleString("en-IN", {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 2,
                        })}</p>
                            </td>

                            <td style="padding: 5px; text-align: center; border: 1px solid #000;">
                                <p>${(item.quantity * (item?.product_variation?.regular_price - (
                                item?.product_variation?.product?.discount_type==='cash' ?
                                    item?.product_variation?.product?.discount
                                    : item?.product_variation?.regular_price * item?.product_variation?.product?.discount/100)
                        ))?.toLocaleString("en-IN", {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 2,
                        })}</p>
               
                            </td>
                        </tr>
                    `
        }).join('')}
                </tbody>
            </table>

            <div style="margin-top: 20px; text-align: right;">
                <p><strong>Total Price:</strong> ৳  ${orderDetailsData?.order.subtotal?.toLocaleString("en-IN", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        })}</p>
                <p><strong>Discount:</strong> ৳  ${orderDetailsData?.order.discount?.toLocaleString("en-IN", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        })}</p>
                <p><strong>Delivery Charge:</strong> ৳  ${orderDetailsData?.order.delivery_location_type.charge?.toLocaleString("en-IN", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        })}</p>
                <p><strong>Total Net Amount:</strong> ৳  ${orderDetailsData?.order.total?.toLocaleString("en-IN", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        })}</p>                     
            </div>

            <p style="margin-top: 10px;"><strong>Total Price:</strong> ৳  ${orderDetailsData?.order.total?.toLocaleString("en-IN", {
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
            filename: 'invoice.pdf',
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
            {appSettings?.order_details?.invoice_button?.status === "active" ?
                (
                    <Button
                        onClick={() => handleGenerateInvoicePDF()}
                        className="rounded px-4 text-[16px] cursor-pointer"
                        buttonSettings={appSettings?.order_details?.invoice_button}
                        defaultContent="Invoice"
                        buttonIcon={{icon:"HiDownload", className: "w-4 h-4"}}
                    />
                ) : (
                    <></>
                )
            }
        </div>

    );
};

export default GenerateInvoicePdf;