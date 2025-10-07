import {configureStore} from "@reduxjs/toolkit";
import countrySlicer from "@/reduxtk/slicers/country/countrySlicer";
import productSlicer from "@/reduxtk/slicers/product/productSlicer";
import categorySlicer from "@/reduxtk/slicers/product/categorySlicer";
import searchSlicer from "@/reduxtk/slicers/search/searchSlicer";
import divisionSlicer from "@/reduxtk/slicers/location/divisionSlicer";
import districtSlicer from "@/reduxtk/slicers/location/districtSlicer";
import areaSlicer from "@/reduxtk/slicers/location/areaSlicer";
import cartSlicer from "@/reduxtk/slicers/cart/cartSlicer";
import orderSlicer from "@/reduxtk/slicers/order/orderSlicer";
import authSlicer from "@/reduxtk/slicers/auth/authSlicer";
import brandSlicer from "@/reduxtk/slicers/product/brandSlicer";
import colorSlicer from "@/reduxtk/slicers/product/colorSlicer";
import profileSlicer from "@/reduxtk/slicers/profile/profileSlicer";
import addressSlicer from "@/reduxtk/slicers/address/addressSlicer";
import bannerSlicer from "@/reduxtk/slicers/banner/bannerSlicer";
import quoteSlicer from "@/reduxtk/slicers/quote/quoteSlicer";
import couponSlicer from "@/reduxtk/slicers/coupon/couponSlicer";


export const store = configureStore({
    reducer: {
        // should be in alphabetic order
        banner: bannerSlicer,
        country: countrySlicer,
        product: productSlicer,
        category: categorySlicer,
        search: searchSlicer,
        auth: authSlicer,
        addToCart: cartSlicer,
        quote: quoteSlicer,
        division: divisionSlicer,
        district: districtSlicer,
        area: areaSlicer,
        order: orderSlicer,
        brand: brandSlicer,
        color: colorSlicer,
        profile: profileSlicer,
        address: addressSlicer,
        coupon: couponSlicer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore these action types
                ignoredActions: ['loginModal/changeState'],
                // Ignore these paths in the state
                ignoredPaths: ['modalOpenState.modalState.callback','modalOpenState.modalState.data'],
            },
        }),
    devTools: process.env.NODE_ENV !== 'production',
});