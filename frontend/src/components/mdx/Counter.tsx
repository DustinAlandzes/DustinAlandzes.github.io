'use client';

import React, { useState } from "react";

/** Sample embeddable component: a post can place <Counter /> anywhere in its MDX. */
export default function Counter({ start = 0, step = 1 }: { start?: number; step?: number }): React.JSX.Element {
    const [n, setN] = useState(start);
    return <div className={"demo"}>
        <div className={"demo-label"}>{"Live demo: a React component inside the post"}</div>
        <div className={"demo-row"}>
            <button type={"button"} onClick={() => setN(n + step)}>{"Add one"}</button>
            <button type={"button"} onClick={() => setN(start)}>{"Reset"}</button>
            <span><output aria-live={"polite"}>{n}</output>{" clicks"}</span>
        </div>
    </div>
}
