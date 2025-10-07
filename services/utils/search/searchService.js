import {searchApiService} from "@/services/apis/search/searchApiService";
import {store} from "@/reduxtk/store";
import {searchAction} from "@/reduxtk/slicers/search/searchSlicer";
import {notify} from "@/services/root/notification_service";


const searchService = {
    search: async (pagination) => {
        const res = await searchApiService.search( searchService.syncSearch, pagination);

        if (res) {
            searchService.syncSearch(res)
        }
    },
    syncSearch: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(searchAction.setSearchList(responseData.data));
        } else {
            notify(responseData);
        }
    },
    getSearchProductList: async (pagination) => {
        const res = await searchApiService.getSearchProductList( searchService.syncSearchProductList, pagination);

        if (res) {
            searchService.syncSearch(res)
        }
    },
    syncSearchProductList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(searchAction.setInfinitySearchList(responseData.data));
        } else {
            notify(responseData);
        }
    },
    getSuggestions: async () => {
        const res = await searchApiService.getSuggestions( searchService.syncSuggestions);

        if (res) {
            searchService.syncSuggestions(res)
        }
    },
    syncSuggestions: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(searchAction.setSuggestionsList(responseData.data));
        } else {
            notify(responseData);
        }
    },
}

export default searchService;