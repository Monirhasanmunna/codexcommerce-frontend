export const getHeaderMenu = async (apiBase) => {

    try {

        const res = await fetch(`${apiBase}/header-menu/list?page=1&length=100`);
        return res.json();

    }
    catch(error){
        console.log(error)

        return null;
    }
}