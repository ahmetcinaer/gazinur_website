"use client";

import { Compass, Quote, Target } from "lucide-react";
import { getCorporateContent } from "@/lib/content/corporate";
import { getHomeContent } from "@/lib/content/home";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { PageBanner } from "@/components/shared/PageBanner";
import { AppIcon } from "@/components/shared/AppIcon";
import { CtaBand } from "@/components/shared/CtaBand";

export function KurumsalView() {
  const { locale } = useLanguage();
  const {
    banner,
    profile,
    milestonesTitle,
    milestones,
    missionVision,
    chairmanMessage,
    leadershipSection,
    principlesSection,
  } = getCorporateContent(locale);
  const { ctaBand } = getHomeContent(locale);

  return (
    <>
      <PageBanner
        eyebrow={banner.eyebrow}
        title={banner.title}
        subtitle={banner.subtitle}
        image={banner.image}
        imageAlt={banner.imageAlt}
      />

      {/* Company Profile & Milestones */}
      <section className="border-b border-border-soft bg-surface py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-col gap-2">
              <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
                {profile.eyebrow}
              </span>
              <h2 className="text-balance font-heading text-3xl font-bold tracking-tight text-ink">
                {profile.title}
              </h2>
            </div>

            <div className="flex flex-col gap-4 text-base leading-relaxed text-ink-body">
              {profile.paragraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
            </div>

            <div className="mt-2 rounded-xl border border-border-soft bg-surface-muted p-6">
              <h3 className="mb-5 font-heading text-xs font-bold uppercase tracking-widest text-ink">
                {milestonesTitle}
              </h3>
              <ol className="flex flex-col gap-5 border-l-2 border-fuel/40 pl-5">
                {milestones.map((item) => (
                  <li key={item.year} className="relative flex flex-col gap-1">
                    <span
                      className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-fuel dark:border-surface-muted"
                      aria-hidden="true"
                    />
                    <span className="font-heading text-sm font-bold text-fuel-cta dark:text-fuel-light tabular-nums">
                      {item.year}
                    </span>
                    <span className="font-heading text-base font-bold text-ink">
                      {item.title}
                    </span>
                    <p className="text-sm leading-relaxed text-ink-body">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border-soft bg-surface-muted">
              <img
                src={profile.image}
                alt={profile.imageAlt}
                className="h-72 w-full object-cover sm:h-[420px]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profile.highlights.map((info) => (
                <div
                  key={info.label}
                  className="rounded-xl border border-border-soft border-l-4 border-l-fuel bg-surface-muted p-5"
                >
                  <div className="font-heading text-xs font-bold uppercase tracking-wider text-ink-body">
                    {info.label}
                  </div>
                  <div className="mt-1 font-heading text-base font-bold text-ink">
                    {info.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-border-soft bg-surface-muted py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2">
          <article className="flex flex-col gap-4 rounded-xl border border-border-soft bg-surface p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-white dark:border dark:border-white/15">
              <Target className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {missionVision.mission.eyebrow}
            </span>
            <h2 className="font-heading text-2xl font-bold text-ink">
              {missionVision.mission.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-body">
              {missionVision.mission.description}
            </p>
          </article>

          <article className="flex flex-col gap-4 rounded-xl border border-border-soft bg-surface p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-white dark:border dark:border-white/15">
              <Compass className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {missionVision.vision.eyebrow}
            </span>
            <h2 className="font-heading text-2xl font-bold text-ink">
              {missionVision.vision.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-body">
              {missionVision.vision.description}
            </p>
          </article>
        </div>
      </section>

      {/* Chairman's Message & Executive Leadership */}
      <section
        id="yonetim-kadrosu"
        className="scroll-mt-24 border-b border-border-soft bg-surface py-20"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 sm:px-6">
          {/* Chairman's Message */}
          <div className="rounded-xl border border-border-soft border-l-4 border-l-fuel bg-surface-muted p-6 sm:p-10">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-fuel-light dark:border dark:border-white/15">
                <Quote className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
                    {chairmanMessage.eyebrow}
                  </span>
                  <h2 className="text-balance font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {chairmanMessage.title}
                  </h2>
                </div>
                <blockquote className="max-w-4xl text-base leading-relaxed text-ink-body sm:text-lg">
                  &ldquo;{chairmanMessage.quote}&rdquo;
                </blockquote>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-soft pt-4">
                  <div>
                    <div className="font-heading text-base font-bold text-ink">
                      {chairmanMessage.authorName}
                    </div>
                    <div className="text-xs font-medium text-ink-body">
                      {chairmanMessage.authorRole}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-ink-body/80">
                    {chairmanMessage.note}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Member Executive Leadership Grid */}
          <div className="flex flex-col gap-10">
            <div className="flex max-w-2xl flex-col gap-3">
              <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
                {leadershipSection.eyebrow}
              </span>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-ink">
                {leadershipSection.title}
              </h2>
              <p className="text-base leading-relaxed text-ink-body">
                {leadershipSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {leadershipSection.members.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col justify-between gap-5 rounded-xl border border-border-soft bg-surface p-6 transition-colors hover:border-fuel"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="h-14 w-14 shrink-0 rounded-xl border border-border-soft object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-fuel/30 bg-navy font-heading text-base font-bold tracking-wider text-white dark:border-fuel/40">
                          {member.initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-fuel-cta dark:text-fuel-light">
                          {member.department}
                        </span>
                        <h3 className="font-heading text-base font-bold leading-snug text-ink">
                          {member.name}
                        </h3>
                      </div>
                    </div>

                    <div className="text-xs font-semibold text-ink">
                      {member.role}
                    </div>

                    <p className="text-sm leading-relaxed text-ink-body">
                      {member.bio}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-border-soft pt-4">
                    {member.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded border border-border-soft bg-surface-muted px-2 py-1 text-[11px] font-semibold text-ink"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 Operational Principles */}
      <section className="border-b border-border-soft bg-surface-muted py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {principlesSection.eyebrow}
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-ink">
              {principlesSection.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-body">
              {principlesSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principlesSection.items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-xl border border-border-soft bg-surface p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-muted text-fuel-cta dark:text-fuel-light">
                  <AppIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-body">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={ctaBand.title}
        subtitle={ctaBand.subtitle}
        ctaLabel={ctaBand.ctaLabel}
        ctaHref={ctaBand.ctaHref}
      />
    </>
  );
}
