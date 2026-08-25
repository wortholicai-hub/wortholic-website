import SectionIndex from "@/components/SEO/SectionIndex";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Platform & Tooling Integration Expertise",
  description:
    "Implementation and integration expertise across n8n, OpenAI, Stripe, Twilio, Salesforce, and vector databases.",
  path: "/tools",
});

export default function Page() {
  return <SectionIndex section="tool" />;
}
