"use client";

import Link from "next/link";
import { HERO } from "@/data/site";
import { getWorkStats, socialProjects } from "@/data/social";
import { activateExclusiveVideo } from "@/lib/videoPlayback";
import { RESUME_HREF } from "@/lib/constants";

// Hero spotlight: the newest long-form piece. Distinct from the first Work card
// (SolarWorks) so the page never shows the same video twice above the fold.
const featured = socialProjects.find((project) => project.slug === "rendezvous-cafe") ?? socialProjects[0];
const FEATURED_VIDEO = {
  src: "/assets/social/rendezvous-cafe/rendezvous-all-day-favorites.mp4",
  poster: "/assets/video-posters/rendezvous-all-day-favorites-poster.jpg",
  label: "All-Day Favorites menu film",
};

const stats = getWorkStats();
const SNAPSHOT = [
  { value: String(stats.brands), label: "Brands I manage content for" },
  { value: String(stats.designs), label: "Designs in the case studies" },
  { value: String(stats.videos), label: "Videos and reels" },
  { value: "GMT+8", label: HERO.location },
];

export default function HeroSection() {
  return (
    <div className="page-shell">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <p className="hero-enter eyebrow">
            <span aria-hidden="true" className="availability-dot" />
            {HERO.availability}
          </p>
          <h1 className="display-hero hero-enter hero-enter-1 mt-6">
            {HERO.headline[0]}{" "}
            <span className="italic text-muted">{HERO.headline[1]}</span>
          </h1>
          <p className="lead hero-enter hero-enter-2 mt-6">
            I’m <strong className="font-medium text-text">Eugene Dalida</strong>, a visual designer and content creator. {HERO.description}
          </p>
          <div className="hero-enter hero-enter-2 mt-8 flex flex-wrap gap-3">
            <a href="#work" onClick={(event) => event.preventDefault()} className="btn btn-primary">
              View case studies <span aria-hidden="true" className="btn-arrow">→</span>
            </a>
            <Link href={RESUME_HREF} className="btn btn-ghost">Résumé</Link>
            <a href="#contact" onClick={(event) => event.preventDefault()} className="btn btn-ghost">
              Contact
            </a>
          </div>
        </div>

        <figure className="hero-enter hero-enter-3 lg:col-span-6">
          <div className="media-frame aspect-video">
            <video
              src={FEATURED_VIDEO.src}
              poster={FEATURED_VIDEO.poster}
              controls
              playsInline
              preload="none"
              aria-label={`${featured.title} — ${FEATURED_VIDEO.label}`}
              onPlay={(event) => activateExclusiveVideo(event.currentTarget)}
              className="absolute inset-0 block h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-3 text-sm text-muted">
            {featured.title}, {FEATURED_VIDEO.label}
            <Link href={`/projects/${featured.slug}`} className="group text-link">
              View case study <span aria-hidden="true" className="btn-arrow">→</span>
            </Link>
          </figcaption>
        </figure>
      </div>

      <dl className="hero-enter hero-enter-3 mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8 md:mt-16 md:grid-cols-4">
        {SNAPSHOT.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end gap-2">
            <dt className="text-sm leading-snug text-muted">{item.label}</dt>
            <dd className="stat-value">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
