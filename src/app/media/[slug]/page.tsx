import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Images,
  MapPin,
} from "lucide-react";
import { EVENT_GALLERIES, getGalleryBySlug } from "@/data/galleries";
import {
  RevealBlock,
  SplitWordReveal,
} from "@/components/MotionPrimitives";
import { AmbientManaCanvas, TiltSurface } from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import {
  PhotoLightboxGallery,
  type GalleryPhotoItem,
} from "@/components/stories/PhotoLightboxGallery";

interface AlbumPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EVENT_GALLERIES.map((album) => ({
    slug: album.slug,
  }));
}

export async function generateMetadata({
  params,
}: AlbumPageProps): Promise<Metadata> {
  const { slug } = await params;
  const album = getGalleryBySlug(slug);

  if (!album) {
    return {
      title: "Event Album Not Found",
    };
  }

  return {
    title: `${album.title} (${album.dateLabel}) — Photo Archive`,
    description: `${album.description} Explore all ${album.photos.length} full-size photographs from ${album.location}.`,
  };
}

export default async function EventAlbumPage({ params }: AlbumPageProps) {
  const { slug } = await params;
  const album = getGalleryBySlug(slug);

  if (!album) {
    notFound();
  }

  const currentIndex = EVENT_GALLERIES.findIndex(
    (entry) => entry.slug === album.slug
  );
  const prevAlbum =
    EVENT_GALLERIES[
      (currentIndex - 1 + EVENT_GALLERIES.length) % EVENT_GALLERIES.length
    ];
  const nextAlbum =
    EVENT_GALLERIES[(currentIndex + 1) % EVENT_GALLERIES.length];

  const galleryPhotos: GalleryPhotoItem[] = album.photos.map((url, index) => ({
    id: `${album.slug}-photo-${index + 1}`,
    src: url,
    alt: `${album.title} — ${album.dateLabel} photograph ${index + 1} of ${album.photos.length}`,
    caption: `${album.title} · ${album.dateLabel}`,
  }));

  return (
    <>
      {/* Album Header — Midnight Violet */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-16 sm:pt-40 sm:pb-20">
        <AmbientManaCanvas density="medium" />
        <div className="pointer-events-none absolute -top-28 right-[-12%] opacity-40">
          <OrbitRings size={560} variant="light" animate />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Link
            href="/media"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#D8CEE6] transition-colors hover:text-[#FFBC7D]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.75}
            />
            <span>Back to Media &amp; Photo Archive</span>
          </Link>

          <div className="mt-7 max-w-4xl">
            <SplitWordReveal
              text={album.title}
              as="h1"
              immediate
              className="font-display text-3xl font-normal tracking-[0.015em] leading-[1.14] text-white sm:text-5xl lg:text-[3.5rem]"
            />

            <RevealBlock
              immediate
              delay={0.14}
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#D8CEE6]"
            >
              <span className="tabular-nums inline-flex items-center gap-2">
                <Calendar
                  className="h-4 w-4 text-[#FFBC7D]"
                  strokeWidth={1.75}
                />
                {album.dateLabel}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 text-[#FFBC7D]"
                  strokeWidth={1.75}
                />
                {album.location}
              </span>
              <span className="tabular-nums inline-flex items-center gap-2 font-medium text-[#FFBC7D]">
                <Images className="h-4 w-4" strokeWidth={1.75} />
                {album.photos.length} Full-Size Photographs
              </span>
            </RevealBlock>

            <RevealBlock immediate delay={0.2} className="mt-5 max-w-[65ch]">
              <p className="text-base leading-relaxed text-[#D8CEE6] sm:text-lg">
                {album.description} Click any photograph below to open the
                fullscreen lightbox and browse with Left / Right arrow keys.
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Complete Photo Masonry Grid & Lightbox */}
      <section className="bg-[#220C32] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <PhotoLightboxGallery
            photos={galleryPhotos}
            theme="dark"
            ariaLabel={`${album.title} event photographs`}
          />
        </div>
      </section>

      {/* Previous & Next Event Album Navigation — Alabaster Surface */}
      <section className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl font-medium tracking-[-0.015em] text-[#18052B] sm:text-4xl">
              Continue Exploring Event Archives
            </h2>
            <Link
              href="/media#event-albums"
              className="text-sm font-semibold text-[#301A50] underline hover:text-[#18052B]"
            >
              View All {EVENT_GALLERIES.length} Albums
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Previous Album */}
            <TiltSurface
              maxTilt={3.5}
              lift={4}
              glowColor="rgba(255, 188, 125, 0.2)"
              className="rounded-[24px]"
            >
              <Link
                href={`/media/${prevAlbum.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#18052B]/10 bg-white transition-all duration-500 hover:border-[#FFBC7D] hover:shadow-[0_18px_40px_-20px_rgba(24,5,43,0.2),0_0_0_1px_rgba(255,188,125,0.4)] sm:flex-row"
              >
                <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#220C32] sm:aspect-auto sm:w-44">
                  <img
                    src={prevAlbum.coverImage}
                    alt={prevAlbum.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#18052B] group-hover:text-[#301A50]">
                      {prevAlbum.title}
                    </h3>
                    <p className="tabular-nums mt-1.5 text-xs font-medium text-[#68587D]">
                      {prevAlbum.dateLabel} · {prevAlbum.photos.length} Photos
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#18052B]">
                    <ArrowLeft
                      className="h-4 w-4 text-[#301A50] transition-transform duration-300 group-hover:-translate-x-1"
                      strokeWidth={1.75}
                    />
                    <span>Previous Album</span>
                  </span>
                </div>
              </Link>
            </TiltSurface>

            {/* Next Album */}
            <TiltSurface
              maxTilt={3.5}
              lift={4}
              glowColor="rgba(255, 188, 125, 0.2)"
              className="rounded-[24px]"
            >
              <Link
                href={`/media/${nextAlbum.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#18052B]/10 bg-white transition-all duration-500 hover:border-[#FFBC7D] hover:shadow-[0_18px_40px_-20px_rgba(24,5,43,0.2),0_0_0_1px_rgba(255,188,125,0.4)] sm:flex-row"
              >
                <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#220C32] sm:aspect-auto sm:w-44">
                  <img
                    src={nextAlbum.coverImage}
                    alt={nextAlbum.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#18052B] group-hover:text-[#301A50]">
                      {nextAlbum.title}
                    </h3>
                    <p className="tabular-nums mt-1.5 text-xs font-medium text-[#68587D]">
                      {nextAlbum.dateLabel} · {nextAlbum.photos.length} Photos
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#18052B]">
                    <span>Next Album</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#301A50] transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>
              </Link>
            </TiltSurface>
          </div>
        </div>
      </section>
    </>
  );
}
