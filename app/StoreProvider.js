'use client'

import { Provider } from 'react-redux'
import {store} from "@/reduxtk/store";
import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function StoreProvider({ children }) {
    return (
        <>
            <ToastContainer position="top-right" autoClose={3000} />
            <Provider store={store}>{children}</Provider>
        </>
    );
}