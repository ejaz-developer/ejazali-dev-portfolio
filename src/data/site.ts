export const site = {
  name: "Ejaz Ali",
  email: "ejaz@helloejaz.site",
  description:
    "I’m Ejaz Ali, a freelance full-stack developer in Pakistan. I build custom business software, automate workflows and fix or extend web and mobile apps.",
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

export const emailLink = `mailto:${site.email}`;
export const role = "Independent Web, Mobile & AI Developer";

export const services = [
  {
    id: "business-websites-automation",
    title: "Business Websites & Automation",
    description:
      "Give customers an easier way to book or request a quote. I connect your website to the tools you use to follow up.",
    problem:
      "A customer messages you on WhatsApp, emails a photo and calls to check the date. Your team still has to ask for an address and copy everything into a spreadsheet.",
    solutions: [
      "A business website or landing page with a clear next step on every screen",
      "Quote forms that collect measurements, photos and contact details together",
      "Appointment requests with availability checks and email confirmations",
      "An internal dashboard that tracks customers, enquiries and the next follow-up",
      "Business workflow automation that sends details to Google Sheets, email or your CRM",
    ],
    example:
      "For a tour operator, I could collect dates, group size and budget in one form, create a row in the team’s booking sheet and flag requests that still need a reply.",
    delivery:
      "For that booking flow, you’d get a mobile-friendly form, a connected sheet, a test enquiry and instructions for changing the questions.",
    project: "record-keeper",
    evidence: "See how I brought sales and payments together in RecordKeeper.",
    action: "Improve My Business",
  },
  {
    id: "ai-integration",
    title: "AI Integration",
    seoTitle: "AI Integration Developer for Business Workflows",
    description:
      "Turn recordings into notes or pull details from documents. I add AI to your existing tools and give you a way to check the results.",
    problem:
      "If every supplier sends a different invoice format, someone has to read each file and retype the same details. If the format is always identical, a simple import may be enough.",
    solutions: [
      "Extract dates, totals and references from documents for review",
      "Transcribe voice notes into editable text",
      "Suggest revisions and explain writing mistakes inside an app",
      "Search documents by meaning and compare text or images against a brief",
    ],
    example:
      "A purchasing team could upload an invoice, compare suggested values with the original and approve them before they reach the accounts sheet. AI can misread a number, so the person reviewing it stays in control.",
    delivery:
      "For an extraction feature, I’d deliver the upload and review screens, a connection to the AI provider, tests with agreed sample files and notes on limitations and usage fees.",
    project: "mellifra",
    evidence:
      "See how Mellifra pairs speech transcription with feedback a learner can check.",
    action: "Discuss an AI Feature",
  },
  {
    id: "product-rescue",
    title: "Product Rescue & Improvements",
    seoTitle: "AI-Built App Fixes & Product Improvements",
    description:
      "Stuck with an AI-built app or a feature that keeps breaking? I trace the issue, keep what works and fix the part blocking your users.",
    problem:
      "Your demo works on your laptop, but new users can’t sign in, saved changes disappear or an API fails after deployment. You need to know what’s wrong before deciding how much to change.",
    solutions: [
      "Review AI-generated code and reproduce bugs with a clear test case",
      "Repair sign-in, database queries and API integrations",
      "Add a missing feature or fix a screen that’s awkward on mobile",
      "Investigate slow pages, failed builds and deployment issues",
    ],
    example:
      "If a dashboard goes blank after refresh, I’d follow one record from the save button to the database and back. That tells us whether the fix belongs in the screen, the permissions or the query.",
    delivery:
      "For a targeted fix, you’d get a summary of the cause, the code change, steps to verify it and deployment notes. If the cause is unclear, we can quote a diagnostic review first.",
    project: "cogni-click",
    evidence:
      "Explore the image analysis and saved comparisons I built into CogniClick.",
    action: "Get Help With My App",
  },
  {
    id: "web-mobile-mvp-development",
    title: "Web & Mobile MVP Development",
    description:
      "When you know who you’re building for, I help you choose the smallest web or mobile product that lets real users test the idea.",
    problem:
      "You have a long feature list and one question that matters first. Will someone use the product to complete a specific task and come back to do it again?",
    solutions: [
      "A clickable mobile prototype or a working first version of a custom web app",
      "Sign-in, a database and a backend for a first SaaS release",
      "A dashboard and the core action users need to try",
      "An AI feature when it’s central to the idea you want to test",
    ],
    example:
      "For a voice journal, I’d test whether people can record a thought, find it again and edit the transcript. Shared folders and subscriptions could wait until we learn how people use it.",
    delivery:
      "We’ll agree on a platform and a testable workflow. You’ll get a preview or test build, the agreed features, source code and a short guide for running the first user test.",
    project: "audiothought",
    evidence: "See the voice-to-notes workflow I’m developing in AudioThought.",
    action: "Discuss My Product Idea",
  },
] as const;
