export const pushToDataLayer = (window, data) => {
    if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || []

        // Clear previous ecommerce data
        window.dataLayer.push({ecommerce: null})
        window.dataLayer.push(data)
    }
}