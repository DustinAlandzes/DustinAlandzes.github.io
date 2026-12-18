import React from "react";

import { Jobs } from "@/app/data";
import Globe from "@/components/Globe";
import { ContactSection, WorkSection } from "@/components/Sections";

export default function Home(): React.JSX.Element {
    const current = Jobs[0];
    return <>
        <main id={"main"} className={"container-measure"}>
            <div className={"intro"}>
                <Globe />
                <div>
                    <h1>{`${current.position} at ${current.company}`}</h1>
                    <p>{"Full-stack, microservices, cloud."}</p>
                </div>
            </div>
            <WorkSection jobs={Jobs} />
            <ContactSection />
        </main>
    </>
}
