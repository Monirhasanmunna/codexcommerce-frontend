"use client"

import React, {useEffect, useState} from 'react';
import {useSelector} from "react-redux";
import {useRouter} from "next/navigation";
import searchService from "@/services/utils/search/searchService";
import {CART_DRAWER_COLOR, PRIMARY_COLOR} from "@/helpers/consts";

const MobileSearchbar = () => {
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



    return (

            <div className="md:hidden relative w-[90%] max-w-md mx-auto mt-3">
                <div className="flex items-center border border-gray-300 rounded-full overflow-hidden bg-white">

                    {/*<select className="bg-gray-200 text-black p-3 border-none outline-none">*/}
                    {/*    <option>All Categories</option>*/}
                    {/*</select>*/}
                    <input type="text" placeholder="Search here" className="p-2 px-4 w-full text-black border-none outline-none" value={searchText} onChange={(e) => {
                        setSearchText(e.target.value);
                        setShowSuggestions(true);
                    }} />
                    <button onClick={() => {
                        handleSelect(searchText)
                    }} className="py-2 px-6 text-white font-bold outline-none border-none" style={{backgroundColor: PRIMARY_COLOR}}>Search</button>


                </div>

                {showSuggestions && searchText && filteredSuggestions?.length > 0 && (
                    <ul className="absolute w-full bg-white text-black z-50 border border-gray-300 mt-1 rounded-lg shadow-md max-h-60 overflow-y-auto">
                        {filteredSuggestions.map((item, index) => (

                            <li
                                key={index}
                                className="p-3 hover:bg-gray-100 cursor-pointer"
                                onClick={() => {
                                    handleSelect(item);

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

export default MobileSearchbar;