import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PRIVACY_POLICY } from "@/data/privacy";
import { PrivacyToc } from "@/components/stories/PrivacyToc";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Dr. Patrick Scott and Integral Life Systems (drpatrickscott.com), detailing how personal information and cookies are collected, used, and protected.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F8F7FA] pt-28 pb-24 text-[#18052B] md:pt-36 sm:pb-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Editorial Document Header */}
        <header className="border-b border-[#18052B]/12 pb-10 sm:pb-14">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#68587D] transition-colors hover:text-[#18052B]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.75}
            />
            <span>Back to Home</span>
          </Link>

          <h1 className="mt-6 font-display text-4xl font-normal tracking-[0.015em] leading-[1.12] text-[#18052B] sm:text-5xl">
            {PRIVACY_POLICY.title}
          </h1>

          <p className="tabular-nums mt-4 text-sm font-medium text-[#68587D]">
            Last Updated: {PRIVACY_POLICY.updatedAt}
          </p>

          <div className="mt-7 max-w-[68ch] space-y-4 text-base leading-[1.78] text-[#4A3D5C] sm:text-[1.0625rem]">
            {PRIVACY_POLICY.intro.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </header>

        {/* Mobile Quick Jump List */}
        <div className="mt-8 lg:hidden">
          <details className="rounded-2xl border border-[#18052B]/10 bg-white px-5 py-4 transition-colors open:border-[#FFBC7D]/60">
            <summary className="cursor-pointer font-serif text-xl font-medium text-[#18052B]">
              Jump to Section
            </summary>
            <ul className="mt-4 space-y-1.5 border-t border-[#18052B]/10 pt-4">
              {PRIVACY_POLICY.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-lg px-2.5 py-1.5 text-sm text-[#4A3D5C] transition-colors hover:bg-[#F8F7FA] hover:text-[#18052B]"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>

        {/* 2-Column Editorial Layout: Sticky Jump TOC + Long-Form Measure */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 rounded-2xl border border-[#18052B]/10 bg-white p-6 shadow-[0_12px_32px_-24px_rgba(24,5,43,0.16)]">
              <PrivacyToc sections={PRIVACY_POLICY.sections} />
            </div>
          </aside>

          <article className="lg:col-span-8">
            <div className="max-w-[68ch] divide-y divide-[#18052B]/12">
              {PRIVACY_POLICY.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 py-10 first:pt-0 last:pb-0"
                >
                  <h2 className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.2] text-[#18052B]">
                    {section.heading}
                  </h2>

                  <div className="mt-5 space-y-4 text-base leading-[1.8] text-[#4A3D5C]">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.definitions && section.definitions.length > 0 && (
                    <dl className="mt-7 divide-y divide-[#18052B]/10 border-y border-[#18052B]/10">
                      {section.definitions.map((def) => (
                        <div
                          key={def.term}
                          className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
                        >
                          <dt className="text-sm font-semibold text-[#18052B] sm:col-span-4">
                            {def.term}
                          </dt>
                          <dd className="text-sm leading-relaxed text-[#4A3D5C] sm:col-span-8">
                            {def.meaning}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
