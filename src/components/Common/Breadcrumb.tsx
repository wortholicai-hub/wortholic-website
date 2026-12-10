import Link from "next/link";

/**
 * Shared page header. The previous version had its entire body commented out,
 * so every page using it rendered an empty spacer, no visible breadcrumb, and
 * discarded the pageName/description it was passed.
 *
 * Renders the page <h1>, so consuming pages should not declare their own.
 */
const Breadcrumb = ({
  pageName,
  description,
}: {
  pageName: string;
  description: string;
}) => {
  return (
    <section className="relative overflow-hidden border-b border-[#e2eceb] bg-[#f7faf9] pt-32 pb-14 lg:pt-36 lg:pb-16 dark:border-white/10 dark:bg-[#0b0f0f]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(43,133,122,0.06)_0%,rgba(255,255,255,0)_45%,rgba(43,133,122,0.05)_100%)]"
      />
      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-[#778887] dark:text-white/45">
            <li>
              <Link href="/" className="transition-colors hover:text-[#2b857a]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-[#2b857a]">{pageName}</li>
          </ol>
        </nav>

        <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-[#101828] md:text-5xl dark:text-white">
          {pageName}
        </h1>

        {description ? (
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5b6b6b] dark:text-white/60">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
};

export default Breadcrumb;
