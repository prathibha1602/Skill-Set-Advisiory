export type Service = {
  slug: string;
  category: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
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

export const services: Service[] = [
  {
    slug: "business-registration",
    category: "Business",
    title: "Business Registration",
    shortDescription:
      "Start your business with the right structure and professional guidance.",
    description:
      "We help entrepreneurs choose the appropriate business structure and complete the registration process with clarity and confidence.",
    icon: "building",
    startingPrice: "₹2,999",
    timeline: "5–10 Working Days",
    popular: true,

    benefits: [
      "Choose the right business structure",
      "Professional documentation support",
      "Guidance throughout the registration process",
      "Transparent service process",
      "Dedicated support",
    ],

    requirements: [
      "PAN Card",
      "Aadhaar Card",
      "Address Proof",
      "Passport Size Photograph",
      "Business Address Proof",
      "Contact and Email Details",
    ],

    process: [
      {
        title: "Consultation",
        description:
          "Understand your business and recommend the appropriate structure.",
      },
      {
        title: "Document Collection",
        description:
          "Collect and verify the required information and documents.",
      },
      {
        title: "Application Preparation",
        description:
          "Prepare the required forms and supporting documentation.",
      },
      {
        title: "Submission",
        description:
          "Submit the application to the appropriate authority.",
      },
      {
        title: "Completion",
        description:
          "Receive the registration documents and complete the service.",
      },
    ],

    faqs: [
      {
        question: "Which business structure is right for me?",
        answer:
          "It depends on your business type, ownership, liability requirements and future plans. Our team can help you choose an appropriate structure.",
      },
      {
        question: "How long does registration take?",
        answer:
          "The timeline depends on the business structure and government processing time. Typically, it may take around 5–10 working days.",
      },
      {
        question: "Can I complete the process online?",
        answer:
          "Yes. Most of the process can be handled remotely through our platform.",
      },
    ],
  },

  {
    slug: "gst-registration",
    category: "Tax & GST",
    title: "GST Registration",
    shortDescription:
      "Register your business for GST with professional documentation and application support.",
    description:
      "Our GST registration service helps eligible businesses complete their registration process accurately and efficiently.",
    icon: "calculator",
    startingPrice: "₹999",
    timeline: "3–7 Working Days",
    popular: true,

    benefits: [
      "GST registration assistance",
      "Document verification",
      "Application preparation",
      "Professional guidance",
      "Status tracking",
    ],

    requirements: [
      "PAN Card",
      "Aadhaar Card",
      "Business Address Proof",
      "Bank Account Details",
      "Business Constitution Proof",
      "Photograph",
    ],

    process: [
      {
        title: "Requirement Check",
        description:
          "Understand your business and determine the applicable GST requirements.",
      },
      {
        title: "Document Collection",
        description:
          "Collect and verify the required documents.",
      },
      {
        title: "Application Preparation",
        description:
          "Prepare the GST registration application.",
      },
      {
        title: "Application Submission",
        description:
          "Submit the application and monitor its status.",
      },
      {
        title: "Registration Completed",
        description:
          "Provide the GST registration details after successful completion.",
      },
    ],

    faqs: [
      {
        question: "Who needs GST registration?",
        answer:
          "GST registration requirements depend on factors such as turnover, business type, location and nature of supply.",
      },
      {
        question: "How long does GST registration take?",
        answer:
          "The timeline depends on document verification and government processing.",
      },
      {
        question: "Can Skillset Advisory handle the complete process?",
        answer:
          "Yes. Our team can assist with documentation, application preparation and status tracking.",
      },
    ],
  },

  {
    slug: "income-tax-filing",
    category: "Taxation",
    title: "Income Tax Filing",
    shortDescription:
      "File your income tax return accurately with professional assistance.",
    description:
      "Get professional assistance for preparing and filing your income tax return while keeping your financial information organized.",
    icon: "file",
    startingPrice: "₹799",
    timeline: "1–3 Working Days",

    benefits: [
      "Return preparation assistance",
      "Document review",
      "Tax calculation support",
      "Professional guidance",
      "Filing status tracking",
    ],

    requirements: [
      "PAN Card",
      "Aadhaar Card",
      "Form 16, if applicable",
      "Bank Statements",
      "Investment Details",
      "Income Details",
    ],

    process: [
      {
        title: "Information Collection",
        description:
          "Collect your income and financial information.",
      },
      {
        title: "Document Review",
        description:
          "Review the documents required for filing.",
      },
      {
        title: "Return Preparation",
        description:
          "Prepare the applicable income tax return.",
      },
      {
        title: "Review & Confirmation",
        description:
          "Share the prepared details for confirmation where required.",
      },
      {
        title: "Filing",
        description:
          "Complete the filing process and provide confirmation.",
      },
    ],

    faqs: [
      {
        question: "Can individuals use this service?",
        answer:
          "Yes. The service can support eligible individuals based on their tax filing requirements.",
      },
      {
        question: "What documents do I need?",
        answer:
          "Documents vary depending on your income sources and filing situation.",
      },
    ],
  },

  {
    slug: "accounting-bookkeeping",
    category: "Accounting",
    title: "Accounting & Bookkeeping",
    shortDescription:
      "Keep your business finances organized with reliable accounting support.",
    description:
      "Our accounting and bookkeeping services help businesses maintain organized financial records and make informed decisions.",
    icon: "chart",
    startingPrice: "₹2,499/month",
    timeline: "Ongoing",

    benefits: [
      "Regular bookkeeping",
      "Organized financial records",
      "Monthly reporting",
      "Accounting support",
      "Professional assistance",
    ],

    requirements: [
      "Business Details",
      "Bank Statements",
      "Sales Records",
      "Purchase Records",
      "Expense Details",
      "Previous Accounting Records",
    ],

    process: [
      {
        title: "Business Understanding",
        description:
          "Understand your business model and accounting requirements.",
      },
      {
        title: "Data Collection",
        description:
          "Collect financial records and supporting documents.",
      },
      {
        title: "Bookkeeping",
        description:
          "Organize and maintain your financial records.",
      },
      {
        title: "Review",
        description:
          "Review financial entries and identify discrepancies.",
      },
      {
        title: "Reporting",
        description:
          "Provide periodic reports and accounting insights.",
      },
    ],

    faqs: [
      {
        question: "Do you provide monthly bookkeeping?",
        answer:
          "Yes. Monthly bookkeeping packages can be configured according to business requirements.",
      },
      {
        question: "Can you work with existing accounting records?",
        answer:
          "Yes. Existing records can be reviewed and organized as part of the onboarding process.",
      },
    ],
  },

  {
    slug: "company-compliance",
    category: "Compliance",
    title: "Company Compliance",
    shortDescription:
      "Stay organized with regular company compliance and statutory filing support.",
    description:
      "We help businesses manage recurring compliance requirements and maintain proper records throughout the year.",
    icon: "shield",
    startingPrice: "₹2,499",
    timeline: "Based on Requirement",

    benefits: [
      "Compliance calendar support",
      "Statutory filing assistance",
      "Document management",
      "Deadline tracking",
      "Professional guidance",
    ],

    requirements: [
      "Company Registration Details",
      "Previous Filing Records",
      "Financial Statements",
      "Director Details",
      "Company Documents",
    ],

    process: [
      {
        title: "Compliance Review",
        description:
          "Review your current compliance position.",
      },
      {
        title: "Requirement Identification",
        description:
          "Identify upcoming and pending compliance requirements.",
      },
      {
        title: "Document Collection",
        description:
          "Collect the required information and documents.",
      },
      {
        title: "Filing",
        description:
          "Prepare and complete the required filings.",
      },
      {
        title: "Confirmation",
        description:
          "Provide filing confirmation and maintain the records.",
      },
    ],

    faqs: [
      {
        question: "Why is regular compliance important?",
        answer:
          "Regular compliance helps businesses meet applicable legal and statutory obligations and avoid unnecessary delays or penalties.",
      },
    ],
  },

  {
    slug: "trademark-registration",
    category: "Legal & IP",
    title: "Trademark Registration",
    shortDescription:
      "Protect your brand identity with professional trademark registration assistance.",
    description:
      "Protect your brand name, logo or other eligible intellectual property with a structured trademark registration process.",
    icon: "scale",
    startingPrice: "₹3,999",
    timeline: "Based on Government Processing",

    benefits: [
      "Trademark application assistance",
      "Document preparation",
      "Application tracking",
      "Professional guidance",
      "Status updates",
    ],

    requirements: [
      "Applicant PAN",
      "Applicant Aadhaar",
      "Brand Name",
      "Logo, if applicable",
      "Business Details",
      "Address Proof",
    ],

    process: [
      {
        title: "Brand Assessment",
        description:
          "Understand your brand and registration requirements.",
      },
      {
        title: "Document Collection",
        description:
          "Collect the necessary applicant and brand information.",
      },
      {
        title: "Application Preparation",
        description:
          "Prepare the trademark application.",
      },
      {
        title: "Submission",
        description:
          "Submit the application and monitor its status.",
      },
      {
        title: "Follow-up",
        description:
          "Provide updates and support during the applicable process.",
      },
    ],

    faqs: [
      {
        question: "Can I register my business name as a trademark?",
        answer:
          "Depending on the circumstances, a business name may be eligible for trademark protection. A professional assessment is recommended before filing.",
      },
    ],
  },

  {
    slug: "business-advisory",
    category: "Advisory",
    title: "Business Advisory",
    shortDescription:
      "Get practical professional guidance for important business decisions.",
    description:
      "Our advisory service provides structured guidance to help business owners understand challenges, opportunities and practical next steps.",
    icon: "growth",
    startingPrice: "₹1,999",
    timeline: "Based on Requirement",

    benefits: [
      "One-to-one consultation",
      "Business requirement analysis",
      "Practical recommendations",
      "Strategic guidance",
      "Follow-up support",
    ],

    requirements: [
      "Business Overview",
      "Current Challenges",
      "Financial Information, if applicable",
      "Business Goals",
      "Relevant Documents",
    ],

    process: [
      {
        title: "Discovery",
        description:
          "Understand your business, goals and current challenges.",
      },
      {
        title: "Analysis",
        description:
          "Analyze the available information and identify key areas.",
      },
      {
        title: "Recommendations",
        description:
          "Provide practical recommendations based on the requirement.",
      },
      {
        title: "Action Plan",
        description:
          "Create a clear set of next steps.",
      },
      {
        title: "Follow-up",
        description:
          "Review progress and provide additional guidance where required.",
      },
    ],

    faqs: [
      {
        question: "Who can use business advisory?",
        answer:
          "Entrepreneurs, startups and established businesses can use advisory services based on their individual requirements.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}