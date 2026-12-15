// Homepage copy v1 — English (/). Source: "ezerangel.com — Arquitectura del sitio y copy del Homepage v1".
// Same keys as es.ts. Do not edit wording without updating the copy doc.

export const en = {
  meta: {
    title: "Ezequiel Rangel — Product engineer",
    description:
      "Ezequiel Rangel, product engineer in Mazatlán, Mexico. I build first versions of web and mobile products: working prototypes people can use.",
    ogTitle: "I build first versions.",
    ogLabel: "HOME · EN",
  },
  global: {
    skipToContent: "Skip to content",
    nav: { work: "Work", services: "Services", writing: "Writing", about: "About", contact: "Contact" },
    navLabel: "Main",
    menu: { open: "Menu", close: "Close" },
    theme: { label: "Theme", system: "System", light: "Light", dark: "Dark" },
    language: {
      label: "Language",
      switchTo: "ES",
      switchAriaLabel: "Read this page in Spanish",
      // Shown on /es to visitors whose browser prefers English: written in the language it invites to.
      suggestion: "This page is also in English.",
      suggestionLink: "Read it in English →",
    },
    footer: { builtIn: "Built in Mazatlán, Mexico.", privacy: "Privacy", rss: "RSS", cookieSettings: "Cookie settings" },
    cookies: {
      text: "This site uses Google Analytics to see which pages get read. It only loads if you accept.",
      accept: "Accept",
      decline: "Decline",
      privacy: "Privacy",
      // Reopened from "Cookie settings": the current choice is marked.
      current: "current choice",
    },
  },
  home: {
    hero: {
      name: "Ezequiel Rangel",
      descriptor: "Product engineer",
      // Render "first" in Instrument Serif italic. The block cursor goes right after the period.
      tagline: { before: "I build ", emphasis: "first", after: " versions." },
      lead: "I turn product ideas into working prototypes that real people can use. More than 10 years building web and mobile products.",
      cta: "Tell me what you want to build",
    },
    work: {
      label: "Work",
      title: "Look at what I build.",
      lead: "Two products of my own, built end to end. They show how I work.",
      allWork: "All work →",
      rowAriaLabel: "See how {name} was built",
    },
    how: {
      label: "How I build",
      title: "From idea to something people can use.",
      steps: [
        {
          title: "Understand the problem.",
          text: "I start with who has the problem and what must be true to solve it. The stack comes later.",
        },
        {
          title: "Build the first version.",
          text: "I decide what goes in first and what stays out. Then I design and build it end to end.",
        },
        {
          title: "Put it in real hands.",
          text: "The people who have the problem use it. I watch what they do, not what they say.",
        },
        {
          title: "Decide the next step.",
          text: "Real use decides what to build next, what to change and what to drop.",
        },
      ],
      note: "AI is part of my workflow. Agents help me build faster; I stay in control of the result.",
    },
    opinions: {
      label: "Opinions",
      title: "Opinions I build by.",
      items: [
        "A prototype nobody uses is an expensive mockup.",
        "Pick the problem before the stack.",
        "A first version is validated by a real user, not by a pitch deck.",
        "Don’t rebuild what already exists. Build on top of it.",
        "Your client doesn’t care if you use TailwindCSS.",
        "AI speeds up the people who already know what to build.",
      ],
    },
    writing: {
      label: "Writing",
      title: "Notes from building.",
      lead: "I write when a project teaches me something: what worked, and what didn’t.",
      readingTime: "{minutes} min read",
      onlyInEnglish: "", // not shown in English: English is the original
      allWriting: "All writing →",
    },
    contact: {
      label: "Contact",
      title: "Tell me what you want to build.",
      text: "An idea for a product, or a role on your team. A few lines are enough to start.",
      copy: "Copy",
      copied: "Copied",
      copyAriaLabel: "Copy email address",
      copiedAnnouncement: "Email copied to clipboard",
    },
  },
  work: {
    // Work index (/work). Source: "Arquitectura y copy de las páginas internas" (Nov 27).
    index: {
      seoTitle: "Work: products I built end to end · Ezequiel Rangel",
      description:
        "Fiscalio and Relay: products I built end to end, from the first version. Plus work I shipped for clients, with my role, the year and a live link.",
      ogLabel: "WORK · EN",
      ogTitle: "What I’ve built.",
      kicker: "Work",
      // The block cursor goes right after the period.
      title: "What I’ve built.",
      lead: "My own products come first: they show how I decide what to build. Below is work for clients, where someone else owned the idea.",
      products: {
        label: "Products",
        title: "My own products.",
        lead: "I start them, build them end to end and put them in front of real people.",
        facts: { role: "Role", year: "Year", status: "Status", stack: "Stack" },
        cta: "See how it was built",
        // A link whose label is a domain (fiscalio.app) reads "Visit fiscalio.app ↗".
        visit: "Visit {label}",
      },
      clients: {
        label: "Client work",
        title: "Built for clients.",
        lead: "Work I shipped for clients as an engineer at ADHOC TI. No case studies here: what I built, my role, the year and a link to see it live.",
        caption: "Client work",
        columns: { client: "Client", built: "What I built", role: "Role", year: "Year", link: "Link" },
        visit: "Visit",
        visitAriaLabel: "Visit {client}’s site (opens in a new tab)",
        confidential: "Confidential client",
        underNda: "Under NDA",
        noLink: "No public link",
      },
    },
    // Fixed texts of every case study (/work/[slug]). Source: "Arquitectura de los casos de estudio".
    case: {
      back: "← Work",
      label: "CASE STUDY",
      ogLabel: "CASE STUDY · EN",
      facts: { role: "Role", year: "Year", status: "Status", platform: "Platform", builtWith: "Built with", links: "Links" },
      // Must match caseSections.en in lib/content.ts: the h2s of every en.mdx.
      sections: ["The problem", "The decision", "How it was built", "Where it stands"],
      decision: { built: "What I built first", left: "What I left out" },
      ai: { product: "AI in the product", workflow: "AI in my workflow" },
      noResults: "No results to show yet.",
      next: "Next project",
      nextAriaLabel: "Next project: {name}",
    },
  },
  writing: {
    // Writing index (/writing). Source: "Arquitectura y copy de las páginas internas".
    index: {
      seoTitle: "Writing: notes from building · Ezequiel Rangel",
      description:
        "Technical notes from a product engineer in Mexico: the decisions behind what I build, code that worked and what didn’t. Mostly written in English.",
      ogLabel: "WRITING · EN",
      kicker: "Writing",
      title: "Notes from building.",
      lead: "Technical notes and the decisions behind what I build. Each one says which language it’s in.",
      rss: "Subscribe via RSS",
      label: "All writing",
      yearCount: { one: "{count} post", other: "{count} posts" },
      empty: "The first note is on its way.",
      onlyInEnglish: "", // English is the original: nothing to say
      readingTime: "{minutes} min read",
    },
    // Article template (/writing/[slug]).
    article: {
      back: "← Writing",
      label: "Article",
      ogLabel: "WRITING · EN",
      facts: { published: "Published", updated: "Updated", language: "Language", reading: "Reading" },
      readingTime: "{minutes} min read",
      otherLanguage: "Also in Spanish →",
      toc: "On this page",
      note: "Note",
      code: { copy: "Copy", copied: "Copied", ariaLabel: "Copy code", announcement: "Code copied to clipboard" },
      aging: "Written in {year}. Some details may be out of date.",
      published: "Published {date}",
      edit: "Edit on GitHub",
      more: { label: "More writing", title: "Keep reading", all: "All writing →" },
      demo: { reset: "Reset", star: "{count} of 5 stars" },
    },
  },
  about: {
    // About (/about). Source: "Arquitectura y copy de las páginas internas".
    seoTitle: "About: product engineer in Mazatlán · Ezequiel Rangel",
    description:
      "I’m Ezequiel Rangel, a product engineer in Mazatlán, Mexico. More than 10 years building web and mobile products. How I work and what I’m looking for.",
    ogLabel: "ABOUT · EN",
    kicker: "About",
    title: "I’ve been building product for more than 10 years.",
    // Brandbook short bio. "{products}" becomes the three product names, linked when they have a case.
    bio: "I’m Ezequiel Rangel, a product engineer based in Mazatlán, Mexico. For more than a decade I’ve built web and mobile products. Now I build first versions: working prototypes people can use.",
    products: { before: "My own products include ", and: " and ", after: "." },
    facts: {
      basedIn: { label: "Based in", value: "Mazatlán, Mexico" },
      timeZone: { label: "Time zone", value: "UTC−7" },
      languages: { label: "Languages", value: "English · Spanish" },
      email: { label: "Email" },
    },
    path: {
      label: "Path",
      title: "Where I’ve built.",
      now: "now",
      allWork: "All work →",
    },
    how: {
      label: "How I work",
      title: "How I work.",
      items: [
        { title: "Remote, from Mazatlán.", text: "I work in UTC−7." },
        { title: "In English or Spanish.", text: "I write, talk and ship in both. The work doesn’t change with the language." },
        { title: "End to end.", text: "I design and build the whole first version, from the interface to the data." },
        { title: "AI in a loop I control.", text: "Agents help me plan, build and review. I check every change before it ships." },
      ],
    },
    seek: {
      label: "What I’m looking for",
      title: "What I’m looking for.",
      teams: {
        kicker: "For teams",
        title: "A role on a product team.",
        text: "Product Engineer or Forward Deployed Engineer roles, where I own a product from the idea to real use.",
        link: "Tell me about the role →",
        subject: "Role",
      },
      founders: {
        kicker: "For founders",
        title: "A first version to build.",
        text: "You have a product idea and need it working in front of real people. I build that first version with you.",
        link: "Tell me about your idea →",
        subject: "Idea",
      },
    },
  },
  privacy: {
    // Privacy notice (/privacy). DRAFT, not reviewed by a lawyer. Source: "Arquitectura y copy de las páginas internas".
    seoTitle: "Privacy · Ezequiel Rangel",
    description:
      "What ezerangel.com collects and why: Google Analytics only if you give consent, and your email only to reply when you write to me. Nothing else.",
    kicker: "Privacy",
    title: "Privacy notice.",
    lead: "What this site collects, why, and how to change your mind. Short on purpose.",
    facts: {
      updated: { label: "Updated", value: "Nov 27, 2026" },
      appliesTo: { label: "Applies to", value: "ezerangel.com" },
      contact: { label: "Contact" },
    },
    toc: "On this page",
    sections: {
      responsible: {
        title: "Who is responsible",
        text: [
          "This site belongs to Ezequiel Rangel, product engineer in Mazatlán, Sinaloa, Mexico.",
          "For anything about your data, write to {email}.",
        ],
      },
      collect: {
        title: "What I collect",
        text: [
          "Nothing about you, unless you accept analytics. Vercel, which hosts the site, sees basic technical data from every visit (see below).",
          "If you accept, Google Analytics 4 records which pages you visit, how you got here, your device and browser, and your approximate location. I use it to see which pages get read. I don’t sell this data.",
          "If you write to me, I keep your email and message only to reply.",
        ],
      },
      cookies: {
        title: "Cookies",
        intro: "These are the only cookies this site sets, and only after you accept.",
        columns: { name: "Name", purpose: "Purpose", duration: "Duration" },
        rows: [
          { name: "_ga", purpose: "Tells visits apart (Google Analytics)", duration: "2 years" },
          { name: "_ga_PRVB43G65X", purpose: "Keeps the session state (Google Analytics)", duration: "2 years" },
        ],
        outro: "Your cookie choice, theme and language are saved in your browser and never sent to me.",
      },
      processors: {
        title: "Who else processes it",
        text: [
          "Google processes the analytics data. Vercel hosts the site and processes technical data from each visit to serve the pages.",
        ],
      },
      rights: {
        title: "Your choice and your rights",
        text: [
          "You can change your cookie choice at any time. You can also ask to see, correct or delete your data, object to its use (ARCO rights) or withdraw your consent by writing to {email}.",
        ],
        change: "Change cookie choice",
        google: "Google’s privacy policy",
      },
      changes: {
        title: "Changes",
        text: ["If this notice changes, the date at the top changes too."],
      },
    },
  },
  services: {
    // /services. Source: "ezerangel.com — /services: arquitectura, copy y medición v1" (Dec 3, 2026).
    // Prices, ids and timelines live in config/services.ts; {price} is filled from there.
    seoTitle: "App development at a fixed price · Ezequiel Rangel",
    description:
      "I build first versions of web and mobile apps for founders without a tech team. Fixed price, paid in stages, live in weeks. From $250 USD.",
    ogTitle: "Your first version, in real users’ hands in weeks.",
    ogLabel: "SERVICES · EN",
    hero: {
      // Render emphasis in Instrument Serif italic. The block cursor goes right after the period.
      title: { before: "Your first ", emphasis: "web or mobile app", after: ", in real users’ hands in weeks." },
      lead: "I build it for founders without a technical team: one senior engineer from idea to launch. Fixed price, paid in stages.",
      cta: "Tell me what you want to build",
      note: "Free 20-minute call · Same-day reply",
      prices: "See prices ↓",
    },
    socialProof: {
      label: "In their words",
      translated: "Translated from Spanish",
    },
    nextStep: {
      title: "Know what to build first.",
      text: "$250, one week. You get what to build first, what it costs and how long it takes, in writing — fully credited if I build your first version.",
      cta: "Start with the diagnosis",
      offers: "See all four offers ↓",
    },
    fit: {
      label: "Who it’s for",
      title: "For founders who need to ship, not to hire a team.",
      yes: {
        title: "This is for you if",
        items: [
          "You have an idea or a prototype, and nobody technical on your team.",
          "You need a web or mobile app.",
          "You want real users trying it in weeks, not months.",
          "You want to know the price before you start.",
        ],
      },
      no: {
        title: "It’s not for you if",
        items: [
          "You need a team of ten for a year.",
          "You want to pay by the hour with no end date.",
          "You need a website to promote a local business.",
        ],
      },
    },
    offers: {
      label: "Services",
      title: "Start small. Grow when it works.",
      lead: "Every offer has a fixed price and a timeline. Most projects start with the diagnosis: it costs little and sets the price for everything else.",
      includes: "Includes",
      items: {
        diagnosis: {
          name: "First-version diagnosis",
          result: "Know what to build first, what it costs and how long it takes.",
          pitch:
            "You bring the idea or the half-built prototype. I turn it into a scope you can budget and a fixed price to build it. If we go on to build it, the fee comes off the first version.",
          price: "{price} USD",
          priceNote: "Fully credited if you hire me for the first version.",
          groups: [
            {
              title: "",
              items: [
                "Scope: what goes in first and what stays out.",
                "Product and technical risks, and how to lower them.",
                "A plan in stages.",
                "A fixed price and timeline to build it.",
                "All in writing, yours to use with me or anyone else.",
              ],
            },
          ],
          requirement: "",
          timeline: "1 week",
          cta: "Start with the diagnosis",
        },
        launch: {
          name: "Ship what you already built",
          result: "You built something. I’ll get it to real users.",
          pitch:
            "You already built it; it just needs to reach users. I deploy it on your own accounts, handle App Store and Google Play review, and deal with rejections until it’s live.",
          price: "{price} USD per launch",
          priceNote: "A web app is one launch. Each store is one launch.",
          groups: [
            {
              title: "Web app",
              items: [
                "Deployed to production on your own accounts.",
                "Your domain connected, with HTTPS.",
                "No infrastructure yet? I’ll recommend one that fits your product.",
              ],
            },
            {
              title: "App Store and Google Play",
              items: [
                "A signed build, ready for review.",
                "Your store listing, set up.",
                "Submission, and I handle rejections until the app is live.",
              ],
            },
          ],
          requirement: "Everything runs on your accounts. Hosting and developer fees are paid by you, directly to each provider.",
          timeline: "1–2 weeks",
          cta: "Launch what I built",
        },
        first_version: {
          name: "First version",
          result: "A web or mobile product that real people can use.",
          pitch:
            "The first version is the shortest app someone would pay to use. We cut what doesn’t prove the idea, and I build the rest in stages you can try every week.",
          price: "From {price} USD",
          priceNote: "Fixed price, set in the diagnosis.",
          groups: [
            {
              title: "",
              items: [
                "Design and build, end to end.",
                "Web or mobile.",
                "Delivered and paid in stages.",
                "Progress you can try every week.",
                "The code and the accounts are yours.",
              ],
            },
          ],
          requirement: "",
          timeline: "4–8 weeks",
          cta: "Build my first version",
        },
        support: {
          name: "Ongoing support",
          result: "Keep improving it with what your users tell you.",
          pitch:
            "Launch is when the feedback starts. I stay month to month to fix what users trip on and to update the app when Apple or Google change their rules.",
          price: "From {price} USD/month",
          // PENDING: cancellation terms.
          priceNote: "Month to month. [CANCELLATION TERMS]",
          groups: [
            {
              title: "",
              items: ["8 hours a month for improvements and support.", "Updates when Apple or Google change their rules."],
            },
          ],
          requirement: "",
          timeline: "Monthly",
          cta: "Ask about support",
        },
      },
      pricesNote: "Prices in US dollars. Paid by bank transfer: Payoneer from abroad, SPEI or CoDi in Mexico.",
      launchClients: {
        title: "3 spots at 10% off.",
        text: "I’m taking my first clients under this offer. In return, I ask for a case study and a public testimonial if you’re happy with the result.",
        closed: "Launch spots are taken. Regular prices apply.",
      },
      notSure: "Not sure which one fits? Start with the diagnosis →",
    },
    compare: {
      label: "Your options",
      title: "Other ways to get your first version.",
      lead: "Each one works for someone. This is what each one costs you.",
      columns: { option: "Option", get: "What you get", cost: "What it costs you" },
      rows: [
        { option: "An agency", get: "A full team", cost: "You pay for their structure, and it takes months." },
        { option: "A marketplace freelancer", get: "Low hourly rates", cost: "It’s hard to know who you hired until you’ve paid." },
        { option: "No-code tools", get: "A fast, cheap start", cost: "You hit a wall when the product grows." },
        { option: "A technical cofounder", get: "Someone in it for the long run", cost: "Part of your company, and months to find them." },
        { option: "Waiting", get: "Nothing to pay", cost: "The idea stays untested." },
      ],
      me: {
        option: "Working with me",
        get: "Web and mobile, launched for real users, from the person who builds it",
        cost: "A fixed price, from $250 USD.",
      },
      after: "See what the diagnosis includes ↑",
    },
    process: {
      label: "How I work",
      title: "Each step has its own offer.",
      // Step texts and the closing note come from home.how, word for word.
      tags: ["Diagnosis", "First version", "Launch", "Support"],
    },
    proof: {
      label: "Proof",
      title: "Products I built end to end.",
      lead: "I don’t just build for clients. I build my own products, and I put them in front of real users.",
      betaUsers: "{count} people using it in the beta.",
      testimonials: {
        label: "Testimonials",
        slide: "{current} of {total}",
        previous: "Previous testimonial",
        next: "Next testimonial",
        translated: "Translated from Spanish",
        linkedin: "See it on LinkedIn ↗",
      },
      allWork: "All work",
    },
    next: {
      label: "What happens next",
      title: "Three steps, and you’ll know the price.",
      steps: [
        "I reply the same business day. You’ll get questions, not a sales pitch.",
        "We talk for 20 minutes. It’s free, and you can book it right after you write.",
        "You get a proposal with a fixed price. For new ideas, it starts with the diagnosis.",
      ],
    },
    faq: {
      label: "Questions",
      title: "Before you write.",
      items: [
        {
          q: "I don’t know exactly what I need. Can I still write?",
          a: "Yes. That’s what the diagnosis is for. You bring the problem; we decide together what to build first.",
        },
        {
          q: "Is the 20-minute call free?",
          a: "Yes. The call is to understand your idea. The diagnosis is the paid step, and it’s credited if we keep going.",
        },
        {
          q: "Who owns the code?",
          a: "You do. The code, the repository, the hosting and the store accounts are in your name from day one. You pay their costs directly to each provider, so your product never depends on me to stay online.",
        },
        {
          q: "How do I pay?",
          a: "The diagnosis is paid upfront. The first version is paid in stages, as each one is delivered. Everything is by bank transfer: Payoneer from abroad, SPEI or CoDi in Mexico.",
        },
        {
          q: "What if something runs late?",
          a: "I tell you as soon as I know, with the reason and a new date. A delay on my side doesn’t change the fixed price.",
        },
        {
          q: "What if the project changes halfway?",
          a: "It will, a little. Small changes fit in the current stage. Bigger ones become a new stage with its own price.",
        },
        {
          q: "Can you work with code I already have?",
          a: "Yes. Before proposing a rewrite, I check what can be kept. Building on top of it is usually faster.",
        },
        {
          q: "Do you work with clients outside Mexico?",
          a: "Yes. I work in English and Spanish, and I bill in US dollars.",
        },
        {
          q: "Do you use AI to build?",
          a: "Yes. Agents help me build faster. Every decision and every line that ships is reviewed by me.",
        },
        { q: "Will you sign an NDA?", a: "Yes, before you tell me the details." },
      ],
    },
    contact: {
      label: "Contact",
      title: "Tell me what you want to build.",
      text: "Four fields, two minutes. I reply the same business day.",
      book: "Rather talk first? Book 20 minutes →",
      writeTo: "Or write to me:",
      recruit: { text: "Hiring for your team? Write to me directly, or ", link: "read more about me →" },
    },
    form: {
      ariaLabel: "Tell me about your project",
      offerLine: { chosen: "You’re interested in:", change: "Change", none: "Not sure what you need? That’s fine.", select: "Offer", notSure: "Not sure yet" },
      honeypot: "Website",
      name: { label: "Name", missing: "Write your name." },
      email: {
        label: "Email",
        help: "I’ll reply here.",
        missing: "Write your email so I can reply.",
        invalid: "That email doesn’t look right. Check it.",
      },
      idea: {
        label: "What do you want to build?",
        help: "Two or three lines are enough: who it’s for and what problem it solves.",
        missing: "Tell me a bit more about your idea.",
      },
      budget: {
        label: "Budget",
        help: "A rough range is fine.",
        missing: "Pick a range, even a rough one.",
        options: {
          lt_1k: "Under $1,000 USD",
          "1k_3k": "$1,000–3,000 USD",
          "3k_8k": "$3,000–8,000 USD",
          gt_8k: "More than $8,000 USD",
          unsure: "I don’t know yet",
        },
      },
      submit: "Send my idea",
      sending: "Sending…",
      privacy: "I only use this to reply to you.",
      privacyLink: "Privacy",
      summary: { one: "Check 1 field before sending.", other: "Check {count} fields before sending." },
      serverError: "It didn’t go through. Write to me at {email} and I’ll reply just the same.",
      success: {
        title: "Got it, {name}.",
        text: "I’ll reply today if it’s a business day, or on the next one. I also sent you an email with a copy.",
        invite: "Want to move faster? Pick a time for a 20-minute call.",
        book: "Book 20 minutes",
        back: "Back to services",
      },
    },
    // Auto-reply sent from hey@ezerangel.com as soon as a request arrives. Plain text.
    autoReply: {
      subject: "Got your idea, {name}",
      greeting: "Hi {name}, thanks for writing. I read every message myself and I’ll reply today if it’s a business day, or on the next one.",
      booking: "If you’d rather talk, pick a time for a 20-minute call: {link}",
      idea: "Here’s what you sent me:",
      signature: "Ezequiel Rangel\nezerangel.com",
    },
    booked: {
      seoTitle: "See you soon · Ezequiel Rangel",
      kicker: "Services · Booked",
      title: "See you soon.",
      text: "The invite is in your email. If something comes up, you can move it from there.",
      next: "While you wait: see how Fiscalio was built →",
    },
  },
  notFound: {
    seoTitle: "Page not found · Ezequiel Rangel",
    label: "404 · Not found",
    text: "This page doesn’t exist. This does:",
    links: [
      { path: "/", title: "Home", text: "I build first versions." },
      { path: "/work", title: "Work", text: "My products and client work." },
      { path: "/writing", title: "Writing", text: "Notes from building." },
    ],
    mail: "Looking for something specific?",
  },
  retired: {
    seoTitle: "Page retired · Ezequiel Rangel",
    label: "410 · Retired",
    text: "I retired this page. This is what I build now:",
  },
} as const;

export type Messages = typeof en;
