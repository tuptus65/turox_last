import React, { useState, useEffect } from 'react';
import { usePage } from "@inertiajs/react";
import turox_day from '~/assets/turox_day.png';
import turox_noc from '~/assets/turox_noc.png';

function Turox(props) {
    const [backgroundImage, setBackgroundImage] = useState('');
    const isDaytime = !usePage().props['is_night'];

    useEffect(() => {
        const updateBackground = () => {
            if (isDaytime) {
                setBackgroundImage(turox_day);
            } else {
                setBackgroundImage(turox_noc);
            }
        };

        updateBackground();
        const interval = setInterval(updateBackground, 60000); // Update every minute

        return () => clearInterval(interval);
    }, []);

    const backgroundStyle = backgroundImage ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
    } : {};

    return (
        <div 
            id="turox-layout" 
            className="min-h-screen flex flex-col"
            style={backgroundStyle}
        >
            {props.children}
        </div>
    );
}

export default Turox;