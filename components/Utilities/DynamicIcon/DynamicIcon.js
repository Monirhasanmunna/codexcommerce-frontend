"use client"

import React, { useState, useEffect } from 'react';

import * as FaIcons from 'react-icons/fa';
import * as MdIcons from 'react-icons/md';
import * as BiIcons from 'react-icons/bi';
import * as BsIcons from "react-icons/bs";
import * as HiIcons from "react-icons/hi";

const iconPacks = {
    fa: FaIcons,
    md: MdIcons,
    bi: BiIcons,
    bs: BsIcons,
    hi: HiIcons
};

function DynamicIcon({ iconName, className, style }) {
    const [IconComponent, setIconComponent] = useState(null);

    useEffect(() => {
        if (!iconName) {
            setIconComponent(null);
            return;
        }

        const packPrefix = iconName.slice(0, 2).toLowerCase();
        const pack = iconPacks[packPrefix];

        if (!pack) {
            console.error(`Unknown icon pack prefix: ${packPrefix}`);
            setIconComponent(null);
            return;
        }

        const Icon = pack[iconName];

        if (!Icon) {
            console.error(`Icon ${iconName} not found in pack ${packPrefix}`);
            setIconComponent(null);
            return;
        }

        setIconComponent(() => Icon);
    }, [iconName]);

    if (!IconComponent) return null;

    return <IconComponent className={className} style={style}/>;
}

export default DynamicIcon;
