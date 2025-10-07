"use client"

import React, {useEffect, useState} from 'react';
import {useSelector} from "react-redux";
import searchService from "@/services/utils/search/searchService";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {FiSearch} from "react-icons/fi";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {FaSearch} from "react-icons/fa";

const SearchBar = ({appSettings, className, style}) => {
    const searchSuggestionData = useSelector(state => state?.search?.suggestionsList)
    const [searchText, setSearchText] = useState("")
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [searchItem, setSearchItem] = useState("");
    const [isClient, setIsClient] = useState(false)
    const router = useRouter()

    const filteredSuggestions = suggestions?.filter((item) =>
        item.toLowerCase().includes(searchText.toLowerCase())
    );


    useEffect(() => {
        setIsClient(true)
    }, []);


    useEffect(() => {
        if(searchText.length === 0){
            setSearchItem("");
        }
        searchService.getSuggestions()
        const suggestionsArray = searchSuggestionData && searchSuggestionData?.suggestions?.split(",")
        setSuggestions(suggestionsArray)
    }, [searchText])



    const handleSelect = (item) => {
        setSearchItem(item);
        setSearchText(item)
        setShowSuggestions(false);
        setTimeout(() => {
            router.push("/shop?search=" + encodeURIComponent(item));
        }, 200);
    };

    const handleKeyDown = (e, item) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleSelect(item);
        }
    };



    return isClient ? (

    <div className={className} style={style}>
            <div
                className="w-full flex items-center overflow-hidden bg-white text-sm"
                style={{
                    borderWidth: (appSettings.midbar.search_bar.border.thickness ?? 3) + "px",
                    borderColor: appSettings.midbar.search_bar.border.color ?? "gray",
                    borderRadius: (appSettings.midbar.search_bar.border_radius ?? 1) + "px",
                    // width: (appSettings.midbar.mobile_search_bar.width ?? 100) + "%",
                }}
            >

                <input
                    type="text"
                    placeholder="Search here"
                    className="px-4 w-full text-black border-none outline-none"
                    style={{
                        paddingTop: (appSettings.midbar.search_bar.padding.top) + "px",
                        paddingBottom: (appSettings.midbar.search_bar.padding.bottom) + "px",
                        backgroundColor: (appSettings.midbar.mobile_search_bar.inner.bgColor) ?? "#ffffff",
                    }}
                    value={searchText}
                    onChange={(e) => {
                        setSearchText(e.target.value);
                        setShowSuggestions(true);
                    }}
                    onKeyDown={(e) => {
                        handleKeyDown(e,searchText)
                    }}

                />
                <button
                    onClick={() => {
                        handleSelect(searchText)
                    }}
                    className="px-4 font-bold outline-none border-none"
                    style={{
                        backgroundColor: appSettings.midbar.focus.bg_color ?? PRIMARY_COLOR,
                        color: appSettings.midbar.focus.text_color ?? "fff",
                        paddingTop: (appSettings.midbar.search_bar.padding.top) + "px",
                        paddingBottom: (appSettings.midbar.search_bar.padding.bottom) + "px",
                    }}
                >
                    <div className="pt-[4px] pb-[3px]">
                        <FaSearch className="text-xl"/>
                    </div>
                </button>
            </div>

            {showSuggestions && searchText && filteredSuggestions?.length > 0 && (
                <ul className="absolute top-full left-0 w-full bg-white text-black z-[30] border border-gray-300 mt-1 rounded-lg shadow-md max-h-60 overflow-y-auto">
                    {filteredSuggestions.map((item, index) => (

                        <li
                            key={index}
                            className="p-3 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                                handleSelect(item)

                            }}
                        >
                            {item}
                        </li>

                    ))}
                </ul>
            )}
    </div>
    ):
        (
            <div className={className} style={style}>
                <div
                    className="w-full flex items-center overflow-hidden bg-white text-sm"
                    style={{
                        borderWidth: (appSettings.midbar.search_bar.border.thickness ?? 3) + "px",
                        borderColor: appSettings.midbar.search_bar.border.color ?? "gray",
                        borderRadius: (appSettings.midbar.search_bar.border_radius ?? 1) + "px",
                        // width: (appSettings.midbar.mobile_search_bar.width ?? 100) + "%",
                    }}
                >

                    <input
                        type="text"
                        placeholder="Search here"
                        className="px-4 w-full text-black border-none outline-none"
                        style={{
                            paddingTop: (appSettings.midbar.search_bar.padding.top) + "px",
                            paddingBottom: (appSettings.midbar.search_bar.padding.bottom) + "px",
                            backgroundColor: (appSettings.midbar.mobile_search_bar.inner.bgColor) ?? "#ffffff",
                        }}
                    />
                    <button
                        className="px-4 font-bold outline-none border-none"
                        style={{
                            backgroundColor: appSettings.midbar.focus.bg_color ?? PRIMARY_COLOR,
                            color: appSettings.midbar.focus.text_color ?? "fff",
                            paddingTop: (appSettings.midbar.search_bar.padding.top) + "px",
                            paddingBottom: (appSettings.midbar.search_bar.padding.bottom) + "px",
                        }}
                    >
                        <div className="pt-[4px] pb-[3px]">
                            <FaSearch className="text-xl"/>
                        </div>
                    </button>
                </div>
            </div>
        );
};

export default SearchBar;