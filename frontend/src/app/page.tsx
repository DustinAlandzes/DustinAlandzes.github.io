import React from "react";

import { certifications, Jobs, projects } from "@/app/data";
import Globe from "@/components/Globe";
import { Footer, Header } from "@/components/SiteChrome";
import { CertificationsSection, ContactSection, ProjectsSection, WorkSection } from "@/components/Sections";

export default function Home(): React.JSX.Element {
    const current = Jobs[0];
    return <>
        <a className={"skip"} href={"#main"}>{"Skip to content"}</a>
        <Header />
        <main id={"main"} className={"container-measure"}>
            <div className={"intro"}>
                <Globe />
                <div>
                    <h1>{`${current.position} at ${current.company}`}</h1>
                    <p>{"Full-stack, microservices, cloud."}</p>
                </div>
            </div>
            <WorkSection jobs={Jobs} />
            <CertificationsSection certifications={certifications} />
            <ProjectsSection projects={projects} />
            <ContactSection />
        </main>
        <Footer />
    </>
}
