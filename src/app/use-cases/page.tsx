import SectionIndex from "@/components/SEO/SectionIndex";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "AI & Automation Use Cases",
  description:
    "Lead qualification, AI voice receptionists, onboarding portals, predictive inventory, and employee dashboards.",
  path: "/use-cases",
});

export default function Page() {
  return <SectionIndex section="use-case" />;
}
