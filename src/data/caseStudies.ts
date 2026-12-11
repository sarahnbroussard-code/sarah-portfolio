export type CaseStudySection = {
  title: string
  body: string
  label?: string
  image?: string
  caption?: string
  stats?: { value: string; label: string }[]
  embedUrl?: string
  embedAspect?: string   // video width/height, e.g. '16/9' (default) or '240/344' for portrait
  images?: string[]
  gifs?: string[]
  features?: { title: string; body?: string; video?: string; emoji?: string }[]
  featureLayout?: 'accordion' | 'cards'   // defaults to 'accordion'
  steps?: { title: string; body: string; image?: string; images?: string[]; embedUrl?: string; screenshot?: string }[]

  // ─── Layout variants ─────────────────────────────────────────────────────────
  // 'tabs'         : centered header + tab row, each tab has left text + right image/video
  // 'feature-grid' : 2-column card grid, each card has optional screenshot + icon/title/body
  // 'split'        : two-column — text/bullet-sections on one side, image on the other
  // 'journey'      : persona card + staged journey map with sketches and outcome chips
  // 'diagrams'     : version selector cards + one diagram at a time with its scenario, steps and chips
  layout?: 'tabs' | 'feature-grid' | 'split' | 'gallery' | 'carousel' | 'journey' | 'diagrams'

  // layout: 'diagrams'
  questions?: { audience: string; text: string }[]   // framing questions shown above the selector cards
  diagrams?: {
    tag: string
    title: string
    summary: string
    actor: string
    scenario: string
    image?: string                                  // single diagram, or…
    screens?: { src: string; caption: string }[]     // several screens with a thumbnail strip
    stepsLabel?: string                             // defaults to 'Key steps'
    steps: string[]
    chipsLabel: string
    chips: string[]
    chipTone?: 'warn' | 'good' | 'neutral'          // defaults to 'good'
  }[]
  secondImage?: string   // when set alongside image, the two render side-by-side

  // layout: 'tabs'
  tabs?: {
    label: string
    title: string
    body?: string
    linkText?: string
    linkUrl?: string
    image?: string
    video?: string
    embedUrl?: string
  }[]

  // layout: 'feature-grid'
  cards?: {
    icon?: string   // emoji or short text badge
    title: string
    body: string
    image?: string
    video?: string
  }[]

  // layout: 'split'
  imagePosition?: 'left' | 'right'   // defaults to 'right'
  bulletSections?: { title: string; body: string }[]

  // layout: 'journey'
  persona?: { name: string; role: string; context: string; scenario?: string; goals: string[] }
  journey?: {
    title: string
    body: string
    image?: string
    handoff?: { from: string; to: string }
    outcomes?: { kind: 'folder' | 'rename' | 'tag' | 'hot' | 'done'; label: string }[]
  }[]
  journeyOutcome?: string
  sourceDoc?: { label: string; pages: string[] }
}

export type CaseStudy = {
  slug: string
  title: string
  subtitle: string
  tags: string[]
  year: string
  role: string
  company: string
  heroImage?: string
  heroImageFit?: 'cover' | 'contain'
  sections: CaseStudySection[]
}

export const caseStudies: CaseStudy[] = [
  // ─── Sweatpals ───────────────────────────────────────────────────────────────
  {
    slug: 'sweatpals',
    title: 'Sweatpals',
    subtitle: 'Dashboard · Strategy · Vibe Code',
    tags: ['B2C', 'B2B', 'Dashboard', 'AI workflow'],
    year: '2026',
    role: 'Product Designer',
    company: 'Sweatpals',
    heroImage: '/hero-sweatpals.png',
    sections: [],
  },

  // ─── Atlassian Jira Align ────────────────────────────────────────────────────
  {
    slug: 'atlassian-jira-align',
    title: 'Atlassian Jira Align',
    subtitle: 'Enterprise · SaaS · E2E design',
    tags: ['Enterprise', 'SaaS', 'Strategy'],
    year: '2021 – 2025',
    role: 'Senior Product Designer',
    company: 'Atlassian',
    heroImage: '/case-studies/atlassian-jira-align/001-jiral-align-hero.png',
    sections: [
      {
        title: 'What is Jira Align?',
        body: 'Jira Align is a cloud-based enterprise agile planning platform developed by Atlassian. It sits above Jira Software and other team-level tools, helping executives, portfolio managers, product leaders, and delivery teams align work, track strategy, OKRs, epics, and user stories, and provides real-time visibility into progress, dependencies, risks, and resources. It supports organizations using SAFe, LeSS, and similar scaled agile methodologies.',
      },
      {
        label: 'Impact',
        title: 'What impact was achieved?',
        body: 'Two connected workstreams delivered one shared goal: make Enterprise Insights easy to access, and make its value undeniable.',
        stats: [
          { value: '75%', label: 'reduction in Enterprise Insights support tickets' },
          { value: '45%', label: 'YoY churn reduction — from 31% down to 17%' },
          { value: '30%', label: 'faster time-to-value for new customers' },
          { value: '12%', label: 'lower churn rate for EI-enabled customers' },
        ],
      },
      {
        title: 'Project Overview',
        body: 'We integrated Enterprise Insights with Atlassian Analytics to replace a fragmented, support-heavy reporting experience with a more scalable self-service model. The initiative focused on improving onboarding and making Jira Align data easier to access, combine, and act on within Atlassian\'s native analytics ecosystem.',
        image: '/case-studies/atlassian-jira-align/002-overview-168.png',
      },
      {
        label: 'Problem',
        title: 'The Problem',
        body: 'Enterprise Insights was difficult to provision, costly to use, and too dependent on manual support and third-party tools. As adoption was expected to grow, the experience needed to shift from high-touch setup to a more scalable, self-serve path to insights.',
      },
      {
        label: 'Goal',
        title: 'The Goal',
        body: "Jira Align's FY25 product strategy is to mitigate churn. The Jira Align reporting feature was not meeting the needs of our customers. It takes too much time for customers to begin using Enterprise Insights (EI). Knowing EI is a powerful retention driver, we need to do two things to increase adoption:\n\n🚀 **Increase adoption:** the number of active customers who have EI (EI users had ~12% lower churn).\n\n📉 **Reduce Support Load:** Help customers onboard and use EI successfully.\n\n⭐ **Deliver on Atlassian's vision** of unified analytics across its product suite.",
      },
      {
        label: 'Opportunities',
        title: 'Areas of Opportunity',
        body: 'Six opportunity areas surfaced from the discovery work — three pain points to fix, three to lean into.',
        featureLayout: 'cards',
        features: [
          {
            emoji: '📊',
            title: 'Difficult to show ROI',
            body: 'With a confusing information architecture and missing features, users had a hard time talking about the value of Jira Align unless they worked with an account or support person.',
          },
          {
            emoji: '🗺️',
            title: 'Confusing information architecture',
            body: 'After years of additive work to the product to meet the growing needs of users, it struggled to keep up and became a fragmented experience from Atlassian integrations. This meant that users struggled to connect to their work and third-party data sources. Users leaned heavily on our internal support teams.',
          },
          {
            emoji: '🤝',
            title: 'Requires human intervention',
            body: 'The current experience was missing a focus on self-service. So much of the experience required reaching out to support to connect and view their own data.',
          },
          {
            emoji: '⚙️',
            title: 'Outdated tech',
            body: 'Built on an outdated tech stack, any work done to the Jira Align reporting experience was time-intensive and struggled to be performant.',
          },
          {
            emoji: '🔗',
            title: 'Integrate with EI + Atlassian Analytics',
            body: 'We identified an opportunity to replace a manual, siloed reporting process with live, connected dashboards — giving stakeholders self-serve access to real-time visibility across execution, outcomes, and the behavioral signals needed to make smarter product decisions.',
          },
          {
            emoji: '📈',
            title: 'Reduce customer churn',
            body: 'Opportunity to use Atlassian Analytics to bridge the reporting gap for Jira Align cloud customers.',
          },
        ],
      },
      {
        label: 'Research',
        title: 'Support ticket volume',
        body: 'We reviewed Enterprise Insights support tickets and identified that 47% were related to setting up user access to Enterprise Insights. The average support team spent upwards of 168 hours per month setting up user access to Enterprise Insights.',
        image: '/case-studies/atlassian-jira-align/003-screenshot-2025-11-18-at-2-38-42-pm.png',
        secondImage: '/JiraAlignTickets.png',
        stats: [
          { value: '47%', label: 'of support tickets related to EI access setup' },
          { value: '168 hrs', label: 'avg. monthly hours spent on user access setup' },
        ],
      },
      {
        label: 'Research',
        title: 'Value Proposition Canvas',
        body: "The Value Proposition Canvas (VPC) is a strategic tool designed to help businesses clearly understand their customers' needs and systematically align their services to meet those needs.\n\nThis allowed us to improve our understanding of our customers' needs (jobs + pains + gains) and to identify how our services help them complete their jobs. We can track this journey (customer feedback + testing various metrics) and make adjustments based on insights gained. I led several sessions with customers to identify their jobs to be done, pains, and gains.\n\nVPC is most valuable when:\n\n• The problem is unclear or messy 👉 forces clarity\n• Stakeholders are misaligned 👉 creates a shared definition of success between teams\n• You're prioritizing what to build 👉 creates priority and stronger product decisions\n• You're designing complex systems 👉 whole systems visibility and defensible design POV",
        embedUrl: 'https://app.mural.co/embed/00470e0e-2a0b-4343-98e9-611dd6fc9fdc',
      },
      {
        label: 'Strategy',
        title: 'Strategy & Focus',
        body: 'Three strategic areas guided every design decision across this initiative.',
        features: [
          {
            title: 'Reduce onboarding friction',
            body: 'Simplify the path into Enterprise Insights by removing manual setup steps and making access easier to understand and initiate.',
          },
          {
            title: 'Increase self-service insight creation',
            body: 'Enable customers to create and customize dashboards within Atlassian Analytics without relying on external BI tools or specialist support.',
          },
          {
            title: 'Create a more scalable reporting model',
            body: 'Shift from a high-touch, support-dependent experience to a more repeatable, in-product workflow that could support growth.',
          },
        ],
        image: '/case-studies/atlassian-jira-align/004-personas-slide.jpg',
        secondImage: '/case-studies/atlassian-jira-align/005-challlenge.jpg',
      },
      {
        layout: 'split',
        imagePosition: 'right',
        label: 'Research',
        title: 'Learnings from users',
        body: 'I led discovery sessions with customers and internal stakeholders to align on the broader problem and uncover where the existing experience met expectations versus where it created friction. These conversations gave us direct visibility into day-to-day user behavior, helping us ground product decisions in real-world workflows rather than assumptions.\n\n**User types interviewed:** Jira Align Administrator · Jira Align Support Engineer · Reporting Analyst\n\n**Customer companies:** Expedia · GM · Ford · ASML',
        image: '/UserChallenges.png',
      },
      {
        label: 'Exploration',
        title: 'Options we explored',
        body: "Connecting Enterprise Insights to Atlassian Analytics cut across security, identity and infrastructure owned by several teams. With PM, engineering and SRE, I mapped every connection scenario (is the customer's Jira Align site already linked to an Atlassian organization? does a connection already exist?) and designed the right UI state for each one. We weighed three approaches against adoption impact, security risk and effort.",
        featureLayout: 'cards',
        features: [
          {
            emoji: '🔒',
            title: 'A. Full automation — ruled out',
            body: 'Admins create the Atlassian Analytics connection in one click. The best experience on paper, but security review flagged it: credentials would have passed through an internal proxy outside production monitoring, and the platform connectivity it relied on was not on the roadmap.',
          },
          {
            emoji: '⚙️',
            title: 'B. On by default — ruled out',
            body: 'Provision the connection automatically whenever Enterprise Insights is set up. The least engineering effort, but it raised customer-consent questions about sharing data across products and still left existing customers dependent on support.',
          },
          {
            emoji: '✅',
            title: 'C. Admin-controlled hybrid — chosen',
            body: "Use the existing link between each Jira Align site and its Atlassian organization as the source of truth. Where that link exists, admins turn Atlassian Analytics on or off themselves, with connection status and an audit log. Where it doesn't, the UI tells them exactly what to request from support.",
          },
        ],
      },
      {
        label: 'Decision',
        title: 'Why the hybrid won',
        body: "Option C took support out of the most common path right away, passed security review, and didn't wait on platform work owned by other teams. Because the design is built around a simple on/off control with a visible connection status, it can grow into full self-service later without a redesign. In the wizard, admins also choose their path up front: Atlassian Analytics or their existing BI tool (Tableau, Power BI), so neither group sees steps that don't apply to them.",
      },
      {
        label: 'System',
        title: 'How the pieces fit together',
        body: 'Enterprise Insights exposes a customer\'s Jira Align data as a reporting data source. The new self-service admin layer wraps the controls that used to live in an 11-step support runbook and gives admins two paths to their data: their own BI tools over a secured connection, or Atlassian Analytics dashboards with no extra infrastructure.',
        image: '/case-studies/atlassian-jira-align/ei-system-diagram.svg',
      },
      {
        label: 'Solution',
        title: 'Key Features of the Enterprise Insights Administration',
        body: '🔑 Key features of the Enterprise Insights administration',
        features: [
          {
            title: 'Guided Setup Wizard',
            body: 'The configuration of Enterprise Insights requires a technical understanding of IP addresses, allowlisting, and Microsoft Entra authentication. We built a setup wizard that guides the Jira Align administrator through their first time setting up firewall rules and adding new user accounts — with detailed instructions at every step.',
          },
          {
            title: 'Managing Firewall Rules',
            body: "Within the Enterprise Insights administration, Jira Align administrators can add and delete firewall rules. The Firewall rules page includes search and sorting functionality to find existing rules quickly.",
          },
          {
            title: 'Managing Microsoft Entra User Accounts',
            body: 'The administration also has a view that enables adding and deleting of user accounts that can access Enterprise Insights using Microsoft Entra authentication. Jira Align administrators can search and sort the user list to find specific users.',
          },
          {
            title: 'Audit Log to View Changes',
            body: 'Built-in audit logging gives customers the ability to see changes made through the Enterprise Insights administration for compliance purposes — with date, timestamps, the name and email of who made the change, and a description of the change.',
          },
          {
            title: "What's Next?",
            body: "This initial launch is the first phase for the Enterprise Insights administration and is a significant improvement from the existing manual process. We plan to expand functionality in FY25 H2 by building out the ability for customers to self-enable the integration of Atlassian Analytics and Enterprise Insights — replacing another manual support process and helping us scale.",
          },
        ],
      },
      {
        layout: 'tabs',
        label: 'Design & Solution',
        title: 'Designing the self-service EI administration experience',
        body: '',
        tabs: [
          {
            label: 'The Solution Concept',
            title: 'The Solution Concept',
            body: 'We designed a self-service EI onboarding experience that eliminated the need for Atlassian support engineers from the setup path entirely.',
            video: '/videos/ei-solution-concept.mp4',
          },
          {
            label: 'Dashboard Templates',
            title: 'Dashboard Templates',
            body: 'Five starter dashboard templates (Epic Status, Value Stream Flow Metrics, Portfolio Flow Metrics, OKR Health, Process Step Cycle Time) for immediate value on day one.',
            embedUrl: 'https://thunderous-macaron-d5a393.netlify.app/',
          },
        ],
      },
      {
        label: 'User Journey',
        title: 'User Journey',
        body: 'Mapped the end-to-end admin and end-user journey to identify every point where manual intervention could be eliminated.',
        steps: [
          {
            title: 'Admin journey — provisioning',
            body: 'The administrator flow from first login through firewall setup, user provisioning, and connection validation. Below: the legacy launch process compared to the new self-service admin UI flow.',
            images: [
              '/Screenshot+2023-05-02+at+12.06+1.png',
              '/Screenshot+2023-05-02+at+12.06+3.png',
            ],
          },
          {
            title: 'User journey — onboarding to insights',
            body: 'The end-user path from receiving access through navigating dashboards and creating their first custom view.',
            image: '/case-studies/atlassian-jira-align/007-screenshot-2023-05-02-at-12-06-1.png',
          },
          {
            title: 'Onboarding & self-service map',
            body: 'Combined view of both journeys showing the handoff points and where self-service eliminates the previous support dependency.',
            image: '/case-studies/atlassian-jira-align/008-publish-journey-map.png',
          },
        ],
      },
      {
        layout: 'feature-grid',
        label: 'Impact & Outcomes',
        title: 'Two workstreams, one shared goal',
        body: 'Designed for two connected workstreams with the same shared goal.',
        cards: [
          {
            icon: '⚡',
            title: 'Workstream 1 — Self-Service Onboarding Wizard',
            body: 'Replaced an 11-step manual support runbook with an in-product onboarding wizard. Admins can now configure firewall rules, provision users, and connect to Atlassian Analytics — with zero support intervention.',
            video: '/videos/ei-onboarding-wizard.mp4',
          },
          {
            icon: '📊',
            title: 'Workstream 2 — Enterprise Insights + Atlassian Analytics',
            body: 'Designed a native AA dashboard template using EI as a data source. Replaced third-party BI tools (Tableau, Power BI) with an in-product, self-service analytics experience.',
            video: '/videos/ei-dashboard-templates.mp4',
          },
        ],
      },
      {
        label: 'Strategic Fit',
        title: "How does this fit into Atlassian's strategy?",
        body: "Jira Align fits into the Atlassian product suite by providing enterprise-level, strategic oversight that sits on top of Jira Software, connecting day-to-day team execution with business strategy. It acts as a bridge between the team and enterprise levels — providing a single source of truth for program and portfolio management, offering visibility across the entire value stream. While teams use Jira for agile execution, Jira Align aggregates that data to give leadership a high-level view of progress, strategy, and bottlenecks.\n\n**Discovery ➡️ Design ➡️ User Research ➡️ Improvements ➡️ Development**",
      },
    ],
  },

  // ─── Navigation ─────────────────────────────────────────────────────────────
  {
    slug: 'jira-align-1',
    title: 'Navigation',
    subtitle: 'IA · Enterprise · Navigation',
    tags: ['IA', 'Enterprise', 'Navigation'],
    year: '2024',
    role: 'Lead Product Designer',
    company: 'Atlassian',
    heroImage: '/case-studies/jira-align-1/001-navigation-hero.png',
    heroImageFit: 'contain',
    sections: [
      {
        layout: 'split',
        title: 'Enterprise Agility at Scale',
        body: 'I led the product design team for Jira Align, Atlassian\'s enterprise agility platform. Our mission: simplify a complex product, strengthen cross-functional alignment, and scale design to support rapid cloud growth. The impact? Increased user satisfaction, stronger product-market fit, and accelerated enterprise adoption.',
        image: '/IntroJiraAlign.png',
      },
      {
        layout: 'gallery',
        label: 'Context',
        title: 'Jira Align at a glance',
        body: '',
        images: [
          '/case-studies/jira-align-1/002-screenshot-2025-12-04-at-1-22-09-pm.png',
          '/case-studies/jira-align-1/003-screenshot-2025-12-04-at-1-19-42-pm.png',
        ],
      },
      {
        layout: 'feature-grid',
        label: '',
        title: 'Our Challenges',
        body: '',
        cards: [
          {
            icon: '⚠️',
            title: 'Unstable Integrations',
            body: 'The Jira connector — critical to the product — was often inaccurate and unreliable.',
          },
          {
            icon: '📉',
            title: 'Low CSAT',
            body: 'Users were frustrated with navigation and complexity. They valued outcomes, not the process.',
          },
          {
            icon: '🧩',
            title: 'Inconsistent UX',
            body: 'After the AgileCraft acquisition, experiences were duplicated and disconnected.',
          },
          {
            icon: '🏚️',
            title: 'Aging Codebase',
            body: 'Legacy infrastructure slowed innovation and split focus between fixing and building.',
          },
        ],
      },
      {
        layout: 'tabs',
        label: 'Research & Insights',
        title: 'Research & Insights',
        body: 'Through user telemetry, in-app feedback, and eye-tracking studies, we identified key friction points and mental patterns that shaped the redesign.',
        tabs: [
          {
            label: 'Nested Navigation',
            title: 'Nested Navigation',
            body: "Users consistently struggled to locate pages, with navigation described as 'deep' and 'confusing.' Eye-tracking showed users spending excessive time scanning the left nav before finding their destination.",
            image: '/case-studies/jira-align-1/004-oldprogram-room.png',
          },
          {
            label: 'Bloated Product',
            title: 'Bloated Product',
            body: 'Too many unused features cluttered the interface and overwhelmed users. Feature discovery research showed that over 60% of nav items were rarely or never used by the majority of customers.',
            image: '/case-studies/jira-align-1/005-screenshot-2025-12-04-at-2-00-40-pm.png',
          },
          {
            label: 'Homepage Friction',
            title: 'Homepage Friction',
            body: "Valuable homepage real estate was being wasted by tutorials that weren't widely used. As software that tracks goals and work, users wanted a dashboard to clearly get a high-level view of their programs and status.",
            image: '/case-studies/jira-align-1/006-oldhomepage.png',
          },
          {
            label: 'Objectives Tree Confusion',
            title: 'Objectives Tree Confusion',
            body: 'Users needed clearer visual hierarchy and status indicators across strategic goals. The existing tree structure lacked the visual language to communicate progress and dependencies at a glance.',
            image: '/case-studies/jira-align-1/007-old-objectivestreehomepage.png',
          },
        ],
      },
      {
        label: 'Design System',
        title: 'Adopting Atlassian\'s navigation pattern',
        body: 'Adopting navigation, a core piece of the Atlassian experience allows us to take advantage of previous work and give us a good base to start from for future projects.\n\nSwitching to Atlassian\'s horizontal navigation system immediately reduced cognitive load by aligning Jira Align with the broader ecosystem users already knew.',
        image: '/case-studies/jira-align-1/008-screenshot-2025-12-04-at-1-19-19-pm.png',
      },
      {
        layout: 'feature-grid',
        label: 'Goals',
        title: 'Goals',
        body: '',
        cards: [
          {
            icon: '🎨',
            title: 'Brand Cohesion',
            body: 'Align Jira Align with Atlassian\'s design system for a unified visual and interaction model.',
          },
          {
            icon: '⚡',
            title: 'Faster Time-to-Task',
            body: 'Streamline navigation and workflows to reduce effort and time.',
          },
          {
            icon: '🔌',
            title: 'Reliable Connectivity',
            body: 'Strengthen the cross-product flows with Jira Software.',
          },
          {
            icon: '🏗️',
            title: 'Modern Architecture',
            body: 'Transition to a more stable, scaleable codebase.',
          },
        ],
      },
      {
        label: 'Why It Mattered',
        title: 'Why it mattered',
        body: 'Jira Align was originally designed for highly experienced, long-term users who already understood the system. Over time, that created complexity, fragmentation, and inconsistent patterns that made it hard for new or occasional users to understand where to start or how to navigate the product with confidence.\n\nOur work focused on simplifying the experience — improving clarity from first impressions through day-to-day use. The goal was to make the product easier for everyone, regardless of experience level, and reduce the cognitive load that had built up across the interface.\n\n✅ Improved navigation and information clarity made key features easier to find and understand.\n✅ Unified, intuitive workflows brought Jira Align closer to the rest of the Atlassian ecosystem.\n✅ Enhanced accessibility and readability reduced support needs and supported compliance.',
        embedUrl: 'https://embed.figma.com/proto/6Oq7lm8Fm1egbJPqkVPqKq/Untitled?page-id=0%3A1&node-id=1-1631&viewport=42%2C271%2C0.03&scaling=contain&content-scaling=fixed&starting-point-node-id=1%3A1631&embed-host=share',
      },
      {
        label: 'Product Improvements',
        title: 'Product Improvements',
        body: 'Three major improvements shipped as part of this initiative, each directly addressing a research finding.',
        steps: [
          {
            title: 'Consistent Navigation',
            body: 'Implemented Atlassian\'s horizontal IA, bringing familiar patterns and reducing cognitive load across the entire product.',
            image: '/case-studies/jira-align-1/010-screenshot-2025-12-10-at-2-44-36-pm.png',
          },
          {
            title: 'Objectives Tree Redesign',
            body: 'Redesigned the Objectives Tree with clearer visual hierarchy, status indicators, and dependency visualization — making strategic goals immediately legible.',
            image: '/case-studies/jira-align-1/011-new-objectives-tree.png',
          },
          {
            title: 'Support Through Change',
            body: 'Refreshed the Help homepage and added context-aware guidance to ease transitions for both new and experienced users navigating the redesigned product.',
            image: '/case-studies/jira-align-1/012-screenshot-2025-12-10-at-2-42-24-pm.png',
          },
        ],
      },
      {
        layout: 'feature-grid',
        label: 'Before & After',
        title: 'Before & After',
        body: 'The homepage transformation — from a tutorial-heavy landing page to a dashboard that gives users immediate visibility into their programs and status.',
        cards: [
          {
            icon: '📄',
            title: 'Before',
            body: 'Homepage dominated by tutorials and onboarding content. Key program data buried. Users required to navigate multiple levels to understand portfolio status.',
            image: '/case-studies/jira-align-1/013-old-home-starred.png',
          },
          {
            icon: '📊',
            title: 'After',
            body: 'Homepage redesigned as a true dashboard — starred programs, status at a glance, and a clear hierarchy that surfaces the right information to the right user immediately.',
            image: '/case-studies/jira-align-1/014-new-home-starred.png',
          },
        ],
      },
      {
        label: 'Outcomes & Impact',
        title: '"Great design isn\'t just about pixels."',
        body: 'This work reminded me: great design isn\'t just about pixels. It\'s about alignment — between people, systems, and strategy.',
      },
    ],
  },

  // ─── NARS Virtual Try-On ─────────────────────────────────────────────────────
  {
    slug: 'virtual-tryon',
    title: 'NARS Virtual Try-On',
    subtitle: 'Beauty tech + experience design',
    tags: ['Consumer', 'UX', 'Beauty', 'Design Sprint'],
    year: '2020',
    role: 'Lead UX Designer',
    company: 'NARS',
    heroImage: '/case-studies/virtual-tryon/001-cover.png',
    sections: [
      {
        title: 'Project Highlight',
        body: 'Virtual try-on technology promises to bridge the gap between digital and physical beauty retail. This project explored whether VTO could genuinely compete with in-store experiences — and what that product vision would look like.',
      },
      {
        label: 'Solving for the "fear of the wrong shade"',
        title: 'Solving for the "fear of the wrong shade"',
      
        body: 'The pandemic-induced shift to 100% e-commerce created a massive "confidence gap" for NARS customers. Without the ability to swatch products on skin, shoppers faced high decision anxiety regarding shade matching and finish accuracy, leading to decreased conversion and increased potential for returns. This project sought to determine if Augmented Reality (AR) could evolve from a digital novelty into a functional utility that provides the same psychological certainty as a physical store visit.',
      },
      {
        label: 'North Star Design Sprint',
        title: 'North Star Design Sprint',
        body: 'A North Star helps teams to clearly define goals, validate assumptions, and decide on a product roadmap before starting development or committing to a set of features. It seeks to address strategic issues using interdisciplinary, rapid prototyping, and user testing.\n\nI facilitated a remote design sprint because — COVID. It was great. I would say even more efficient than many design sprints I\'ve been a part of.\n\n**Process:** Created Miro Board guide · Independent work areas for participants · 2-day storyboards · 2 days documentation · Presented to NARS internal branding team.',
        image: '/case-studies/virtual-tryon/002-screen-shot-2020-05-21-at-3-38-05-pm.png',
        embedUrl: 'https://miro.com/app/live-embed/o9J_ku48GzU=/?embedMode=view_only_without_ui&moveToViewport=-7419,7512,4060,3334&embedId=554913942218',
      },
      {
        label: 'The Question & Goal',
        title: 'Key questions & goals',
        body: '**THE QUESTION:**\nCan we really replace the need to try on products physically before buying and compete with larger box stores?\n\n**THE GOAL:**\nIn two years\' time we will have brought new users to the world of beauty using VTO as a tool for personalization, social connection, interaction, and education.',
      },
      {
        layout: 'gallery',
        label: 'North Star',
        title: 'NARS North Star story',
        body: '',
        images: [
          '/case-studies/virtual-tryon/019-screen-shot-2020-05-21-at-3-58-37-pm.png',
          '/case-studies/virtual-tryon/020-screen-shot-2020-05-21-at-3-58-50-pm.png',
          '/case-studies/virtual-tryon/021-screen-shot-2020-05-21-at-3-59-04-pm.png',
          '/case-studies/virtual-tryon/022-screen-shot-2020-05-21-at-3-59-15-pm.png',
          '/case-studies/virtual-tryon/023-screen-shot-2020-05-21-at-3-59-30-pm.png',
          '/case-studies/virtual-tryon/024-screen-shot-2020-05-21-at-3-59-36-pm.png',
          '/case-studies/virtual-tryon/025-screen-shot-2020-05-21-at-3-59-42-pm.png',
          '/case-studies/virtual-tryon/026-screen-shot-2020-05-21-at-3-59-52-pm.png',
          '/case-studies/virtual-tryon/027-screen-shot-2020-05-21-at-3-59-58-pm.png',
          '/case-studies/virtual-tryon/028-screen-shot-2020-05-21-at-4-00-05-pm.png',
          '/case-studies/virtual-tryon/029-screen-shot-2020-05-21-at-4-00-12-pm.png',
          '/case-studies/virtual-tryon/030-screen-shot-2020-05-21-at-4-00-18-pm.png',
          '/case-studies/virtual-tryon/031-screen-shot-2020-05-21-at-4-00-25-pm.png',
          '/case-studies/virtual-tryon/032-screen-shot-2020-05-21-at-4-00-34-pm.png',
          '/case-studies/virtual-tryon/033-screen-shot-2020-05-21-at-4-00-41-pm.png',
          '/case-studies/virtual-tryon/034-screen-shot-2020-05-21-at-4-00-56-pm.png',
          '/case-studies/virtual-tryon/035-screen-shot-2020-05-21-at-4-01-05-pm.png',
        ],
      },
      {
        label: 'Process',
        title: 'How Might We\'s',
        body: 'Generated opportunity statements across personalization, education, social connection, and in-store parity — framing the design space before any solutions were considered.',
        images: ['/NarsHMWBoard.png', '/Nars_HMW.jpg'],
      },
      {
        label: 'Sketch & Decide',
        title: 'Storyboards',
        body: 'Two days of independent storyboarding produced multiple competing visions for the VTO experience, each grounded in a distinct user motivation.',
        images: ['/Nars_RemoteDesignSprint.jpg', '/Nars_Storys.png', '/case-studies/virtual-tryon/003-screen-shot-2020-05-21-at-3-38-18-pm.png', '/case-studies/virtual-tryon/004-screen-shot-2020-05-21-at-3-38-26-pm.png'],
      },
      {
        label: 'Process',
        title: 'The Sprint',
        body: 'Converged on the strongest concepts through dot voting and structured critique. Output: a testable prototype and a north star product vision presented to the NARS internal branding team.',
        images: ['/Crazy8.jpg', '/NarsVTOCategories.jpg', '/Nars_turnHead.jpg', '/Nars_RemoteDesignSprint.png'],
      },
      {
        layout: 'gallery',
        label: 'Process',
        title: 'Sprint photos',
        body: '',
        images: [
          '/case-studies/virtual-tryon/006-img-2076.jpg',
          '/case-studies/virtual-tryon/007-img-2108.jpg',
          '/case-studies/virtual-tryon/008-img-2111.jpg',
          '/case-studies/virtual-tryon/009-img-2107.jpg',
          '/case-studies/virtual-tryon/010-img-2109.jpg',
          '/case-studies/virtual-tryon/011-img-2106.jpg',
          '/case-studies/virtual-tryon/012-img-2105.jpg',
          '/case-studies/virtual-tryon/013-img-2075.jpg',
          '/case-studies/virtual-tryon/014-img-2074.jpg',
          '/case-studies/virtual-tryon/015-img-2110.jpg',
          '/case-studies/virtual-tryon/016-img-2073.jpg',
          '/case-studies/virtual-tryon/017-img-2048.jpg',
          '/case-studies/virtual-tryon/018-img-2047.jpg',
        ],
      },
      {
        label: 'Process',
        title: 'Prototype of Northstar',
        body: 'Interactive prototype built to test the north star concept with real users — validating whether VTO could deliver the personalization and social experience the brand wanted.',
        gifs: ['/VTO_1.gif', '/VTO_2.gif'],
        embedUrl: 'https://player.vimeo.com/video/421272357?badge=0&autopause=0',
        embedAspect: '240/344',
      },
    ],
  },

  // ─── Ingest ──────────────────────────────────────────────────────────────────
  {
    slug: 'disco-ingest',
    title: 'DISCO Ingest',
    subtitle: 'Ingest 14 TB of data — high-speed uploader',
    tags: ['Legal Tech', 'Enterprise', 'SaaS'],
    year: '2019',
    role: 'Senior Product Designer',
    company: 'DISCO',
    heroImage: '/Ingest hero.png',
    sections: [
      {
        label: 'PROJECT OVERVIEW',
        title: 'Getting data into the product',
        body: 'DISCO handles uploads and collections of databases through a mail service. A company wanting to import data into DISCO would manually send hardware through FedEx to our Data-ops team — a process that was timely, costly, and completely opaque to the customer.\n\nProviding a platform where users can upload and remediate their own data allows users to load data directly into their database without delays of sending data via hard drive or FTP.',
        image: '/Ingest_design_strategy.png',
      },
      {
        layout: 'gallery',
        label: 'Project Overview',
        title: 'Early concepts',
        body: '',
        images: [
          '/case-studies/disco-ingest/001-menu-proposal-1x.png',
          '/case-studies/disco-ingest/002-screen-shot-2020-09-10-at-3-25-01-pm.jpg',
        ],
      },
      {
        layout: 'split',
        imagePosition: 'right',
        label: 'Problem',
        title: 'The Problem',
        body: 'The existing ingest process was entirely manual — hardware mailed via FedEx, a support team running a remediation runbook, and customers left completely in the dark.',
        image: '/case-studies/disco-ingest/003-screen-shot-2020-06-15-at-11-38-05-am.png',
        features: [
          {
            emoji: '🚚',
            title: 'Getting data ingested without going through data ops (no FedEx)',
            body: 'Eliminate the dependency on physical hardware shipping and manual data operations intervention.',
          },
          {
            emoji: '👁️',
            title: 'No visibility into status once data was shipped',
            body: 'Customers were left in the dark about their data status after mailing hardware.',
          },
          {
            emoji: '📋',
            title: 'Ingest report was an Excel sheet — no in-product feedback',
            body: 'No real-time feedback loop within the product to track progress or issues.',
          },
          {
            emoji: '✏️',
            title: 'Inability to edit ingested documents with errors yourself',
            body: 'Users couldn\'t fix errors directly, requiring support intervention for every issue.',
          },
          {
            emoji: '🎫',
            title: 'Overlay requests (replacing/updating values) required a support ticket',
            body: 'Simple data updates required opening support tickets instead of self-service.',
          },
        ],
      },
      {
        label: 'RESEARCH',
        title: 'Discovery',
        body: 'No other e-discovery tool in the market allows clients to upload data directly into their system through a cloud-based system. We had many clients request this capability. Due to the high volume of requests, we were given the green light to create a tool called the "High Speed Uploader."\n\nAfter launching we received lots of admiration and excitement to push the technology even further. We did **discovery research** with CS DISCO Data-ops team and several internal and external customers. During **journey mapping** sessions and client outreach, participants shared their current processes — and it became clear that being able to self-remediate files on the client side was a huge priority. Support from executives was so strong that self-remediation became a must-have on the product roadmap.',
      },
      {
        layout: 'split',
        imagePosition: 'right',
        label: 'Research',
        title: 'Becoming an expert on load files',
        body: 'I had many sessions reviewing and transcribing a manual process created by Data Ops. A lot of my preliminary research involved bringing to light current processes, transcribing, and creating documentation. This technical grounding was essential — it\'s impossible to design for a workflow you don\'t fully understand.',
        image: '/case-studies/disco-ingest/004-loadfilestructure.png',
      },
      {
        label: 'Research',
        title: 'User journeys — current vs. desired',
        body: 'Thoroughly documented current user flow vs. desired user flow to make the gap between pain and solution concrete for the team.',
        image: '/case-studies/disco-ingest/005-frame-1.png',
      },
      {
        label: 'Design Process',
        title: 'Design & User Testing',
        body: 'With official backing and specific needs raised from sessions with clients and internal customers, we laid out a roadmap to tackle the basic native ingest.\n\nWe started with innumerable **white-boarding sessions and hand sketches**, uncovering technical aspects of the underlying platform that would add complexities and unexpected design constraints. I built out **user flows** to account for the intended interactions and decision points, working with our PM and engineering leads to ensure we didn\'t miss potential issues.\n\nOur early **wireframes** and concepts were frequently vetted with our engineering partners. When our UI became more fully formed, we worked with our **Design Systems** team to ensure we were using correct patterns — and the project led to the creation and codification of several new components for all product development teams.\n\nI created a prototype through InVision to run **usability tests** with our clients and client services team, returning to provide insights on potential points of confusion and complexity.',
      },
      {
        label: 'Research',
        title: 'Research goals & synthesis',
        body: 'Conducted remote and onsite user interviews and gathered valuable feedback to enhance usability. Documented findings and patterns across multiple studies, and made recommendations based on synthesis.',
        image: '/case-studies/disco-ingest/006-goals.png',
        caption: 'Conducted remote and onsite user interviews and gathered valuable feedback and enhanced usability.',
      },
      {
        label: 'Research',
        title: 'SYNTHESIS',
        body: 'Documenting our findings and patterns amongst multiple different studies, Made recommendations based off of our synthesis.',
        layout: 'gallery',
        images: [
          '/CSDisco_Synthesis.jpg',
          '/CSDisco_Synthesis2.jpg',
          '/CSDisco1.jpg',
          '/CSDisco2.jpg',
          '/CSDisco3.jpg',
        ],
      },
      {
        label: 'Research',
        title: 'Highlight reel',
        body: 'Created insight-driven highlight reels from customer interviews and prototype testing sessions to surface recurring themes, validate usability concerns, and align cross-functional stakeholders around real customer behavior.',
        embedUrl: 'https://player.vimeo.com/video/357960596?h=3297228d2a&badge=0&autopause=0&player_id=0&app_id=58479',
      },
      {
        layout: 'gallery',
        label: 'Research',
        title: 'Interview findings deck',
        body: '',
        images: [
          '/case-studies/disco-ingest/024-ss-ingest-interviews-findings-page-01.jpg',
          '/case-studies/disco-ingest/025-ss-ingest-interviews-findings-page-02.jpg',
          '/case-studies/disco-ingest/026-ss-ingest-interviews-findings-page-03.jpg',
          '/case-studies/disco-ingest/027-ss-ingest-interviews-findings-page-04.jpg',
          '/case-studies/disco-ingest/028-ss-ingest-interviews-findings-page-05.jpg',
          '/case-studies/disco-ingest/029-ss-ingest-interviews-findings-page-06.jpg',
          '/case-studies/disco-ingest/030-ss-ingest-interviews-findings-page-07.jpg',
          '/case-studies/disco-ingest/031-ss-ingest-interviews-findings-page-08.jpg',
          '/case-studies/disco-ingest/032-ss-ingest-interviews-findings-page-09.jpg',
          '/case-studies/disco-ingest/033-ss-ingest-interviews-findings-page-10.jpg',
          '/case-studies/disco-ingest/034-ss-ingest-interviews-findings-page-11.jpg',
          '/case-studies/disco-ingest/035-ss-ingest-interviews-findings-page-12.jpg',
          '/case-studies/disco-ingest/036-ss-ingest-interviews-findings-page-13.jpg',
          '/case-studies/disco-ingest/037-ss-ingest-interviews-findings-page-14.jpg',
          '/case-studies/disco-ingest/038-ss-ingest-interviews-findings-page-15.jpg',
          '/case-studies/disco-ingest/039-ss-ingest-interviews-findings-page-16.jpg',
          '/case-studies/disco-ingest/040-ss-ingest-interviews-findings-page-17.jpg',
          '/case-studies/disco-ingest/041-ss-ingest-interviews-findings-page-18.jpg',
          '/case-studies/disco-ingest/042-ss-ingest-interviews-findings-page-19.jpg',
          '/case-studies/disco-ingest/043-ss-ingest-interviews-findings-page-20.jpg',
          '/case-studies/disco-ingest/044-ss-ingest-interviews-findings-page-21.jpg',
          '/case-studies/disco-ingest/045-ss-ingest-interviews-findings-page-22.jpg',
          '/case-studies/disco-ingest/046-ss-ingest-interviews-findings-page-23.jpg',
          '/case-studies/disco-ingest/047-ss-ingest-interviews-findings-page-24.jpg',
          '/case-studies/disco-ingest/048-ss-ingest-interviews-findings-page-25.jpg',
          '/case-studies/disco-ingest/049-ss-ingest-interviews-findings-page-26.jpg',
          '/case-studies/disco-ingest/050-ss-ingest-interviews-findings-page-27.jpg',
          '/case-studies/disco-ingest/051-ss-ingest-interviews-findings-page-28.jpg',
          '/case-studies/disco-ingest/052-ss-ingest-interviews-findings-page-29.jpg',
        ],
      },
      {
        label: 'OUTCOMES',
        title: 'Outcomes',
        body: '',
        featureLayout: 'accordion',
        features: [
          { title: 'Reduced debate/opinion-driven decisions' },
          { title: 'Accelerated prioritization' },
          { title: 'Increased stakeholder empathy' },
          { title: 'Clarified product direction' },
          { title: 'Validated assumptions before engineering investment' },
        ],
      },
      {
        layout: 'gallery',
        label: 'Results',
        title: 'Findings & insights',
        body: '',
        images: [
          '/case-studies/disco-ingest/012-1.png',
          '/case-studies/disco-ingest/013-2.png',
          '/case-studies/disco-ingest/014-3.png',
          '/case-studies/disco-ingest/015-4.png',
          '/case-studies/disco-ingest/016-5.png',
          '/case-studies/disco-ingest/017-6.png',
          '/case-studies/disco-ingest/018-7.png',
          '/case-studies/disco-ingest/019-dark.png',
          '/case-studies/disco-ingest/020-frame-1.png',
          '/case-studies/disco-ingest/021-frame-2.png',
        ],
      },
      {
        label: 'Results',
        title: 'Findings, fixes & results',
        body: 'Final study findings compiled, prototype updated in InVision, and design specifications delivered to engineering. The team delivered an MVP to customers a few months later.',
        steps: [
          {
            title: 'Fixes',
            body: 'Design refinements based on usability findings — addressing points of confusion surfaced during testing with clients and the client services team.',
            image: '/case-studies/disco-ingest/022-fixes.png',
          },
          {
            title: 'Results',
            body: 'Shipped results — the self-service ingest experience in production. Extremely positive feedback from clients, with strong demand to push the full self-remediation version forward.',
            image: '/case-studies/disco-ingest/023-results-web.png',
          },
        ],
      },
      {
        label: 'FINAL DESIGN',
        title: 'Handoff',
        body: 'With an updated design implemented and our first type of ingest (native ingest) was released to our first set of external clients. Extremely positive feedback flowed back, and the desire from clients for the full self remediation version was strong. Leadership encouraged us to push forward quickly.\n\nWith the final study findings compiled, I updated the final prototype in Invision and delivered design specifications to our engineering team. We reviewed the spec, and the team delivered an MVP to customers a few months later.',
        embedUrl: 'https://player.vimeo.com/video/357961112?h=340abd5dee&badge=0&autopause=0&player_id=0&app_id=58479',
      },
      {
        label: 'FINAL DESIGN',
        title: 'Download Case Study',
        body: '<a href="https://go.csdisco.com/l/478782/2019-06-12/5dm5g/478782/78887/DISCO_High_Speed_Uploader_case_study.pdf" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-zinc-800 transition">Download case study & view press release →</a>',
      },
      {
        label: 'Client Testimonial',
        title: '"DISCO\'s review platform is amazing."',
        body: '"DISCO\'s review platform is amazing. DISCO AI, its ECA capabilities and their high-speed uploader were crucial in reviewing the mind-blowing 14 TB of data for our client quickly and efficiently."\n\n— **Simon Meiklejohn**, Associate Director, Legal Solutions, Asia Pacific, Exigent',
      },
      {
        label: 'North Star',
        title: 'North Star Design Sprint',
        body: 'After ingest launched we kicked off a North Star design sprint to align and understand how the future of getting information in and out of DISCO might look like.\n\nNorth star design sprint for all things self-service in our application — gathering of the minds to ideate product offerings for self-service uploading, reporting, billing, and matter creation.',
        image: '/case-studies/disco-ingest/055-screen-shot-2020-06-15-at-12-26-35-pm.png',
      },
      {
        label: 'FINAL DESIGN',
        title: 'Prototype story',
        body: 'North star design sprint for all things self-service in our application. Gathering of the minds to ideate product offerings for self-service uploading, reporting, billing, and matter creation.',
        embedUrl: 'https://player.vimeo.com/video/357973048?h=c08313bd23&badge=0&autopause=0&player_id=0&app_id=58479',
      },
    ],
  },

  // ─── Documentation ───────────────────────────────────────────────────────────
  {
    slug: 'documentation',
    title: 'Documentation',
    subtitle: 'Case study · Interaction Design · E2E',
    tags: ['DevTools', 'IA', 'Documentation', 'Spec Work'],
    year: '2019',
    role: 'Senior Product Designer',
    company: 'DISCO',
    heroImage: '/case-studies/documentation/000-hero.png',
    sections: [
      {
        label: 'Final Product',
        title: 'Final product',
        body: '',
        embedUrl: 'https://player.vimeo.com/video/360903304?h=5b7648c24b&badge=0&autopause=0',
        embedAspect: '426/142',
      },
      {
        label: 'Process',
        title: 'Documenting current state and future state',
        body: 'Documenting the current manual process using a system diagram, then creating an optimal proposal for the administrator and the user. Three system diagram versions were developed and reviewed with stakeholders.',
        layout: 'diagrams',
        diagrams: [
          {
            tag: 'Current state',
            title: 'LF current flow',
            summary: 'Documenting the as-is manual process',
            actor: 'Data Ops (internal team)',
            scenario: 'A client sends a load file over FTP. Data Ops moves it through a chain of internal tools by hand before anything reaches DISCO.',
            image: '/case-studies/documentation/003-lf-current-flow.png',
            steps: [
              'Copies volume paths into the internal ingest report creator',
              'Checks the volume folder and sends errors back to the client to fix',
              'Opens a Zendesk ticket and fills out a 3-tab QC spreadsheet',
              'Uploads through RealTime DataXO, then into DISCO Matters',
              'Hand-edits .opt and .dat files with search-and-replace when errors appear',
            ],
            chipsLabel: 'Tools touched',
            chips: ['Ingest report creator', 'Volume folder', 'Zendesk', 'QC spreadsheet', 'RealTime DataXO', 'DISCO Matters upload'],
            chipTone: 'warn',
          },
          {
            tag: 'Proposal · v2',
            title: 'LF future flow v2',
            summary: 'First proposed optimized path',
            actor: 'User (self-service)',
            scenario: 'The user uploads their own load file in DISCO. The product validates and maps it, taking Data Ops out of the loop.',
            image: '/case-studies/documentation/004-lf-future-flow-v2-wimages.png',
            steps: [
              'Offers a saved template when the load file looks familiar',
              'Validates the load file and blocks mapping until it passes',
              'Checks 3 error types: structure, field data types, and referential integrity',
              'Shows failing rows alongside the specific structure errors',
              'Confirms field mapping against DISCO fields',
            ],
            chipsLabel: 'What changed',
            chips: ['Self-service upload', 'Template reuse', 'Automatic validation'],
          },
          {
            tag: 'Final · v3',
            title: 'LF future flow v3',
            summary: 'Refined final proposal after stakeholder alignment',
            actor: 'User (self-service)',
            scenario: 'Stakeholder feedback simplified the flow into a step-by-step wizard with clear checkpoints and a recovery path when a load file fails.',
            image: '/case-studies/documentation/005-lf-future-flow-v3.png',
            steps: [
              'Name, description, and alert preferences, remembered from last time',
              'Choose files — the opt file is auto-selected, with warnings for unusual picks',
              'Validation fails fast; the user fixes the load file outside DISCO and re-uploads',
              'Pick a named template, with warnings for fields missing from the load file',
              'On-demand mapping validation flags type mismatches, then ingest options and summary',
            ],
            chipsLabel: 'What changed',
            chips: ['Remembered preferences', 'Clear recovery path', 'Type-aware mapping warnings'],
          },
        ],
      },
      {
        label: 'Alignment · UI Experience',
        title: 'Detailed card states',
        body: 'After getting approval for the optimal user journey, I documented each card state in detail across three ingest scenarios, each with its own edge cases and state management requirements. The system diagram answered two questions that wireframes alone couldn\'t:',
        questions: [
          { audience: 'Admin', text: 'What does the admin see on the back end?' },
          { audience: 'User', text: 'What does the user see, and how do we communicate the remediation of their files?' },
        ],
        layout: 'diagrams',
        diagrams: [
          {
            tag: 'Native files',
            title: 'Native ingest with remediation',
            summary: 'Files that need special handling are fixed by DISCO Data Ops',
            actor: 'User + DISCO Data Ops',
            scenario: 'A user uploads native files. Anything that needs special handling is routed to DISCO Data Ops, who remediate it behind the scenes while the user follows progress on a single card.',
            screens: [
              { src: '/case-studies/documentation/006-native-flow-yes-disco-remediation-2x.png', caption: 'User and Data Ops card states' },
              { src: '/case-studies/documentation/007-ingestdonenon-disco-people-2x.png', caption: 'Email to an included teammate' },
              { src: '/case-studies/documentation/008-ingestdoneremediation-2x.png', caption: 'Email to the person who ran the ingest' },
            ],
            stepsLabel: 'What the screens show',
            steps: [
              'New ingest → Native files starts a progress card: transfer, unpack, create documents, build relationships, Data Ops QC',
              'The card tells the user when files needing special handling have gone to Data Ops',
              'Data Ops see the same card with admin actions: mark as complete, ingest and exception reports',
              'After QC, the user can open the new documents straight from the card',
              'Completion emails report how many documents were routed to Data Ops',
            ],
            chipsLabel: 'States covered',
            chips: ['In progress', 'Data Ops QC', 'Complete', 'Email notifications'],
            chipTone: 'neutral',
          },
          {
            tag: 'Native files',
            title: 'Native ingest without remediation',
            summary: 'The user handles their own exceptions, so the flow is shorter',
            actor: 'User',
            scenario: 'The user chooses to handle exceptions themselves ("I got this"). With no Data Ops QC stage, the ingest finishes sooner and the card goes straight to complete.',
            screens: [
              { src: '/case-studies/documentation/009-native-flow-no-disco-remediation-2x.png', caption: 'Card states without Data Ops QC' },
              { src: '/case-studies/documentation/010-currentview-noremediation-2x.png', caption: 'Ingest details' },
              { src: '/case-studies/documentation/011-ingestdonenoremediation-2x.png', caption: 'Completion email' },
            ],
            stepsLabel: 'What the screens show',
            steps: [
              'A four-stage progress card, with no Data Ops QC stage',
              'The card confirms "Your ingest is complete" and links to the new documents',
              'Ingest details record every setting, including exception handling: "I got this"',
              'The completion email links straight to the ingest',
            ],
            chipsLabel: 'States covered',
            chips: ['In progress', 'Complete', 'Ingest details', 'Email notification'],
            chipTone: 'neutral',
          },
          {
            tag: 'Load file',
            title: 'Load file without remediation',
            summary: 'Data Ops split the load file into linked supporting ingests',
            actor: 'User + DISCO Data Ops',
            scenario: 'A user uploads a load file. It waits in the Data Ops queue while Data Ops create supporting child ingests and link them back to the original.',
            screens: [
              { src: '/case-studies/documentation/012-screen-shot-2019-09-18-at-3-46-52-pm.png', caption: 'Transfer and Data Ops server view' },
              { src: '/case-studies/documentation/013-screen-shot-2019-09-18-at-3-47-15-pm.png', caption: 'Child ingests, completion and delete' },
              { src: '/case-studies/documentation/014-load-file-remediation-child-2x.png', caption: 'Parent ingest details' },
            ],
            stepsLabel: 'What the screens show',
            steps: [
              'The load file transfers, then waits in the Data Ops queue',
              'Data Ops create child ingests (WH001_1, WH001_2) and link them to the parent',
              'The parent holds at 90% until every child ingest finishes',
              'Data Ops mark the parent complete, which notifies everyone on the ingest',
              'Details link parent and children both ways; deleting a parent warns that its children go too',
            ],
            chipsLabel: 'States covered',
            chips: ['Data Ops queue', 'Parent and child ingests', 'Mark as complete', 'Delete warnings'],
            chipTone: 'neutral',
          },
        ],
      },
    ],
  },

  // ─── Cross-Matter AI Models ──────────────────────────────────────────────────
  {
    slug: 'crossmatter-ai-models',
    title: 'Cross-Matter AI Models',
    subtitle: 'AI assisted discovery · Systems design',
    tags: ['AI', 'Enterprise', 'SaaS', 'Legal Tech'],
    year: '2019',
    role: 'Senior Product Designer',
    company: 'DISCO',
    heroImage: '/case-studies/crossmatter-ai-models/000-hero.png',
    sections: [
      {
        title: 'Cross-Matter AI Models',
        body: 'AI models leverage existing work product across DISCO\'s organization to accelerate and enrich tagging predictions. Users can find evidence faster by leveraging tagging decisions from across their organization. "Boosting" tags with appropriate cross-matter AI models enables better predictions instantly.',
        image: '/case-studies/crossmatter-ai-models/001-2-2.png',
      },
      {
        label: 'Context',
        title: 'What is a Tag?',
        body: 'Tagging documents allows filtering and narrowing documents for production. DISCO AI enables continuous learning on tags for faster document discovery — called "tag predictions."\n\nLike Netflix recommendations, DISCO AI identifies similar document characteristics and surfaces related documents. Tag predictions improve with each tagging decision made — which creates an enormous untapped opportunity when those predictions stay locked inside a single matter.',
        image: '/case-studies/crossmatter-ai-models/002-tags.png',
      },
      {
        label: 'Problem',
        title: 'The Problem',
        body: 'DISCO tags empower search and review within single matters. During review, reviewers tag documents to aid case decisions and relevancy. However, past findings, knowledge, and discovery work cannot transfer across the organization to new or ongoing matters.\n\nThis represents a huge loss of knowledge transfer — customers cannot apply learnings from past matters to new matters, meaning the AI has to start from zero every time. Applying previous learnings would dramatically improve AI predictions and accuracy.',
      },
      {
        label: 'Opportunity',
        title: 'Identifying Opportunities',
        body: 'Currently, learnings from past matters cannot be applied to new matters. This meant:\n\n• Users could move through reviews faster with past learnings applied\n• Shared tag models could jumpstart reviews\n• Higher accuracy would be placed on classifiers, junk, and privileged documents\n• AI tag predictions improve with each decision — but all that value was being discarded at matter close',
        image: '/case-studies/crossmatter-ai-models/003-ai-predictions.png',
      },
      {
        label: 'Challenge',
        title: 'The Challenge',
        body: 'When AI tags are applied in the product, the system learns from those tags. The need exists to re-use learned tags and apply them to future matters — sharing learning across multiple organizations.\n\nThe legal community expresses hesitation about metadata sharing without proper permissions. The challenge is making companies feel empowered to use this workflow-improving feature while ensuring they don\'t feel they\'re leaking private information.\n\nThe solution: expose this notion to organizational admins rather than individual users — giving control to the right person, not everyone.',
        image: '/case-studies/crossmatter-ai-models/004-ai-husky.png',
      },
      {
        label: 'Process',
        title: 'Workshop, Whiteboard & Discovery',
        body: 'Started with a workshop aligning design, development, and engineering teams. Defined users, created and prioritized user stories, and sketched initial storyboards across multiple flows.\n\nMultiple iterations revealed that "making our customer aware of what we were doing ultimately made people uncomfortable." The pivot: expose this to organizational admins rather than individual reviewers — shifting the permission model to protect privacy while enabling the capability.\n\nWorked with the AI team to communicate how organizational admins could choose which tags to make available for organization subscription. Determined that document data wouldn\'t be shared cross-matters — only predictive data would link to shared tags.',
        layout: 'gallery',
        images: [
          '/case-studies/crossmatter-ai-models/005-bob-flow-1.png',
          '/case-studies/crossmatter-ai-models/006-flow-1-1.png',
          '/case-studies/crossmatter-ai-models/007-flow-1-2.png',
          '/case-studies/crossmatter-ai-models/008-flow-1-3.png',
          '/case-studies/crossmatter-ai-models/009-flow-1-4.png',
          '/case-studies/crossmatter-ai-models/010-flow-1-5.png',
          '/case-studies/crossmatter-ai-models/011-carol-flow-2.png',
          '/case-studies/crossmatter-ai-models/012-flow-2-1.png',
          '/case-studies/crossmatter-ai-models/013-flow-2-2.png',
          '/case-studies/crossmatter-ai-models/014-flow-2-3.png',
          '/case-studies/crossmatter-ai-models/015-flow-2-4-2.png',
          '/case-studies/crossmatter-ai-models/016-flow-2-4-3.png',
          '/case-studies/crossmatter-ai-models/017-flow-2-4-4.png',
          '/case-studies/crossmatter-ai-models/018-flow-2-4-5.png',
          '/case-studies/crossmatter-ai-models/019-flow-2-4.png',
          '/case-studies/crossmatter-ai-models/020-flow-2-7.png',
          '/case-studies/crossmatter-ai-models/021-flow-2-8.png',
          '/case-studies/crossmatter-ai-models/022-flow-2-9.png',
          '/case-studies/crossmatter-ai-models/023-flow-2-10.png',
          '/case-studies/crossmatter-ai-models/024-carol-flow3.png',
          '/case-studies/crossmatter-ai-models/025-notification1.png',
          '/case-studies/crossmatter-ai-models/026-notification2.png',
          '/case-studies/crossmatter-ai-models/027-notification3.png',
          '/case-studies/crossmatter-ai-models/028-notification5.png',
        ],
      },
      {
        label: 'Research',
        title: 'Research & Validation',
        body: 'Collected terabytes of data for AI tags that would be wasted at the end of each matter. Interviewed customers about their needs and found strong demand for cross-matter reuse.\n\n• Customers wanted to repurpose data on other matters\n• Tested sample AI insights that actually informed new matters\n• Built an interactive prototype presented during a Product Advisory Council meeting in Chicago\n• Various users interacted with the prototype and provided feedback, which was incorporated into the design',
        images: [
          '/case-studies/crossmatter-ai-models/029-screen-shot-2020-06-15-at-3-11-30-pm.png',
          '/case-studies/crossmatter-ai-models/030-boost-ai-predictions.png',
        ],
      },
      {
        label: 'Design',
        title: 'Mocks, test, improve',
        body: 'After several iterations with the team, I built out a rich interactive prototype. We presented this prototype during a product advisory council meeting in Chicago. We had various users interact with the prototype and received great feedback. I built in a lot of that feedback, and we MVP\'d future enhancements that were noted during these mini demos.',
        embedUrl: 'https://player.vimeo.com/video/357951522?badge=0&autopause=0',
      },
      {
        layout: 'gallery',
        label: 'Design',
        title: 'Iterations',
        body: '',
        images: [
          '/case-studies/crossmatter-ai-models/032-2-1.png',
          '/case-studies/crossmatter-ai-models/033-image-asset.png',
        ],
      },
      {
        label: 'Customer Feedback',
        title: 'Product Advisory Council',
        body: 'The PAC includes senior leadership, top engineers, DISCO legal practitioners, and clients (law firm, corporate, service provider) to ensure nothing is lost in translation.\n\nSpecifically designed for hands-on interaction with product innovation and engineering solutions. Groups of more than 60 clients and partners have gathered to collaboratively drive DISCO innovation, spending hours with the team because results yield better-fitting tools.',
      },
      {
        label: 'Delivery',
        title: 'Delivery & Impact',
        body: '"Now, legal teams can apply the power of AI fueled by millions of documents across hundreds of matters before a single document in a new case has been tagged."\n\n— **Kieth Zeollner**\n\nUpdated the final prototype in Principle and delivered design specifications to the engineering team. The team delivered to customers months later.',
        features: [
          {
            title: 'Press Release',
            body: 'DISCO Updates Analytics Suite — see the press release for the public announcement of cross-matter AI model sharing.',
          },
          {
            title: 'Next Steps',
            body: 'Watch our full story sessions — kick off North Star Design Sprint for AI analytics.',
          },
        ],
      },
    ],
  },

  // ─── Topic Clustering ────────────────────────────────────────────────────────
  {
    slug: 'topic-clustering',
    title: 'Topic Clustering',
    subtitle: 'AI assisted visual search · Systems design',
    tags: ['AI', 'Enterprise', 'Discovery', 'Legal Tech'],
    year: '2019',
    role: 'Senior Product Designer',
    company: 'DISCO',
    heroImage: '/case-studies/topic-clustering/000-hero.png',
    sections: [
      {
        title: 'Topic Clustering',
        body: 'Topic clustering is a powerful visual search tool that allows the user to quickly identify patterns within a data set. Rather than searching for what you know, it surfaces what you don\'t — grouping documents by conceptual similarity so reviewers can navigate by theme rather than keyword.',
        image: '/case-studies/topic-clustering/001-search-home.png',
      },
      {
        label: 'Process',
        title: 'User Journey — Part 1',
        body: 'Created stories and flows to represent different use cases, and mapped out the customer journey. The initial journey mapping covered the full spectrum of reviewer workflows — from first exposure to topic clusters through investigation and document selection.',
        layout: 'journey',
        persona: {
          name: 'Bob',
          role: 'Staff attorney',
          scenario: 'Use case: early case assessment',
          context: '800,000 documents ingested for a contract dispute over the sale and transfer of intellectual property.',
          goals: [
            'Estimate the extent and cost of review',
            'Find "hot" documents for targeted review',
            'Spot documents that are missing',
            'Shape the linear review strategy',
          ],
        },
        journey: [
          {
            title: 'Orient',
            body: 'Starts from a map of the whole matter. AI groups every document into topic clusters; hovering reveals key terms and snippets, so Bob picks the largest contract cluster to start.',
            image: '/case-studies/topic-clustering/journey-orient-map.jpg',
          },
          {
            title: 'Investigate',
            body: 'Opens the cluster\'s terms, snippets, and metadata. He renames it to remember it, then drills into a mixed-language cluster to split German contracts from English ones.',
            image: '/case-studies/topic-clustering/journey-investigate-panel.jpg',
            outcomes: [
              { kind: 'rename', label: 'Elizabeth Contracts' },
              { kind: 'folder', label: 'German Contracts' },
            ],
          },
          {
            title: 'Organize',
            body: 'Pulls Raymond\'s documents closer on the map, sizes clusters by search-term hits, mass-tags junk, and flags hot documents — spotting a gap in Elizabeth\'s files along the way.',
            image: '/case-studies/topic-clustering/journey-organize-custodian.jpg',
            outcomes: [
              { kind: 'folder', label: 'French Privilege' },
              { kind: 'tag', label: 'junk' },
              { kind: 'hot', label: 'hot' },
            ],
          },
          {
            title: 'Hand off',
            body: 'Passes the curated folders to Casey, the associate attorney, so targeted review starts focused and privileged material stays out of her searches.',
            handoff: { from: 'Bob', to: 'Casey' },
            outcomes: [{ kind: 'done', label: 'Ready for targeted review' }],
          },
        ],
        journeyOutcome: 'Bob leaves with a feel for how many documents are responsive, a cost and time estimate for review, and a known gap to close with a custodian.',
        sourceDoc: {
          label: 'View the original scenario doc',
          pages: [
            '/case-studies/topic-clustering/002-tc4-page-01.jpg',
            '/case-studies/topic-clustering/003-tc4-page-02.jpg',
            '/case-studies/topic-clustering/004-tc4-page-03.jpg',
            '/case-studies/topic-clustering/005-tc4-page-04.jpg',
            '/case-studies/topic-clustering/006-tc4-page-05.jpg',
            '/case-studies/topic-clustering/007-tc4-page-06.jpg',
            '/case-studies/topic-clustering/008-tc4-page-07.jpg',
          ],
        },
      },
      {
        label: 'Research',
        title: 'Research',
        body: 'Moderated interviews with 6 different law firms, with 2–4 participants per session.\n\n• Conducted user interviews across 6 firms\n• Mapped current search and review workflows\n• Identified where visual pattern discovery would create the most leverage\n• Uncovered the huge impact topic clustering would make for the product',
        image: '/case-studies/topic-clustering/015-screen-shot-2019-09-04-at-6-27-50-pm.png',
      },
      {
        label: 'Research',
        title: 'Highlight Reel',
        body: 'Created a highlight reel to share our findings with the team — distilling hours of interview footage into the key moments that would shape the design direction. Highlight cuts were presented to stakeholders to build alignment around the opportunity.',
        embedUrl: 'https://player.vimeo.com/video/357955133?h=34146eb20d',
      },
      {
        label: 'Ideation',
        title: 'North Star Design Sprint',
        body: 'After the customer interviews we realized the huge impact topic clustering would make for our product and prioritized a North Star design sprint for this feature. We then voted on which ideas were the most amazeballs.\n\nThe sprint aligned design, product, and engineering on a shared vision — and produced the concept that would become the shipped feature.',
        layout: 'gallery',
        images: [
          '/case-studies/topic-clustering/017-screen-shot-2019-09-04-at-6-48-12-pm.png',
          '/case-studies/topic-clustering/018-screen-shot-2019-09-04-at-6-50-08-pm.png',
          '/case-studies/topic-clustering/019-screen-shot-2019-09-04-at-6-43-46-pm.png',
          '/case-studies/topic-clustering/020-screen-shot-2019-09-04-at-6-44-08-pm.png',
          '/case-studies/topic-clustering/021-screen-shot-2019-09-04-at-6-44-31-pm.png',
          '/case-studies/topic-clustering/022-screen-shot-2019-09-04-at-6-45-00-pm.png',
          '/case-studies/topic-clustering/023-screen-shot-2019-09-04-at-6-45-14-pm.png',
          '/case-studies/topic-clustering/024-screen-shot-2019-09-04-at-6-48-00-pm.png',
        ],
      },
      {
        label: 'Process',
        title: 'User Journey — Part 2',
        body: 'Revised the user journey after the design sprint reflections.',
        layout: 'carousel',
        images: [
          '/case-studies/topic-clustering/025-user-journey-analytics-topic-clusters-page-1.jpg',
          '/case-studies/topic-clustering/026-user-journey-analytics-topic-clusters-page-2.jpg',
          '/case-studies/topic-clustering/027-user-journey-analytics-topic-clusters-page-3.jpg',
          '/case-studies/topic-clustering/028-user-journey-analytics-topic-clusters-page-4.jpg',
          '/case-studies/topic-clustering/029-user-journey-analytics-topic-clusters-page-5.jpg',
          '/case-studies/topic-clustering/030-user-journey-analytics-topic-clusters-page-6.jpg',
          '/case-studies/topic-clustering/031-user-journey-analytics-topic-clusters-page-7.jpg',
          '/case-studies/topic-clustering/032-user-journey-analytics-topic-clusters-page-8.jpg',
        ],
      },
      {
        label: 'Prototype',
        title: 'Prototype & Advisory Council',
        body: 'Put those ideas into motion and presented during the Product Advisory Council conference. Feedback is currently being integrated into future MVP concepts.\n\nI\'m working with the AI lab on what ad hoc, user-driven reclustering would look like — enabling reviewers to reshape the cluster map on the fly based on their evolving understanding of the case. More to come!',
        embedUrl: 'https://player.vimeo.com/video/357956484?h=56f43223d3',
      },
    ],
  },
]
