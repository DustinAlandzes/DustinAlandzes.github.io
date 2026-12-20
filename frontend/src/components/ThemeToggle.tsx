'use client';

import React, { useEffect, useState } from "react";

// Moon and sun icons from Lucide (ISC), inlined so the site needs no icon package.
const ICON = {
    width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
} as const;

/** Two-way Light/Dark. The inline script in layout.tsx sets the initial data-theme. */
export default function ThemeToggle(): React.JSX.Element {
    const [dark, setDark] = useState(false);
    // The inline script and the system-scheme listener also change data-theme, so follow the attribute.
    useEffect(() => {
        const root = document.documentElement;
        const sync = () => setDark(root.dataset.theme === "dark");
        sync();
        const observer = new MutationObserver(sync);
        observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
        return () => observer.disconnect();
    }, []);
    const toggle = () => {
        const root = document.documentElement;
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try { localStorage.setItem("theme", next) } catch { /* storage blocked: choice lasts for this page only */ }
    }
    return <button type={"button"} className={"theme-toggle"} onClick={toggle} aria-label={"Dark theme"} aria-pressed={dark}>
        <svg className={"icon-moon"} {...ICON}>
            <path d={"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"} />
        </svg>
        <svg className={"icon-sun"} {...ICON}>
            <circle cx={"12"} cy={"12"} r={"4"} />
            <path d={"M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"} />
        </svg>
    </button>
}
