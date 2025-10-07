export const extractYouTubeId = (url) => {
    // Normal watch link
    const watchMatch = url.match(/v=([^&]+)/);
    if (watchMatch) return watchMatch[1];

    // Share link youtu.be
    const shortMatch = url.match(/youtu\.be\/([^?]+)/);
    if (shortMatch) return shortMatch[1];

    // Shorts link
    const shortsMatch = url.match(/shorts\/([^?]+)/);
    if (shortsMatch) return shortsMatch[1];

    return null;
};
