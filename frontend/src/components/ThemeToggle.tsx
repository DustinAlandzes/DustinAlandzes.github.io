'use client';

import React from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Two-way Light/Dark. The inline script in layout.tsx sets the initial data-theme. */
export default function ThemeToggle(): React.JSX.Element {
    const toggle = () => {
        const root = document.documentElement;
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try { localStorage.setItem("theme", next) } catch { /* storage blocked: choice lasts for this page only */ }
    }
    return <Button className={"theme-toggle"} onClick={toggle} aria-label={"Toggle light and dark theme"}>
        <Moon className={"icon-moon"} size={16} aria-hidden={"true"} />
        <Sun className={"icon-sun"} size={16} aria-hidden={"true"} />
    </Button>
}
