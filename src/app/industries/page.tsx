import SectionIndex from "@/components/SEO/SectionIndex";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Industry-Specific Software Solutions",
  description:
    "Custom software and AI automation built for healthcare, fintech, real estate, legal, logistics, education, and manufacturing.",
  path: "/industries",
});

export default function Page() {
  return <SectionIndex section="industry" />;
}
