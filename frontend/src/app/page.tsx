import React from "react";

import { certifications, Jobs } from "@/app/data";
import { PostList } from "@/components/Blog";
import { CertificationsSection, WorkSection } from "@/components/Sections";
import { loadPosts } from "@/lib/posts";

export default function Home(): React.JSX.Element {
    const posts = loadPosts().slice(0, 3);
    return <main id={"main"} className={"container-measure"}>
        <div className={"intro"}>
        </div>
        <WorkSection jobs={Jobs} />
        <section>
            <h2 className={"label"}>{"Blog"}</h2>
            <PostList posts={posts} />
        </section>
        <CertificationsSection certifications={certifications} />
    </main>
}
