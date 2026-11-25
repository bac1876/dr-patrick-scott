import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Facebook,
  Images,
  Instagram,
  MapPin,
  Youtube,
} from "lucide-react";
import { EVENT_GALLERIES, TOTAL_ARCHIVE_PHOTOS } from "@/data/galleries";
import {
  FEATURED_VIDEOS,
  MEDIA_MOSAIC_PHOTOS,
  type VideoEmbed,
} from "@/data/media";
import { MOUSE_TRAIL_PHOTOS, SOCIAL_LINKS } from "@/data/site";
import {
  MouseTrailCTA,
  RevealBlock,
  SplitWordReveal,
} from "@/components/MotionPrimitives";
import { AmbientManaCanvas, TiltSurface } from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import {
  ScrollPhotoMarquee,
  type MarqueePhotoItem,
} from "@/components/KineticShowcases";
import { MediaVideoShowcase } from "@/components/stories/MediaVideoShowcase";
import {
  PhotoLightboxGallery,
  type GalleryPhotoItem,
} from "@/components/stories/PhotoLightboxGallery";
import CountUp from "@/components/reactbits/CountUp";
import Magnet from "@/components/reactbits/Magnet";
import SoftAurora from "@/components/reactbits/SoftAurora";

export const metadata: Metadata = {
  title: "Media, Video & Full Photo Archive",
  description:
    "Watch Dr. Patrick Scott's featured teachings and explore the complete archive of 7 live event photo albums and curated workshop photography from San Diego, Las Vegas, and Hawaiʻi.",
};

const SHOWCASE_VIDEOS: VideoEmbed[] = [
  FEATURED_VIDEOS.testimonialsLead,
  FEATURED_VIDEOS.hunaShort,
  FEATURED_VIDEOS.hooKuuOverview,
  FEATURED_VIDEOS.hooKuuInfo,
  FEATURED_VIDEOS.chakraClearingIntro,
  FEATURED_VIDEOS.chakraClearingDeepDive,
  FEATURED_VIDEOS.masterClassVideo,
];

const MARQUEE_ROW_ONE: MarqueePhotoItem[] = MEDIA_MOSAIC_PHOTOS.slice(
  0,
  10
).map((photo) => ({
  src: photo.src,
  alt: photo.alt,
  caption: photo.event,
}));

const MARQUEE_ROW_TWO: MarqueePhotoItem[] = MEDIA_MOSAIC_PHOTOS.slice(10).map(
  (photo) => ({
    src: photo.src,
    alt: photo.alt,
    caption: photo.event,
  })
);

const MOSAIC_ITEMS: GalleryPhotoItem[] = MEDIA_MOSAIC_PHOTOS.map((photo) => ({
  id: photo.id,
  src: photo.src,
  alt: photo.alt,
  caption: photo.event,
}));

function SocialIcon({
  platform,
}: {
  platform: "Facebook" | "Instagram" | "YouTube";
}) {
  if (platform === "Facebook") {
    return <Facebook className="h-4 w-4" strokeWidth={1.75} />;
  }
  if (platform === "Instagram") {
    return <Instagram className="h-4 w-4" strokeWidth={1.75} />;
  }
  return <Youtube className="h-4 w-4" strokeWidth={1.75} />;
}

export default function MediaPage() {
  return (
    <>
      {/* Deep Midnight Editorial Hero */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <SoftAurora
            color1="#7B3FE4"
            color2="#FFBC7D"
            opacity={0.36}
            enableMouseInteraction
          />
        </div>
        <AmbientManaCanvas density="medium" />
        <div className="pointer-events-none absolute -top-24 right-[-10%] opacity-45">
          <OrbitRings size={600} variant="light" animate />
        </div>
        <div className="pointer-events-none absolute -bottom-36 left-[-8%] opacity-30">
          <OrbitRings size={460} variant="gold" animate />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <SplitWordReveal
              text="Media, Video & Full Photo Archive"
              as="h1"
              immediate
              className="font-display text-4xl font-normal tracking-[0.015em] leading-[1.12] text-white sm:text-5xl lg:text-[3.75rem]"
            />

            <RevealBlock immediate delay={0.16} className="mt-6 max-w-[64ch]">
              <p className="text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                Step inside our live trainings, ceremonies, and teachings.
                Browse{" "}
                <span className="tabular-nums font-semibold text-white">
                  {TOTAL_ARCHIVE_PHOTOS}
                </span>{" "}
                full-size event photographs across{" "}
                <span className="tabular-nums font-semibold text-white">
                  {EVENT_GALLERIES.length}
                </span>{" "}
                complete galleries alongside{" "}
                <span className="tabular-nums font-semibold text-white">
                  {MEDIA_MOSAIC_PHOTOS.length}
                </span>{" "}
                curated mosaic highlights and featured video sessions.
              </p>
            </RevealBlock>

            {/* Social Channels & Testimonials Link */}
            <RevealBlock
              immediate
              delay={0.24}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#220C32] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                >
                  <SocialIcon platform={social.platform} />
                  <span>{social.platform}</span>
                  <span className="hidden text-xs text-[#B5A6CA] sm:inline">
                    {social.handle}
                  </span>
                </a>
              ))}

              <Magnet padding={36} magnetStrength={4} maxOffset={7} scale={1.02}>
                <Link
                  href="/testimonials"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D]"
                >
                  <span>Client Testimonials</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              </Magnet>
            </RevealBlock>
          </div>

          {/* Archive Count Bar */}
          <RevealBlock
            delay={0.28}
            className="mt-14 border-t border-white/12 pt-8"
          >
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3">
              <div>
                <dt className="text-sm text-[#B5A6CA]">Event Archive Photos</dt>
                <dd className="tabular-nums mt-1 font-serif text-4xl font-medium text-[#FFBC7D]">
                  <CountUp
                    to={TOTAL_ARCHIVE_PHOTOS}
                    from={0}
                    mode="roll"
                    easing="expo"
                    duration={1.55}
                    trigger="load"
                    replayOnHover
                  />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-[#B5A6CA]">Event Photo Albums</dt>
                <dd className="tabular-nums mt-1 font-serif text-4xl font-medium text-white">
                  <CountUp
                    to={EVENT_GALLERIES.length}
                    from={0}
                    mode="roll"
                    easing="expo"
                    duration={1.35}
                    delay={0.1}
                    trigger="load"
                    replayOnHover
                  />
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-sm text-[#B5A6CA]">
                  Curated Mosaic Highlights
                </dt>
                <dd className="tabular-nums mt-1 font-serif text-4xl font-medium text-white">
                  <CountUp
                    to={MEDIA_MOSAIC_PHOTOS.length}
                    from={0}
                    mode="roll"
                    easing="expo"
                    duration={1.45}
                    delay={0.18}
                    trigger="load"
                    replayOnHover
                  />
                </dd>
              </div>
            </dl>
          </RevealBlock>
        </div>
      </section>

      {/* Motion Across Every Gathering — Dual Counter-Scrolling Photo Parallax */}
      <ScrollPhotoMarquee
        heading="Motion Across Every Gathering"
        subheading="Glimpses in motion from Huna ceremonies, STFU! breakthroughs, and Realm Travel immersions across Hawaiʻi, San Diego, and Las Vegas."
        rowOne={MARQUEE_ROW_ONE}
        rowTwo={MARQUEE_ROW_TWO}
        theme="dark"
        className="border-t border-white/10"
      />

      {/* Featured Video Showcase — Deep Aubergine */}
      <section className="bg-[#220C32] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl">
            <SplitWordReveal
              text="Featured Teachings & Video Highlights"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-relaxed text-[#D8CEE6] sm:text-lg">
                Watch Dr. Patrick Scott&apos;s social media highlight reel and
                switch seamlessly between program overviews, Hawaiian lineage
                reflections, and live event previews.
              </p>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.16}>
            <MediaVideoShowcase videos={SHOWCASE_VIDEOS} />
          </RevealBlock>
        </div>
      </section>

      {/* Event Photo Albums (All 7 Galleries) — Alabaster Surface */}
      <section
        id="event-albums"
        className="scroll-mt-24 bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SplitWordReveal
                text="Event Photo Albums"
                as="h2"
                className="font-serif text-4xl font-medium tracking-[-0.015em] leading-[1.12] text-[#18052B] sm:text-5xl"
              />
              <RevealBlock delay={0.1} className="mt-4">
                <p className="text-base leading-relaxed text-[#4A3D5C] sm:text-lg">
                  Select any gathering below to open its full-resolution archive
                  and explore every photograph in our fullscreen lightbox.
                </p>
              </RevealBlock>
            </div>
            <p className="tabular-nums text-sm font-medium text-[#68587D]">
              {EVENT_GALLERIES.length} Albums · {TOTAL_ARCHIVE_PHOTOS} Total
              Photographs
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {EVENT_GALLERIES.map((album, idx) => (
              <RevealBlock
                key={album.slug}
                delay={Math.min(idx * 0.06, 0.3)}
                className={idx === 0 ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <TiltSurface
                  maxTilt={4.5}
                  lift={6}
                  glowColor="rgba(255, 188, 125, 0.22)"
                  className="rounded-[24px]"
                >
                  <Link
                    href={`/media/${album.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#18052B]/10 bg-white transition-all duration-500 hover:border-[#FFBC7D] hover:shadow-[0_22px_46px_-22px_rgba(24,5,43,0.24),0_0_0_1px_rgba(255,188,125,0.45)]"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#220C32] ${
                        idx === 0
                          ? "aspect-[16/10] sm:aspect-[16/9]"
                          : "aspect-[4/3]"
                      }`}
                    >
                      <img
                        src={album.coverImage}
                        alt={`${album.title} — ${album.dateLabel}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18052B]/70 via-transparent to-transparent"
                      />
                      <span className="tabular-nums absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#FFBC7D]/40 bg-[#18052B]/90 px-3.5 py-1.5 text-xs font-semibold text-[#FFBC7D] backdrop-blur-sm transition-colors duration-300 group-hover:border-[#FFBC7D] group-hover:bg-[#18052B]">
                        <Images className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>{album.photos.length} Photos</span>
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <h3 className="font-serif text-2xl font-medium text-[#18052B] transition-colors group-hover:text-[#301A50] sm:text-[1.7rem]">
                          {album.title}
                        </h3>

                        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#68587D]">
                          <span className="tabular-nums inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                            {album.dateLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                            {album.location}
                          </span>
                        </div>

                        <p className="mt-3.5 text-sm leading-relaxed text-[#4A3D5C]">
                          {album.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#18052B]/8 pt-4 text-sm font-semibold text-[#18052B]">
                        <span>Open Album</span>
                        <ArrowRight
                          className="h-4 w-4 text-[#301A50] transition-transform duration-300 group-hover:translate-x-1"
                          strokeWidth={1.75}
                        />
                      </div>
                    </div>
                  </Link>
                </TiltSurface>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 19-Photo Curated Mosaic — Midnight Violet */}
      <section className="bg-[#18052B] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SplitWordReveal
                text="Curated Workshop Mosaic"
                as="h2"
                className="font-serif text-4xl font-medium tracking-[-0.015em] leading-[1.12] text-white sm:text-5xl"
              />
              <RevealBlock delay={0.1} className="mt-4">
                <p className="text-base leading-relaxed text-[#D8CEE6] sm:text-lg">
                  Nineteen favorite moments across Huna ceremonies, STFU!
                  breakthroughs, and Realm Travel gatherings. Click any image to
                  inspect fullscreen with keyboard navigation.
                </p>
              </RevealBlock>
            </div>
            <p className="tabular-nums text-sm font-medium text-[#FFBC7D]">
              {MEDIA_MOSAIC_PHOTOS.length} Curated Photographs
            </p>
          </div>

          <PhotoLightboxGallery
            photos={MOSAIC_ITEMS}
            theme="dark"
            ariaLabel="Curated 19-photo workshop mosaic"
          />
        </div>
      </section>

      {/* Interactive Invitation CTA */}
      <MouseTrailCTA
        headline="Experience It Live In The Room"
        subcopy="Join Dr. Patrick Scott at an upcoming Huna, STFU!, or Realm Travels immersion in San Diego, Las Vegas, or Hawaiʻi."
        ctaLabel="View 2026–2027 Live Events"
        ctaHref="/live-events"
        avatarSrc="/assets/images/dr-patrick-portrait.jpg"
        avatarAlt="Dr. Patrick Scott"
        trailImages={MOUSE_TRAIL_PHOTOS}
        variant="alabaster"
        className="bg-[#18052B]"
      />
    </>
  );
}
