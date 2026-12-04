import { PageStructuredData } from "@/components/haze/structured-data";
import type { Metadata } from "next";
import { SiteNavbar } from "@/components/haze/site-navbar";
import { HeroSection } from "@/components/haze/hero-section";
import { EventsSection } from "@/components/haze/events-section";
import { LoungeExperience } from "@/components/haze/lounge-experience";
import { ReservationSection } from "@/components/haze/reservation-section";
import { MenuSection } from "@/components/MenuSection";
import { ArtOfChillGallery } from "@/components/haze/art-gallery";
import { GoogleReviewsWall } from "@/components/haze/google-reviews-wall";
import { PartnersSection } from "@/components/haze/partners-section";
import { LocalSeoSections } from "@/components/haze/local-seo-sections";
import { LocationHours } from "@/components/haze/location-hours";
import { SiteFooter } from "@/components/haze/site-footer";
import { buildPageMetadata, seoConfig } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Café & Gaming Lounge in Kassel",
  description: seoConfig.defaultDescription,
  path: "/",
});

export default function Home() {
  return (
    <>
      <PageStructuredData
        name={seoConfig.defaultTitle}
        path="/"
        description={seoConfig.defaultDescription}
      />
      <SiteNavbar />
      <main>
        <HeroSection />
        <EventsSection />
        <LoungeExperience />
        <ReservationSection />
        <MenuSection />
        <ArtOfChillGallery />
        <GoogleReviewsWall />
        <PartnersSection />
        <LocalSeoSections />
        <LocationHours />
      </main>
      <SiteFooter />
    </>
  );
}
