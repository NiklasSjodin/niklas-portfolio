import type { Project } from "@/types/project";

/**
 * Portfolio projects, in the order they appear on `/projects`.
 *
 * To replace a sample: edit the fields, set `sample` to false, delete
 * `outline`, and add `links` only when a real repository or demo exists.
 * Samples are only shown locally; production builds leave them out.
 * Screenshots go in `public/projects/<slug>/` and are listed in `images`.
 * Notes can reference a project by putting its slug in `relatedProjects`.
 * Unknown slugs are ignored.
 */
/** Projects shown under "From the workshop" on the homepage, in this order. */
export const projects: readonly Project[] = [
  {
    slug: "devops-wrapped",
    title: "DevOps Wrapped",
    summary:
      "A Spotify Wrapped-style year in review for Azure DevOps that turns commits, pull requests and pipeline runs into an animated story and shareable cards.",
    metaDescription:
      "Turns a developer’s year in Azure DevOps into an animated story and shareable cards. A C# .NET tool fetches the data; the browser does the rest.",
    description:
      "DevOps Wrapped turns a developer’s year in Azure DevOps into an animated story of about 13 slides and a studio of shareable cards. A C# .NET tool fetches the data locally, and a framework-free web page computes everything in the browser.",
    status: "completed",
    context: "work",
    year: 2026,
    role: "Idea, design and development",
    outcome:
      "In use. Anyone in the organization can install it as an app from the Company Portal, or with one command from the internal package feed.",
    sample: false,
    tags: ["dotnet", "csharp", "javascript", "azure-devops", "privacy"],
    stack: ["C#", ".NET", "JavaScript", "Azure DevOps"],
    images: [
      {
        src: "/projects/devops-wrapped/hero.jpg",
        alt: "DevOps Wrapped, a year in review for Azure DevOps: the four share cards for a fictional Alex Example. A Bento grid with 784 commits and a 17-day streak, a receipt totalling 1,223, terminal output with a monthly histogram, and a legendary trading card rated 83.",
        width: 2000,
        height: 1125,
        caption:
          "The four card designs from the real tool, filled with made-up numbers for a made-up user. Real cards run on work data, which stays where it is.",
      },
    ],
    sections: [
      {
        heading: "What it does",
        body: "Spotify Wrapped and GitHub Wrapped make a year of activity fun to look back on. DevOps Wrapped does the same for Azure DevOps. The tool signs in with the developer’s existing credentials and collects their own commits, pull requests, pipeline runs and work items for the year, across every repository they can access. Then it opens a story in the browser.\n\nThe story runs through about 13 slides: total commits and the best month, the first commit of the year, a code clock with night-owl and early-bird counts, the longest streak (weekends forgiven), the biggest day, the home repository, pull requests and median time to merge, the PR buddy you swapped the most reviews with, and pipelines and work items. Slides without data hide themselves. It ends with a developer personality chosen from the patterns above, such as Night Owl, Rapid Merger or Steady Shipper.",
        image: {
          src: "/projects/devops-wrapped/story.jpg",
          alt: "Three DevOps Wrapped story slides: 982 commits across 16 repos with a monthly bar chart peaking in October, a code clock peaking at 16:00 with counts for late nights, weekends and lunch, and the developer personality The Merge Machine with a touch of Refactorer.",
          width: 1518,
          height: 792,
          caption: "Three slides from the real story, shown with made-up numbers.",
        },
      },
      {
        heading: "Cards worth sharing",
        body: "The last step is a studio. You pick a card design and a colour, then save or share it as a 1080 × 1920 image. There are four designs: a Bento grid of tiles with a contribution heatmap, the year printed as a grocery receipt, the year as terminal output, and a trading card with five ratings, an overall score, a rarity tier and a signature move based on the persona.",
      },
      {
        heading: "Private by design",
        body: "Everything is fetched to and stored on the developer’s own machine, the page only opens on localhost, nothing is sent to a server, and no credentials are saved. The tool reuses an existing sign-in from the Azure CLI, Visual Studio or a personal access token.\n\nBecause it runs with each person’s own credentials, everyone sees only their own year. There is no team view that combines several people’s data.",
        image: {
          src: "/projects/devops-wrapped/terminal.jpg",
          alt: "The tool’s terminal output: signed in via Azure CLI, the organisation and time zone, then 9 projects, 121 repositories, 181 pull requests created, 982 commits, 20 of 21 reviews voted on and 93 pipeline runs, saved to a data file in the user’s own folder.",
          width: 2400,
          height: 1360,
          caption:
            "What the fetcher prints while it runs. A mock-up of the real output with made-up numbers; the organisation, name, email and user folder are placeholders.",
        },
      },
      {
        heading: "How it is built",
        body: "The fetcher is a C# command-line tool on .NET 8, shipped as a dotnet tool. It calls the Azure DevOps REST APIs for Git, pull requests, builds, work items and identities, and serves the web page from files embedded in the tool on a localhost-only HTTP listener.\n\nThe front end is plain HTML, CSS and JavaScript with no framework. All statistics, wording and the personality are computed in the browser from the raw data, so the copy can change without fetching again. Fonts are bundled, so the page makes no third-party requests, and cards are exported with an HTML-to-image library.\n\nAnyone in the organization can install it as an app from the Company Portal, with no terminal needed. An Azure DevOps pipeline also packs the tool and publishes it to a private package feed, so it can still be installed with one command.",
      },
      {
        heading: "Where it stands",
        body: "Version 1 is done and live in the Company Portal, now at 1.0.7, where anyone in the organization can install it as an app. It comes with a user guide covering setup, troubleshooting and common questions. Releases since launch have fixed what real use turned up: layout clipping and install problems on a colleague’s machine.\n\nNext year’s list includes a year-over-year comparison, top collaborators and a languages slide. Still to check: macOS and Linux, and an install on a completely clean machine. The code is internal, so there is no public repository.",
      },
    ],
  },
  {
    slug: "backlog-wrapped",
    title: "Backlog Wrapped",
    summary:
      "A Wrapped-style year in review for product owners and their team that turns a year of Jira activity into a tap-through story, team awards and shareable cards.",
    metaDescription:
      "Turns a year of Jira activity into a story-style recap for product owners, analysts and their team. A .NET tool computes everything locally.",
    description:
      "Backlog Wrapped turns a year of Jira activity into a story-style recap for product owners, analysts and their team, with an optional link to the code in Azure DevOps. A .NET tool fetches and computes everything locally, and a framework-free page presents it.",
    status: "completed",
    context: "work",
    year: 2026,
    role: "Idea, design and development",
    outcome:
      "Used by a cross-functional team of product owners, a business analyst and a developer. Version 1.0.12 is on the internal feed.",
    sample: false,
    tags: ["dotnet", "csharp", "javascript", "jira", "azure-devops"],
    stack: ["C#", ".NET", "JavaScript", "Jira"],
    images: [
      {
        src: "/projects/backlog-wrapped/hero.jpg",
        alt: "Backlog Wrapped 2026 under a string of lights: four share cards for a fictional Pepper Frost. A summary card with 128 issues shipped, a personality card for The Bouncer with 41 issues said no to, the year written as a user story with acceptance criteria, and a planning poker card showing 21.",
        width: 2000,
        height: 1125,
        caption:
          "Four card designs from the real tool, filled with made-up numbers for a made-up user. Real cards run on work data, which stays where it is.",
      },
    ],
    sections: [
      {
        heading: "What it does",
        body: "Wrapped recaps usually celebrate the people who write code. Backlog Wrapped is for the people who write the backlog. A command-line tool fetches a person’s year from Jira Cloud: issues written, reprioritisations, sprint moves, comments, transitions and resolutions. It can also follow those stories into Azure DevOps to see the commits, pull requests and developers they turned into.\n\nThe statistics are worked out locally, and a tap-through story opens in the browser. Each slide is styled as a backlog ticket, with its own WRAP number and a Done badge, on a dark or brightly coloured background. It starts with a game of planning poker: you guess how many issues you wrote before the real number flips over. Then come the busiest writing month, words written and the use of Given/When/Then, the most-reshuffled issue, a backlog clock, sprints and the “boomerang” issue that kept coming back, ticket archaeology, the things you said no to, and what your stories became in code. It ends by flipping a card to reveal a backlog personality.",
      },
      {
        heading: "Cards for the team chat",
        body: "A card studio saves or shares any card as a 1080 × 1920 image, made for dropping into a chat. The personal cards include a summary of the year, the backlog personality, the year written as a user story with acceptance criteria, and a planning poker card with a rarity rating. There are two team cards too: Team Wrapped with the totals, awards and a points race, and Team Board with each person’s points stacked side by side. Each card comes in several colours, and the year can be copied as text instead.",
        image: {
          src: "/projects/backlog-wrapped/team-cards.jpg",
          alt: "The card studio showing the two team cards for a fictional Team Snowville. Team Wrapped has 486 issues shipped together, team totals, four awards and a points race. Team Board stacks each member’s points in a column with their personality. Below each are colour choices and Share and Save image buttons.",
          width: 2400,
          height: 1900,
          caption:
            "The two team cards in the studio, recreated from the real ones with a made-up team, names and numbers.",
        },
      },
      {
        heading: "The team story",
        body: "When several people’s data files sit in the same folder, a team story appears. It adds everyone up without counting shared work twice, and shows each person’s share, the team clock, a year-long heatmap with the busiest day and longest streak, and the issue that brought the most people together.\n\nThen comes an awards ceremony with main and fun awards. Awards are capped so that no single person takes them all. It closes with a thank-you letter to the team, with a personal P.S. for each member.",
        image: {
          src: "/projects/backlog-wrapped/team-story.jpg",
          alt: "Three slides from the team story for a fictional Team Snowville: the team’s year as a day-by-day heatmap with a busiest day of 14 November and a 24-day streak, an awards slide naming the Idea Machine, Novelist, Shuffler and Closer, and a thank-you letter to the team with a P.S. for each member.",
          width: 3000,
          height: 1960,
          caption:
            "Three slides from the team story, recreated from the real ones with a made-up team, names and numbers.",
        },
      },
      {
        heading: "How it is built",
        body: "The fetcher is a .NET 8 console app, published as a dotnet tool, that calls the Jira Cloud and Azure DevOps REST APIs, using Azure.Identity for DevOps sign-in. The web page is built into the tool. It writes one JSON file per person plus a JavaScript bundle, so the page works offline, opened straight from disk.\n\nThe front end is plain HTML, CSS and JavaScript, with no framework and no build step. It uses an HTML-to-image library to save the cards as images.\n\nEverything runs on the user’s own machine, and the data never leaves it unless they share the output folder. An Azure Pipelines build packs the tool and pushes it to an internal NuGet feed, and the docs live in the repository and are published to the team wiki through its API.",
      },
      {
        heading: "Where it stands",
        body: "Version 1.0.12 is published to the internal feed and documented on the team wiki. One cross-functional team uses it: product owners, a business analyst and a developer, who share the result as a zip and open it locally.\n\nNext up are personal thank-you notes from the team, shown inside each person’s story. After feedback from the first users, I’ll decide whether to ship a self-contained Windows executable so nobody needs the .NET SDK. A hosted version behind sign-in is an option for later, if other teams pick it up. The code is internal, so there is no public repository.",
      },
    ],
  },
  {
    slug: "home-inventory",
    title: "Home Inventory",
    summary:
      "A local-first app for keeping track of what we own at home, with nested categories, tags, single and grouped items, photos and storage locations, all running on my own computer.",
    metaDescription:
      "A local-first household inventory app, starting with the Christmas decorations. Built with Next.js, Prisma and PostgreSQL on my own computer.",
    description:
      "A local-first household inventory app. It starts with the Christmas decorations and is designed to grow to cover the whole home, with nested categories, tags, individual and grouped items, photos and storage locations. Next.js and Prisma on top of PostgreSQL, all running on my own computer.",
    status: "in-progress",
    context: "personal",
    year: 2026,
    sample: false,
    tags: ["nextjs", "typescript", "prisma", "postgresql", "testing"],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    seasonal:
      "Built for this time of year: the first things in it are our Christmas decorations, so we know what we have and which box it is in.",
    cover: {
      src: "/projects/home-inventory/cover.jpg",
      alt: "A Home Inventory item with custom attributes for material, purchase date, diameter and finish, above three photos of red baubles.",
      width: 1960,
      height: 1225,
    },
    images: [
      {
        src: "/projects/home-inventory/inventory.jpg",
        alt: "The Home Inventory list view, in Swedish: search, filters for category, owner, condition, type, tags and custom attributes, and a list of Christmas decorations with photo thumbnails, owner, category and tags.",
        width: 2560,
        height: 2620,
        caption: "The inventory list. The app is in Swedish, and all screenshots use demo data, not our real inventory.",
      },
    ],
    sections: [
      {
        heading: "Why it exists",
        body: "Christmas decorations are a good place to start: they come out once a year, and by then it is easy to forget what there is and which box it is in. From there, Home Inventory is designed to grow into a record of what we own, who it belongs to and where it is stored.\n\nIt is local-first. The data stays on my own computer, in PostgreSQL and local files, and only finished backups leave the machine.",
      },
      {
        heading: "Items and categories",
        body: "Items can be individual things or groups with a quantity, like a box of twelve baubles, and each one has an owner, a condition and an optional category. Categories nest up to five levels deep and can be renamed, moved and archived, with rules that stop cycles and keep anything still in use from being deleted.",
        image: {
          src: "/projects/home-inventory/categories.jpg",
          alt: "The Home Inventory category tree: Jul with Advent, Belysning, Julgran (with Kulor och hängen nested inside) and Textilier, and an empty Påsk category, each with item counts.",
          width: 2560,
          height: 1426,
        },
      },
      {
        heading: "Tags and search",
        body: "Items carry reusable tags, and the inventory view searches names and descriptions and filters by category, owner, condition, type and tags. Selecting several tags shows only the items that have all of them, and the filters live in the URL. The interface is in Swedish, since it is built for our household.",
        image: {
          src: "/projects/home-inventory/search.jpg",
          alt: "Home Inventory filtered by the tags Ömtålig and Glas, showing the three items that have both.",
          width: 2560,
          height: 2224,
        },
      },
      {
        heading: "Photos",
        body: "Every item can have up to 30 photos, and one of them is the main photo shown as a thumbnail in the list. Uploads are checked by their content, not their file name, and accepted as JPEG, PNG or WebP up to 15 MB. Each one is re-encoded with its location and other metadata removed, and gets a thumbnail.\n\nThe files live on disk and the database only keeps their metadata, so the photo folder can be moved and backed up together with the database. A read-only check reports any mismatch between the two.",
        image: {
          src: "/projects/home-inventory/photos.jpg",
          alt: "A Home Inventory item page for red Christmas baubles: details, custom attributes for material, purchase date, diameter and finish, and three photos with the first marked as the main photo.",
          width: 2560,
          height: 2472,
          caption: "An item with photos and custom attributes. The photos are illustrations made for the demo.",
        },
      },
      {
        heading: "Custom attributes",
        body: "Different things need different details: a string of lights has a number of bulbs and a colour, a bauble has a diameter. Instead of adding columns, attributes are defined in the app as text, numbers with a unit, yes or no, dates or a list of choices. They are attached to a category, can be required, and apply to its subcategories too.\n\nNumbers are stored as exact decimals rather than floating point, and the inventory can be filtered by attribute, such as every warm-white string of lights.",
        image: {
          src: "/projects/home-inventory/attributes.jpg",
          alt: "The Home Inventory attributes page, in Swedish: eight attributes such as number of bulbs, battery powered, diameter, purchase date, light colour, length, material and finish, each with its type, how many items use it and which categories it belongs to.",
          width: 2560,
          height: 2110,
        },
      },
      {
        heading: "How it is built",
        body: "Next.js 16 with the App Router, React 19, strict TypeScript, Tailwind CSS and shadcn/ui, with forms in React Hook Form and validation in Zod. Prisma 7 talks to PostgreSQL 17 in Docker Compose, and the important rules are enforced twice: in the service layer and again in the database with constraints and triggers.\n\nAround a thousand tests cover it: unit tests in Vitest, integration tests against a separate, guarded test database, and Playwright for the main workflows end to end.",
      },
      {
        heading: "Where it stands",
        body: "Five of eight milestones are done: the foundation, inventory management, tags and search, photos, and custom attributes per category. Work is now on milestone 6, storage locations and containers: nested rooms, shelves and boxes, moving items between them, and answering “what’s in this box?”. After that come a dashboard, and finally backups to OneDrive and an external drive. The code is private while it is in active development.",
      },
    ],
  },
  {
    slug: "glass-atlas",
    title: "Glass Atlas",
    summary:
      "A personal ice cream catalogue and tasting journal with weighted ratings, rankings, price history and preference insights.",
    metaDescription:
      "A private ice cream catalogue and tasting journal with weighted scores, rankings and preference insights. Next.js, ASP.NET Core on .NET 10 and PostgreSQL.",
    description:
      "A private, single-user app for cataloguing ice cream and keeping a tasting journal. Every scoop gets a weighted score, and the dashboard turns the journal into rankings, price history and preference insights. Next.js on the front, ASP.NET Core on .NET 10 behind it, PostgreSQL underneath.",
    status: "completed",
    context: "personal",
    year: 2026,
    sample: false,
    tags: ["nextjs", "dotnet", "postgresql", "full-stack", "testing"],
    stack: ["Next.js", "ASP.NET Core", ".NET 10", "PostgreSQL"],
    cover: {
      src: "/projects/glass-atlas/cover.jpg",
      alt: "The Glass Atlas catalogue: ice cream cards for Coconut Lime Bar, Raspberry Ripple, Hazelnut Praline, Blueberry Cone, Oat Vanilla and Mint Chip.",
      width: 2253,
      height: 1408,
    },
    images: [
      {
          src: "/projects/glass-atlas/dashboard.jpg",
          alt: "The Glass Atlas dashboard: totals for ice creams, tastings, average rating, brands, favourites and wishlist, above top-rated and recently tasted lists.",
          width: 2560,
          height: 2480,
          caption: "The dashboard. All screenshots use demo data, not my real tasting journal.",
        },
    ],
    sections: [
      {
        heading: "What it does",
        body: "Glass Atlas keeps a catalogue of ice creams and a journal of every time I have one: the date, what I paid and where, notes, and up to five ratings. The catalogue can be searched, filtered by brand, category and flavour or attribute tags, and sorted. Favourites and a wishlist sit alongside it.\n\nIt is a single-user app on purpose. It is built for one very dedicated taster, which keeps the scope small enough to make every part of it feel finished.",
        image: {
          src: "/projects/glass-atlas/catalog.jpg",
          alt: "The Glass Atlas catalogue: a grid of ice cream cards with brand, tags, category, number of tastings and average score.",
          width: 2560,
          height: 1960,
        },
      },
      {
        heading: "A score worth trusting",
        body: "Each tasting can rate taste, texture, sweetness, appearance and value from 1 to 10 in half points, all optional. The overall score is a weighted average of the qualities actually rated: taste 35%, texture 25%, sweetness 15%, appearance 10% and value 15%, with the weights rescaled when something is left out. The same formula runs in C# and inside PostgreSQL, and a shared test fixture checks that both give identical results.\n\nThe product page also tracks what I paid over time, and \u201cTaste again\u201d starts a new tasting prefilled from the last one.",
        image: {
          src: "/projects/glass-atlas/product.jpg",
          alt: "A Glass Atlas product page: the product photo, flavour tags and actions, above a price history with lowest, latest and average price and a line chart.",
          width: 2560,
          height: 2000,
        },
      },
      {
        heading: "Rankings and insights",
        body: "Six leaderboards (best rated, best taste, best texture, best value, most tasted and lowest rated) can be filtered by category, brand and tags, and the whole view lives in the URL. An ice cream needs at least two rated tastings to be ranked on a rating, so one lucky scoop can\u2019t top the chart.\n\nThe dashboard adds preference insights: how I rate each flavour, attributes such as vegan compared with everything else, taste against texture, brands and stores. Each insight shows its sample size and says \u201cNot enough data yet\u201d rather than guessing.",
        image: {
          src: "/projects/glass-atlas/rankings.jpg",
          alt: "The Glass Atlas rankings page: leaderboard tabs and filters above a ranked list of ice creams with their average scores.",
          width: 2560,
          height: 2240,
        },
      },
      {
        heading: "How it is built",
        body: "The frontend is a Next.js App Router app with TypeScript, Tailwind CSS, React Hook Form, Zod and Recharts. Behind it sits an ASP.NET Core Web API on .NET 10 with EF Core and PostgreSQL 16 in Docker Compose. The backend has over 240 xUnit tests, with integration tests running against real PostgreSQL through Testcontainers, and the frontend has around 250 Vitest tests.",
      },
      {
        heading: "Running it at home",
        body: "Glass Atlas runs on my own computer, not in the cloud. One script starts or stops everything, and another reports what is running. Backups are a single ZIP with a database dump, every photo and a checksummed manifest, and a restore goes through a scratch database with an automatic safety backup and rollback, all covered by a round-trip test. With LAN mode switched on, I can log a tasting from my phone at home.",
      },
      {
        heading: "Where it stands",
        body: "All seven planned milestones are done, from the foundation to quick-add tastings, tags and preference insights, and Glass Atlas is in everyday use. A few small ideas are parked for later, such as a backup reminder in the app. The code is private for now.",
      },
    ],
  },
];
