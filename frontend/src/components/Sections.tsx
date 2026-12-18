import React from "react";
import Row from "@/components/Row";
import { Job } from "@/app/data";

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
