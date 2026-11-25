import type { Metadata } from "next";
import {
  HERO_CONTENT,
  MOUSE_TRAIL_PHOTOS,
  NEWSLETTER_CONTENT,
  SITE_INFO,
} from "@/data/site";
import { MouseTrailCTA } from "@/components/MotionPrimitives";
import { NewsletterSection } from "@/components/NewsletterSection";
import { ManaSilkCinema } from "@/components/home/ManaSilkCinema";
import { AuthorityRibbon } from "@/components/home/AuthorityRibbon";
import { Pathways3DDeck } from "@/components/home/Pathways3DDeck";
import { FormerClientsSection } from "@/components/home/FormerClientsSection";
import { MomentumPhotoRail } from "@/components/home/MomentumPhotoRail";
import { TestimonialsPreviewSection } from "@/components/home/TestimonialsPreviewSection";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_INFO.name} | ${SITE_INFO.organization}`,
  },
  description: HERO_CONTENT.subheadline,
};

export default function HomePage() {
  return (
    <>
      <ManaSilkCinema />
      <AuthorityRibbon />
      <Pathways3DDeck />
      <FormerClientsSection />
      <MomentumPhotoRail />
      <TestimonialsPreviewSection />
      <MouseTrailCTA
        headline="Step Into Your Next Evolution"
        subcopy="Work directly with Dr. Patrick Scott through 1-on-1 transformation packages, 1.5-day Breakthrough Sessions, or ongoing Executive Coaching tailored to your legacy."
        ctaLabel="Work With Dr. Patrick"
        ctaHref="/work-with-me"
        avatarSrc="/assets/images/dr-patrick-cutout.png"
        avatarAlt="Dr. Patrick Scott portrait"
        trailImages={MOUSE_TRAIL_PHOTOS}
        variant="plum"
        className="bg-[#18052B]"
      />
      <NewsletterSection
        imageSrc={NEWSLETTER_CONTENT.image}
        imageAlt={NEWSLETTER_CONTENT.imageAlt}
        title={NEWSLETTER_CONTENT.heading}
        description={NEWSLETTER_CONTENT.description}
        eliteFormUrl={NEWSLETTER_CONTENT.elite360FormUrl}
        variant="dark"
      />
    </>
  );
}
