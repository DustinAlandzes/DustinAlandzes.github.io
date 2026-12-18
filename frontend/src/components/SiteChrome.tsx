import React from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { EMAIL, GITHUB, LINKEDIN } from "@/components/Sections";

export function Header(): React.JSX.Element {
    return <header className={"site-header"}>
        <div className={"container-measure"}>
            <Link className={"brand"} href={"/"}>{"Dustin Alandzes"}</Link>
            <nav className={"nav"} aria-label={"Primary"}>
                <Link href={"/"} aria-current={"page"}>{"Home"}</Link>
                <a href={"#work"}>{"Work"}</a>
                <a href={"#certs"}>{"Certifications"}</a>
                <a href={"#projects"}>{"Projects"}</a>
                <a href={"#contact"}>{"Contact"}</a>
                <ThemeToggle />
            </nav>
        </div>
    </header>
}

export function Footer(): React.JSX.Element {
    return <footer className={"site-footer"}>
        <div className={"container-measure"}>
            <div className={"foot"}>
                <span>{`© ${new Date().getFullYear()} Dustin Alandzes`}</span>
                <span className={"foot-links"}>
                    <a href={`mailto:${EMAIL}`}>{"Email"}</a>
                    <a href={LINKEDIN}>{"LinkedIn"}</a>
                    <a href={GITHUB}>{"GitHub"}</a>
                </span>
            </div>
        </div>
    </footer>
}
