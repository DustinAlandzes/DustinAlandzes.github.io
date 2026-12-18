import React from "react";
import Image, { StaticImageData } from "next/image";

interface RowProps {
    title: string;
    description: string;
    href?: string;
    when?: string;
    badge?: StaticImageData;
}

/** One hairline list item. Linked rows get the hover tint; unlinked rows are plain. */
export default function Row({ title, description, href, when, badge }: RowProps): React.JSX.Element {
    const inner = <>
        <span className={"row-title"}>{title}</span>
        {when && <>
            <span className={"dots"} aria-hidden={"true"}></span>
            <span className={"meta when"}>{when}</span>
        </>}
        <span className={"desc"}>
            {badge && <Image src={badge} alt={""} className={"badge"} />}
            {description}
        </span>
    </>
    return <li>
        {href ? <a className={"row"} href={href}>{inner}</a> : <div className={"row"}>{inner}</div>}
    </li>
}
