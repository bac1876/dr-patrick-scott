import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { SITE_INFO, SOCIAL_LINKS } from "@/data/site";
import {
  RevealBlock,
  SplitWordReveal,
} from "@/components/MotionPrimitives";
import {
  AmbientManaCanvas,
  ScrollParallaxImage,
  TiltSurface,
} from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import { ContactForm } from "@/components/stories/ContactForm";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import Magnet from "@/components/reactbits/Magnet";
import SoftAurora from "@/components/reactbits/SoftAurora";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity";

export const metadata: Metadata = {
  title: "Connect With Dr. Patrick Scott",
  description:
    "Reach Dr. Patrick Scott and the Integral Life Systems team in Las Vegas for 1-on-1 coaching, executive advisory, Huna trainings, STFU!, Ho'o Ku'u, and live event inquiries.",
};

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

export default function ContactPage() {
  return (
    <>
      {/* Editorial Midnight Header with SoftAurora */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <SoftAurora
            color1="#7B3FE4"
            color2="#FFBC7D"
            opacity={0.34}
            enableMouseInteraction
          />
        </div>
        <AmbientManaCanvas density="medium" />
        <div className="pointer-events-none absolute -top-28 right-[-10%] opacity-40">
          <OrbitRings size={560} variant="light" animate />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SplitWordReveal
              text="Connect With Dr. Patrick Scott"
              as="h1"
              immediate
              className="font-display text-4xl font-normal tracking-[0.015em] leading-[1.12] text-white sm:text-5xl lg:text-[3.75rem]"
            />

            <RevealBlock immediate delay={0.14} className="mt-5 max-w-[60ch]">
              <p className="text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                Whether you are exploring private 1-on-1 coaching, executive
                advisory, an upcoming Huna or STFU! immersion, or have a
                question for our Las Vegas team, we would love to hear from you.
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Refined Kinetic Connection Ribbon */}
      <div
        aria-label="Integral Life Systems office and contact details"
        className="overflow-hidden border-y border-white/10 bg-[#140424] py-5 sm:py-6"
      >
        <ScrollVelocity
          texts={[
            "LAS VEGAS OFFICE · 702-792-7080 · INFO@DRPATRICKSCOTT.COM · GLOBAL LIVE & VIRTUAL · ",
          ]}
          velocity={38}
          fontSize="clamp(1.1rem,2vw,1.65rem)"
          fontWeight={500}
          color="#FFBC7D"
          fadeEdges
          pauseOnHover
          draggable
          scrollerClassName="font-serif tracking-[0.12em] !drop-shadow-none"
        />
      </div>

      {/* Editorial 2-Column Split — Alabaster Surface */}
      <section className="bg-[#F8F7FA] py-16 text-[#18052B] sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Warm Hug Photograph, Direct Contact Details & Socials */}
            <div className="lg:col-span-5 space-y-8">
              <RevealBlock>
                <TiltSurface
                  maxTilt={4.5}
                  lift={5}
                  glowColor="rgba(255, 188, 125, 0.22)"
                  className="rounded-[24px]"
                >
                  <ScrollParallaxImage
                    src={SITE_INFO.contactImage}
                    alt="Dr. Patrick Scott sharing a warm embrace with a community member"
                    speed={18}
                    loading="eager"
                    className="aspect-[4/3] w-full rounded-[24px] border border-[#18052B]/10 bg-[#220C32] transition-colors duration-500 hover:border-[#FFBC7D]/65 sm:aspect-[5/4]"
                  />
                </TiltSurface>
              </RevealBlock>

              <RevealBlock delay={0.1}>
                <div className="divide-y divide-[#18052B]/10 border-y border-[#18052B]/10">
                  <div className="flex items-start gap-4 py-5">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#301A50]"
                      strokeWidth={1.6}
                    />
                    <div>
                      <p className="text-sm font-medium text-[#68587D]">
                        Direct Phone
                      </p>
                      <a
                        href={SITE_INFO.phoneHref}
                        className="tabular-nums mt-0.5 block font-serif text-2xl font-medium text-[#18052B] transition-colors hover:text-[#301A50]"
                      >
                        {SITE_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 py-5">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#301A50]"
                      strokeWidth={1.6}
                    />
                    <div>
                      <p className="text-sm font-medium text-[#68587D]">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE_INFO.email}`}
                        className="mt-0.5 block text-base font-medium text-[#18052B] underline transition-colors hover:text-[#301A50]"
                      >
                        {SITE_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 py-5">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#301A50]"
                      strokeWidth={1.6}
                    />
                    <div>
                      <p className="text-sm font-medium text-[#68587D]">
                        Las Vegas Office
                      </p>
                      <address className="mt-0.5 not-italic text-base leading-relaxed text-[#4A3D5C]">
                        <span className="block font-medium text-[#18052B]">
                          {SITE_INFO.organization}
                        </span>
                        <span className="tabular-nums block">
                          {SITE_INFO.address.street}
                        </span>
                        <span className="tabular-nums block">
                          {SITE_INFO.address.cityStateZip}
                        </span>
                      </address>
                    </div>
                  </div>
                </div>
              </RevealBlock>

              {/* Social Channels */}
              <RevealBlock delay={0.16}>
                <p className="font-serif text-xl font-medium text-[#18052B]">
                  Follow Dr. Patrick Scott
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#18052B]/15 bg-white px-4 py-2 text-sm font-medium text-[#18052B] transition-colors hover:border-[#18052B] hover:bg-[#18052B] hover:text-white"
                    >
                      <SocialIcon platform={social.platform} />
                      <span>{social.platform}</span>
                    </a>
                  ))}
                </div>
              </RevealBlock>
            </div>

            {/* Right Column: Interactive "Send Me A Message" Form */}
            <RevealBlock delay={0.12} className="lg:col-span-7">
              <SpotlightCard
                theme="light"
                spotlightColor="#FFBC7D"
                intensity={0.16}
                borderGlow={0.68}
                proximity={95}
                style={
                  {
                    "--spotlight-card-surface": "#FFFFFF",
                    "--spotlight-card-border": "rgba(24, 5, 43, 0.1)",
                    "--spotlight-card-shadow": "none",
                  } as React.CSSProperties
                }
                className="!rounded-[24px] !p-7 sm:!p-10"
              >
                <h2 className="font-serif text-3xl font-medium tracking-[-0.015em] text-[#18052B] sm:text-4xl">
                  Send Me A Message
                </h2>
                <p className="mt-2.5 mb-8 text-base leading-relaxed text-[#4A3D5C]">
                  Share a few details below and Michelle or a member of the
                  Integral Life Systems team will follow up personally.
                </p>

                <ContactForm />
              </SpotlightCard>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Next Steps Band — Deep Aubergine */}
      <section className="bg-[#220C32] py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-medium text-white sm:text-4xl">
              Looking for Immediate Guidance?
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#D8CEE6]">
              Explore our self-paced Chakra Clearing Meditation, upcoming live
              gatherings, or individual breakthrough sessions.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Magnet padding={38} magnetStrength={4} maxOffset={7} scale={1.02}>
              <Link
                href="/work-with-me"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D]"
              >
                <span>1-on-1 Coaching</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </Magnet>
            <Link
              href="/live-events"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
            >
              <span>Live Events Schedule</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
