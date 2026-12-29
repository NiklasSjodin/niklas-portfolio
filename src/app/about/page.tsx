import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Dumbbell, House, IceCreamCone } from "lucide-react";
import { Button } from "@/components/Button";
import { ContactBand } from "@/components/ContactBand";
import { Section } from "@/components/Section";
import { siteAvailability, siteContact } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Niklas Sjödin — backend engineer focused on .NET integrations, Azure Functions and dependable data flows.",
  alternates: { canonical: "/about" },
};

type Interest = {
  title: string;
  body: ReactNode;
  icon: typeof Dumbbell;
};

const interests: Interest[] = [
  {
    title: "Training",
    body: "Lifting weights is my break from the screen. No big goals, just showing up week after week and getting a little stronger as I go.",
    icon: Dumbbell,
  },
  {
    title: "Technology beyond work",
    body: (
      <>
        Smart home automation is what I experiment with most outside work.
        I enjoy finding clever ways to connect everyday devices with Home
        Assistant. I also build apps for home, like{" "}
        <Link href="/projects/home-inventory" className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent">
          Home Inventory
        </Link>
        , a local-first record of everything we own.
      </>
    ),
    icon: House,
  },
  {
    title: "A soft spot for ice cream",
    body: (
      <>
        Not everything has to be productive. I rate ice cream seriously enough
        that I built an app for it:{" "}
        <Link
          href="/projects/glass-atlas"
          className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
        >
          Glass Atlas
        </Link>
        .
      </>
    ),
    icon: IceCreamCone,
  },
];

export default function AboutPage() {
  return (
    <>
      <Section ariaLabelledBy="about-heading" className="pt-14 sm:pt-20">
        <div className="grid gap-14 md:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] md:items-center lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-20">
          <div>
            <h1
              id="about-heading"
              className="max-w-2xl font-display text-5xl leading-[0.95] tracking-[-0.035em] text-text text-balance sm:text-7xl"
            >
              A backend engineer, driven by curiosity.
            </h1>
            <div className="mt-10 max-w-2xl space-y-6 text-lg leading-relaxed text-text-muted">
              <p>
                I&rsquo;m Niklas, a software engineer
                focused on backend development and integrations in the .NET
                ecosystem. I like understanding how systems fit together and
                making them reliable, observable and simple to run.
              </p>
              <p>
                I&rsquo;m naturally curious and like learning by doing. Whether
                it&rsquo;s exploring a new technology, improving a development
                workflow or starting a side project, I enjoy the process just as
                much as the result.
              </p>
            </div>
          </div>

          <figure className="m-0 w-full max-w-[14rem] sm:max-w-sm md:max-w-none">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src="/niklas.jpg"
                alt="Portrait of Niklas Sjödin"
                fill
                priority
                sizes="(min-width: 1024px) 20rem, (min-width: 768px) 18rem, (min-width: 640px) 24rem, 14rem"
                className="object-cover"
              />
            </div>
          </figure>
        </div>
      </Section>

      <Section ariaLabelledBy="at-work-heading" className="band band-linen">
        <div className="max-w-2xl">
          <h2
            id="at-work-heading"
            className="font-display text-4xl leading-none tracking-[-0.03em] text-text sm:text-6xl"
          >
            At work
          </h2>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-text-muted">
            <p>
              I&rsquo;m a backend developer at Coop Sverige, working on the
              platform behind its digital campaigns and offers. It brings
              together data from external systems and makes it available through
              APIs.
            </p>
            <p>
              I&rsquo;ve built integrations that feed the platform: Azure
              Functions running on Linux, started by timers, HTTP requests or
              Service Bus messages. I&rsquo;ve also designed and built two of its
              APIs from the ground up. One serves offers to Coop.se, the Coop app
              and external services such as Matpriskollen. The other delivers
              content for campaign pages and other parts of Coop&rsquo;s digital
              platforms.
            </p>
            <p>
              I follow the work from first requirements to implementation,
              together with UX and the app and web teams. Day to day that means
              C# and .NET, Azure, xUnit tests and CI/CD pipelines in Azure
              DevOps.
            </p>
            <p>
              I like integrations that fail loudly, are easy to debug and are
              boring to operate.
            </p>
            <p>
              I also build internal tools for the people around me.{" "}
              <Link href="/projects/devops-wrapped" className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent">
                DevOps Wrapped
              </Link>{" "}
              and{" "}
              <Link href="/projects/backlog-wrapped" className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent">
                Backlog Wrapped
              </Link>{" "}
              turn a year of Azure DevOps and Jira activity into a recap a
              team can look back on and share.
            </p>
            <p>
              Before I became a developer I worked in retail for more than ten
              years, including three and a half as a department manager. I was
              responsible for dairy, frozen food, drinks and snacks, from
              ordering and stock to sales targets. That still shapes how I take
              ownership and work with other people.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-border pt-8">
            <p className="text-lg leading-relaxed text-text-muted">
              Roles and dates are on LinkedIn, which doubles as my CV.
            </p>
            <Button href={siteContact.linkedin} external>
              View my LinkedIn profile
              <ArrowUpRight aria-hidden size={16} />
            </Button>
            {siteAvailability ? (
              <p className="flex items-center gap-2 text-sm text-text-muted">
                <span aria-hidden className="size-2 rounded-full bg-accent" />
                {siteAvailability}
              </p>
            ) : null}
          </div>
        </div>
      </Section>

      <Section ariaLabelledBy="more-heading">
        <div className="max-w-2xl">
          <h2
            id="more-heading"
            className="font-display text-4xl leading-none tracking-[-0.03em] text-text text-balance sm:text-5xl"
          >
            A little more about me
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-text-muted">
            When I’m not working with code, you’ll probably find me doing one
            of a few things.
          </p>
        </div>

        <ul className="mt-12 grid border-t border-border lg:grid-cols-3 lg:gap-12 lg:border-t-0">
          {interests.map((interest, position) => {
            const Icon = interest.icon;
            const headingId = `interest-${position}`;

            return (
              <li
                key={interest.title}
                className="grid grid-cols-[auto_1fr] gap-6 border-b border-border py-10 sm:gap-8 lg:block lg:border-t lg:border-b-0 lg:py-0 lg:pt-8"
              >
                <span className="flex size-14 items-center justify-center rounded-full border border-border bg-surface text-accent">
                  <Icon aria-hidden size={24} strokeWidth={1.5} />
                </span>
                <div className="lg:mt-6">
                  <h3
                    id={headingId}
                    className="font-display text-2xl text-text sm:text-3xl"
                  >
                    {interest.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-text-muted">
                    {interest.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section ariaLabelledBy="curiosity-heading" className="band band-linen">
        <div className="max-w-3xl">
          <h2
            id="curiosity-heading"
            className="font-display text-3xl leading-[1.15] tracking-[-0.02em] text-text text-pretty sm:text-4xl"
          >
            I’m always interested in discovering something new, whether it’s a
            technical idea, a different way of thinking or something completely
            unrelated to software.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text-muted">
            I believe curiosity makes life more interesting — and makes us
            better at what we do.
          </p>
          <p className="mt-8 font-display text-2xl leading-snug text-text">
            Always learning. Always building.
            <br />
            Occasionally eating ice cream.
          </p>
        </div>
      </Section>

      <ContactBand title="Want to talk?">
        <p>Questions about my work, an idea, or just saying hello: the inbox is open.</p>
      </ContactBand>
    </>
  );
}