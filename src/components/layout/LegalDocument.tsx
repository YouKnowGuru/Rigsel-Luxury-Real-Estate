"use client";

import type { ElementType } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";

export interface LegalSection {
  icon: ElementType;
  title: string;
  content: string;
  bullets?: string[];
}

interface LegalDocumentProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  sections: LegalSection[];
  lastUpdated: string;
  relatedHref: string;
  relatedLabel: string;
  contactIntro: string;
}

export function LegalDocument({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
  sections,
  lastUpdated,
  relatedHref,
  relatedLabel,
  contactIntro,
}: LegalDocumentProps) {
  return (
    <main className="bg-background">
      <PageHero
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        breadcrumbs={[{ label: breadcrumbLabel }]}
      />

      <section className="section-y-sm">
        <div className="container-apple">
          <div className="space-y-4">
            {sections.map((section, i) => (
              <motion.article
                key={section.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.3) }}
                className="glass rounded-apple-lg p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-full bg-white shadow-soft text-foreground flex items-center justify-center shrink-0">
                    <section.icon className="w-4 h-4" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-semibold text-[20px] sm:text-[22px] tracking-tighter2 leading-tight2 text-foreground">
                      {section.title}
                    </h2>
                    <p className="mt-2 text-[15px] sm:text-[16px] text-ink-500 leading-snug2">
                      {section.content}
                    </p>
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-3 text-[14px] sm:text-[15px] text-ink-500 leading-snug2"
                          >
                            <span
                              className="mt-[9px] w-1.5 h-1.5 rounded-full bg-sky shrink-0"
                              aria-hidden
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-center">
            <Link
              href={relatedHref}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-sky hover:underline underline-offset-4"
            >
              {relatedLabel}
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden />
            </Link>
          </div>

          <div className="mt-10 pt-10 border-t border-ink-100 dark:border-ink-700/40 text-center">
            <p className="inline-flex items-center gap-2 text-[13px] text-ink-500">
              <Clock3 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden />
              Last updated: {lastUpdated}
            </p>
            <p className="mt-6 text-[15px] text-ink-500 max-w-md mx-auto">{contactIntro}</p>
            <Link href="/contact" className="btn-secondary mt-6">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
