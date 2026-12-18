import React from "react";

/** Code block wrapper. rehype-pretty-code makes <pre> focusable (so it can scroll by keyboard); this gives that focus stop a name. */
export default function Pre(props: React.ComponentProps<"pre"> & { "data-language"?: string }): React.JSX.Element {
    const language = props["data-language"];
    return <pre role={"region"} aria-label={language ? `${language} code` : "Code"} {...props} />
}
