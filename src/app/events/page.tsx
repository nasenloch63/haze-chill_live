import { EventsView } from "@/components/haze/events-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Events in Kassel",
  description: "Rückblick mit Fotos & Videos vom Living Soil Crew Christmas Event sowie monatliche Events und Treffen der DHV-Ortsgruppe Kassel im Haze & Chill Café.",
  path: "/events",
});

export default function EventsPage() {
  return <EventsView />;
}
