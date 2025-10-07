import {store} from "@/reduxtk/store";
import {notify} from "@/services/root/notification_service";
import {cartApiService} from "@/services/apis/cart/cartApiService";
import {cartAction} from "@/reduxtk/slicers/cart/cartSlicer";
import {quoteAction} from "@/reduxtk/slicers/quote/quoteSlicer";
import {quoteApiService} from "@/services/apis/quote/quoteApiService";


const quoteService = {
    addToQuote: async (payload, router) => {
        const res = await quoteApiService.addToQuote(payload);

        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(quoteAction.setQuoteList(responseData.data));
                await quoteService.getQuotes(false)
                // router.push('/quote')
            } else {
                notify(responseData);
            }
        }
    },
    removeQuote: async (payload) => {
        const res = await quoteApiService.removeQuote(payload);


        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(quoteAction.setQuoteList(responseData.data));
            } else {
                notify(responseData);
            }
        }
    },
    updateQuote: async (payload) => {
        const res = await quoteApiService.updateQuote(payload);


        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                // store.dispatch(quoteAction.setQuoteList(responseData.data));
            } else {
                notify(responseData);
            }
        }
    },
    getQuotes: async (skipApiCall= true, removeCache = false) => {
        const res = await quoteApiService.getQuotes( quoteService.syncItems, skipApiCall, removeCache);

        if (res) {
            quoteService.syncItems(res)
        }
    },
    syncItems: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(quoteAction.setQuoteList(responseData.data));
        } else {
            notify(responseData);
        }
    },
    makeQuote: async (payload) => {
        const res = await quoteApiService.makeQuote(payload);

        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(quoteAction.setQuoteList(responseData.data));
            } else {
                notify(responseData);
            }
        }
    },

    enableQuoteMode: () => {
        if (typeof window !== "undefined") {
            localStorage.setItem("make_quote", "true");
        }
        store.dispatch(quoteAction.setQuoteMode(true));
    },
    disableQuoteMode: () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem("make_quote");
        }
        store.dispatch(quoteAction.setQuoteMode(false));
    },
    syncQuoteMode: () => {
        let value = false;
        if (typeof window !== "undefined") {
            value = localStorage.getItem("make_quote") === "true";
        }
        store.dispatch(quoteAction.setQuoteMode(value));
    }
}

export default quoteService;


