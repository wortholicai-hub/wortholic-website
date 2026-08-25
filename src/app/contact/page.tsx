import Contact from "@/components/Contact";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Wortholic | Get in Touch for Software Services",
  description:
    "Contact Wortholic for premium software services, AI solutions, and web development. Let&apos;s discuss your project with our expert team.",
  // other metadata
};

const ContactPage = () => {
  return (
    <>
      <Contact />
    </>
  );
};

export default ContactPage;
