import React from "react";
import Row from "@/components/Row";
import { Certification, Job, Project } from "@/app/data";

const month = (d: Date) => d.toLocaleDateString("en-US", { month: "short", year: "numeric" });

export function WorkSection({ jobs }: { jobs: Job[] }): React.JSX.Element {
    return <section id={"work"}>
        <h2 className={"label"}>{"Work"}</h2>
        <ul className={"rows"}>
            {jobs.map(job => <Row key={`${job.company}-${job.startDate.toISOString()}`}
                title={job.company}
                href={job.url?.toString()}
                when={`${month(job.startDate)} - ${job.endDate ? month(job.endDate) : "Present"}`}
                description={`${job.position} · ${job.description}`} />)}
        </ul>
    </section>
}

export function CertificationsSection({ certifications }: { certifications: Certification[] }): React.JSX.Element {
    return <section id={"certs"}>
        <h2 className={"label"}>{"Certifications"}</h2>
        <ul className={"rows"}>
            {certifications.filter(c => !c.hidden).map(c => <Row key={c.url.toString()}
                title={c.name.trim()}
                href={c.url.toString()}
                when={`${month(c.startDate)} - ${month(c.expireDate)}`}
                badge={c.image}
                description={c.description.trim()} />)}
        </ul>
    </section>
}

export function ProjectsSection({ projects }: { projects: Project[] }): React.JSX.Element {
    return <section id={"projects"}>
        <h2 className={"label"}>{"Projects"}</h2>
        <ul className={"rows"}>
            {projects.map(p => <Row key={p.url.toString()} title={p.name} href={p.url.toString()} description={p.description} />)}
        </ul>
    </section>
}

export const EMAIL = "dustin@alandzes.com";
export const LINKEDIN = "https://linkedin.com/in/dustinalandzes";
export const GITHUB = "https://github.com/DustinAlandzes";

export function ContactSection(): React.JSX.Element {
    return <section id={"contact"}>
        <h2 className={"label"}>{"Contact"}</h2>
        <div className={"contact"}>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={LINKEDIN}>{"LinkedIn"}</a>
            <a href={GITHUB}>{"GitHub"}</a>
        </div>
    </section>
}
