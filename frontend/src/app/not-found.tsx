import React from "react";
import Link from "next/link";

/** The layout's skip link points at #main, so the 404 page needs that target too. */
export default function NotFound(): React.JSX.Element {
    return <main id={"main"} className={"container-measure blog"}>
        <h1 className={"page-title"}>{"Page not found"}</h1>
        <p className={"lede"}>{"That page does not exist. "}<Link href={"/"}>{"Go to the home page"}</Link>{"."}</p>
    </main>
}
