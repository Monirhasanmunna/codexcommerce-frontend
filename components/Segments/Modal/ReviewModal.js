import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import reviewService from "@/services/utils/product/reviewService";
import orderService from "@/services/utils/order/orderService";
import Button from "@/components/Utilities/Button/Button";

const ReviewModal = ({className, style, openReviewModal, setOpenReviewModal, productId, id, userId, appSettings}) => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(null);
    const [feedback, setFeedback] = useState('');


    const handleStarClick = (value) => {
        if (value === rating) {
            setRating(rating - 1);
        } else {
            setRating(value);
        }
    };

    const handleSubmit = async () => {
        const payload = {
            product_id: productId,
            rating: rating,
            review: feedback,
        }

        await reviewService.giveReview(payload, setOpenReviewModal)
        await orderService.getOrderDetails(id, userId)
    };

    return openReviewModal && (
        <div className={className} style={style}>
            <div className="flex items-center justify-center h-[100vh]">
                <div className="bg-white p-6 rounded shadow-lg w-[90%] md:w-[60%] lg:w-[30%]">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold"></h2>
                        <button onClick={() => setOpenReviewModal(false)} className="text-gray-500 text-lg">X</button>
                    </div>
                    <div className="border rounded p-4 shadow-sm">
                        <h2 className="text-lg font-semibold mb-2">Rate your Experience</h2>

                        {/* Star rating */}
                        <div className="flex items-center mb-4">
                            {[...Array(5)].map((_, i) => {
                                const starValue = i + 1;
                                return (
                                    <FaStar
                                        key={i}
                                        className={`cursor-pointer text-2xl transition-colors ${
                                            starValue <= rating ? 'text-yellow-400' : 'text-gray-300'
                                        }`}
                                        onClick={() => handleStarClick(starValue)}
                                    />
                                );
                            })}
                            <span className="ml-2 text-base text-gray-600">{rating}</span>
                        </div>

                        {/* Feedback textarea */}
                        <textarea
                            className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                            rows="4"
                            placeholder="Write your own feedback..."
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                        ></textarea>

                        {/* Submit button */}
                        {appSettings?.review_modal?.submit_button?.status === "active" ?
                            (
                                <Button
                                    onClick={handleSubmit}
                                    disabled={rating === 0 && true}
                                    className="mt-4 w-full text-[16px] font-semibold px-4 rounded-md transition-colors"
                                    buttonSettings={appSettings.review_modal.submit_button}
                                    defaultContent="Submit Feedback"
                                />

                            ):(
                                <></>
                            )
                        }

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReviewModal;
