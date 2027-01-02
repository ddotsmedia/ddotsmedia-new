import type { FaqItem } from "@/components/ui/faq";

export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

/** Buyer questions answered from what the site already states. Add figures only when they can be verified. */
export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Quotes and pricing",
    items: [
      {
        question: "How do I get a quote?",
        answer:
          "Tell us what you need through the quote form, or call or WhatsApp us. Once we have talked it through, you get a written quote with scope, timeline and price.",
      },
      {
        question: "How much does a website or app cost?",
        answer:
          "It depends on what you need, so we do not publish fixed prices. After we have talked your project through, you get a written quote with the price.",
      },
      {
        question: "How long does a project take?",
        answer: "It depends on the scope. The timeline is set out in your written quote, so you know it before work starts.",
      },
    ],
  },
  {
    title: "Working with us",
    items: [
      {
        question: "How will I see progress?",
        answer: "We design and build in stages and send regular progress updates, so you can see the project take shape.",
      },
      {
        question: "What happens after launch?",
        answer: "We put it live, show your team how to use it and stay available for support afterwards.",
      },
      {
        question: "Do you host and maintain what you build?",
        answer:
          "Yes. We offer hosting, updates and support. These are things we do every day for the platforms we build and run ourselves.",
      },
      {
        question: "Can you look after our office IT as well?",
        answer:
          "Yes. We set up and support the IT around your software: computer hardware and networking, CCTV, cloud and professional business email.",
      },
    ],
  },
  {
    title: "About Ddotsmedia",
    items: [
      {
        question: "What is Ddotsmedia?",
        answer:
          "Ddotsmedia is the brand of Ddotsmedia Technologies LLC, a technology company in Abu Dhabi that builds websites, mobile apps and business software, and supports office IT for companies in the UAE.",
      },
      {
        question: "Do you offer SEO and digital marketing?",
        answer:
          "Yes. We offer search engine optimisation, including local SEO and Google Business Profile, and social media marketing, with monthly reporting.",
      },
      {
        question: "Where are you based?",
        answer: "Ddotsmedia Technologies LLC is based in Abu Dhabi, UAE.",
      },
      {
        question: "Which areas do you work in?",
        answer: "We work with businesses in Abu Dhabi, Dubai and across the UAE.",
      },
      {
        question: "What do you build?",
        answer:
          "Websites, web and mobile apps, online stores, SaaS platforms, ERP and CRM systems and other custom business software.",
      },
      {
        question: "Do you run any products of your own?",
        answer:
          "Yes. We build and run our own live platforms, including DdotsMediaJobs, AyurConnect and Askvyo. You can see them on the Work page.",
      },
      {
        question: "Which tools do you work with?",
        answer:
          "Mainly Next.js, React, TypeScript and React Native for websites and apps, Node.js, Python and PostgreSQL on the back end, and Docker, GitHub Actions and Linux servers for hosting.",
      },
    ],
  },
];

/** The five questions shown on the homepage. */
export const HOME_FAQS: FaqItem[] = [
  FAQ_GROUPS[0].items[0],
  FAQ_GROUPS[0].items[1],
  FAQ_GROUPS[0].items[2],
  FAQ_GROUPS[1].items[1],
  FAQ_GROUPS[1].items[2],
];

export const ALL_FAQS: FaqItem[] = FAQ_GROUPS.flatMap((group) => group.items);

/** schema.org FAQPage for a list of questions. */
export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
