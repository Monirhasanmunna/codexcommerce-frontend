import React from 'react';

const YouTubeEmbed = ({className, style, embedId, height, width }) => {
    return (
        <div className={className} style={style}>
            <div className={`w-full h-full object-contain`}>
                <iframe
                    className={`w-full h-full object-contain`}
                    src={`https://www.youtube.com/embed/${embedId}?autoplay=1&mute=0`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        </div>

    );
}

export default YouTubeEmbed;