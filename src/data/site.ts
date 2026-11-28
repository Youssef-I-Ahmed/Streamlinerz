import {
  BarChart3, Cpu, Database, Headphones, PhoneOutgoing, type LucideIcon,
} from "lucide-react";

export const CONTACT = {
  email: "info@streamlinerz.com",
  phone: "1 786-936-8707",
  phoneHref: "tel:+17869368707",
  address: "1309 Coffeen Avenue STE 1200 Sheridan Wyoming 82801",
  // The original "Book Now" opened the team's scheduling page; the rebuild routes to the contact form.
  bookingPath: "/contact?topic=booking",
};

export interface Service {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  image: string;
  intro: string;
  points: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "inbound-calls",
    title: "Inbound Calls Service",
    short: "Dependable, professional support at every customer touch point for growing businesses.",
    icon: Headphones,
    image: "/images/customer-support.jpg",
    intro: "Every inbound call is a seller raising their hand. Our trained agents answer fast, follow your script, and capture the details that matter.",
    points: ["Live answering during your business hours or 24/7", "Seller intake against your buy box", "Call recordings and summaries in your CRM", "Warm transfers for hot opportunities"],
  },
  {
    slug: "outbound-calls",
    title: "Outbound Calls Service",
    short: "Designed to generate high-converting leads, streamline your sales funnel, and increase booked meetings.",
    icon: PhoneOutgoing,
    image: "/images/operations.jpg",
    intro: "Cold calling that sounds human. We dial skip-traced owner lists, qualify motivation and timeline, and only pass through real conversations.",
    points: ["Dedicated caller teams trained for real estate", "Compliant dialing and DNC scrubbing", "Motivation, condition and timeline qualification", "AI-assisted QA on every qualified call"],
  },
  {
    slug: "data-management",
    title: "Data Management",
    short: "We organize, clean, and maintain contact lists, CRM databases, and sales spreadsheets.",
    icon: Database,
    image: "/images/team-table.jpg",
    intro: "Bad data burns campaigns. We source, dedupe, enrich and skip-trace lists so your callers spend time on reachable owners.",
    points: ["List sourcing matched to your criteria", "Skip tracing and phone validation", "CRM hygiene and deduplication", "Weekly data-quality reporting"],
  },
  {
    slug: "marketing",
    title: "Marketing Service",
    short: "Strategy-first marketing based on deep market, competitor, and customer research.",
    icon: BarChart3,
    image: "/images/team.jpg",
    intro: "Multi-channel seller marketing — SMS, direct mail and paid social — planned around the markets where your buy box performs best.",
    points: ["Market and competitor research", "Campaign planning and creative", "Channel attribution and ROI tracking", "Monthly optimization reviews"],
  },
  {
    slug: "it-back-office",
    title: "IT & Back Office Administration",
    short: "From software support to dialing systems and operations, we keep infrastructure smooth.",
    icon: Cpu,
    image: "/images/operations.jpg",
    intro: "Dialers, CRMs, phone numbers, integrations — we run the tools so your team never waits on a broken workflow.",
    points: ["Dialer and phone-system administration", "CRM setup, automations and integrations", "Back-office admin and reporting", "Same-day support for your team"],
  },
];

export const WHY = [
  ["Time", "Spend less time generating and filtering leads."],
  ["Lead Quality", "Better seller conversations, not just more names."],
  ["Consistency", "Keep your pipeline active, month after month."],
  ["Scale", "Add calling capacity without building a team."],
  ["Expertise", "Built specifically for real estate, not generic outsourcing."],
] as const;

export const STATS = [
  { value: 10, suffix: "", label: "Years in the Game", body: "A decade of hands-on experience delivering effective solutions and real results." },
  { value: 1, suffix: "K", label: "Campaigns Launched", body: "Hundreds of campaigns executed with precise planning and results-driven implementation." },
  { value: 100, suffix: "K", label: "Qualified Leads Delivered", body: "Thousands of qualified leads generated to boost revenue and sustainable growth." },
  { value: 50, suffix: "M", label: "Data Managed", body: "Millions of data points managed for smart analysis and decision making." },
];

export const STEPS = [
  ["Data Sourcing", "We start with property and owner data matched to your exact investment criteria."],
  ["Skip Tracing", "We locate accurate, up-to-date contact information for property owners."],
  ["Cold Calling", "Our trained callers reach out directly to homeowners on your behalf."],
  ["Qualification", "We assess real motivation and opportunity against your specific buying criteria."],
  ["AI-Assisted Review", "Every call is reviewed with AI support before it reaches you, so only real opportunities get through."],
  ["Delivery", "Qualified leads land directly in your CRM, ready for you to work and close."],
] as const;

export const COMPARE = {
  columns: ["Streamlinerz", "PPL Marketplace", "Virtual Assistant", "Internal Team"],
  rows: [
    ["Qualified Conversations", [true, false, false, true]],
    ["Fully Managed", [true, false, false, false]],
    ["No Hiring Required", [true, true, false, false]],
    ["RE-Specialized", [true, true, false, true]],
  ] as [string, boolean[]][],
};

export const TESTIMONIALS = [
  { company: "Realty brokerage", initials: "A.M.", role: "Principal Broker", quote: "They've saved us a ton of time, a ton of effort, and I think we're probably about 10xing our investment into our marketing budget with them." },
  { company: "National brokerage", initials: "D.S.", role: "Broker Associate & Managing Broker", quote: "Streamlinerz consistently drives quality seller leads to me, filling my pipeline and adding to my profit margin. They are continually trying to improve their product." },
  { company: "Investment firm", initials: "G.A.", role: "Real Estate Investor", quote: "A breath of fresh air compared to all the different sources I've tried, from PPL to various other lead-purchasing services. I have the highest contact rate with Streamlinerz and their team." },
];

export const PARTNERS = ["FBA", "PropStream", "MADSA", "Lead Pilot", "DealFlow", "Sellers Hub", "CashOffer"];

export interface Post {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
}

export const POSTS: Post[] = [
  {
    slug: "speed-to-lead",
    category: "Lead Generation",
    date: "2026-03-14",
    title: "Speed-to-Lead: Why the First Five Minutes Decide the Deal",
    excerpt: "Motivated sellers call more than one investor. Here's how response time changes contact and conversion rates.",
    image: "/images/customer-support.jpg",
    body: [
      "When a homeowner finally decides to sell, they rarely call just one buyer. The investor who answers first — and sounds prepared — sets the terms of the conversation.",
      "Across our campaigns, qualified leads that were contacted within five minutes converted to appointments at more than twice the rate of leads contacted after an hour.",
      "The fix isn't working harder; it's routing. Inbound calls go to a live agent, web leads trigger an immediate call-back, and every qualified conversation lands in the CRM with notes the acquisitions team can act on.",
    ],
  },
  {
    slug: "qualify-motivation",
    category: "Qualification",
    date: "2026-02-02",
    title: "Four Questions That Separate Motivated Sellers From Tire-Kickers",
    excerpt: "Timeline, condition, price expectations and reason for selling — the qualification framework our callers use.",
    image: "/images/team.jpg",
    body: [
      "A long list of names is not a pipeline. Our callers qualify every conversation on four signals before it ever reaches you.",
      "Reason for selling tells you urgency. Timeline tells you whether to call today or nurture. Condition tells you the renovation budget. Price expectation tells you whether there's a deal at all.",
      "When all four line up with your buy box, the lead is marked qualified and delivered. Everything else goes into a nurture sequence instead of your calendar.",
    ],
  },
  {
    slug: "clean-data",
    category: "Data Management",
    date: "2026-01-12",
    title: "Clean Data, Cheaper Campaigns: Skip Tracing Done Right",
    excerpt: "Disconnected numbers and duplicates quietly inflate your cost per lead. Here's how we keep lists reachable.",
    image: "/images/team-table.jpg",
    body: [
      "Every disconnected number is a wasted dial and a bored caller. Before a list reaches the dialer, we dedupe it against your CRM and previous campaigns.",
      "Skip tracing then refreshes owner contact details, and phone validation removes lines that are no longer active.",
      "The result is fewer dials per conversation — which is where the real savings in a calling campaign come from.",
    ],
  },
];

export const FAQS = [
  ["What does Streamlinerz actually deliver?", "Qualified seller conversations — leads where a homeowner has confirmed motivation, timeline and price expectations that match your buy box — delivered straight into your CRM."],
  ["Do I need to hire or train anyone?", "No. Sourcing, skip tracing, calling, qualification and QA are fully managed by our team."],
  ["Which CRMs do you integrate with?", "We deliver into the CRMs real estate teams commonly use, and we can work from shared sheets while an integration is set up."],
  ["How fast can a campaign start?", "Most campaigns launch within one to two weeks after we confirm your markets and buying criteria."],
  ["How do you measure quality?", "Every qualified call is reviewed with AI support and spot-checked by a QA lead before delivery, and you can flag any lead for review."],
  ["Can I pause or scale my campaign?", "Yes. Calling capacity can be scaled up or paused month to month as your acquisition goals change."],
] as const;
