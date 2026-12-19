import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Dumbbell, House, IceCreamCone } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Masthead } from "@/components/Masthead";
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
        <Link href="/projects/home-inventory" className="link">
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
        <Link href="/projects/glass-atlas" className="link">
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
      <section aria-labelledby="about-heading">
        <Masthead
          id="about-heading"
          size="lg"
          title="A backend engineer, driven by curiosity."
          intro={
            <p>
              I&rsquo;m Niklas, a software engineer focused on backend
              development and integrations in the .NET ecosystem. I like
              understanding how systems fit together and making them reliable,
              observable and simple to run.
            </p>
          }
        />
        <Container className="grid gap-10 py-14 sm:py-20 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-16 lg:grid-cols-[19rem_minmax(0,1fr)]">
          {/* Duotone: a greyscale photo screened onto ink stays inside the palette. */}
          <figure className="m-0 w-48 sm:w-56 md:w-full">
            <div className="relative aspect-[3/4] overflow-hidden bg-ink">
              <Image
                src="/niklas.jpg"
                alt="Portrait of Niklas Sjödin"
                fill
                priority
                sizes="(min-width: 1024px) 19rem, (min-width: 768px) 16rem, 14rem"
                className="object-cover mix-blend-screen grayscale contrast-125"
              />
            </div>
          </figure>
          <p className="max-w-[24ch] self-end text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
            I&rsquo;m naturally curious and like learning by doing. Whether
            it&rsquo;s a new technology, a better workflow or a side project, I
            enjoy the process as much as the result.
          </p>
        </Container>
      </section>

      <section aria-labelledby="at-work-heading" className="on-ink bg-ink py-14 text-frost sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
          <h2
            id="at-work-heading"
            className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.92] font-bold tracking-[-0.045em]"
          >
            At work
          </h2>
          <div className="max-w-[40rem] space-y-5 text-lg leading-[1.7]">
            <p className="text-2xl leading-snug font-semibold tracking-[-0.02em]">
              I build integrations that move and process data between systems.
            </p>
            <p>
              Day to day that means C# and .NET, Azure Functions, CI/CD
              pipelines in Azure DevOps and containerised services running on
              Linux.
            </p>
            <p>
              I like integrations that fail loudly, are easy to debug and are
              boring to operate.
            </p>
            <p>
              I also build internal tools for the people around me.{" "}
              <Link href="/projects/devops-wrapped" className="font-semibold underline decoration-signal decoration-[0.14em] underline-offset-[0.2em] hover:decoration-[0.3em]">
                DevOps Wrapped
              </Link>{" "}
              and{" "}
              <Link href="/projects/backlog-wrapped" className="font-semibold underline decoration-signal decoration-[0.14em] underline-offset-[0.2em] hover:decoration-[0.3em]">
                Backlog Wrapped
              </Link>{" "}
              turn a year of Azure DevOps and Jira activity into a recap a team
              can look back on and share.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t-2 border-frost/25 pt-8">
              <p>Roles and dates are on LinkedIn, which doubles as my CV.</p>
              <Button href={siteContact.linkedin} external variant="signal">
                View my LinkedIn profile
              </Button>
              {siteAvailability ? (
                <p className="flex items-center gap-2 font-medium">
                  <span aria-hidden className="size-2.5 bg-signal" />
                  {siteAvailability}
                </p>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      <Section ariaLabelledBy="more-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
          <div>
            <h2
              id="more-heading"
              className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.92] font-bold tracking-[-0.045em] text-balance"
            >
              A little more about me
            </h2>
            <p className="mt-5 max-w-[30ch] text-lg leading-relaxed">
              When I&rsquo;m not working with code, you&rsquo;ll probably find
              me doing one of a few things.
            </p>
          </div>

          <ul className="border-t-2 border-ink">
            {interests.map((interest, position) => {
              const Icon = interest.icon;
              const headingId = `interest-${position}`;

              return (
                <li
                  key={interest.title}
                  aria-labelledby={headingId}
                  className="grid grid-cols-[auto_1fr] gap-5 border-b-2 border-ink py-8 sm:gap-8 sm:py-10"
                >
                  <span className="flex size-14 items-center justify-center bg-ink text-frost">
                    <Icon aria-hidden size={26} strokeWidth={2} />
                  </span>
                  <div className="max-w-[38rem]">
                    <h3 id={headingId} className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                      {interest.title}
                    </h3>
                    <p className="mt-3 text-lg leading-relaxed">{interest.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section ariaLabelledBy="curiosity-heading" className="pt-0 sm:pt-0">
        <h2
          id="curiosity-heading"
          className="max-w-[26ch] text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance"
        >
          I&rsquo;m always interested in discovering something new, whether
          it&rsquo;s a technical idea, a different way of thinking or something
          completely unrelated to software.
        </h2>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed">
          I believe curiosity makes life more interesting, and makes us better
          at what we do.
        </p>
        <p className="mt-10 inline-block bg-signal px-4 py-3 text-xl leading-snug font-bold sm:text-2xl">
          Always learning. Always building. Occasionally eating ice cream.
        </p>
      </Section>
    </>
  );
}
