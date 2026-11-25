import type { Metadata } from "next";
import { NEWSLETTER_CONTENT } from "@/data/site";
import { HunaExperience } from "@/components/programs/HunaExperience";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "Huna (Levels 1, 2 & 3) — Ancient Hawaiian Empowerment",
  description:
    "Study 28th-generation Hawaiian Huna (Ho'omana) with Kumu Dr. Patrick Scott. Explore Levels 1, 2, and 3 in-person and virtual immersions, pricing, prerequisites, and waitlist.",
};

export default function HunaPage() {
  return (
    <>
      <HunaExperience />
      <NewsletterSection
        imageSrc={NEWSLETTER_CONTENT.image}
        imageAlt={NEWSLETTER_CONTENT.imageAlt}
        title={NEWSLETTER_CONTENT.heading}
        description={NEWSLETTER_CONTENT.description}
        eliteFormUrl={NEWSLETTER_CONTENT.elite360FormUrl}
        variant="light"
      />
    </>
  );
}
