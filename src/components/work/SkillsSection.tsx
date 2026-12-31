"use client";

import FadeInView from "@/components/ui/FadeInView";
import SectionHeading from "@/components/ui/SectionHeading";
import { SOFTWARES, SKILLS } from "@/data/site";
import { CATEGORY_EVENT, WORK_CATEGORIES } from "@/data/workLibrary";

export default function SkillsSection() {
  return (
    <div className="page-shell">
      <SectionHeading
        index="03"
        label="Skills"
        title={<>What I can <span className="italic text-muted">do for you.</span></>}
        intro="Every skill below links to finished work, so you can check it for yourself."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((skill, index) => {
          const category = WORK_CATEGORIES.find((item) => item.id === skill.category);
          return (
            <FadeInView key={skill.title} delay={Math.min(index * 0.04, 0.2)} className="h-full">
              <a
                href={category ? "#gallery" : "#work"}
                onClick={(event) => {
                  // Lenis performs the scroll; only the native jump is stopped.
                  event.preventDefault();
                  if (category) window.dispatchEvent(new CustomEvent(CATEGORY_EVENT, { detail: category.id }));
                }}
                className="service-card group"
              >
                <h3 className="display-3">{skill.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.7] text-muted">{skill.description}</p>
                <span className="text-link mt-auto pt-6">
                  {category ? `See ${category.assets.length} pieces` : "See case studies"}
                  <span aria-hidden="true" className="btn-arrow">→</span>
                </span>
              </a>
            </FadeInView>
          );
        })}
      </div>

      <FadeInView className="mt-14">
        <h3 className="section-label text-muted">Tools I use</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {SOFTWARES.map((tool) => (
            <li key={tool.label} className="toolkit-chip">
              <span aria-hidden="true" className="toolkit-monogram">{tool.abbr}</span>
              {tool.label}
            </li>
          ))}
        </ul>
      </FadeInView>
    </div>
  );
}
