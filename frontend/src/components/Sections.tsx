import React from "react";
import Image from "next/image";
import Row from "@/components/Row";
import { Certification, Job } from "@/app/data";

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
    return <section id={"certifications"}>
        <h2 className={"label"}>{"Certifications"}</h2>
        <ul className={"certification-list"}>
            {certifications.filter(certification => !certification.hidden).map(certification =>
                <li key={certification.url.toString()}>
                    <a className={"certification"} href={certification.url.toString()} title={certification.name}>
                        <Image src={certification.image} width={80} height={80} alt={certification.name} />
                    </a>
                </li>)}
        </ul>
    </section>
}
