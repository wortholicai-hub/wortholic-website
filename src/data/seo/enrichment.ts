/**
 * ============================================================================
 * CONTENT ENRICHMENT — REVIEW BEFORE PUBLISHING
 * ============================================================================
 *
 * 28 programmatic pages were being excluded from sitemap.xml because they fell
 * under the 300-word minimum in `validateSeoPage`. This file adds the depth
 * they were missing without touching the original page data.
 *
 * IMPORTANT: this copy was written generically. It describes capabilities and
 * industry-standard practice, NOT verified specifics about past Wortholic
 * engagements. Every line marked `VERIFY:` states something you should either
 * confirm, replace with a real number, or delete.
 *
 * Deliberately avoided: named clients, invented case studies, fabricated
 * metrics, and review/rating claims. Those are the fastest way to get demoted
 * by Google's quality systems and ignored by answer engines.
 *
 * Fields listed here override the originals; `addFaqs` and `addExamples` are
 * appended to whatever the page already had.
 */

export type PageEnrichment = {
  business_problem?: string;
  operational_impact?: string;
  service_solution?: string;
  technical_solution?: string;
  workflow_before?: string;
  workflow_after?: string;
  addFaqs?: { question: string; answer: string }[];
  addExamples?: { title: string; description: string }[];
};

export const enrichments: Record<string, PageEnrichment> = {
  // ==========================================================================
  // INDUSTRIES
  // ==========================================================================

  "ai-automation-for-healthcare": {
    business_problem:
      "Clinical and administrative staff spend a large share of each day on work that has nothing to do with patient care: retyping intake forms into the EMR, chasing insurance eligibility, reconciling appointment changes across three systems, and re-keying the same demographic data multiple times. Every one of those steps is a place where a transcription error can enter the record. Because the work is invisible on a P&L, it rarely gets measured until turnover or a denied-claims spike forces the issue.",
    operational_impact:
      "The direct costs are denied or delayed claims caused by data-entry errors, and overtime spent clearing administrative backlogs. The indirect cost is harder to replace: experienced front-desk and clinical staff leave because the job has become data entry. Recruiting and onboarding a replacement typically costs far more than automating the work they were doing. VERIFY: replace with your own denial-rate or turnover figures if you have them.",
    service_solution:
      "We build HIPAA-compliant automation that sits between your patient-facing forms, your EMR, and your billing system, so data is captured once and flows everywhere it is needed. Rather than replacing your EMR, we integrate with it — extracting structured data from intake forms and documents, validating it against your business rules, and writing it back through supported interfaces. Anything the system is not confident about is routed to a human queue rather than guessed at.",
    technical_solution:
      "Deployments run in a private, access-controlled cloud environment with encryption in transit and at rest, audit logging on every record touch, and a signed Business Associate Agreement. Integration is via HL7 v2, FHIR APIs, or vendor-supported interfaces depending on what your EMR exposes. Where document understanding is required, models are deployed in a private tenancy — such as Azure OpenAI with data-processing commitments — so no patient data is used for model training.",
    workflow_before:
      "A patient completes a paper clipboard at the front desk. A staff member retypes it into the EMR, opens a separate portal to verify insurance, and manually flags anything inconsistent for follow-up.",
    workflow_after:
      "The patient completes a digital form before arriving. The system extracts and validates the data, checks eligibility automatically, writes verified fields into the EMR, and routes only genuine exceptions to a staff member for review.",
    addFaqs: [
      {
        question: "How do you keep patient data HIPAA-compliant?",
        answer:
          "Every deployment runs in an isolated environment with encryption in transit and at rest, role-based access control, and audit logging on all record access. We execute a Business Associate Agreement before any protected health information is processed. Where language models are involved, we use private-tenancy deployments with contractual guarantees that inputs are not retained or used for training. We can also run entirely within your own cloud account if your compliance team requires it.",
      },
      {
        question: "Will this replace our EMR?",
        answer:
          "No. Replacing an EMR is a multi-year project with significant clinical risk, and it is almost never the right answer to an administrative problem. We integrate with the EMR you already run — Epic, Cerner, or otherwise — and automate the work happening around it. Your clinical system of record stays exactly where it is.",
      },
      {
        question: "What happens when the AI is unsure about something?",
        answer:
          "It escalates rather than guesses. Every automated step has a confidence threshold and a defined fallback. Records the system cannot process with high confidence are placed in a human review queue with the source document attached, so a staff member can resolve it in seconds. This is deliberate: in clinical administration, a silent wrong answer is far more expensive than a flagged exception.",
      },
      {
        question: "Can you work with an older EMR that has no modern API?",
        answer:
          "Usually, yes. Legacy systems commonly support HL7 v2 messaging even when they lack a REST API, and many expose database views or scheduled export files. We assess what interfaces are actually available during the discovery phase and design around them. If a system is genuinely closed, we will tell you that before you commit budget rather than after.",
      },
      {
        question: "How long before staff see a difference?",
        answer:
          "Most engagements run four to eight weeks from kickoff to a first production workflow, with the compliance audit and integration design taking up the earlier portion. We deliberately start with one high-volume, low-risk workflow — intake or eligibility verification — so the team sees a real reduction in manual work early, before broader rollout. VERIFY: confirm this matches your typical delivery pace.",
      },
    ],
    addExamples: [
      {
        title: "Intake Form to EMR Population",
        description:
          "Digital intake submissions are parsed, validated against your field requirements, and written into the EMR, with anything ambiguous routed to a staff review queue instead of being written blind.",
      },
      {
        title: "Appointment Reminder and Rescheduling Flow",
        description:
          "Automated SMS reminders that let patients confirm or reschedule by reply, with the calendar and EMR updated automatically and no-show risk flagged for the front desk.",
      },
      {
        title: "Clinical Document Summarisation",
        description:
          "Referral letters and scanned records are processed into structured summaries attached to the patient chart, so clinicians are not reading through multi-page faxes before an appointment.",
      },
    ],
  },

  "custom-software-for-real-estate": {
    business_problem:
      "Brokerages and property managers run on a patchwork of MLS feeds, spreadsheets, generic CRMs, and email threads. Listing data arrives in one format, the CRM expects another, and reconciling the two is manual work that someone does every single day. As the portfolio grows, the spreadsheet that used to work becomes the single point of failure nobody wants to touch.",
    operational_impact:
      "Agents lose time to admin instead of closing, leads sit unworked past the window where they convert, and listing data drifts out of sync between the public site and the source of record. Each of those has a direct revenue cost, and none of them appear as a line item anywhere.",
    service_solution:
      "We build property platforms around the data you already have — pulling MLS and RESO feeds, normalising them, and driving your public site, agent tooling, and reporting from one consistent source. That typically covers listing search and syndication, lead capture and routing, document workflows, and owner or tenant portals, built as one system rather than five integrations.",
    technical_solution:
      "Listing ingestion runs against the RESO Web API where available, with scheduled reconciliation to catch upstream changes and deletions. The front end is built for search performance and Core Web Vitals, since property search is where most sites fall over. Document signing, communications, and payments integrate through established providers rather than being rebuilt from scratch.",
    workflow_before:
      "Listings are exported from the MLS, cleaned in a spreadsheet, and re-uploaded to the website on a manual schedule, while leads arrive by email and are assigned by whoever notices them first.",
    workflow_after:
      "Listings sync automatically and stay current, leads are captured with source attribution and routed by defined rules, and agents work from one interface instead of reconciling three.",
    addFaqs: [
      {
        question: "Can you integrate directly with our MLS?",
        answer:
          "In most cases yes, via the RESO Web API, which is now the common standard across North American MLS organisations. Access terms, rate limits, and permitted display rules vary by board, so the first step is confirming what your specific MLS agreement allows. Where a board still uses older RETS feeds, we can work with those too, though they require more careful reconciliation logic.",
      },
      {
        question: "Do we own the software you build?",
        answer:
          "Yes. You own the source code and the data outright. We are not a licensed-platform vendor, so there is no per-seat fee, no lock-in, and no situation where your listings become hostage to a renewal negotiation. If you later want to take development in-house or move to another team, the codebase and documentation go with you.",
      },
      {
        question: "How do you handle listing data that changes upstream?",
        answer:
          "Through scheduled reconciliation rather than trusting a single sync. Feeds routinely drop records, change status silently, or re-publish with modified fields. We compare against the upstream source on a defined cadence, detect deletions and status changes explicitly, and log discrepancies so nothing quietly goes stale on your public site.",
      },
      {
        question: "Can this replace our CRM?",
        answer:
          "It can, but often it should not, at least not immediately. If your team already works effectively in an established CRM, the higher-value move is integrating with it so listing and lead data flow correctly. We generally recommend replacing a CRM only when its data model genuinely cannot represent how your business works.",
      },
      {
        question: "What does a typical build cover?",
        answer:
          "A first release usually spans listing ingestion and search, lead capture with routing rules, agent-facing tooling, and either an owner or tenant portal, delivered over roughly eight to twelve weeks. Larger portfolios and multi-market operations extend that. VERIFY: adjust this scope description to match what you actually deliver in a first phase.",
      },
    ],
    addExamples: [
      {
        title: "Automated Listing Syndication",
        description:
          "One source of listing truth that publishes to your website and third-party portals, with status changes propagating automatically instead of being re-entered per channel.",
      },
      {
        title: "Lead Routing and Response Timing",
        description:
          "Inbound enquiries are attributed to source, matched to the right agent by territory or specialisation, and escalated if unworked past a defined window.",
      },
      {
        title: "Tenant and Owner Portals",
        description:
          "Self-service access to statements, maintenance requests, and documents, which removes a large share of routine inbound calls from the property management team.",
      },
    ],
  },

  "workflow-automation-for-dental-clinics": {
    business_problem:
      "Dental practices lose a predictable amount of revenue to no-shows, unfilled last-minute cancellations, and recall appointments that were never followed up. The front desk is simultaneously answering phones, checking in patients, and chasing insurance, so the follow-up work that fills the schedule is the first thing dropped when the day gets busy.",
    operational_impact:
      "An empty chair is unrecoverable revenue, and recall lists that go unworked quietly shrink the active patient base over time. Meanwhile the phone goes unanswered during peak hours, which means new-patient enquiries reach voicemail and call the next practice on the list.",
    service_solution:
      "We automate the scheduling and communication work around your practice management system: reminders and confirmations, waitlist backfill when a slot opens, recall campaigns that run without anyone remembering to start them, and voice handling for calls that arrive when nobody is free to answer.",
    technical_solution:
      "Integration is with the practice management system you already run — Dentrix, Open Dental, or Curve — through supported interfaces or database-level integration where a vendor API is not available. Messaging runs through established telephony providers, and voice handling uses conversational models with defined escalation paths to a human for anything clinical or ambiguous.",
    workflow_before:
      "Front desk staff phone patients individually for reminders and recalls between other tasks, and cancelled slots stay empty because nobody has time to work back through a waitlist.",
    workflow_after:
      "Reminders and confirmations send automatically, cancelled slots are offered to the waitlist within minutes, recall runs on schedule, and after-hours calls are answered and triaged rather than reaching voicemail.",
    addFaqs: [
      {
        question: "Which practice management systems can you work with?",
        answer:
          "We commonly work with Dentrix, Open Dental, and Curve Dental. Open Dental is the most straightforward because of its open database access. Dentrix and cloud platforms vary in what they expose, so the first step is confirming what integration surface your specific version and hosting arrangement provides. We check this before scoping rather than assuming.",
      },
      {
        question: "Will patients know they are talking to an AI?",
        answer:
          "Yes, and we recommend that strongly. Voice systems should identify themselves as automated and offer a clear route to a human at any point. Practices that try to disguise it damage patient trust when the illusion breaks, which it eventually does. Handled transparently, patients generally find automated confirmation and scheduling faster than waiting on hold.",
      },
      {
        question: "What happens with clinical questions on an automated call?",
        answer:
          "They are escalated immediately, never answered. The system is scoped to scheduling, confirmations, directions, and routine administrative questions. Anything touching symptoms, treatment, medication, or urgency is routed to a member of staff or your defined emergency process. That boundary is configured explicitly and is not left to model judgement.",
      },
      {
        question: "How does waitlist backfill actually work?",
        answer:
          "When a cancellation frees a slot, the system identifies patients whose treatment type and availability match, contacts them in a defined priority order, and books the first confirmed response. The whole cycle runs in minutes rather than waiting for someone at the desk to find time to work through a list manually.",
      },
      {
        question: "How disruptive is the rollout to daily operations?",
        answer:
          "Deliberately minimal. Deployment typically runs four to six weeks, and we start with a single workflow — usually reminders — running alongside your existing process rather than replacing it. Once the team trusts the output, we expand. Nothing is switched over wholesale on day one. VERIFY: confirm this matches your standard rollout approach.",
      },
    ],
    addExamples: [
      {
        title: "Automated Recall Campaigns",
        description:
          "Patients due for hygiene or follow-up are contacted automatically on schedule, with responses booked directly into open slots and non-responders escalated for a personal call.",
      },
      {
        title: "Cancellation Waitlist Backfill",
        description:
          "A freed appointment is offered automatically to matching patients in priority order, typically filling slots that would otherwise have gone empty.",
      },
      {
        title: "After-Hours Call Handling",
        description:
          "Calls arriving outside opening hours are answered, triaged, and either booked or escalated to your emergency process, instead of reaching voicemail.",
      },
    ],
  },

  "ai-solutions-for-fintech": {
    business_problem:
      "Fintech teams carry a permanent tension between friction and risk. Tighten onboarding and conversion drops; loosen it and fraud and compliance exposure rise. Most teams resolve this with manual review queues, which scale linearly with volume and become the constraint on growth precisely when the business starts working.",
    operational_impact:
      "Manual review adds hours or days to onboarding, and each day of delay costs conversions. Meanwhile analyst headcount grows in step with transaction volume, so unit economics never improve. False positives are the worst of both outcomes: legitimate customers are blocked while the team absorbs the cost of reviewing them.",
    service_solution:
      "We build risk and onboarding infrastructure that handles the clear-cut majority automatically and routes genuine edge cases to human analysts with the context already assembled. That covers KYC and identity flows, transaction monitoring, document verification, and the case-management tooling analysts work in day to day.",
    technical_solution:
      "Bank and account data integrate through established aggregators such as Plaid, with payments through Stripe or your existing processor. Risk logic is built to be explainable and auditable rather than a black box, because a model you cannot explain is a model you cannot defend to a regulator. Every automated decision is logged with the inputs and rules that produced it.",
    workflow_before:
      "Every application above a basic threshold enters a manual review queue, where an analyst gathers documents and account data by hand before making a judgement call.",
    workflow_after:
      "Low-risk applications clear automatically within seconds, higher-risk cases reach an analyst with documents, account data, and risk signals already assembled, and every decision carries a full audit trail.",
    addFaqs: [
      {
        question: "How do you keep automated risk decisions auditable?",
        answer:
          "By designing for explainability from the start. Every automated decision records the inputs, the rules or model version applied, and the resulting score or outcome, with full history retained. Regulators and auditors do not accept 'the model decided' as an answer, so we avoid architectures that cannot produce a reason. Where machine learning is used, it is scoped to well-defined signals feeding explicit rules rather than making opaque end-to-end judgements.",
      },
      {
        question: "Can you integrate with our existing KYC provider?",
        answer:
          "Yes. Most engagements integrate with the identity and verification providers you already have contracts with rather than replacing them. The value is usually in the orchestration layer above those providers — deciding what to check, in what order, and what to do with the results — not in swapping out the underlying vendor.",
      },
      {
        question: "What about data residency and financial regulations?",
        answer:
          "Data residency is treated as an architectural requirement from day one, not retrofitted. We deploy within the jurisdictions your licence and customer base require, and can run entirely within your own cloud account where that is a condition. Specific regulatory obligations vary considerably by market and licence type, so we scope against your actual compliance requirements rather than a generic checklist.",
      },
      {
        question: "How do you reduce false positives without increasing risk?",
        answer:
          "By adding context rather than simply loosening thresholds. Most false positives come from decisions made on too little information — a single signal viewed in isolation. Assembling account history, device signals, and behavioural context before scoring generally separates legitimate customers from genuine risk far more cleanly than adjusting a threshold in either direction.",
      },
      {
        question: "What does a typical engagement timeline look like?",
        answer:
          "Ten to sixteen weeks for a first production system, with more of that spent on compliance design and integration than on model work. Financial infrastructure carries a higher review and testing burden than most software, and we would rather build that in than discover it during an audit. VERIFY: confirm this range against your delivery history.",
      },
    ],
    addExamples: [
      {
        title: "Automated Onboarding Decisioning",
        description:
          "Identity, document, and account signals are gathered and scored automatically, clearing low-risk applicants in seconds and escalating the rest with context attached.",
      },
      {
        title: "Transaction Monitoring and Alerting",
        description:
          "Continuous monitoring against defined risk rules, with alerts carrying the supporting evidence an analyst needs rather than just a flag.",
      },
      {
        title: "Analyst Case Management Tooling",
        description:
          "Purpose-built review interfaces where analysts see assembled context and act in one place, replacing manual gathering across multiple provider dashboards.",
      },
    ],
  },

  "logistics-management-software-development": {
    business_problem:
      "Freight and logistics operations run on constant reconciliation: load boards in one system, tracking in another, driver communication over the phone, and invoicing in an accounting package that knows nothing about either. Dispatchers spend their day copying information between windows and answering 'where is my load' calls that the data could answer automatically.",
    operational_impact:
      "Dispatcher capacity caps how many loads the business can move, regardless of available trucks. Detention and demurrage charges go unbilled because nobody captured the timestamps. Customers call for status because they have no other way to get it, consuming exactly the staff time that should be spent booking freight.",
    service_solution:
      "We build transportation management systems around how your operation actually dispatches, covering load management, real-time tracking, driver communication, customer visibility, and the accounting handoff — as one system rather than a stack of disconnected tools.",
    technical_solution:
      "Telematics and ELD integrations provide position and hours data, mapping handles routing and geofencing, and real-time updates are pushed over WebSockets so dispatch boards reflect reality without manual refresh. Load board and accounting integrations close the loop from booking through invoice.",
    workflow_before:
      "A dispatcher books from a load board, re-enters details into a spreadsheet, texts the driver, fields status calls throughout the day, and manually assembles invoice data at the end.",
    workflow_after:
      "Loads flow into one system, tracking updates automatically from telematics, customers self-serve status through a portal, and detention timestamps and invoice data are captured as the load runs.",
    addFaqs: [
      {
        question: "Can you integrate with our ELD and telematics providers?",
        answer:
          "Generally yes. Most major providers, including Samsara and comparable platforms, expose APIs for position, hours of service, and vehicle data. Coverage and refresh rates vary between vendors, so we confirm what your specific provider exposes and at what frequency before designing tracking features around it.",
      },
      {
        question: "Why build custom rather than buy an off-the-shelf TMS?",
        answer:
          "Often you should buy. If a standard TMS fits how you dispatch, that is usually the cheaper and faster answer, and we will say so. Custom becomes worthwhile when your operation has a genuine structural difference a packaged product cannot represent, when per-seat licensing has outgrown a build, or when the integrations you need simply do not exist in the products available.",
      },
      {
        question: "How does customer visibility work?",
        answer:
          "Through a customer-facing portal or tracking link driven by the same live data your dispatch board uses. Customers see status, location, and ETA without calling. In most operations this removes a substantial share of inbound status calls, which is usually the fastest measurable return on the whole system.",
      },
      {
        question: "Can you capture detention and accessorial charges automatically?",
        answer:
          "Yes, and it is frequently the feature that pays for the project. Geofenced arrival and departure timestamps create a defensible record of dwell time, which means detention gets billed with evidence rather than being written off because nobody wrote down when the truck arrived.",
      },
      {
        question: "What is a realistic timeline?",
        answer:
          "Twelve to sixteen weeks for a first production system covering dispatch, tracking, and customer visibility, with accounting integration typically following. Logistics systems touch many external providers, and integration schedules are often gated by third-party access rather than development. VERIFY: confirm against your delivery experience.",
      },
    ],
    addExamples: [
      {
        title: "Live Dispatch Board",
        description:
          "A real-time view of loads, trucks, and status driven by telematics data, replacing spreadsheet reconciliation and manual driver check-in calls.",
      },
      {
        title: "Customer Tracking Portal",
        description:
          "Self-service status and ETA for customers, which removes routine inbound status calls from dispatcher workload.",
      },
      {
        title: "Automated Detention Capture",
        description:
          "Geofenced arrival and departure events create an evidence-backed record of dwell time, so accessorial charges are billed rather than absorbed.",
      },
    ],
  },

  "custom-legal-tech-software": {
    business_problem:
      "Legal work is document-bound, and most of the billable-hour leakage in a firm happens in the search: locating the right precedent, finding the clause that was negotiated last time, or reviewing a contract set for a specific exposure. That work is genuinely skilled, but a large share of it is retrieval rather than judgement.",
    operational_impact:
      "Associates spend hours on retrieval that clients increasingly refuse to pay for, while fixed-fee and capped arrangements push that cost onto the firm. Institutional knowledge stays locked in individual matter files, so the firm re-solves problems it has already solved.",
    service_solution:
      "We build private document intelligence systems over a firm's own matter files and precedent bank — semantic search across historic work, clause extraction and comparison, and review tooling that surfaces relevant passages with citations back to the source document.",
    technical_solution:
      "Documents are processed into a private vector index, with retrieval-augmented generation used so every answer cites the specific source passage rather than generating unsupported text. Deployment is within a private tenancy — commonly Azure OpenAI with data-processing guarantees — and integrates with the practice management and document systems the firm already uses.",
    workflow_before:
      "An associate searches the document management system by filename and keyword, opens a dozen candidate files, and reads through them to find the relevant precedent or clause.",
    workflow_after:
      "The associate asks in natural language, receives the relevant passages with citations to source documents, and verifies against the original rather than starting the search from scratch.",
    addFaqs: [
      {
        question: "How do you handle privilege and client confidentiality?",
        answer:
          "Systems are deployed in a private, single-tenant environment with no data leaving your control and no client material used for model training. Access controls mirror your existing matter-level permissions, so the system cannot surface documents a given user could not already open. For firms with ethical-wall requirements, those boundaries are enforced at the retrieval layer, not merely in the interface.",
      },
      {
        question: "Can the AI be trusted to give correct legal answers?",
        answer:
          "It should not be asked to. These systems are built for retrieval and summarisation with citations, not for legal conclusions. Every output points to the source passage so a qualified lawyer verifies against the original document. We deliberately design against confident unsourced answers, because in legal work a plausible fabrication is considerably worse than no answer.",
      },
      {
        question: "Does this integrate with Clio or our document management system?",
        answer:
          "Yes. Integration with the practice management and DMS platforms you already use is the norm — Clio, SharePoint, and comparable systems all expose suitable interfaces. The system indexes what is already there rather than requiring a migration into a new repository.",
      },
      {
        question: "What kind of documents can it process?",
        answer:
          "Contracts, correspondence, pleadings, and scanned material. Scanned and image-based documents require OCR first, and quality varies with the source — a clean PDF processes considerably more reliably than a faxed photocopy. We assess a representative sample of your actual document set during discovery rather than assuming.",
      },
      {
        question: "How long does implementation take?",
        answer:
          "Typically six to ten weeks, with the earlier phase spent on document processing, access-control mapping, and retrieval quality rather than interface work. Retrieval accuracy over a firm's specific corpus is where the real engineering effort sits. VERIFY: confirm against your delivery history.",
      },
    ],
    addExamples: [
      {
        title: "Precedent and Clause Search",
        description:
          "Natural-language search across the firm's historic matter files, returning relevant clauses with citations to the originating document and matter.",
      },
      {
        title: "Contract Review Assistance",
        description:
          "Automated extraction of key terms and deviations from standard positions across a contract set, with every finding linked to its source passage.",
      },
      {
        title: "Matter Intake Triage",
        description:
          "Incoming documents are classified, tagged, and routed to the correct matter automatically, reducing manual filing and misfiled material.",
      },
    ],
  },

  "e-commerce-headless-architecture": {
    business_problem:
      "Established e-commerce stores eventually hit a ceiling where the theme layer cannot deliver the performance or the merchandising flexibility the business needs. Page speed degrades as apps accumulate, every customisation fights the template system, and content and commerce live in separate tools that never quite agree.",
    operational_impact:
      "Slow product and category pages depress conversion and organic ranking simultaneously, and the effect compounds on mobile. Merchandising and content changes queue behind developer availability because the theme cannot express them, so campaigns ship late or not at all.",
    service_solution:
      "We move the storefront to a headless architecture: your commerce platform continues to handle catalogue, checkout, and orders, while the customer-facing experience is a purpose-built front end optimised for speed and merchandising control, with content managed independently of code.",
    technical_solution:
      "The storefront is built on Next.js with static generation and incremental revalidation for catalogue pages, so product and category views serve pre-rendered rather than assembled per request. Commerce operations run against the platform's Storefront API, content through a headless CMS, and search and email through dedicated providers rather than theme apps.",
    workflow_before:
      "Every storefront change goes through the theme system, page speed degrades as apps stack up, and content updates require developer time because the template cannot express them.",
    workflow_after:
      "Catalogue pages serve pre-rendered and fast, merchandising and content are edited independently of deployment, and the checkout you already trust remains untouched.",
    addFaqs: [
      {
        question: "Do we have to leave Shopify?",
        answer:
          "No, and generally you should not. In a headless build Shopify continues to handle catalogue, inventory, checkout, and orders — the parts that are genuinely hard and risky to rebuild. What changes is the customer-facing layer. Your checkout, payment processing, and back-office operations stay exactly as they are.",
      },
      {
        question: "Will this actually improve Core Web Vitals?",
        answer:
          "It removes the structural causes of poor scores, which theme optimisation cannot. Pre-rendered pages, controlled third-party scripts, and a front end without accumulated app overhead address LCP and CLS at the root. The size of the improvement depends on your current baseline — a heavily app-laden theme has considerably more headroom than an already lean one. We measure your actual starting point rather than promising a number upfront.",
      },
      {
        question: "What happens to our existing apps?",
        answer:
          "They need individual assessment. Apps that inject storefront functionality through the theme will not carry over and need either an API-based equivalent or a custom implementation. Apps operating in the admin — fulfilment, accounting, inventory — are unaffected. Auditing your app list is one of the first discovery tasks because it materially affects scope.",
      },
      {
        question: "Is headless worth it for a smaller store?",
        answer:
          "Frequently not, and we will tell you so. Headless adds real engineering overhead that only pays back at sufficient traffic and revenue, or where merchandising requirements genuinely exceed what a theme can do. Below that threshold, investing in a well-optimised theme is usually the better commercial decision.",
      },
      {
        question: "How long does a migration take?",
        answer:
          "Ten to fourteen weeks for a typical catalogue, with the range driven mainly by product count, merchandising complexity, and how many theme-dependent apps need replacing. Migrations are staged so the existing storefront keeps trading until the new one is verified. VERIFY: confirm against your delivery history.",
      },
    ],
    addExamples: [
      {
        title: "Pre-Rendered Catalogue Pages",
        description:
          "Product and collection pages generated ahead of time and revalidated on change, so customers hit cached pages rather than waiting on assembly.",
      },
      {
        title: "Independent Content Management",
        description:
          "Campaign pages and merchandising content edited in a headless CMS without a code deployment, removing developer availability as a bottleneck.",
      },
      {
        title: "Dedicated Search and Discovery",
        description:
          "Purpose-built search with faceting and merchandising rules, replacing theme-app search that degrades as the catalogue grows.",
      },
    ],
  },

  "edtech-custom-software-development": {
    business_problem:
      "Education platforms carry requirements that generic SaaS rarely handles well at the same time: structured curriculum delivery, reliable video at scale, assessment integrity, progress tracking that satisfies institutional reporting, and accessibility obligations that are not optional. Assembling these from off-the-shelf tools produces a stack that works individually and fails as a whole.",
    operational_impact:
      "Learners drop out where the experience fragments between tools. Institutions cannot get the reporting their accreditation requires. Support load grows with every seam between systems, and accessibility gaps create both exclusion and legal exposure.",
    service_solution:
      "We build learning platforms as coherent products — course delivery, video, assessment, progress tracking, and reporting designed together, integrating with the identity and standards infrastructure institutions require rather than ignoring it.",
    technical_solution:
      "Video is delivered through a purpose-built streaming provider with adaptive bitrate rather than self-hosted files, live sessions use WebRTC where real-time interaction is required, and standards support such as SCORM or LTI is built in where institutional integration demands it. Accessibility is treated as a build requirement, not a remediation phase.",
    workflow_before:
      "Learners move between a course tool, a separate video host, a third-party quiz product, and email for communication, while administrators assemble reporting by exporting from each.",
    workflow_after:
      "Learners work in one continuous environment, progress and assessment data are captured in a single model, and institutional reporting is generated rather than compiled by hand.",
    addFaqs: [
      {
        question: "Do you support SCORM, LTI, or other institutional standards?",
        answer:
          "Yes, where the deployment requires it. Institutional buyers frequently mandate LTI for LMS integration or SCORM for content portability, and building without them can disqualify you from procurement entirely. Which standards matter depends on your buyer, so we establish that during discovery rather than assuming.",
      },
      {
        question: "How do you handle video at scale?",
        answer:
          "Through a dedicated streaming provider with adaptive bitrate delivery, not self-hosted files. Self-hosting video appears cheaper until concurrency rises, at which point bandwidth costs and playback reliability both become serious problems. A purpose-built provider handles transcoding, global delivery, and quality adaptation for varying connections.",
      },
      {
        question: "Is accessibility included or an extra?",
        answer:
          "Included, and built in from the start. Education platforms frequently carry legal accessibility obligations, and retrofitting compliance costs considerably more than building for it. That means semantic markup, keyboard navigation, screen-reader support, captioning workflows, and sufficient colour contrast as standard requirements rather than a later remediation project.",
      },
      {
        question: "Can you handle assessment integrity?",
        answer:
          "To a point, and it is worth being candid about the limits. Question randomisation, time controls, attempt limits, and access restrictions are straightforward. Heavier proctoring involves meaningful privacy trade-offs and varying institutional acceptance, so we scope it against your specific requirements rather than defaulting to maximum surveillance.",
      },
      {
        question: "What is a realistic build timeline?",
        answer:
          "Twelve to sixteen weeks for a first production platform, with video infrastructure, assessment logic, and accessibility work accounting for much of it. Institutional integration requirements can extend this depending on the standards your buyers mandate. VERIFY: confirm against your delivery history.",
      },
    ],
    addExamples: [
      {
        title: "Integrated Course and Video Delivery",
        description:
          "Structured curriculum with adaptive-bitrate video in one continuous experience, replacing the handoff between a course tool and a separate video host.",
      },
      {
        title: "Progress and Outcomes Reporting",
        description:
          "Learner progress captured in a single data model, so institutional and accreditation reporting is generated rather than assembled from exports.",
      },
      {
        title: "Accessible Assessment Flows",
        description:
          "Assessments built to accessibility standards with configurable integrity controls, usable on assistive technology without a separate accommodation path.",
      },
    ],
  },

  "saas-development-for-startups": {
    business_problem:
      "Early-stage teams face a genuine dilemma. Build too fast and the architecture cannot survive the first real customers; build too carefully and the runway runs out before the market says whether any of it was needed. Most MVPs fail on one side or the other, and the failure only becomes visible later.",
    operational_impact:
      "An MVP that cannot scale forces a rewrite exactly when momentum matters most. One that took too long arrives after the funding window closed or the market moved. Either way the cost is the same: a product built at the wrong time.",
    service_solution:
      "We build MVPs designed to be extended rather than replaced — the core architecture, authentication, billing, and data model built properly, and everything else kept deliberately simple until customer behaviour justifies more. The aim is a product you can keep building on, shipped in a timeframe your runway supports.",
    technical_solution:
      "A conventional, well-supported stack — Next.js, a typed data layer, PostgreSQL — chosen specifically because it is easy to hire for and does not depend on us. Billing integrates through Stripe and authentication through an established provider rather than being hand-rolled, since both are areas where custom implementations quietly create security and compliance problems.",
    workflow_before:
      "Founders either wait months for a build that arrives after the window closed, or ship something fast that has to be rewritten as soon as it gets real usage.",
    workflow_after:
      "A working product reaches customers within a normal funding cycle, on foundations that support the next two years of development instead of blocking them.",
    addFaqs: [
      {
        question: "How do you decide what goes in the MVP?",
        answer:
          "By separating what proves the hypothesis from what merely feels necessary. The core loop your product depends on gets built properly; everything else is deferred until customer behaviour justifies it. This is usually the most valuable part of the engagement, because founders are typically closer to the product than is useful for scoping decisions.",
      },
      {
        question: "Will we need to rewrite it after raising?",
        answer:
          "You should not, and avoiding that is an explicit design goal. Most MVP rewrites are caused by shortcuts in authentication, data modelling, or billing — precisely the areas we build properly from the start. Feature code can be rough and later replaced cheaply; foundational decisions cannot.",
      },
      {
        question: "Do we own the code?",
        answer:
          "Entirely. You own the source, the infrastructure, and the accounts. We build on a conventional stack specifically so you can hire developers who already know it or move to another team without friction. If a vendor's model depends on you being unable to leave, that is a reason to be cautious, not reassured.",
      },
      {
        question: "Can you work with our existing technical founder?",
        answer:
          "Yes, and it usually works well. A common arrangement is that we build the initial product while a technical founder focuses on customers and product direction, then progressively take over the codebase. We work in your repository with normal review practices so the handover is continuous rather than a single delivery event.",
      },
      {
        question: "What does eight to twelve weeks actually produce?",
        answer:
          "A product real customers can use and pay for: the core workflow, authentication, billing, and the supporting infrastructure to run it in production. Not a prototype or a clickable demo. Scope beyond the core loop extends that timeline. VERIFY: confirm against what you typically deliver in a first phase.",
      },
    ],
    addExamples: [
      {
        title: "Production-Ready Core Loop",
        description:
          "The central workflow your product depends on, built to handle real usage rather than demonstrated in a prototype.",
      },
      {
        title: "Billing and Subscription Infrastructure",
        description:
          "Stripe-based subscription handling including plan changes, failed payments, and proration, rather than a checkout button bolted on later.",
      },
      {
        title: "Extensible Data Foundations",
        description:
          "A data model and auth layer designed for the features you have not built yet, which is where most MVP rewrites originate.",
      },
    ],
  },

  "manufacturing-process-automation-software": {
    business_problem:
      "Manufacturing operations often run modern machines alongside decades-old ERP systems, with the gap between them bridged by paper travellers, whiteboards, and spreadsheets. Production data exists but is not visible until after the shift, so problems are found in review rather than while they can still be fixed.",
    operational_impact:
      "Scrap and rework accumulate before anyone sees the trend. Scheduling decisions get made on stale information. Traceability requests turn into archaeology through paper records. And the knowledge holding it together sits with a handful of long-tenured staff, which is a serious continuity risk.",
    service_solution:
      "We build the layer between the shop floor and the systems of record: real-time production visibility, digital work instructions and travellers, quality capture at the point of work, and traceability that can answer a recall question in minutes rather than days.",
    technical_solution:
      "Data is captured from IoT sensors, PLC interfaces, and barcode or QR scanning at workstations, with real-time updates pushed over WebSockets so floor displays and management dashboards reflect current state. Integration with legacy ERP systems uses whatever interface is genuinely available — API, database, or scheduled file exchange.",
    workflow_before:
      "Operators record output on paper travellers, someone keys totals into a spreadsheet at shift end, and problems surface in the following morning's review.",
    workflow_after:
      "Production state is visible live on the floor and in the office, quality issues are flagged as they occur, and traceability queries are answered from data rather than reconstructed from paper.",
    addFaqs: [
      {
        question: "Do we have to replace our existing ERP?",
        answer:
          "No, and we would generally advise against it. ERP replacement in manufacturing is expensive and genuinely disruptive to production. We build the shop-floor layer your ERP does not cover and integrate with it, which addresses the visibility problem without putting production at risk.",
      },
      {
        question: "Can you integrate with older equipment?",
        answer:
          "Often, yes. Machines without network connectivity can still be instrumented through added sensors, PLC interfaces, or operator-scanned checkpoints at the workstation. Full machine-level telemetry is not always achievable on older equipment, but useful production visibility usually is. We assess your actual equipment mix during discovery rather than assuming a modern connected plant.",
      },
      {
        question: "How does this work for operators on the floor?",
        answer:
          "It has to be faster than what it replaces or it will not be used, and that constraint drives the design. Interfaces are built for gloved hands, industrial tablets or fixed terminals, and scan-based input rather than typing. If capturing data digitally takes longer than writing it on a traveller, operators will revert to paper and the project fails regardless of the backend.",
      },
      {
        question: "What does traceability actually give us?",
        answer:
          "The ability to answer which units were affected by a given lot, machine, or shift, without reconstructing it from paper records. For regulated products or in a recall scenario, that is the difference between a contained response and a broad one. It also makes root-cause analysis on quality issues tractable rather than anecdotal.",
      },
      {
        question: "How disruptive is implementation to production?",
        answer:
          "Deliberately staged. Rollout typically runs twelve to sixteen weeks, starting with one line or cell running alongside existing paper processes rather than replacing them. Production is not stopped for deployment, and nothing is switched over until the parallel run demonstrates the data is trustworthy. VERIFY: confirm against your delivery history.",
      },
    ],
    addExamples: [
      {
        title: "Live Production Dashboards",
        description:
          "Current output, downtime, and quality state visible on floor displays and in the office, replacing shift-end spreadsheet reconciliation.",
      },
      {
        title: "Digital Work Instructions",
        description:
          "Version-controlled instructions delivered at the workstation, so operators always have the current revision and changes propagate immediately.",
      },
      {
        title: "Lot-Level Traceability",
        description:
          "Genealogy from raw material through finished unit, making recall scope and quality root-cause analysis a query rather than a paper search.",
      },
    ],
  },

  // ==========================================================================
  // CORE SERVICES
  // ==========================================================================

  "custom-web-application-development": {
    business_problem:
      "Most businesses reach a point where the combination of spreadsheets and generic SaaS stops fitting how they actually operate. The workarounds that made it survivable — a shared sheet nobody may touch, a manual export every Friday, a process that only one person fully understands — become the constraint on growth rather than a minor inconvenience.",
    operational_impact:
      "Staff spend meaningful time on reconciliation between tools instead of the work itself. Data disagrees between systems, so reporting is argued over rather than trusted. And operational knowledge concentrates in a few people, which turns ordinary staff turnover into a continuity risk.",
    service_solution:
      "We build web applications around the process you actually run rather than forcing your operation into someone else's product model. That typically means the core workflow, role-based access, reporting your team will genuinely use, and integrations with the systems you are keeping — delivered as a product you own outright.",
    technical_solution:
      "Built on Next.js and React with a relational database, chosen deliberately because the stack is conventional, well-documented, and straightforward to hire for. Authentication and payments integrate through established providers rather than being hand-rolled, since both are areas where custom implementations create security problems that surface late.",
    workflow_before:
      "Work is tracked across spreadsheets and disconnected SaaS tools, with manual exports and re-entry holding the process together and no single trustworthy view of current state.",
    workflow_after:
      "One system reflects the actual process, data is entered once, permissions match real responsibilities, and reporting comes from the same source everyone works in.",
    addFaqs: [
      {
        question: "Should we build custom or buy something off the shelf?",
        answer:
          "Buy, if something fits. A packaged product you can adopt is almost always cheaper and faster than a build, and we will tell you when that is the right call. Custom becomes the better decision when your process has a genuine structural difference no product represents, when per-seat licensing has outgrown the cost of building, or when the integrations you need do not exist. Those are real situations, but they are narrower than most vendors suggest.",
      },
      {
        question: "How do you avoid building the wrong thing?",
        answer:
          "By shipping in short increments and putting working software in front of real users early. Requirements gathered upfront are always partly wrong — not through carelessness, but because people describe the process they think they follow rather than the one they actually do. Two-week increments with a demo at the end surface that gap while it is still cheap to correct.",
      },
      {
        question: "What happens after launch?",
        answer:
          "You own the code, the infrastructure, and the accounts, so you are not dependent on us continuing. Most clients keep us on for ongoing development, but that should be because it is working, not because leaving is difficult. We hand over documentation and can support a transition to an in-house team whenever you want one.",
      },
    ],
    addExamples: [
      {
        title: "Internal Operations Platform",
        description:
          "The core workflow your business runs on, built with the roles, permissions, and exceptions your actual process requires rather than a generic approximation.",
      },
      {
        title: "Reporting Your Team Trusts",
        description:
          "Reporting generated from the same system people work in, which removes the reconciliation arguments that come from exporting between disconnected tools.",
      },
    ],
  },

  "ai-agent-swarm-development": {
    business_problem:
      "Single-prompt AI tooling breaks down on work involving several steps, multiple systems, and decisions that depend on what was found earlier. Research, reconciliation, and multi-system operations all fail in the same way: one long prompt cannot hold the process, and there is no point at which a human can inspect what went wrong.",
    operational_impact:
      "Teams either abandon automation for this class of work and keep doing it manually, or deploy something opaque that produces plausible output nobody can verify. The second is worse, because errors surface downstream after decisions have been made on them.",
    service_solution:
      "We build multi-agent systems where each agent has a defined role, bounded tools, and observable output, coordinated by an explicit orchestration layer. The design goal is inspectability: you can see what each step did and why, rather than being handed a result and asked to trust it.",
    technical_solution:
      "Orchestration is built on frameworks such as LangGraph or CrewAI, with state managed explicitly rather than accumulated in context. Every agent has a scoped toolset and a bounded action space, and each run produces a full trace of steps, tool calls, and intermediate results so failures can be diagnosed rather than guessed at.",
    workflow_before:
      "Multi-step work is done manually across several systems, or attempted with a single long prompt that fails unpredictably and gives no insight into where it went wrong.",
    workflow_after:
      "Work runs through defined agents with explicit handoffs, each step is traceable, and cases outside the system's confidence are escalated to a person rather than guessed.",
    addFaqs: [
      {
        question: "How is this different from just using ChatGPT?",
        answer:
          "A chat interface is a single model responding to a single prompt with no persistent state, no tool boundaries, and no audit trail. An agent system decomposes work into defined roles with scoped tools, explicit state, and traceable execution. For a one-off question a chat interface is genuinely better. For a repeatable process that touches your systems and needs to be verifiable, it is not sufficient.",
      },
      {
        question: "What stops agents from taking harmful actions?",
        answer:
          "Bounded permissions and explicit approval gates. Each agent gets the narrowest toolset its role requires, and anything consequential — sending external communications, moving money, modifying production data — sits behind a human approval step by default. We treat agent autonomy as something you extend deliberately once a workflow has proven reliable, not as the starting position.",
      },
      {
        question: "How do you handle agents making mistakes?",
        answer:
          "By assuming they will. Every run is traced at the step level so a failure can be located precisely rather than inferred. Confidence thresholds route uncertain cases to human review, and outputs are validated against defined criteria before anything downstream acts on them. A system that cannot show its work is one you cannot debug when it eventually misbehaves.",
      },
      {
        question: "When is a swarm the wrong approach?",
        answer:
          "More often than the current hype suggests. If the work is a single well-defined step, one model call with good prompting is simpler, cheaper, and more reliable. If it is fully deterministic, conventional code beats both. Multi-agent architectures earn their complexity only when work genuinely requires several specialised steps with branching decisions.",
      },
    ],
    addExamples: [
      {
        title: "Multi-Source Research and Synthesis",
        description:
          "Agents gather from several sources in parallel, cross-check findings against each other, and produce a synthesis with citations back to origin rather than an unsourced summary.",
      },
      {
        title: "Cross-System Reconciliation",
        description:
          "Records compared across systems that disagree, with discrepancies classified and either resolved by defined rules or escalated with the evidence attached.",
      },
    ],
  },

  "custom-llm-fine-tuning-agency": {
    business_problem:
      "General-purpose models are capable but generic. They do not know your terminology, your document conventions, or the format your downstream systems expect, and prompt engineering can only compensate so far before prompts become unmaintainable and costs rise with every call.",
    operational_impact:
      "Teams either accept output that needs constant human correction, or maintain increasingly elaborate prompts that break whenever the underlying model updates. Both consume engineering time indefinitely without the system getting better.",
    service_solution:
      "We fine-tune open-weight models on your domain data so the behaviour you need is in the model rather than in a fragile prompt. That usually starts with establishing whether fine-tuning is actually warranted — frequently retrieval or better prompting solves the problem at a fraction of the cost.",
    technical_solution:
      "Training uses parameter-efficient methods such as LoRA on open-weight models, which keeps cost and iteration time manageable compared with full fine-tuning. Evaluation is built before training starts, with a held-out set representing real inputs, so improvement is measured rather than assumed. Serving runs on vLLM or a managed equivalent depending on your latency and volume requirements.",
    workflow_before:
      "Increasingly long prompts attempt to force a general model into domain-specific behaviour, with quality varying between runs and breaking whenever the provider updates the model.",
    workflow_after:
      "A model that behaves consistently on your domain from a short prompt, with measurable evaluation against real examples and no dependency on a third party's release schedule.",
    addFaqs: [
      {
        question: "Do we actually need fine-tuning?",
        answer:
          "Frequently not, and it is worth establishing that before spending money. If the problem is the model lacking your information, retrieval-augmented generation is cheaper and easier to keep current. If it is output format or tone, structured prompting often suffices. Fine-tuning genuinely earns its cost when you need consistent domain-specific behaviour that prompting cannot reliably produce, or when per-call costs at volume justify a smaller specialised model.",
      },
      {
        question: "How much training data do we need?",
        answer:
          "Less than most teams expect, but quality matters far more than volume. Parameter-efficient fine-tuning can produce meaningful improvement from a few hundred to a few thousand well-constructed examples. A thousand carefully curated examples will outperform ten thousand noisy ones. Most of the real work is in dataset construction, not training.",
      },
      {
        question: "Does our data stay private?",
        answer:
          "Yes. Fine-tuning runs on open-weight models in infrastructure you control or in an isolated environment, so training data is not sent to a third-party provider or used to improve anyone else's model. The resulting weights are yours. This is one of the main reasons organisations with sensitive data choose open-weight fine-tuning over hosted alternatives.",
      },
      {
        question: "What happens when better base models are released?",
        answer:
          "Your dataset and evaluation harness are the durable assets, not the trained weights. When a stronger base model appears, re-running training on your existing dataset is comparatively quick. This is precisely why we build evaluation before training — it is what lets you compare a new base model against your current one objectively.",
      },
    ],
    addExamples: [
      {
        title: "Domain-Specific Output Formatting",
        description:
          "A model tuned to produce output in the exact structure your downstream systems consume, removing the parsing and correction layer around a general model.",
      },
      {
        title: "Evaluation Harness",
        description:
          "A held-out test set and scoring pipeline built before training, so model changes are measured against real inputs rather than judged by impression.",
      },
    ],
  },

  "open-source-ai-model-deployment": {
    business_problem:
      "Organisations handling regulated or commercially sensitive data often cannot send it to a third-party API, regardless of the contractual assurances offered. That constraint tends to stop AI adoption entirely, even where the underlying use case is straightforward and valuable.",
    operational_impact:
      "Teams either forgo the capability, or staff quietly use consumer AI tools with company data — which is considerably worse, because it happens outside any policy or audit. The absence of a sanctioned option does not remove the demand.",
    service_solution:
      "We deploy open-weight models inside your own infrastructure, so inference happens within your security boundary. That covers model selection against your actual latency and quality requirements, serving infrastructure, access control, and the internal tooling your teams will use.",
    technical_solution:
      "Serving runs on vLLM or a comparable inference server, deployed to your cloud account or on-premises hardware with GPU capacity sized to real concurrency rather than theoretical peak. Access is authenticated and logged, and the deployment integrates with internal portals or retrieval systems as required.",
    workflow_before:
      "Sensitive workloads are excluded from AI tooling entirely on policy grounds, while staff informally use external services for work the organisation never sanctioned.",
    workflow_after:
      "A sanctioned internal capability running inside your security boundary, with authentication, logging, and no data leaving infrastructure you control.",
    addFaqs: [
      {
        question: "Are open models good enough compared to commercial APIs?",
        answer:
          "For a wide range of tasks, yes. The gap has narrowed considerably, and current open-weight models handle summarisation, extraction, classification, and retrieval-augmented question answering well. Frontier commercial models still lead on the hardest reasoning tasks. The honest framing is that model choice should follow your actual workload — we benchmark candidates against your real inputs rather than relying on published leaderboards.",
      },
      {
        question: "What hardware do we need?",
        answer:
          "It depends on model size and concurrency, and this is where costs are most often misjudged. A quantised mid-size model can serve a department on a single modern GPU; organisation-wide deployment with high concurrency needs considerably more. We size against your realistic concurrent usage rather than peak theoretical load, because over-provisioning GPUs is expensive and easy to do by accident.",
      },
      {
        question: "Can this run fully on-premises with no internet access?",
        answer:
          "Yes. Air-gapped deployment is well supported — weights are downloaded once, and inference requires no outbound connectivity. This is a common requirement in defence, healthcare, and financial contexts. Model updates then become a deliberate, scheduled process rather than something a provider does to you without notice.",
      },
      {
        question: "Who maintains it after deployment?",
        answer:
          "Whoever you choose. We build with standard, documented tooling so your existing infrastructure team can operate it, and we hand over runbooks covering monitoring, scaling, and model updates. Many clients retain us for ongoing support, but the deployment is deliberately not dependent on us being available.",
      },
    ],
    addExamples: [
      {
        title: "Private Internal Assistant",
        description:
          "An organisation-wide assistant running entirely inside your network, giving staff a sanctioned alternative to consumer AI tools for sensitive work.",
      },
      {
        title: "Air-Gapped Deployment",
        description:
          "Inference with no outbound connectivity for environments where external API calls are prohibited outright.",
      },
    ],
  },

  "ai-document-extraction-and-processing": {
    business_problem:
      "Invoices, purchase orders, bills of lading, and claims forms arrive in every format imaginable, and someone reads each one and types its contents into another system. Traditional OCR handles clean, consistent layouts and fails on everything else, which is most real-world document flow.",
    operational_impact:
      "Data-entry cost scales directly with document volume, so growth does not improve unit economics. Transcription errors propagate into finance and operations systems where they are expensive to find later, and processing backlogs delay payment cycles and customer response.",
    service_solution:
      "We build extraction pipelines that read documents the way a person does — understanding layout and context rather than matching fixed template positions — validate the extracted data against your business rules, and write it into your systems with anything uncertain routed to human review.",
    technical_solution:
      "Document understanding uses vision-capable models combined with OCR where appropriate, which handles layout variation that template-based extraction cannot. Every field carries a confidence score, and thresholds determine what passes automatically versus what reaches a review queue. Output is validated against business rules before it touches a system of record.",
    workflow_before:
      "Documents arrive by email or post and staff manually key their contents into finance or operations systems, with errors discovered downstream during reconciliation.",
    workflow_after:
      "Documents are processed automatically, validated against your rules, and written into the target system, with low-confidence extractions queued for quick human confirmation.",
    addFaqs: [
      {
        question: "How accurate is it really?",
        answer:
          "Accuracy varies with document quality and consistency, and anyone quoting a single figure without seeing your documents is guessing. Clean digital PDFs with consistent structure extract very reliably; poor-quality scans and highly variable layouts are harder. The more useful design goal is that the system knows when it is uncertain, so errors surface as review items rather than silently entering your systems. We benchmark against a sample of your actual documents before committing to numbers.",
      },
      {
        question: "What happens to documents it cannot read?",
        answer:
          "They go to a human review queue with the source document displayed alongside the extracted fields, so a person confirms or corrects in seconds rather than re-keying from scratch. The goal is not to eliminate human involvement entirely but to reduce it to genuine exceptions.",
      },
      {
        question: "Can it handle documents in multiple languages?",
        answer:
          "Yes for most major languages, since modern vision-language models are multilingual by default. Quality varies by language and script, and right-to-left or non-Latin scripts warrant explicit testing rather than assumption. If multilingual processing is a requirement, we validate it against real examples during discovery.",
      },
      {
        question: "How does this integrate with our accounting or ERP system?",
        answer:
          "Through whatever interface the target system exposes — API, database, or scheduled file import. Common accounting platforms have well-supported APIs; older ERPs may require file-based integration. Validation happens before write-back, so the target system receives data that already satisfies your business rules rather than raw model output.",
      },
    ],
    addExamples: [
      {
        title: "Invoice Processing to Accounting",
        description:
          "Supplier invoices extracted, validated against purchase orders, and posted to your accounting system, with mismatches escalated rather than posted.",
      },
      {
        title: "Confidence-Based Review Queue",
        description:
          "Per-field confidence scoring that sends only uncertain extractions to a person, with the source document shown alongside for fast confirmation.",
      },
    ],
  },

  "microservices-migration-agency": {
    business_problem:
      "A monolith that has grown for years eventually makes every change expensive. Deployments become high-risk events involving the whole system, teams block each other in the same codebase, and one component's resource demands force scaling of everything around it.",
    operational_impact:
      "Release frequency falls as risk rises, so improvements queue up behind an increasingly nervous deployment process. Engineering time shifts from building to coordinating. Infrastructure costs grow because scaling is all-or-nothing rather than targeted.",
    service_solution:
      "We migrate incrementally rather than rewriting. Services are extracted along genuine business boundaries, one at a time, with the monolith continuing to run throughout. There is no cutover event and no period where the business waits for a rebuild to finish.",
    technical_solution:
      "Extraction typically follows a strangler-fig pattern, routing traffic progressively to new services while the original path remains available as a fallback. Services run on Kubernetes with distributed tracing in place before migration begins, because you cannot safely decompose a system whose behaviour you cannot observe.",
    workflow_before:
      "Every change requires deploying the entire application, teams contend over shared code, and scaling one busy component means scaling everything.",
    workflow_after:
      "Services deploy independently on their own cadence, teams own their boundaries, and scaling targets the component that actually needs it.",
    addFaqs: [
      {
        question: "Do we actually need microservices?",
        answer:
          "Often not, and this deserves an honest answer before any budget is committed. Microservices trade code complexity for operational and network complexity — that is a good trade when you have multiple teams blocking each other or genuinely divergent scaling needs, and a poor one otherwise. A well-structured monolith is the right architecture for a great many successful companies. If your problem is code organisation rather than team or scaling constraints, modularising the monolith is cheaper and lower-risk.",
      },
      {
        question: "How do you avoid a failed 'big rewrite'?",
        answer:
          "By never doing one. Migrations that stop feature development to rebuild wholesale fail at a well-documented rate, because the business cannot pause for the duration and the new system chases a moving target. We extract one service at a time behind routing that can be reverted, so the system is working at every point and value arrives before the migration completes.",
      },
      {
        question: "How do you decide where the service boundaries go?",
        answer:
          "Along business capabilities and data ownership, not technical layers. Boundaries drawn on technical lines produce services that must be deployed together, which is the worst of both architectures. We map how data is actually owned and changed before proposing any split, and we start with the components that are most independent.",
      },
      {
        question: "Why does this take four to twelve months?",
        answer:
          "Because it is done alongside continuing feature delivery rather than instead of it, and because observability and boundary analysis come before extraction. The range depends heavily on how entangled the data model is — systems where multiple components write to the same tables take considerably longer to separate safely. VERIFY: confirm against your delivery history.",
      },
    ],
    addExamples: [
      {
        title: "Incremental Service Extraction",
        description:
          "One service extracted at a time behind reversible routing, so the system stays operational and any step can be rolled back.",
      },
      {
        title: "Observability Before Decomposition",
        description:
          "Distributed tracing established before migration begins, so service interactions are measured rather than assumed when boundaries are drawn.",
      },
    ],
  },

  "nextjs-development-agency": {
    business_problem:
      "Marketing and product sites frequently end up slow, hard to update, and poor at organic search. Content changes require developer time, page speed degrades as scripts accumulate, and the technical SEO foundations that determine ranking are treated as an afterthought rather than an architectural decision.",
    operational_impact:
      "Slow pages depress both conversion and search ranking simultaneously, and the effect is worst on mobile where much of the traffic is. Campaigns ship late because every content change queues behind engineering availability.",
    service_solution:
      "We build on Next.js with rendering chosen per route rather than applied uniformly — static generation where content is stable, incremental revalidation where it changes, server rendering where it must be current. Content is managed independently of deployment so marketing is not blocked on engineering.",
    technical_solution:
      "Static and incrementally regenerated pages are served from the edge, images and fonts are optimised through the framework rather than bolted on, and third-party scripts are loaded deliberately rather than accumulating. Core Web Vitals are treated as a build constraint measured in CI, not something checked after launch.",
    workflow_before:
      "Every content update needs a developer, page speed slips as scripts and plugins accumulate, and SEO problems are diagnosed after they have already cost ranking.",
    workflow_after:
      "Content is edited independently of code, pages serve pre-rendered and fast, and performance regressions are caught in CI before reaching production.",
    addFaqs: [
      {
        question: "Why Next.js rather than WordPress?",
        answer:
          "Frequently WordPress is the right answer, and we will say so. For a content site with a small team and no unusual requirements, it is mature, well-understood, and cheaper to run. Next.js earns its place when you need application behaviour alongside content, tight control over performance, or a front end that composes several data sources. Choosing it for a brochure site adds engineering overhead for little return.",
      },
      {
        question: "Can our marketing team update content without developers?",
        answer:
          "Yes, and that is one of the main reasons to build this way. Content lives in a headless CMS and is edited independently of deployment. Structured content models mean editors work with real fields rather than a freeform page builder that produces inconsistent results.",
      },
      {
        question: "Do we have to host on Vercel?",
        answer:
          "No. Vercel is the smoothest path and we often recommend it, but Next.js runs on AWS, Google Cloud, self-hosted Node, or containers. Some features require specific configuration outside Vercel. If avoiding platform dependency matters to you, say so at the start and we will architect accordingly rather than retrofit later.",
      },
      {
        question: "How do you make sure it actually performs?",
        answer:
          "By measuring performance in CI rather than checking it after launch. Core Web Vitals budgets are enforced as part of the build, so a regression fails the pipeline instead of quietly degrading ranking. Third-party scripts get particular scrutiny, since they are the most common cause of a fast site becoming slow over time.",
      },
    ],
    addExamples: [
      {
        title: "Per-Route Rendering Strategy",
        description:
          "Static, incremental, or server rendering chosen per route based on how that content actually behaves, rather than one strategy applied everywhere.",
      },
      {
        title: "Performance Budgets in CI",
        description:
          "Core Web Vitals thresholds enforced in the build pipeline, so regressions are blocked before deployment rather than found in Search Console weeks later.",
      },
    ],
  },

  "api-first-architecture-consultants": {
    business_problem:
      "APIs that grow organically alongside a single front end tend to become inconsistent and undocumented. When a second consumer arrives — a mobile app, a partner integration, a new internal service — every inconsistency surfaces at once, and changing anything risks breaking a client nobody has an inventory of.",
    operational_impact:
      "Integration work that should take days takes weeks. Partners and internal teams are blocked on undocumented behaviour. Breaking changes ship accidentally because there is no contract defining what was promised, and no versioning strategy for changing it.",
    service_solution:
      "We design the API as a product with its own contract, versioning policy, and documentation, then build implementation against that contract. The result is an interface other teams can build on without needing to read your source code or ask questions in Slack.",
    technical_solution:
      "Contracts are specified in OpenAPI or GraphQL schema and treated as the source of truth, with documentation and client types generated from them so they cannot drift. Authentication, rate limiting, and versioning are designed at the gateway layer rather than reimplemented per endpoint, and contract tests run in CI to catch breaking changes before release.",
    workflow_before:
      "Endpoints are added ad hoc for whatever the front end currently needs, documentation is stale or absent, and nobody is certain which clients depend on which behaviour.",
    workflow_after:
      "A versioned, documented contract that consumers build against confidently, with breaking changes caught in CI rather than discovered by a partner in production.",
    addFaqs: [
      {
        question: "REST or GraphQL?",
        answer:
          "It depends on your consumers, and treating it as a matter of preference is how teams end up with the wrong one. REST suits well-defined resources, benefits from HTTP caching, and is simpler to operate. GraphQL earns its complexity when clients have genuinely varied data needs — typically several front ends with different requirements — and it moves query-cost management into your responsibility. We choose based on your consumer profile, and sometimes the answer is both for different surfaces.",
      },
      {
        question: "How do you handle versioning without breaking clients?",
        answer:
          "By defining the policy before the first external consumer, not after. That means an explicit versioning scheme, a deprecation timeline consumers can plan around, and contract tests in CI that fail the build when a change breaks an existing contract. Retrofitting versioning onto an API with live integrations is considerably more painful than establishing it early.",
      },
      {
        question: "Is this worth it for a single front end?",
        answer:
          "Often not yet. If you have one consumer and no near-term plan for another, a pragmatic API that serves it is fine, and formal contract discipline may be premature. The trigger is a second consumer — a mobile app, a partner, a new service. If that is on your roadmap within a year, doing it now is much cheaper than retrofitting it.",
      },
      {
        question: "What do you deliver?",
        answer:
          "A specified contract, the implementation behind it, generated documentation, authentication and rate limiting at the gateway, and contract tests running in CI. The deliverable is an interface other teams can integrate against without needing to talk to yours.",
      },
    ],
    addExamples: [
      {
        title: "Contract-First Development",
        description:
          "OpenAPI or GraphQL schema as the source of truth, with documentation and client types generated from it so they cannot drift out of sync.",
      },
      {
        title: "Breaking-Change Detection in CI",
        description:
          "Contract tests that fail the build when a change would break an existing consumer, rather than relying on someone remembering the dependency.",
      },
    ],
  },

  "enterprise-cloud-automation-agency": {
    business_problem:
      "Infrastructure that has been configured by hand over several years becomes impossible to reason about. Nobody is certain what is running or why, environments drift apart until 'works in staging' stops meaning anything, and deployment depends on specific people following steps that live in their heads.",
    operational_impact:
      "Releases are slow and risky, so they happen less often, which makes each one larger and riskier still. Recovery from failure is slow because the current state cannot be reproduced. Cloud spend grows steadily from resources nobody can confidently identify as unused.",
    service_solution:
      "We codify infrastructure so environments are reproducible and reviewable, then automate the deployment path so releases are routine rather than events. That covers infrastructure as code, CI/CD pipelines, environment parity, and the monitoring and alerting to operate it.",
    technical_solution:
      "Infrastructure is defined in Terraform with state managed properly and changes going through review like application code. Pipelines run in GitHub Actions or your existing CI, with environments built from the same definitions so staging genuinely resembles production. Monitoring and alerting are configured as part of delivery rather than added after an incident.",
    workflow_before:
      "Infrastructure is changed by hand in a console, environments have drifted apart, and deployment depends on individuals following undocumented steps.",
    workflow_after:
      "Environments are defined in code and reproducible, deployments are automated and reversible, and infrastructure changes are reviewed before they are applied.",
    addFaqs: [
      {
        question: "Can you do this without disrupting production?",
        answer:
          "Yes, and it is the normal approach. Existing infrastructure is imported into code so the current state is captured before anything changes, which means the first step is descriptive rather than destructive. From there, changes go through review and are applied incrementally. We do not rebuild environments from scratch to adopt infrastructure as code.",
      },
      {
        question: "Will this reduce our cloud bill?",
        answer:
          "Usually, though how much varies and anyone promising a percentage without seeing your account is guessing. The savings come from visibility more than clever optimisation — codified infrastructure makes orphaned resources, over-provisioned instances, and unused environments obvious. The larger benefit is typically that infrastructure stops growing unexamined.",
      },
      {
        question: "Do we need Kubernetes?",
        answer:
          "Probably not, unless you already know why you do. Kubernetes solves real problems at genuine scale and carries substantial operational overhead below it. Managed container services or serverless handle a great many workloads with far less complexity. We would rather recommend the simpler option that fits than the one that looks more impressive on an architecture diagram.",
      },
      {
        question: "Who runs this after you hand over?",
        answer:
          "Your team, using standard tooling deliberately chosen so it is not dependent on us. Terraform and mainstream CI platforms are widely known and hireable for. We deliver runbooks and documentation covering routine operations, incident response, and how to extend the setup.",
      },
    ],
    addExamples: [
      {
        title: "Infrastructure as Code Adoption",
        description:
          "Existing infrastructure imported into Terraform so current state is captured and reviewable before any change is made.",
      },
      {
        title: "Automated Deployment Pipelines",
        description:
          "Build, test, and deploy automated with rollback, so releases become routine rather than scheduled events requiring specific people.",
      },
    ],
  },

  // ==========================================================================
  // TOOLS & INTEGRATIONS
  // ==========================================================================

  "n8n-automation-agency": {
    business_problem:
      "Operations teams accumulate manual processes that move data between systems: copying records between a CRM and a spreadsheet, sending the same follow-up messages, compiling the same report weekly. Each one is small enough to tolerate individually, and collectively they consume a substantial share of the team's week.",
    operational_impact:
      "Skilled staff spend time on copy-paste work rather than the judgement they were hired for, and every manual transfer is a chance for an error to enter a system of record. The work also does not scale — volume growth means proportional headcount growth.",
    service_solution:
      "We build production automation on n8n, self-hosted so your data and credentials stay in your infrastructure. The emphasis is on workflows that survive contact with reality: proper error handling, retries, alerting when something fails, and logging you can audit.",
    technical_solution:
      "n8n runs self-hosted in Docker with PostgreSQL for execution history, giving full control over credentials and data residency. Workflows are version-controlled and deployed through a defined process rather than edited live in production. Custom nodes are built in TypeScript where an integration does not exist.",
    workflow_before:
      "Staff manually move data between systems on a schedule, and nobody notices when a step is missed until something downstream breaks.",
    workflow_after:
      "Workflows run automatically with retries and error alerting, execution history is auditable, and failures surface immediately rather than silently.",
    addFaqs: [
      {
        question: "Why n8n rather than Zapier or Make?",
        answer:
          "Mainly self-hosting and cost structure. Zapier and Make are excellent for straightforward, low-volume automation and are frequently the right choice. n8n becomes preferable when you need data and credentials to stay in your own infrastructure for compliance reasons, when per-task pricing has become significant at volume, or when workflows need custom code that hosted platforms constrain.",
      },
      {
        question: "What happens when a workflow fails at 3am?",
        answer:
          "It retries according to a defined policy, and if it still fails it alerts through your existing channel with enough context to diagnose it. Failed executions are preserved so they can be replayed after a fix rather than reconstructed. Silent failure is the main risk in automation, and designing against it is most of what separates a production workflow from a demo.",
      },
      {
        question: "Can you integrate with a system that has no n8n node?",
        answer:
          "Yes. Anything with a REST or GraphQL API can be integrated using generic HTTP nodes, and where a system warrants it we build a custom node in TypeScript. We have also integrated with SQL databases directly and with legacy systems via scheduled file exchange where no API exists.",
      },
    ],
    addExamples: [
      {
        title: "Self-Hosted Deployment",
        description:
          "n8n running in your own infrastructure with credentials and execution data never leaving your control, which is generally the deciding factor for regulated environments.",
      },
      {
        title: "Production-Grade Error Handling",
        description:
          "Retry policies, failure alerting, and replayable execution history, so a broken workflow is noticed and recoverable rather than silently skipped.",
      },
    ],
  },

  "salesforce-custom-development-agency": {
    business_problem:
      "Salesforce is configurable until it is not. Teams reach a point where declarative tools cannot express their process, and the result is either a workflow that does not fit how sales actually operates, or a sprawl of automations nobody fully understands and everyone is afraid to change.",
    operational_impact:
      "Sales teams work around the CRM rather than in it, so data quality degrades and forecasting becomes guesswork. Accumulated automation makes every change risky. Meanwhile per-seat licensing costs continue regardless of whether the system reflects the business.",
    service_solution:
      "We build custom Salesforce development where configuration genuinely runs out — Apex, Lightning Web Components, and integrations with the systems Salesforce needs to talk to — while pushing back on custom code where a declarative approach would do the job more maintainably.",
    technical_solution:
      "Development follows Salesforce platform conventions: Apex with proper bulkification and governor-limit awareness, Lightning Web Components for interfaces, and integration through platform events or middleware where volume requires it. Everything is built with test coverage and deployed through a defined release process rather than changed directly in production.",
    workflow_before:
      "Sales processes are approximated through stacked declarative automations that nobody wants to modify, and the team maintains a parallel spreadsheet for the parts that do not fit.",
    workflow_after:
      "The CRM reflects how the business actually sells, custom logic is tested and deployable, and reporting is trustworthy because the data is entered where the work happens.",
    addFaqs: [
      {
        question: "When is custom Apex actually justified?",
        answer:
          "Later than most implementations reach for it. Flows and declarative tooling handle a great deal and are far easier for an admin to maintain. Apex is warranted when logic genuinely exceeds what declarative tools express, when bulk processing hits governor limits, or when complex integration requires it. A common problem we are asked to fix is unnecessary custom code written where configuration would have sufficed.",
      },
      {
        question: "Can you clean up automation another team built?",
        answer:
          "Yes, and it is a frequent request. The usual approach is to map what currently exists — often the first time anyone has a complete picture — identify overlapping and conflicting automation, then consolidate incrementally with tests in place. We do not rebuild wholesale, because a working if messy system is still running your sales operation.",
      },
      {
        question: "How do you handle deployments safely?",
        answer:
          "Through sandboxes and a defined release process, never by editing production directly. Apex requires test coverage to deploy, which we treat as a genuine quality gate rather than a box to satisfy. Changes are validated in a sandbox that mirrors production configuration before release.",
      },
      {
        question: "Should we be on Salesforce at all?",
        answer:
          "That is a fair question and the answer is not automatically yes. Salesforce is powerful and expensive, and some organisations pay enterprise licensing for a fraction of the capability. If your requirements are genuinely simpler, a lighter CRM or a custom-built system may serve better. We would rather have that conversation early than build extensively on a platform that is the wrong fit.",
      },
    ],
    addExamples: [
      {
        title: "Automation Consolidation",
        description:
          "Mapping and rationalising accumulated flows and triggers into a coherent, testable set, usually the first complete picture anyone has had of what the org actually does.",
      },
      {
        title: "Custom Lightning Interfaces",
        description:
          "Purpose-built components for processes standard page layouts cannot express, so the team works inside the CRM rather than around it.",
      },
    ],
  },

  // ==========================================================================
  // USE CASES
  // ==========================================================================

  "automated-lead-qualification-systems": {
    business_problem:
      "Inbound leads arrive faster than a sales team can work them, so the ones that get attention are whichever happened to be seen first rather than whichever were most likely to close. Meanwhile reps spend a large share of their week researching and disqualifying prospects who were never a fit.",
    operational_impact:
      "Response time is the single strongest predictor of conversion on inbound leads, and manual triage puts hours or days between submission and first contact. Good leads go cold while reps work poor ones, and the pattern is invisible because nobody measures the leads that were never called.",
    service_solution:
      "We build qualification systems that enrich, score, and route every inbound lead within seconds of submission — gathering firmographic context automatically, applying your qualification criteria, and putting the right lead in front of the right rep with the research already done.",
    technical_solution:
      "Orchestration runs in n8n against your existing CRM, with enrichment from data providers and language models used for the genuinely unstructured parts — interpreting free-text form responses and classifying intent. Scoring logic is explicit and auditable rather than a black box, so sales leadership can see and adjust why a lead was rated as it was.",
    workflow_before:
      "Form submissions land in a shared inbox or unsorted CRM queue, and reps pick through them manually, researching each company before deciding whether it is worth a call.",
    workflow_after:
      "Leads are enriched and scored on arrival, routed to the right rep by defined rules, and surfaced with context attached, while low-fit leads are handled through nurture rather than consuming rep time.",
    addFaqs: [
      {
        question: "Will this disqualify good leads by mistake?",
        answer:
          "That risk is real, which is why we do not design these systems to delete anything. Low-scoring leads are routed to nurture rather than discarded, and scoring thresholds are reviewed against actual closed-won data over the first few months. A qualification system that silently bins prospects is worse than no system, because the error is invisible.",
      },
      {
        question: "Does this work with our existing CRM?",
        answer:
          "Yes. We integrate with HubSpot, Salesforce, and most established CRMs rather than replacing them. Reps keep working where they already work — the qualification and routing happens before the lead reaches them, so there is no new interface to adopt.",
      },
      {
        question: "How is the scoring model built?",
        answer:
          "From your closed-won and closed-lost history where you have enough of it, and from explicit criteria your sales leadership defines where you do not. We deliberately keep scoring interpretable, because a score nobody can explain is a score nobody will trust or act on. Reps should be able to see why a lead ranked as it did.",
      },
      {
        question: "How quickly can this be running?",
        answer:
          "Typically two to four weeks, since it integrates with systems you already have rather than replacing them. The longest part is usually agreeing qualification criteria internally, not the technical build. VERIFY: confirm against your delivery history.",
      },
    ],
    addExamples: [
      {
        title: "Instant Enrichment and Scoring",
        description:
          "Firmographic data gathered and qualification criteria applied within seconds of form submission, so reps see context rather than a bare email address.",
      },
      {
        title: "Rules-Based Routing with Escalation",
        description:
          "Leads matched to reps by territory, segment, or specialisation, with escalation if a high-scoring lead goes unworked past a defined window.",
      },
    ],
  },

  "ai-voice-receptionist-development": {
    business_problem:
      "Service businesses lose revenue to unanswered phones. Calls arrive while staff are with customers, during lunch, or outside opening hours, and a caller who reaches voicemail generally rings the next business on the list rather than leaving a message.",
    operational_impact:
      "Every missed call is a potential customer who reached a competitor instead, and the loss never appears in any report because there is no record of a call that was not answered. Staff interrupted mid-task to answer the phone also lose time on both the call and the return to what they were doing.",
    service_solution:
      "We build voice systems that answer reliably, handle the routine majority of calls — booking, rescheduling, hours, directions, common questions — and escalate anything outside their scope to a person with context, rather than leaving the caller to start over.",
    technical_solution:
      "Telephony runs through Twilio with conversational voice built on platforms such as Vapi and natural speech synthesis, integrated with your scheduling system so bookings are made against real availability rather than collected and re-entered. Escalation paths and scope boundaries are configured explicitly rather than left to model discretion.",
    workflow_before:
      "Calls go unanswered during busy periods and outside hours, reaching voicemail that many callers never use, while staff are interrupted mid-task by the ones they do catch.",
    workflow_after:
      "Every call is answered promptly, routine requests are handled end to end including booking, and anything requiring a person is escalated with the context already gathered.",
    addFaqs: [
      {
        question: "Will callers realise it is not a person?",
        answer:
          "Many will, and the system should say so upfront rather than pretend otherwise. In our experience callers accept an automated system that is fast, competent, and offers an obvious route to a human. What damages trust is discovering mid-call that they were misled. Transparency also avoids regulatory exposure in jurisdictions with disclosure requirements.",
      },
      {
        question: "What happens with calls it cannot handle?",
        answer:
          "They transfer to a person, with the context already collected so the caller does not repeat themselves. Scope boundaries are defined explicitly — complaints, anything clinical or legal, unusual requests, and any case where the caller asks for a human all escalate immediately. The system is deliberately not designed to keep trying when it is out of depth.",
      },
      {
        question: "Can it actually book appointments?",
        answer:
          "Yes, against live availability in your scheduling system rather than collecting a request for someone to process later. That is the main difference between a useful voice system and an expensive answering machine — the caller finishes the call with a confirmed booking.",
      },
      {
        question: "What about accents and poor phone lines?",
        answer:
          "Modern speech recognition handles a broad range of accents well, but performance does vary, and mobile calls in poor coverage remain genuinely hard. The system is designed to ask for clarification rather than guess, and to escalate to a human after repeated recognition failures instead of frustrating the caller. We test against your actual caller base rather than assuming clean audio.",
      },
    ],
    addExamples: [
      {
        title: "After-Hours Booking",
        description:
          "Calls outside opening hours answered and booked against live availability, capturing enquiries that would otherwise have reached voicemail.",
      },
      {
        title: "Overflow Call Handling",
        description:
          "Calls arriving while staff are busy answered immediately rather than queuing, with escalation to a person once someone is free.",
      },
    ],
  },

  "automated-customer-onboarding-portals": {
    business_problem:
      "Onboarding a new client typically means a scattered sequence of emails: a contract to sign, an intake questionnaire, credentials to collect, a payment method to set up, and a kickoff to schedule. Each step waits on the previous one, and someone has to notice when a client has stalled.",
    operational_impact:
      "Onboarding stretches from days into weeks, which delays revenue recognition and gives new clients an early impression of disorganisation. Account managers spend a substantial share of their time chasing rather than delivering, and no one has a reliable view of where each client actually is.",
    service_solution:
      "We build client-facing onboarding portals where the whole sequence lives in one place: progress is visible to both sides, steps unlock as prerequisites complete, and reminders go out automatically without an account manager having to track them.",
    technical_solution:
      "Built on Next.js with an established authentication provider, integrating document signing, payment setup, and your CRM so completed steps propagate automatically rather than being marked done by hand. Progress state is the source of truth for both the client view and internal reporting.",
    workflow_before:
      "Onboarding runs through email threads, with account managers manually tracking which client has returned which document and chasing the rest.",
    workflow_after:
      "Clients work through a single portal that shows exactly what remains, reminders are automatic, and the team sees real-time status across every account being onboarded.",
    addFaqs: [
      {
        question: "How is this better than a well-organised email sequence?",
        answer:
          "Email cannot show a client where they are in a process, cannot enforce ordering, and gives you no reliable view of status. A portal makes progress visible to both sides, which materially reduces the chasing. It also means a client returning after a week does not have to search their inbox for which attachment they were meant to complete.",
      },
      {
        question: "Can it handle different onboarding paths for different clients?",
        answer:
          "Yes. Conditional flows are standard — enterprise clients with procurement and security review need a different path from self-serve customers. Steps can be shown, hidden, or reordered based on client type, contract value, or answers given earlier in the process.",
      },
      {
        question: "Does it integrate with DocuSign and our payment provider?",
        answer:
          "Yes. Document signing through DocuSign or a comparable provider and payment setup through Stripe are standard integrations, with completion events updating portal state automatically. The client signs once and the system knows, rather than someone checking a separate dashboard and ticking a box.",
      },
      {
        question: "What does this do for time to revenue?",
        answer:
          "It removes the waiting that dominates most onboarding timelines — the days lost between a client finishing one step and someone noticing they are ready for the next. The size of the improvement depends on how much of your current cycle is genuine work versus waiting. VERIFY: replace with your own measured before-and-after if you have it.",
      },
    ],
    addExamples: [
      {
        title: "Sequenced Onboarding with Automatic Reminders",
        description:
          "Steps that unlock as prerequisites complete, with reminders sent automatically to clients who stall rather than relying on someone noticing.",
      },
      {
        title: "Unified Status Across Accounts",
        description:
          "A real-time internal view of exactly where every onboarding client is, replacing spreadsheet tracking and status-check meetings.",
      },
    ],
  },

  "predictive-inventory-management": {
    business_problem:
      "Inventory decisions are usually made on recent sales averages and experience, which handles steady demand and fails at exactly the moments that matter most — seasonal peaks, promotions, and demand shifts. The result is capital tied up in slow stock alongside stockouts on the products customers actually want.",
    operational_impact:
      "Stockouts cost the sale and often the customer, particularly where a competitor has the item available. Overstock ties up working capital and eventually becomes markdown. Both are usually happening simultaneously across different SKUs, which is why aggregate inventory value looks reasonable while the mix is wrong.",
    service_solution:
      "We build forecasting and replenishment systems that model demand at SKU level using your own sales history, seasonality, and lead times, then translate forecasts into concrete reorder recommendations your team can act on or override.",
    technical_solution:
      "Forecasting is built in Python against your historical sales and inventory data, with models chosen for the demand pattern rather than applied uniformly — steady, seasonal, and intermittent demand behave very differently. Integration with your commerce platform and ERP keeps data current, and recommendations surface in a purpose-built interface rather than a raw model output.",
    workflow_before:
      "Reorder decisions are made from recent sales averages and buyer judgement, with seasonality and lead-time variability handled by intuition and safety stock.",
    workflow_after:
      "Demand is forecast per SKU with seasonality and lead times accounted for, reorder points are calculated rather than estimated, and buyers spend their time on exceptions and judgement calls.",
    addFaqs: [
      {
        question: "How much sales history do you need?",
        answer:
          "Ideally two or more years, because a single year cannot separate seasonality from trend. Useful forecasting is possible with roughly twelve months, with wider confidence intervals. For genuinely new products with no history, forecasting relies on comparable-product analogues, and we are explicit that those carry more uncertainty rather than presenting them with false precision.",
      },
      {
        question: "Will it handle promotions and seasonal spikes?",
        answer:
          "If you tell it about them. Promotional periods must be marked in the historical data, otherwise the model treats a promotion-driven spike as normal demand and forecasts accordingly. Capturing promotional calendars, both past and planned, is a standard part of the implementation and materially affects accuracy.",
      },
      {
        question: "Does this replace our buyers?",
        answer:
          "No, and systems built on that premise tend to fail. Buyers hold context the data does not contain — a supplier having difficulties, a competitor exiting a category, a product being discontinued. The system handles routine forecasting across the long tail so buyers concentrate on judgement calls, and every recommendation can be overridden.",
      },
      {
        question: "How accurate will the forecasts be?",
        answer:
          "It depends heavily on your demand patterns, and any specific figure quoted before seeing your data is guesswork. Steady high-volume products forecast well; intermittent and highly seasonal demand is inherently harder. We backtest against your actual history during the project so you can see real accuracy per category before relying on it.",
      },
    ],
    addExamples: [
      {
        title: "SKU-Level Demand Forecasting",
        description:
          "Per-product forecasts accounting for seasonality, trend, and lead-time variability, rather than a blanket safety-stock rule applied across the catalogue.",
      },
      {
        title: "Backtested Accuracy Reporting",
        description:
          "Forecast performance measured against your own history by category, so buyers know where to trust the model and where to apply judgement.",
      },
    ],
  },

  "custom-employee-management-dashboards": {
    business_problem:
      "People data ends up scattered across payroll, an HR system, spreadsheets, and whatever the operations team maintains separately. Answering a basic question — headcount by department, who is due a review, what leave is booked next month — means exporting from several systems and reconciling them by hand.",
    operational_impact:
      "HR and operations spend recurring time assembling reports that are stale by the time they are circulated. Decisions get made on out-of-date numbers, and the manual reconciliation is itself a source of errors in exactly the data leadership relies on.",
    service_solution:
      "We build internal dashboards that pull from the systems you already run and present one current view of the people data your team actually uses, with the permissions structure HR data requires.",
    technical_solution:
      "Built on Next.js with integrations to payroll and HR platforms such as Gusto and BambooHR, plus Slack for notifications. Access control is role-based and enforced server-side, because people data has genuine confidentiality requirements that cannot be handled by hiding elements in an interface.",
    workflow_before:
      "Reports are assembled by exporting from payroll and the HR system into a spreadsheet and reconciling by hand, on request and usually under time pressure.",
    workflow_after:
      "One dashboard reflects current data from every connected system, with the right people seeing the right subset and routine reports generated rather than compiled.",
    addFaqs: [
      {
        question: "How is sensitive employee data protected?",
        answer:
          "Through role-based access enforced on the server, not in the browser. Salary, performance, and personal data are visible only to roles explicitly granted access, and access is logged. Hiding fields client-side is not access control, and it is a common weakness in internal tools built quickly — we treat HR data with the same rigour as any regulated dataset.",
      },
      {
        question: "Does this replace our HR system?",
        answer:
          "No. Payroll and HRIS platforms handle compliance, tax, and statutory reporting that would be genuinely unwise to rebuild. The dashboard sits above them, giving a unified view across systems that individually only show their own slice.",
      },
      {
        question: "Which platforms can you integrate with?",
        answer:
          "Gusto, BambooHR, and most established HR and payroll platforms expose suitable APIs, and Slack is straightforward for notifications and approvals. Where a system has no API — still common with older or regional payroll providers — scheduled file import is usually workable. We confirm what your specific platforms expose before scoping.",
      },
      {
        question: "Can managers see only their own teams?",
        answer:
          "Yes, and that is the usual requirement. Access typically follows the reporting hierarchy, so managers see their reports, senior leadership sees broader aggregates, and HR sees what their role requires. The hierarchy is generally synced from your HR system rather than maintained separately, which avoids permissions drifting out of date as people move.",
      },
    ],
    addExamples: [
      {
        title: "Unified People Dashboard",
        description:
          "Headcount, leave, and review status drawn live from payroll and HR systems into one current view, replacing manual export and reconciliation.",
      },
      {
        title: "Hierarchy-Based Access Control",
        description:
          "Permissions following the reporting structure and synced from your HR system, so managers see their own teams and access stays correct as people move.",
      },
    ],
  },

  // ==========================================================================
  // INDUSTRY INTEGRATIONS
  // ==========================================================================

  "ehr-emr-integration-for-healthcare": {
    business_problem:
      "Health technology companies routinely find that integration, not their core product, is what gates enterprise sales. Every hospital runs a different EHR, configured differently, with its own approval process — and a product that cannot exchange data with the incumbent system will not clear procurement regardless of its merits.",
    operational_impact:
      "Deals stall in technical review for months. Engineering time is consumed by integration work that was never the product roadmap. And because each health system's configuration differs, the integration built for one customer frequently does not transfer to the next.",
    service_solution:
      "We build and operate EHR integrations so your team can stay on the product. That covers vendor programme navigation, interface design against what the specific system actually exposes, and the ongoing maintenance these connections require.",
    technical_solution:
      "Integration uses FHIR APIs where the EHR and its version support them, HL7 v2 messaging where they do not, and interface engines such as Mirth Connect for message transformation and routing. Vendor programmes — Epic's App Orchard among them — have their own technical and review requirements that are planned for rather than discovered mid-project.",
    workflow_before:
      "Each new health system customer triggers a bespoke integration effort, with engineering time diverted from product and timelines dictated by an unfamiliar approval process.",
    workflow_after:
      "A maintained integration layer handles the variation between systems, with new customers onboarded through configuration rather than a fresh build each time.",
    addFaqs: [
      {
        question: "Why do EHR integrations take twelve to twenty weeks?",
        answer:
          "Because comparatively little of it is development. Vendor programme approval, security review, health-system IT scheduling, and testing in a non-production environment all take real calendar time and are largely outside your control. The variation in the range comes mostly from which vendor and which health system, not from technical complexity. VERIFY: confirm against your delivery history.",
      },
      {
        question: "Is FHIR enough, or do we still need HL7 v2?",
        answer:
          "In practice you usually need both. FHIR is the modern standard and increasingly well supported, but real deployments still involve older systems and specific workflows where HL7 v2 messaging remains the only available interface. Designing for FHIR alone tends to work in demonstrations and fail against a genuine hospital estate.",
      },
      {
        question: "Do we need to join Epic's App Orchard?",
        answer:
          "It depends on your integration pattern and how you are distributing. Vendor programmes carry their own requirements, review cycles, and costs, and they are not always the right route. We assess which path fits your product and customer base rather than assuming the vendor programme by default.",
      },
      {
        question: "Who maintains the integration afterwards?",
        answer:
          "This matters more than teams expect. EHR integrations are not build-once artefacts — vendor updates, health-system configuration changes, and standards evolution all require ongoing attention. We can hand over with documentation to your team, or maintain it under an ongoing arrangement. What does not work is treating it as finished at go-live.",
      },
    ],
    addExamples: [
      {
        title: "Reusable Integration Layer",
        description:
          "An abstraction over the variation between health systems, so onboarding a new customer becomes configuration rather than a bespoke integration project.",
      },
      {
        title: "Mixed FHIR and HL7 v2 Interfaces",
        description:
          "Modern FHIR APIs used where supported and HL7 v2 messaging where the deployed system requires it, rather than assuming one standard covers the estate.",
      },
    ],
  },

  "plaid-integration-for-fintech": {
    business_problem:
      "Connecting to customer bank accounts looks straightforward until it meets production. Institutions behave inconsistently, connections expire, multi-factor prompts interrupt flows, and the transaction data that arrives needs substantial normalisation before it is usable for anything.",
    operational_impact:
      "Failed or expired connections drop users out of onboarding at the point of highest intent. Support absorbs the resulting tickets. And engineering time goes into edge-case handling that was scoped as a straightforward integration.",
    service_solution:
      "We build production bank-data integrations that handle the failure modes properly: connection lifecycle management, re-authentication flows that recover users rather than losing them, transaction normalisation, and monitoring so degraded institution connections are noticed before customers report them.",
    technical_solution:
      "Built against the Plaid API with webhook handling for connection state and transaction updates, rather than polling. Access tokens are stored encrypted with proper rotation, and downstream payment execution runs through Stripe ACH, Dwolla, or your existing processor. Institution-level error handling is explicit, because failure modes differ meaningfully between banks.",
    workflow_before:
      "A basic integration works in testing and then generates support tickets in production as connections expire, institutions change behaviour, and users abandon at re-authentication.",
    workflow_after:
      "Connection health is monitored, users are guided through re-authentication before access lapses, transaction data arrives normalised, and institution-specific failures are handled rather than surfacing as generic errors.",
    addFaqs: [
      {
        question: "Why not just implement Plaid ourselves?",
        answer:
          "Many teams do, and the initial integration genuinely is straightforward. The work that consumes time is everything after: connection expiry, institution-specific quirks, re-authentication that does not lose the user, webhook reliability, and transaction categorisation that is accurate enough to act on. If your team has bandwidth for that, doing it in-house is reasonable. Most early-stage teams would rather spend it on their product.",
      },
      {
        question: "How do you handle expired connections?",
        answer:
          "By treating re-authentication as a designed flow rather than an error state. Webhooks signal when a connection needs attention, and users are prompted in context, before functionality visibly breaks. Handled badly this is a major source of churn — the user discovers something is broken and concludes the product is unreliable.",
      },
      {
        question: "Is transaction categorisation accurate enough to build on?",
        answer:
          "Provider categorisation is a reasonable starting point but rarely sufficient on its own for financial decisioning. Merchant names are inconsistent and category assignment is imperfect. Where categorisation drives lending or risk decisions, we add normalisation and domain-specific rules on top rather than trusting raw output, and we validate against a real sample of your users' data.",
      },
      {
        question: "What about data privacy and consent?",
        answer:
          "Bank data carries strict consent obligations that vary by jurisdiction. Users must understand what is being accessed and be able to revoke it, and revocation has to actually propagate rather than merely hiding the connection in your interface. We build consent and revocation as first-class features, since retrofitting them after a compliance review is considerably more expensive.",
      },
    ],
    addExamples: [
      {
        title: "Connection Lifecycle Management",
        description:
          "Webhook-driven monitoring of connection health with in-context re-authentication prompts, so users are recovered before functionality breaks.",
      },
      {
        title: "Normalised Transaction Data",
        description:
          "Merchant and category normalisation layered over provider output, producing data reliable enough for risk and lending decisions.",
      },
    ],
  },
};
