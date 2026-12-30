export const site = {
  name: "Ejaz Ali",
  email: "helloejazofficial@gmail.com",
  description:
    "Ejaz Ali is a freelance full-stack developer building websites, web and mobile apps, SaaS products and AI integrations for small agencies and service businesses.",
  url: new URL(import.meta.env.SITE).origin,
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/ejaz-developer",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/hello-ejaz/",
    },
    { id: "x", label: "X", href: "https://x.com/helloejazoff" },
  ],
} as const;

const brief =
  "Hi Ejaz,\n\nMy business or agency: \nProject goal: \nRequired features: \nExisting site or designs: \nBudget (USD): \nTarget launch date: ";
export const emailLink = packageEmail("Project");

export const services = [
  {
    id: "website",
    title: "Business websites",
    price: "$500",
    description:
      "Show homeowners your work and make it easy to request a quote.",
    includes: [
      "Up to three mobile-friendly pages",
      "Gallery with your project photos",
      "Quote requests sent to your inbox",
      "Setup on your domain",
    ],
  },
  {
    id: "web",
    title: "Web applications",
    price: "$1,000",
    description:
      "Give your team one place to track inquiries from first call to booked job.",
    includes: [
      "Private team sign-in",
      "Dashboard for one workflow",
      "Searchable customer records",
      "Status updates and job notes",
    ],
  },
  {
    id: "saas",
    title: "SaaS development",
    price: "$1,500",
    description:
      "Give your first customers a way to sign up, pay and use your product.",
    includes: [
      "Customer accounts and sign-in",
      "One core product feature",
      "Checkout for one subscription plan",
      "Deployment to your hosting account",
    ],
  },
  {
    id: "ai",
    title: "AI integrations",
    price: "$300",
    description:
      "Turn an incoming inquiry into a summary or a draft reply you can review.",
    includes: [
      "Connection to one existing tool",
      "One AI task using your examples",
      "Editable output before sending",
      "Testing with sample inquiries",
    ],
  },
  {
    id: "mobile",
    title: "Mobile applications",
    price: "$1,000",
    description: "Let crews log work from a phone while they’re still on site.",
    includes: [
      "Up to three screens for iOS and Android",
      "One task, such as a daily job log",
      "Photo capture and notes saved on device",
      "Test builds and source code",
    ],
  },
];

export function packageEmail(title: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(title + " inquiry")}&body=${encodeURIComponent(brief)}`;
}
