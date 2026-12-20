import React from "react";

import { Jobs } from "@/app/data";
import Globe from "@/components/Globe";
import { ContactSection, WorkSection } from "@/components/Sections";

export default function Home(): React.JSX.Element {
    return <main id={"main"} className={"container-measure"}>
        <div className={"intro"}>
            <Globe />
            <div>
                <h1>{"Software Engineer"}</h1>
                <p>{"Python, React, AWS, & Kubernetes"}</p>
            </div>
        </div>
        <WorkSection jobs={Jobs} />
        <ContactSection />
    </main>
}
