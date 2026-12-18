'use client';

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    return <Button className={"theme-toggle"} onClick={toggle} aria-label={"Dark theme"} aria-pressed={dark}>
        <Moon className={"icon-moon"} size={16} aria-hidden={"true"} />
        <Sun className={"icon-sun"} size={16} aria-hidden={"true"} />
    </Button>
}
