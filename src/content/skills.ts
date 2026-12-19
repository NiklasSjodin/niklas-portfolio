/** How I work, for the homepage: three principles, each with optional proof. */
export type Principle = {
  title: string;
  /** One or two sentences in my own voice. */
  body: string;
  /**
   * Optional evidence from a real project. Leave it out rather than invent
   * one; the homepage simply shows nothing there.
   */
  proof?: {
    text: string;
    /** Internal link to where the proof is written up. */
    href: string;
  };
};

export const principles: Principle[] = [
  {
    title: "Fail loudly",
    body: "An integration that quietly drops data is worse than one that stops. Errors should be obvious, and early.",
    proof: {
      text: "DevOps Wrapped’s team build stops with an error if a commit message or email address would end up in the output.",
      href: "/projects/devops-wrapped",
    },
  },
  {
    title: "Easy to debug",
    body: "Systems should be observable and simple to run, so it is easy to see what happened and why.",
  },
  {
    title: "Boring to operate",
    body: "Pipelines build, package and ship the work, so nobody has to think about it. Boring is the goal.",
    proof: {
      text: "DevOps Wrapped is packed by an Azure DevOps pipeline and installs with one command.",
      href: "/projects/devops-wrapped",
    },
  },
];

/** What I work with, listed under How I work on the homepage. */
export const skillGroups = [
  {
    label: "Every day",
    skills: [
      "C# / .NET",
      "Backend & APIs",
      "System integrations",
      "Azure Functions",
      "Azure DevOps (CI/CD)",
      "Docker",
      "Automated testing",
    ],
  },
  {
    label: "Also use",
    skills: ["SQL / PostgreSQL", "Next.js & TypeScript"],
  },
] as const;
