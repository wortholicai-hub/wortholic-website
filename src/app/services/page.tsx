import SectionIndex from "@/components/SEO/SectionIndex";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Software & AI Engineering Services",
  description:
    "End-to-end AI systems, custom applications, automation, and platform modernization delivered by senior engineers.",
  path: "/services",
});

export default function Page() {
  return <SectionIndex section="core" />;
}
