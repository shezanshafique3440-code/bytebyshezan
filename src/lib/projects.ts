export type CaseStudy = {
  problem: string[];
  built: string[];
  decisions: { title: string; detail: string }[];
  limits: string[];
  /** A guide on this site that explains the approach. */
  guide?: { title: string; slug: string };
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  tools: string;
  /** Shown on the homepage and the Hire me page. Keep this to two. */
  selected: boolean;
  /** A project gets its own page once this is filled in. */
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "marketplace-support-chatbot",
    // The client is not named. Keep their name, address and branding off the site.
    name: "Support chatbot for an online marketplace",
    description:
      "A chatbot that answers customer questions using only the store’s own content, and says so when the answer isn’t there.",
    tools: "Postgres and pgvector",
    selected: true,
    caseStudy: {
      problem: [
        "A general AI model doesn’t know a store’s own policies. Asked about a return, it may give a confident answer that sounds like a typical store and is wrong for this one.",
        "The brief had one strict rule: answer only from the store’s own content, and say so when the answer isn’t there.",
      ],
      built: [
        "A search over the store’s content that finds the passages closest to the customer’s question",
        "A check on how good the best match is, before any answer is written",
        "Answers written by an AI model from the matching passages",
        "A list of sources under each answer, so customers can check it for themselves",
        "An update job that compares each page with its previous version and processes only what changed",
      ],
      decisions: [
        {
          title: "Search by meaning and by keyword",
          detail:
            "Searching by meaning matches “send it back” with “returns”, but it can miss exact terms such as a model number. Keyword search is good at those, so I combined the two.",
        },
        {
          title: "Don’t call the model when nothing matches",
          detail:
            "A search nearly always returns something, even when nothing is relevant. If the best match scores too low, the customer gets a fixed reply written by a person. It can’t invent a policy.",
        },
        {
          title: "Split pages by heading",
          detail:
            "Each section stays together and keeps its title, so a passage still makes sense when it’s read alone.",
        },
        {
          title: "Keep everything in one database",
          detail:
            "Postgres with the pgvector extension holds the text, the products and the embeddings used to search by meaning.",
        },
      ],
      limits: [
        "It repeats what the store’s pages say. If a page is out of date, the answer will be too.",
        "The model can still misread a good passage. The checks reduce made-up answers, but don’t remove them.",
        "Questions such as “Where is my order?” can’t be answered from store pages. They need a secure connection to the order system.",
        "Refunds, complaints and anything involving money still need a clear route to a person.",
      ],
      guide: {
        title: "RAG explained with a real ecommerce example",
        slug: "rag-explained-ecommerce-example",
      },
    },
  },
  {
    slug: "ai-speed-radar-agent",
    name: "AI Speed Radar Agent",
    description: "A computer vision system for traffic and speed analysis.",
    tools: "FastAPI, YOLOv11, ByteTrack and Next.js",
    selected: true,
  },
  {
    slug: "mediscribe",
    name: "MediScribe",
    description:
      "Turns doctors’ notes into structured chart sections and suggests billing codes for review.",
    tools: "React and the Claude API",
    selected: false,
  },
  {
    slug: "engineer-cafe",
    name: "Engineer Cafe",
    description: "A website with WhatsApp ordering and table reservations.",
    tools: "Next.js and TypeScript",
    selected: false,
  },
];

export const selectedProjects = projects.filter(({ selected }) => selected);

export type ProjectWithCaseStudy = Project & { caseStudy: CaseStudy };

export const caseStudies = projects.filter(
  (project): project is ProjectWithCaseStudy => project.caseStudy !== undefined,
);
