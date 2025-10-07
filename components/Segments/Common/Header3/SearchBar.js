"use client"

import React, {useEffect, useState} from 'react';
import {useSelector} from "react-redux";
import searchService from "@/services/utils/search/searchService";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {FiSearch} from "react-icons/fi";
import {PRIMARY_COLOR} from "@/helpers/consts";
import {FaSearch} from "react-icons/fa";

const SearchBar = () => {
    const searchSuggestionData = useSelector(state => state?.search?.suggestionsList)
    const [searchText, setSearchText] = useState("")
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [searchItem, setSearchItem] = useState("");
    const router = useRouter()

    const filteredSuggestions = suggestions?.filter((item) =>
        item.toLowerCase().includes(searchText.toLowerCase())
    );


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



    return (
        <div className="hidden md:block relative w-full max-w-full lg:mx-auto">
            <div className="flex items-center border border-gray-300 rounded overflow-hidden bg-white">

                <input type="text" placeholder="Search here" className="p-2 px-4 w-full text-black border-none outline-none" value={searchText} onChange={(e) => {
                    setSearchText(e.target.value);
                    setShowSuggestions(true);
                }}
                       onKeyDown={(e) => {
                           handleKeyDown(e,searchText)
                       }}

                />
                <button onClick={() => {
                    handleSelect(searchText)
                }}
                        className=" py-3 px-6 font-bold outline-none text-blue-600 border-none">
                    <FaSearch className="text-xl"/>
                </button>
            </div>

            {showSuggestions && searchText && filteredSuggestions?.length > 0 && (
                <ul className="absolute w-full bg-white text-black z-50 border border-gray-300 mt-1 rounded-lg shadow-md max-h-60 overflow-y-auto">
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
    );
};

export default SearchBar;