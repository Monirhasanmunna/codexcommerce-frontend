'use client'

import { useEffect } from 'react';

export default function FacebookEmbed({facebookLink}) {
    
    useEffect(() => {
        // Load Facebook SDK if not already loaded
        if (!window.FB) {
            const script = document.createElement('script');
            script.src = 'https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v17.0';
            script.async = true;
            script.defer = true;
            script.crossOrigin = 'anonymous';
            script.onload = () => {
                if (window.FB) {
                    window.FB.XFBML.parse();
                }
            };
            document.body.appendChild(script);
        } else {
            window.FB.XFBML.parse();
        }
    }, []);

    return (
        <div>
            <div className="fb-page"
                 data-href={facebookLink}
                 data-tabs=""
                 data-width=""
                 data-height="150"
                 data-small-header="false"
                 data-adapt-container-width="true"
                 data-hide-cover="false"
                 data-show-facepile="true">
                <blockquote cite={facebookLink} className="fb-xfbml-parse-ignore">
                    <a href={facebookLink}>ERS Fashions updated</a>
                </blockquote>
            </div>
        </div>
    );
}
