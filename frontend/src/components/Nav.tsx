'use client';

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Which top-level nav item the path belongs to. The Work hash link is never "current". */
export function currentNav(pathname: string): "home" | "blog" | undefined {
    if (pathname === "/") return "home";
    if (pathname === "/blog" || pathname.startsWith("/blog/")) return "blog";
    return undefined;
}

export default function Nav(): React.JSX.Element {
    const current = currentNav(usePathname());
    return <nav className={"nav"} aria-label={"Primary"}>
        <Link href={"/"} aria-current={current === "home" ? "page" : undefined}>{"Home"}</Link>
        <Link href={"/#work"}>{"Work"}</Link>
        <Link href={"/blog"} aria-current={current === "blog" ? "page" : undefined}>{"Blog"}</Link>
    </nav>
}
