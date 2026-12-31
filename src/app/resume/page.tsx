import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/resume/PrintButton";
import { CONTACT, EDUCATION, EXPERIENCE, HERO, RESUME_SUMMARY, SKILLS, SOFTWARES } from "@/data/site";
import { getSiteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Résumé of Eugene Dalida, visual designer and content creator in Batangas, Philippines.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  const siteUrl = getSiteUrl();

  return (
    <main id="main-content" className="page-shell pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-link"><span aria-hidden="true">←</span> Back to portfolio</Link>
        <PrintButton />
      </div>

      <article className="resume">
        <header>
          <h1>Eugene Dalida</h1>
          <p className="resume-role">{HERO.eyebrow}</p>
          <p className="resume-contact">
            <span>{CONTACT.location}</span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            {siteUrl.includes("localhost") ? null : (
              <a href={siteUrl}>{siteUrl.replace(/^https?:\/\//, "")}</a>
            )}
          </p>
        </header>

        <section>
          <h2>Profile</h2>
          <p>{RESUME_SUMMARY}</p>
        </section>

        <section>
          <h2>Experience</h2>
          {EXPERIENCE.map((entry) => (
            <div key={entry.company} className="resume-entry">
              <div className="resume-entry-head">
                <h3>{entry.role}, {entry.company}</h3>
                <p>{entry.period}</p>
              </div>
              <p>{entry.summary}</p>
              <p className="resume-meta">{entry.highlights.join(" · ")}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Skills</h2>
          <p>{SKILLS.map((skill) => skill.title).join(" · ")}</p>
        </section>

        <section>
          <h2>Tools</h2>
          <p>{SOFTWARES.map((tool) => tool.label).join(" · ")}</p>
        </section>

        {EDUCATION.length > 0 ? (
          <section>
            <h2>Education</h2>
            {EDUCATION.map((entry) => (
              <div key={`${entry.school}-${entry.credential}`} className="resume-entry">
                <div className="resume-entry-head">
                  <h3>{entry.credential}, {entry.school}</h3>
                  <p>{entry.period}</p>
                </div>
              </div>
            ))}
          </section>
        ) : null}
      </article>
    </main>
  );
}
