export type Service = {
  slug: string;
  category: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: "building" | "calculator" | "chart" | "shield" | "scale";
  startingPrice: string;
  timeline: string;
  popular?: boolean;
  benefits: string[];
  requirements: string[];
  process: {
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
};

type ServiceDetails = Omit<Service, "process" | "faqs">;

function createService(service: ServiceDetails): Service {
  return {
    ...service,
    process: [
      {
        title: "Initial Review",
        description: `We review your requirements for ${service.title.toLowerCase()} and outline the next steps.`,
      },
      {
        title: "Information Collection",
        description: `Collect and verify the information and documents needed for ${service.title.toLowerCase()}.`,
      },
      {
        title: "Preparation",
        description: `Prepare the relevant records and application details for ${service.title.toLowerCase()}.`,
      },
      {
        title: "Submission or Delivery",
        description: `Complete the applicable filing or deliver the agreed ${service.title.toLowerCase()} work.`,
      },
      {
        title: "Completion & Handover",
        description: `Share completion details and explain any follow-up actions for ${service.title.toLowerCase()}.`,
      },
    ],
    faqs: [
      {
        question: `What does ${service.title.toLowerCase()} include?`,
        answer: `${service.shortDescription} The included support is outlined in the service benefits above.`,
      },
      {
        question: "What information will I need to provide?",
        answer: `Requirements depend on your circumstances. We will confirm the documents needed for ${service.title.toLowerCase()} after an initial review.`,
      },
      {
        question: `How long does ${service.title.toLowerCase()} take?`,
        answer: `A typical timeline is ${service.timeline}. Actual completion can vary based on document readiness and the relevant authority's processing time.`,
      },
    ],
  };
}

export const services: Service[] = [
  createService({
    slug: "business-registration",
    category: "Business Registration",
    title: "Private Limited Company Registration",
    shortDescription:
      "Establish a private limited company with guided incorporation and filing support.",
    description:
      "Set up your private limited company with practical guidance on incorporation documents, director details and the required filings, from initial checks through to handover.",
    icon: "building",
    startingPrice: "₹6,999",
    timeline: "7–12 Working Days",
    popular: true,
    benefits: [
      "Company name and structure guidance",
      "Incorporation document preparation",
      "Director and registered-office details review",
      "Application filing assistance",
      "Incorporation document handover",
    ],
    requirements: [
      "Proposed company names",
      "Director PAN and identity proofs",
      "Director address proofs and photographs",
      "Registered office address proof",
      "Business activity and contact details",
    ],
  }),
  createService({
    slug: "llp-registration",
    category: "Business Registration",
    title: "LLP Registration",
    shortDescription:
      "Register a limited liability partnership with support for partner details and filings.",
    description:
      "Move from an idea to a registered LLP with help organizing partner information, selecting a suitable name and preparing the incorporation application.",
    icon: "building",
    startingPrice: "₹5,999",
    timeline: "7–12 Working Days",
    popular: true,
    benefits: [
      "LLP structure and name guidance",
      "Partner information coordination",
      "Incorporation application preparation",
      "Filing and status follow-up",
      "Registration record handover",
    ],
    requirements: [
      "Proposed LLP names and business activity",
      "Partner PAN and identity proofs",
      "Partner address proofs",
      "Registered office address proof",
      "Partner contribution details",
    ],
  }),
  createService({
    slug: "one-person-company-registration",
    category: "Business Registration",
    title: "One Person Company (OPC)",
    shortDescription:
      "Set up a one-person company with incorporation and nominee documentation guidance.",
    description:
      "Get support setting up an OPC, including guidance on the proposed name, member and nominee information, incorporation records and filing steps.",
    icon: "building",
    startingPrice: "₹5,499",
    timeline: "7–12 Working Days",
    popular: false,
    benefits: [
      "OPC eligibility and structure guidance",
      "Nominee documentation coordination",
      "Incorporation papers prepared",
      "Application submission support",
      "Registration record handover",
    ],
    requirements: [
      "Member PAN and identity proof",
      "Nominee PAN and identity proof",
      "Member and nominee address proofs",
      "Proposed company names",
      "Registered office address proof",
    ],
  }),
  createService({
    slug: "partnership-firm-registration",
    category: "Business Registration",
    title: "Partnership Firm Registration",
    shortDescription:
      "Formalize your partnership with a prepared deed and registration assistance.",
    description:
      "Build a clear foundation for your partnership through assistance with partner particulars, deed preparation and the relevant registration documentation.",
    icon: "building",
    startingPrice: "₹2,999",
    timeline: "5–10 Working Days",
    popular: false,
    benefits: [
      "Partner and business-detail review",
      "Partnership deed drafting assistance",
      "Capital and profit-sharing details organized",
      "Registration documentation guidance",
      "Completed records shared for your files",
    ],
    requirements: [
      "Partner identity and address proofs",
      "Firm name and business address",
      "Capital contribution details",
      "Profit-sharing arrangement",
      "Proposed business activities",
    ],
  }),
  createService({
    slug: "sole-proprietorship-registration",
    category: "Business Registration",
    title: "Sole Proprietorship Registration",
    shortDescription:
      "Start as a sole proprietor with guidance on suitable business registrations.",
    description:
      "Get a clear starting point for a sole proprietorship, with help identifying relevant registrations and preparing the supporting business documentation.",
    icon: "building",
    startingPrice: "₹1,499",
    timeline: "3–7 Working Days",
    popular: false,
    benefits: [
      "Business activity and setup review",
      "Guidance on relevant registrations",
      "Application and document assistance",
      "Business address detail verification",
      "Registration status follow-up",
    ],
    requirements: [
      "Proprietor PAN and identity proof",
      "Business address proof",
      "Business name and activity details",
      "Bank account details, if available",
      "Contact information",
    ],
  }),
  createService({
    slug: "section-8-ngo-registration",
    category: "Business Registration",
    title: "Section 8 / NGO Registration",
    shortDescription:
      "Set up a not-for-profit organization with structured incorporation support.",
    description:
      "Plan and document your not-for-profit setup with assistance coordinating founder information, proposed objectives and the incorporation application.",
    icon: "building",
    startingPrice: "₹9,999",
    timeline: "15–25 Working Days",
    popular: false,
    benefits: [
      "Entity structure and objective review",
      "Founder and director document coordination",
      "Memorandum and articles preparation support",
      "Incorporation filing assistance",
      "Post-registration next-step guidance",
    ],
    requirements: [
      "Founder and director identity proofs",
      "Proposed organization names",
      "Draft charitable objectives",
      "Registered office address proof",
      "Initial contribution and governance details",
    ],
  }),
  createService({
    slug: "gst-registration",
    category: "Tax & GST",
    title: "GST Registration",
    shortDescription:
      "Get your GST application prepared and submitted with document review support.",
    description:
      "Make the GST registration process easier with assistance checking business details, organizing supporting documents and following the application through submission.",
    icon: "calculator",
    startingPrice: "₹999",
    timeline: "3–7 Working Days",
    popular: true,
    benefits: [
      "GST applicability and detail review",
      "Business document verification",
      "Application preparation and filing",
      "Clarification response guidance",
      "Registration status updates",
    ],
    requirements: [
      "PAN and identity proof",
      "Business constitution documents",
      "Principal place of business proof",
      "Bank account details",
      "Business activity and contact details",
    ],
  }),
  createService({
    slug: "gst-return-filing",
    category: "Tax & GST",
    title: "GST Return Filing",
    shortDescription:
      "Keep periodic GST filings organized with return preparation and submission support.",
    description:
      "Stay on top of recurring GST return obligations with help reconciling transaction information, preparing applicable returns and tracking filing confirmations.",
    icon: "calculator",
    startingPrice: "₹999/return",
    timeline: "2–5 Working Days",
    popular: true,
    benefits: [
      "Return-period requirement check",
      "Sales and purchase data review",
      "Tax calculation and reconciliation support",
      "Applicable return preparation and filing",
      "Filing acknowledgement and record keeping",
    ],
    requirements: [
      "GSTIN and return period",
      "Sales and purchase invoices",
      "Credit and debit note details",
      "Previous return and payment records",
      "Bank and expense details, where relevant",
    ],
  }),
  createService({
    slug: "income-tax-return-filing",
    category: "Tax & GST",
    title: "Income Tax Return (ITR) Filing",
    shortDescription:
      "Prepare and file your income tax return with careful income and deduction review.",
    description:
      "Get your ITR prepared with support organizing income records, reviewing eligible deductions and completing the return filing process for your situation.",
    icon: "calculator",
    startingPrice: "₹799",
    timeline: "1–3 Working Days",
    popular: true,
    benefits: [
      "Income-source and form requirement review",
      "Tax document and deduction checks",
      "Return preparation for your profile",
      "Filing and acknowledgement support",
      "Guidance on verification after filing",
    ],
    requirements: [
      "PAN and Aadhaar details",
      "Form 16 or salary information, if applicable",
      "Bank and investment statements",
      "Capital gains and other income records",
      "Details of eligible deductions",
    ],
  }),
  createService({
    slug: "tds-return-filing",
    category: "Tax & GST",
    title: "TDS Return Filing",
    shortDescription:
      "Prepare quarterly TDS statements with deduction and challan reconciliation support.",
    description:
      "Reduce filing friction with assistance checking deduction records, matching challan information and preparing the applicable TDS statement for submission.",
    icon: "calculator",
    startingPrice: "₹1,499/return",
    timeline: "2–5 Working Days",
    popular: false,
    benefits: [
      "Deduction data and quarter review",
      "Challan and payment reconciliation",
      "Deductee details validation",
      "Statement preparation and filing assistance",
      "Acknowledgement and correction guidance",
    ],
    requirements: [
      "TAN and deductor details",
      "Deductee PAN and payment information",
      "TDS deduction records",
      "Challan identification details",
      "Previous statement details, if applicable",
    ],
  }),
  createService({
    slug: "udyam-msme-registration",
    category: "Licenses & Registrations",
    title: "Udyam MSME Registration",
    shortDescription:
      "Complete your Udyam registration with eligibility and business-detail assistance.",
    description:
      "Get help preparing your Udyam registration using verified enterprise particulars, activity details and the information needed for a smooth application.",
    icon: "shield",
    startingPrice: "₹499",
    timeline: "1–3 Working Days",
    popular: true,
    benefits: [
      "Enterprise eligibility and activity review",
      "Business detail verification",
      "Registration application assistance",
      "Classification detail check",
      "Udyam certificate handover",
    ],
    requirements: [
      "Aadhaar details of proprietor or authorized signatory",
      "PAN and business information",
      "Business address and contact details",
      "Bank account information",
      "Investment and turnover details, where available",
    ],
  }),
  createService({
    slug: "fssai-registration",
    category: "Licenses & Registrations",
    title: "FSSAI Registration",
    shortDescription:
      "Apply for the appropriate food business registration or license with guided support.",
    description:
      "Navigate FSSAI registration with help reviewing your food business activity, identifying the relevant application route and preparing supporting documents.",
    icon: "shield",
    startingPrice: "₹1,499",
    timeline: "7–15 Working Days",
    popular: false,
    benefits: [
      "Food business activity assessment",
      "Registration or license category guidance",
      "Application and document preparation",
      "Submission follow-up support",
      "License details and renewal reminders",
    ],
    requirements: [
      "Applicant identity and address proof",
      "Business premises proof",
      "Food products and activity details",
      "Business constitution documents",
      "Photograph and contact details",
    ],
  }),
  createService({
    slug: "import-export-code",
    category: "Licenses & Registrations",
    title: "Import Export Code (IEC)",
    shortDescription:
      "Apply for an IEC with guided preparation of business, bank and applicant details.",
    description:
      "Prepare for import or export activity with assistance checking applicant information, business records and the details required for an IEC application.",
    icon: "shield",
    startingPrice: "₹1,999",
    timeline: "3–7 Working Days",
    popular: false,
    benefits: [
      "IEC requirement and detail review",
      "Applicant and business information check",
      "Application preparation and submission",
      "Query and status follow-up",
      "IEC details handover",
    ],
    requirements: [
      "PAN and applicant identity details",
      "Business constitution proof",
      "Business address proof",
      "Bank account and cancelled cheque",
      "Email address and mobile number",
    ],
  }),
  createService({
    slug: "startup-india-registration",
    category: "Licenses & Registrations",
    title: "Startup India Registration",
    shortDescription:
      "Organize your startup recognition application with eligibility and profile guidance.",
    description:
      "Get structured support preparing a Startup India recognition application, from checking eligibility basics to presenting your venture profile and supporting records.",
    icon: "shield",
    startingPrice: "₹2,499",
    timeline: "5–10 Working Days",
    popular: false,
    benefits: [
      "Recognition eligibility review",
      "Startup profile and activity guidance",
      "Application detail preparation",
      "Supporting document review",
      "Submission status assistance",
    ],
    requirements: [
      "Entity incorporation details",
      "Founder and authorized signatory information",
      "Startup business and innovation overview",
      "Website or product information, if available",
      "Supporting incorporation documents",
    ],
  }),
  createService({
    slug: "trademark-registration",
    category: "Trademark & IP",
    title: "Trademark Registration",
    shortDescription:
      "Protect a brand name or logo with a prepared trademark application and filing support.",
    description:
      "Take steps to protect your brand identity with help reviewing the proposed mark, organizing applicant information and preparing a trademark application.",
    icon: "scale",
    startingPrice: "₹3,999",
    timeline: "5–10 Working Days for Filing",
    popular: true,
    benefits: [
      "Proposed mark and class discussion",
      "Applicant and ownership detail review",
      "Trademark application preparation",
      "Filing and acknowledgement support",
      "Updates on examination and next steps",
    ],
    requirements: [
      "Brand name or logo",
      "Applicant PAN and identity proof",
      "Business or applicant address proof",
      "Goods and services description",
      "First-use date and supporting proof, if applicable",
    ],
  }),
  createService({
    slug: "trademark-renewal",
    category: "Trademark & IP",
    title: "Trademark Renewal",
    shortDescription:
      "Keep an existing trademark current with renewal deadline and application support.",
    description:
      "Plan your trademark renewal with assistance checking registration particulars, renewal timing and the information required to submit the renewal application.",
    icon: "scale",
    startingPrice: "₹4,499",
    timeline: "5–10 Working Days for Filing",
    popular: false,
    benefits: [
      "Registration and renewal-date review",
      "Owner and mark detail verification",
      "Renewal application preparation",
      "Filing status follow-up",
      "Renewal acknowledgement handover",
    ],
    requirements: [
      "Trademark registration number",
      "Current owner and contact details",
      "Registration certificate or record",
      "Power of attorney, if required",
      "Renewal deadline information",
    ],
  }),
  createService({
    slug: "copyright-registration",
    category: "Trademark & IP",
    title: "Copyright Registration",
    shortDescription:
      "Document and file a copyright application for your original creative work.",
    description:
      "Get assistance preparing a copyright application by identifying the work category, collecting creator and ownership information, and organizing the required copy of the work.",
    icon: "scale",
    startingPrice: "₹2,999",
    timeline: "10–20 Working Days for Filing",
    popular: false,
    benefits: [
      "Work category and ownership review",
      "Creator and applicant detail coordination",
      "Application and work-description preparation",
      "Filing and acknowledgement assistance",
      "Follow-up guidance during processing",
    ],
    requirements: [
      "Copy or sample of the original work",
      "Creator and applicant details",
      "Ownership or assignment information",
      "Work title and creation date",
      "Identity and address proof",
    ],
  }),
  createService({
    slug: "accounting-bookkeeping",
    category: "Accounting & Compliance",
    title: "Accounting & Bookkeeping",
    shortDescription:
      "Maintain dependable financial records with organized, ongoing bookkeeping support.",
    description:
      "Keep your business finances easier to review through consistent transaction recording, account reconciliation and periodic reporting tailored to your operating needs.",
    icon: "chart",
    startingPrice: "₹2,499/month",
    timeline: "Ongoing; monthly reporting",
    popular: true,
    benefits: [
      "Routine income and expense recording",
      "Bank and ledger reconciliation",
      "Organized monthly financial statements",
      "Expense and receivable visibility",
      "Support preparing records for tax filings",
    ],
    requirements: [
      "Business and accounting-period details",
      "Bank statements and transaction records",
      "Sales and purchase invoices",
      "Expense and payroll records",
      "Prior accounting data, if available",
    ],
  }),
  createService({
    slug: "annual-roc-compliance",
    category: "Accounting & Compliance",
    title: "Annual ROC Compliance",
    shortDescription:
      "Plan annual company filings with a compliance review and ROC documentation support.",
    description:
      "Stay organized through the annual compliance cycle with assistance reviewing company records, coordinating financial documents and preparing applicable ROC filings.",
    icon: "chart",
    startingPrice: "₹4,999",
    timeline: "15–30 Working Days",
    popular: false,
    benefits: [
      "Annual compliance calendar review",
      "Director and company detail verification",
      "Financial statement coordination",
      "Applicable ROC form preparation support",
      "Filing acknowledgement and record checklist",
    ],
    requirements: [
      "Company identification and incorporation records",
      "Previous ROC filing acknowledgements",
      "Financial statements and audit records",
      "Director and shareholder details",
      "Board and meeting records, where applicable",
    ],
  }),
  createService({
    slug: "payroll-pf-esi-compliance",
    category: "Accounting & Compliance",
    title: "Payroll & PF/ESI Compliance",
    shortDescription:
      "Coordinate payroll processing and recurring PF/ESI compliance with structured support.",
    description:
      "Bring payroll administration and employee compliance tasks together with support organizing salary inputs, reviewing statutory deductions and tracking recurring submissions.",
    icon: "chart",
    startingPrice: "₹2,999/month",
    timeline: "Monthly / Ongoing",
    popular: false,
    benefits: [
      "Monthly payroll input coordination",
      "Salary and deduction calculation support",
      "Payslip and payroll register preparation",
      "PF/ESI contribution and filing assistance",
      "Employee record and deadline tracking",
    ],
    requirements: [
      "Employee master and joining details",
      "Salary structure and attendance data",
      "PAN and bank details for employees",
      "PF/ESI establishment credentials, if registered",
      "Previous payroll and contribution records",
    ],
  }),
];

export const serviceCategories = Array.from(
  new Set(services.map((service) => service.category)),
);

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
