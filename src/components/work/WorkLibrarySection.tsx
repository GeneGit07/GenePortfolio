"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ShowMoreButton from "@/components/ui/ShowMoreButton";
import SocialGalleryGrid from "@/components/social/SocialGalleryGrid";
import { usePaginatedList } from "@/lib/pagination";
import { CATEGORY_EVENT, WORK_CATEGORIES, type WorkCategory, type WorkCategoryId } from "@/data/workLibrary";

const PAGE_SIZE = 8;

function CategoryPanel({ category }: { category: WorkCategory }) {
  const { visibleItems, hasMore, showMore } = usePaginatedList(category.assets, PAGE_SIZE);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <p className="max-w-[60ch] text-[0.9375rem] leading-[1.7] text-muted">{category.description}</p>
        {category.projects.length > 0 ? (
          <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm text-muted">
            Case studies:
            {category.projects.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="inline-link">
                {project.title}
              </Link>
            ))}
          </p>
        ) : null}
      </div>
      <SocialGalleryGrid assets={visibleItems} />
      {hasMore ? (
        <div className="mt-10">
          <ShowMoreButton onClick={showMore} />
        </div>
      ) : null}
    </div>
  );
}

export default function WorkLibrarySection() {
  const [activeId, setActiveId] = useState<WorkCategoryId>(WORK_CATEGORIES[0].id);
  const active = WORK_CATEGORIES.find((category) => category.id === activeId) ?? WORK_CATEGORIES[0];

  useEffect(() => {
    const onSelect = (event: Event) => setActiveId((event as CustomEvent<WorkCategoryId>).detail);
    window.addEventListener(CATEGORY_EVENT, onSelect);
    return () => window.removeEventListener(CATEGORY_EVENT, onSelect);
  }, []);

  return (
    <div className="page-shell">
      <SectionHeading
        index="02"
        label="Work by category"
        title={<>Find the work <span className="italic text-muted">you need.</span></>}
        intro="Looking for one skill in particular? Pick a category to see every piece of that kind, across all brands."
      />

      <div role="group" aria-label="Filter work by category" className="mb-10 flex flex-wrap gap-2">
        {WORK_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={category.id === active.id}
            onClick={() => setActiveId(category.id)}
            className="filter-pill"
          >
            {category.label}
            <span className="filter-count">{category.assets.length}</span>
          </button>
        ))}
      </div>

      {/* Keyed so paging resets when the category changes. */}
      <CategoryPanel key={active.id} category={active} />
    </div>
  );
}
