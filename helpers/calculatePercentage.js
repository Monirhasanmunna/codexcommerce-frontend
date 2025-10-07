export const  calculatePercentage = (value, total) => {
    if (total === 0) {
        return "Total cannot be zero";
    }
    return (value / total) * 100;
}