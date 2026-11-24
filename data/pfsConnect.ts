// All public PFS Connect copy lives here. The hub page, the six service pages,
// the FAQ and the JSON-LD are all generated from this one file so that they
// can never disagree.
//
// Editorial rules (from the launch brief):
//  - addressed to the client ("you") from "we"
//  - no prices or support-minute allowances
//  - only QuickBooks products are named; every other tool is a category

export const PFS_PATH = "/pfs-connect";

export const hero = {
  name: "PFS Connect",
  tagline: "The Right Tools. Connected. Supported.",
  definition:
    "PFS Connect is a technology solutions and implementation service from Paige Financial Services that helps businesses select, implement, integrate, migrate, and get the most out of their business software.",
  lead: "Business technology should make your life easier, not more complicated.",
  support: "Your business software should work for you, not the other way around.",
  cta: "Talk to us about your systems",
  secondaryCta: "See the six services",
};

export const promise = {
  title: "You don't need to figure it all out yourself",
  answer:
    "Whether you're implementing new software, moving from one accounting system to another, connecting your applications, or training your employees, PFS Connect helps you make the transition with confidence.",
  body: [
    "Choosing software, moving data, integrating applications, and training employees can be overwhelming. We help you navigate those challenges with practical solutions tailored to your business.",
    "We help you find the right tools, get them working together, and show your team how to use them.",
  ],
  promise:
    "We help you choose the right technology, connect your systems, train your team, and improve your operations, with PFS alongside you at every step.",
  signoff: "One connection. Better solutions. A partner who stays with you.",
  approach:
    "We don't believe every business needs the most expensive software. We believe every business needs the right software, configured properly, supported by sound processes, and understood by the people using it.",
  differentiators: [
    {
      title: "Practical",
      body: "We recommend solutions to the business problems you actually have.",
    },
    {
      title: "Vendor-neutral",
      body: "We recommend the right solution for you, not whichever product pays us. If we may receive referral compensation for a recommendation, we tell you.",
    },
    {
      title: "Educational",
      body: "We help you understand your systems instead of leaving you permanently dependent on us.",
    },
    {
      title: "Approachable",
      body: "Ask us anything without feeling intimidated by the technology.",
    },
    {
      title: "Connected",
      body: "We bring your software, your processes, and your people together.",
    },
  ],
};

export const whatWeDo = [
  { title: "Find the right solution", body: "We evaluate your needs and help you select software that fits your business." },
  { title: "Connect your systems", body: "We help integrate applications so information flows where it needs to go." },
  { title: "Move your data", body: "We plan and coordinate software migrations with a focus on data integrity and business continuity." },
  { title: "Train your team", body: "We provide practical, hands-on training so your employees know how to use the tools available to them." },
  { title: "Support your success", body: "We remain available to help troubleshoot issues, improve workflows, and identify new opportunities." },
];

export interface Table {
  caption: string;
  headers: [string, string] | [string, string, string];
  rows: string[][];
}

export interface ServiceDetailData {
  slug: string;
  anchor: string;
  num: string;
  title: string;
  /** Short label for cards / nav */
  short: string;
  quote: string;
  /** Answer-first sentence(s) that open the section */
  answer: string;
  /** SEO title/description for the dedicated page */
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  includedHeading: string;
  included: string[];
  exampleTitle: string;
  example: {
    paragraphs: string[];
    listIntro?: string;
    orderedList?: string[];
    closing?: string;
  };
  caveat?: string;
}

export const services: ServiceDetailData[] = [
  {
    slug: "software-solutions",
    anchor: "software-solutions",
    num: "01",
    title: "Software Solutions",
    short: "Software Solutions",
    quote: "Let's find the right tool for the job.",
    answer:
      "Outgrowing QuickBooks Online Plus doesn't automatically mean paying for a bigger system. We help you compare your options (adding an application, upgrading, or changing systems) and recommend the one that fits.",
    metaTitle: "Business Software Selection & QuickBooks Online Plus Alternatives",
    metaDescription:
      "Not sure whether to upgrade QuickBooks Online Plus? PFS Connect assesses your software and processes, compares options and costs, and recommends whether to add an application, upgrade, or change systems.",
    intro: [
      "Many small businesses use QuickBooks Online Plus because it meets their accounting needs. Eventually, however, they need capabilities that QBO Plus doesn't provide natively.",
      "The immediate temptation is to upgrade to QBO Advanced, Intuit Enterprise Suite, or another larger system. Sometimes that is the right decision. Other times, an integrated application can provide the missing functionality more economically.",
      "We help you evaluate your options.",
    ],
    includedHeading: "What's included",
    included: [
      "Assessing your existing software and business processes.",
      "Identifying limitations in your current system.",
      "Evaluating integrated applications.",
      "Comparing functionality, costs, and implementation requirements.",
      "Recommending whether to add an application, upgrade, or change systems.",
      "Helping you make informed purchasing decisions.",
    ],
    exampleTitle: "Example: a wholesale business that outgrew QBO Plus",
    example: {
      paragraphs: [
        "A wholesale business uses QBO Plus but struggles with inventory management.",
        "Rather than immediately recommending a more expensive accounting platform, we evaluate whether an inventory management application would meet the business's requirements.",
        "We can then help implement the solution, establish accounting workflows, and train the employees.",
      ],
    },
  },
  {
    slug: "setup-implementation",
    anchor: "setup-implementation",
    num: "02",
    title: "Setup & Implementation",
    short: "Setup & Implementation",
    quote: "We'll get it working the way your business works.",
    answer:
      "We configure your new software, set up your workflows, and make sure information flows into QuickBooks correctly, so you end up with a working accounting process, not just a working application.",
    metaTitle: "Software Setup & Implementation for QuickBooks Online",
    metaDescription:
      "Buying software is easy; implementing it properly is hard. PFS Connect configures applications, maps your chart of accounts, sets up workflows, and tests the integration with QuickBooks Online.",
    intro: [
      "Purchasing software is easy. Implementing it properly is where many businesses struggle.",
      "We help you configure applications, establish workflows, and make sure information flows into your accounting system correctly.",
    ],
    includedHeading: "What's included",
    included: [
      "Initial software configuration.",
      "Chart-of-accounts mapping.",
      "Customer and vendor setup.",
      "Product and inventory configuration.",
      "Application integration.",
      "User permissions and roles.",
      "Workflow design.",
      "Testing and validation.",
      "Implementation documentation.",
    ],
    exampleTitle: "Example: implementing a new inventory application",
    example: {
      paragraphs: ["A business purchases a new inventory application."],
      listIntro: "We help configure:",
      orderedList: [
        "Inventory items and categories.",
        "Income and expense account mappings.",
        "Inventory asset accounts.",
        "Cost-of-goods-sold accounts.",
        "Inventory adjustments.",
        "The integration with QuickBooks Online.",
        "Procedures for reconciling inventory activity.",
      ],
      closing:
        "You get more than a working application. You get an accounting process that supports accurate financial reporting.",
    },
  },
  {
    slug: "migration",
    anchor: "migration",
    num: "03",
    title: "Migration",
    short: "Migration",
    quote: "Moving systems doesn't have to mean starting over.",
    answer:
      "Yes, we can help you move to a new system, for example from QuickBooks Desktop to QuickBooks Online. We follow a structured seven-phase process that focuses on data integrity and business continuity.",
    metaTitle: "QuickBooks Desktop to QuickBooks Online Migration",
    metaDescription:
      "Moving from QuickBooks Desktop to QuickBooks Online, or between accounting systems? PFS Connect runs a structured seven-phase migration: assess, plan, prepare, migrate, validate, train, support.",
    intro: [
      "Businesses frequently need to move from one accounting or operational platform to another.",
      "These projects can be intimidating because you may worry about losing historical data, disrupting operations, or creating inaccurate financial records. We provide a structured migration service so you know what happens at every stage.",
    ],
    includedHeading: "Projects we can help with",
    included: [
      "QuickBooks Desktop to QuickBooks Online.",
      "Moving between QuickBooks Online subscriptions or configurations.",
      "Migrating accounting data to another supported platform.",
      "Moving from spreadsheets to an accounting application.",
      "Migrating customer, vendor, product, and inventory records.",
      "Transitioning to new payroll or operational software.",
      "Connecting a newly adopted application to an existing QuickBooks Online environment.",
    ],
    exampleTitle: "Our migration process",
    example: {
      paragraphs: [
        "Every migration follows the same seven phases, so you always know where the project stands.",
      ],
    },
    caveat:
      "Not every application supports every type of migration. We establish the project's scope and technical requirements before we accept the engagement.",
  },
  {
    slug: "training",
    anchor: "training",
    num: "04",
    title: "Training & Education",
    short: "Training & Education",
    quote: "We don't just install the software. We teach you how to use it.",
    answer:
      "Yes, we train your people. We provide hands-on training for owners, managers, bookkeepers, and administrative employees, covering QuickBooks, your other applications, and the business processes around them.",
    metaTitle: "QuickBooks Training for Employees & Business Software Education",
    metaDescription:
      "Hands-on QuickBooks Online training for owners, managers, bookkeepers, and staff, plus application-specific and business-process training, delivered one-on-one, to teams, or as recorded walkthroughs.",
    intro: [
      "Training is an important part of how we work. Many software implementations fail to deliver their full value because employees don't understand the new workflows.",
      "We provide hands-on training for owners, managers, bookkeepers, and administrative employees.",
    ],
    includedHeading: "Training categories",
    included: [],
    exampleTitle: "Training formats",
    example: { paragraphs: [] },
  },
  {
    slug: "integration-automation",
    anchor: "integration-automation",
    num: "05",
    title: "Integration & Automation",
    short: "Integration & Automation",
    quote: "Make your systems work together.",
    answer:
      "If you spend hours moving information between applications, we can help. We find the manual work, evaluate integrations, and set up practical, maintainable automation that connects your systems to QuickBooks.",
    metaTitle: "Connect Your Business Apps to QuickBooks: Integration & Automation",
    metaDescription:
      "Connect e-commerce sales, inventory, payroll, CRM and accounts payable to QuickBooks. PFS Connect identifies repetitive manual work and implements practical integrations and automation.",
    intro: [
      "You may have perfectly adequate software and still spend hours manually moving information between applications. This is where connecting your systems can create substantial value for a growing business.",
      "We identify and implement practical integrations to reduce repetitive work and improve information flow.",
    ],
    includedHeading: "Our role in an integration",
    included: [
      "Document the current workflow.",
      "Identify unnecessary manual work.",
      "Evaluate available integrations.",
      "Configure the selected solution.",
      "Test the workflow.",
      "Document exception handling.",
      "Train the employees.",
      "Review the results.",
    ],
    exampleTitle: "Common problems and how we approach them",
    example: { paragraphs: [] },
    caveat:
      "We prioritize practical, maintainable automation rather than adding complexity for its own sake.",
  },
  {
    slug: "ongoing-support",
    anchor: "ongoing-support",
    num: "06",
    title: "Ongoing Support",
    short: "Ongoing Support",
    quote: "We're still here after implementation.",
    answer:
      "Yes, we stay with you after go-live. Support comes as a monthly plan or a prepaid block of hours, with clear boundaries about what is covered.",
    metaTitle: "Ongoing QuickBooks & Business Software Support",
    metaDescription:
      "Help months after implementation: new employees, changed workflows, integration errors, software updates. PFS Connect offers support as a monthly plan or a prepaid block of hours.",
    intro: [
      "You often need help months after implementation, when an employee leaves, a workflow changes, an integration fails, or the business adds a new application.",
      "We offer structured support so you have someone to call.",
    ],
    includedHeading: "Support services",
    included: [
      "Software usage questions.",
      "Troubleshooting and workflow assistance.",
      "New employee training.",
      "Assistance with application configuration.",
      "Reviewing integration errors.",
      "Helping you understand software updates.",
      "Periodic system reviews.",
      "Identifying additional automation opportunities.",
    ],
    exampleTitle: "How support is packaged",
    example: {
      paragraphs: [
        "Support is available as a monthly plan or as a prepaid block of hours. For some clients, a prepaid block is a better starting point than a monthly subscription.",
        "Support covers a defined amount of time, not unlimited assistance. Additional work is billed separately, and unused time does not carry over unless your written agreement says it does.",
      ],
    },
    caveat:
      "Support has clear boundaries. We distinguish routine assistance from substantial implementation work, custom development, and vendor-level technical support.",
  },
];

// ── Detail tables / blocks ─────────────────────────────────────────────────

export const migrationPhases: Table = {
  caption: "The seven phases of a PFS Connect migration",
  headers: ["Phase", "What we do"],
  rows: [
    ["1. Assess", "Understand the existing system, data, and business requirements."],
    ["2. Plan", "Establish scope, timeline, responsibilities, and conversion strategy."],
    ["3. Prepare", "Clean and organize data before migration."],
    ["4. Migrate", "Perform or coordinate the data conversion."],
    ["5. Validate", "Reconcile balances, records, and key reports."],
    ["6. Train", "Teach employees how to use the new system."],
    ["7. Support", "Help you through the transition and initial operating period."],
  ],
};

export const trainingCategories = [
  {
    id: "quickbooks",
    label: "QuickBooks training",
    answer: "Learn to run QuickBooks Online with confidence.",
    items: [
      "QBO navigation and setup.",
      "Customer and vendor workflows.",
      "Bank feeds and reconciliations.",
      "Accounts payable and receivable.",
      "Financial reporting.",
      "Month-end procedures.",
    ],
  },
  {
    id: "applications",
    label: "Application-specific training",
    answer: "Get your team fluent in the applications connected to QuickBooks.",
    items: [
      "Inventory management.",
      "Bill approval workflows.",
      "Receipt and invoice capture.",
      "E-commerce integrations.",
      "CRM and customer management.",
      "Cash-flow forecasting.",
      "Management reporting.",
    ],
  },
  {
    id: "process",
    label: "Business process training",
    answer: "Understand how the work flows, and who owns each step.",
    items: [
      "How transactions move through the business.",
      "Who is responsible for each step.",
      "How to identify and correct common errors.",
      "How software activity affects the financial statements.",
      "When to escalate an issue to PFS.",
    ],
  },
];

export const trainingFormats: Table = {
  caption: "PFS Connect training formats",
  headers: ["Format", "Best use"],
  rows: [
    ["Individual training", "Business owners and key employees"],
    ["Team training", "Employees sharing a workflow"],
    ["Recorded walkthroughs", "Repeatable tasks and employee onboarding"],
    ["Written procedures", "Standardizing recurring activities"],
    ["Follow-up sessions", "Addressing questions after implementation"],
  ],
};

export const problemSolution: Table = {
  caption: "Common business problems and how PFS Connect approaches them",
  headers: ["Business problem", "Potential solution"],
  rows: [
    ["Online sales don't reconcile easily to QuickBooks Online", "Evaluate an e-commerce accounting integration"],
    ["Inventory records don't match accounting records", "Integrate inventory software and establish reconciliation procedures"],
    ["Vendor invoices are manually entered", "Implement document capture and accounts payable automation"],
    ["Employee time must be entered into payroll manually", "Evaluate compatible time-tracking and payroll integrations"],
    ["Management reports require combining several companies' financials", "Implement a multi-entity reporting tool"],
    ["Customer information is duplicated across systems", "Evaluate CRM and accounting integrations"],
  ],
};

export const problemAreas = [
  "Inventory and manufacturing",
  "Accounts payable automation",
  "Receipt and document capture",
  "E-commerce accounting",
  "CRM and customer workflows",
  "Payroll and HR",
  "Multi-company reporting",
  "Financial reporting and KPIs",
  "Cash-flow forecasting",
];

// ── How working with us goes ───────────────────────────────────────────────

export const steps = [
  {
    n: 1,
    title: "Discover",
    summary: "We start by listening.",
    body: "We ask:",
    list: [
      "What isn't working?",
      "What are your employees doing manually?",
      "Which systems are you currently using?",
      "What information needs to move between systems?",
      "What would a successful outcome look like?",
    ],
  },
  {
    n: 2,
    title: "Assess",
    summary: "We review your software, processes, and requirements.",
    body: "Then we determine whether the problem can be solved by:",
    list: [
      "Better use of your existing software.",
      "Adding an integrated application.",
      "Implementing an integration.",
      "Changing the workflow.",
      "Upgrading the accounting platform.",
      "Migrating to a different system.",
    ],
  },
  {
    n: 3,
    title: "Recommend",
    summary: "We present the recommended solution.",
    body: "You see the alternatives, costs, limitations, and implementation requirements. If we may receive referral compensation for a recommendation, we disclose that relationship to you.",
    list: [],
  },
  {
    n: 4,
    title: "Implement",
    summary: "We complete the agreed work.",
    body: "That means the setup, migration, integration, and testing work we agreed on.",
    list: [],
  },
  {
    n: 5,
    title: "Train",
    summary: "We make sure your team is ready.",
    body: "You and your employees understand the new system and know how to perform your responsibilities.",
    list: [],
  },
  {
    n: 6,
    title: "Support",
    summary: "We stay available.",
    body: "We provide follow-up assistance and, if it makes sense for you, an ongoing support plan.",
    list: [],
  },
  {
    n: 7,
    title: "Optimize",
    summary: "We keep improving.",
    body: "We periodically review your system to identify improvements, additional integrations, and training needs.",
    list: [],
  },
];

// ── Pricing in principle (NO amounts) ──────────────────────────────────────

export const pricing = {
  answer:
    "We keep pricing simple. Assessments and projects are quoted as fixed fees, and ongoing help is a monthly plan or prepaid hours.",
  table: {
    caption: "How PFS Connect engagements are priced",
    headers: ["Engagement", "Pricing approach", "Example"],
    rows: [
      ["Software assessment", "Fixed fee", "Evaluate whether you need an inventory application"],
      ["Implementation or migration", "Fixed fee based on scope", "Configure a new application and map its accounting workflow"],
      ["Ongoing assistance", "Monthly subscription or prepaid hours", "Help employees use the system and resolve routine issues"],
    ],
  } as Table,
  notes: [
    "For larger projects, we begin with a paid discovery phase before committing to a fixed price. That way we understand the data quality, technical limitations, and complexity involved before we agree on scope.",
    "Software subscriptions are generally separate from our professional-service fees.",
  ],
};

// ── Fit with Paige Financial Services ──────────────────────────────────────

export const fit = {
  answer:
    "PFS Connect is not just another software reseller. It's the service that helps you make your business systems work better across your entire relationship with Paige Financial Services.",
  note: "It also creates a natural introduction to other PFS services when you need more than technology support.",
  table: {
    caption: "How PFS Connect works alongside other Paige Financial Services",
    headers: ["PFS service", "What it does", "How PFS Connect supports it"],
    rows: [
      ["Bookkeeping", "Accurate, timely financial records", "Improves accounting workflows and integrations"],
      ["Payroll", "Accurate payroll processing", "Helps configure and support payroll-related applications"],
      ["Tax preparation", "Tax compliance and filing", "Helps maintain reliable records and tax workpapers"],
      ["Tax planning and consulting", "Planning and decision support", "Implements tools supporting projections and reporting"],
      ["Business advisory", "Cash flow, profitability, and operations", "Adds reporting, forecasting, and workflow solutions"],
      ["Compliance", "Business obligations and deadlines", "Helps organize systems, records, and recurring workflows"],
      ["PFS Connect", "Software, implementation, migration, integration, and training", "Connects the technology supporting all these services"],
    ],
  } as Table,
};

// ── FAQ (visible text == FAQPage JSON-LD) ──────────────────────────────────

export const faq: { q: string; a: string }[] = [
  {
    q: "What is PFS Connect?",
    a: "PFS Connect is a technology solutions and implementation service from Paige Financial Services. We help businesses select, implement, integrate, migrate, and get the most out of their business software, and we train your people to use it.",
  },
  {
    q: "Do I have to upgrade from QuickBooks Online Plus to get a feature it's missing?",
    a: "Not necessarily. Sometimes upgrading to QuickBooks Online Advanced or Intuit Enterprise Suite is the right decision. Other times an integrated application can provide the missing functionality more economically. We compare functionality, costs, and implementation requirements, then recommend whether to add an application, upgrade, or change systems.",
  },
  {
    q: "Can you help me move from QuickBooks Desktop to QuickBooks Online?",
    a: "Yes. QuickBooks Desktop to QuickBooks Online is one of the migrations we help with. We follow a seven-phase process: assess, plan, prepare, migrate, validate, train, and support. Not every application supports every type of migration, so we establish the project's scope and technical requirements before we accept the engagement.",
  },
  {
    q: "What happens to my historical data in a migration?",
    a: "We plan migrations with a focus on data integrity and business continuity. We clean and organize your data before the move, then reconcile balances, records, and key reports to validate the result. What can be converted depends on the systems involved, which is why we define the scope and technical requirements up front.",
  },
  {
    q: "Can you connect my online store, inventory, payroll, or CRM to QuickBooks?",
    a: "Often, yes. We evaluate integrations for e-commerce sales, inventory, accounts payable and document capture, time tracking and payroll, multi-company reporting, and CRM. We document your current workflow, evaluate available integrations, configure and test the solution, and document how exceptions are handled.",
  },
  {
    q: "Will you train my employees?",
    a: "Yes. We provide hands-on training for owners, managers, bookkeepers, and administrative employees: QuickBooks training, application-specific training, and business-process training. Formats include individual and team sessions, recorded walkthroughs, written procedures, and follow-up sessions.",
  },
  {
    q: "What happens after the implementation is finished?",
    a: "We stay available. You can add a monthly support plan or a prepaid block of hours for questions, troubleshooting, new-employee training, reviewing integration errors, and periodic system reviews. Support has clear boundaries: routine assistance is different from substantial implementation work, custom development, and vendor-level technical support.",
  },
  {
    q: "How are PFS Connect projects priced?",
    a: "Software assessments are a fixed fee. Implementations and migrations are a fixed fee based on scope. Ongoing assistance is a monthly subscription or prepaid hours. For larger projects, we start with a paid discovery phase before committing to a fixed price.",
  },
  {
    q: "Are software subscriptions included in your fees?",
    a: "Software subscriptions are generally separate from our professional-service fees.",
  },
  {
    q: "Do you receive compensation for the software you recommend?",
    a: "We recommend the right solution for your business, not whichever product pays us. If we may receive referral compensation for a recommendation, we disclose that relationship to you.",
  },
  {
    q: "Which businesses is PFS Connect for?",
    a: "It suits businesses that have outgrown the capabilities of their current software, are moving from one system to another, or spend hours moving information between applications by hand. Many of the businesses we help use QuickBooks Online Plus.",
  },
  {
    q: "How do I get started?",
    a: "Contact us and tell us what isn't working. We begin with a discovery conversation about your current systems, what your employees are doing manually, what information needs to move between systems, and what a successful outcome would look like.",
  },
];

// ── Images ─────────────────────────────────────────────────────────────────
// Placeholders pending rights confirmation. To swap, replace the file and
// update the dimensions here.
export const images = {
  hero: {
    src: "/images/pfs-connect/advisor-cafe-owner.jpg",
    width: 1536,
    height: 1024,
    alt: "An advisor pointing at a tablet while sitting with a café owner in an apron, with a laptop open on the table, reviewing business software together.",
  },
  approach: {
    src: "/images/pfs-connect/advisor-two-owners.jpg",
    width: 1400,
    height: 876,
    alt: "An advisor leans over a laptop pointing at the screen while two shop owners in aprons look on and take notes.",
  },
};

export const closing = {
  title: "Let's make your systems work better for you.",
  body: "Tell us what isn't working. We'll help you find the right tools, get them working together, and show your team how to use them.",
};

// One-line summaries for the short hub page (full copy lives on each page).
export const serviceBlurbs: Record<string, string> = {
  "software-solutions": "Not sure whether to add an app, upgrade QuickBooks, or switch? We compare your options and recommend one.",
  "setup-implementation": "We configure your software and map your accounts so your data flows into QuickBooks correctly.",
  migration: "Move from QuickBooks Desktop to Online, or between systems, in seven clear phases.",
  training: "Hands-on training for owners, managers, bookkeepers, and staff.",
  "integration-automation": "Stop re-typing data. We connect your apps and automate the repetitive work.",
  "ongoing-support": "Help after go-live, as a monthly plan or a prepaid block of hours.",
};

// FAQ shown on the hub (the full list lives on /pfs-connect/faq).
export const hubFaqCount = 5;
export const hubFaq = faq.slice(0, hubFaqCount);

// Secondary pages that sit next to the six service pages.
export const infoPages = [
  { slug: "how-it-works", title: "How working with us goes", short: "How it works" },
  { slug: "problems-we-solve", title: "Problems we solve", short: "Problems we solve" },
  { slug: "pricing", title: "How engagements are priced", short: "Pricing" },
  { slug: "faq", title: "Frequently asked questions", short: "FAQ" },
] as const;

export const sectionNav = [
  { id: "services", label: "Services" },
  { id: "how-it-works", label: "How it works" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];
