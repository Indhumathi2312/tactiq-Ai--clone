export interface NavLink {
  label: string;
  href: string;
  trackingWide?: boolean;
}

export interface FeatureTab {
  id: "transcript" | "ai-chats" | "workflows" | "notes-comments";
  label: string;
  icon?: string;
  heading: string;
  description: string;
  url: string;
  messages: ChatMessage[];
}

export interface VideoParticipant {
  id: string;
  name: string;
  role: string;
  initials: string;
  photo: string;
  bgColor: string;
  avatarBg: string;
  textColor: string;
  isSpeaking?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  isReply: boolean;
}

export interface ToolbarAction {
  id: string;
  label: string;
  icon: string;
  width: number;
  height: number;
  isDanger?: boolean;
  insetClass?: string;
}

export interface FloatingNoteCard {
  id: string;
  title: string;
  count: string;
  rotationClass: string;
  positionClass: string;
  containerSizeClass: string;
  glow1: string;
  glow2: string;
  emojiType: "birthday" | "star" | "tears";
}

export interface ProofStat {
  id: string;
  badge: string;
  value: string;
  label: string;
  description: string;
}

export interface BenefitHighlightCard {
  id: string;
  tag: string;
  title: string;
  items: {
    label: string;
    meta: string;
    avatar?: string;
    done?: boolean;
  }[];
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: string;
}

export const navigationData = {
  brandName: "Tactiq",
  logomark: "/assets/tactiq-logomark.svg",
  leftLinks: [
    { label: "Business", href: "#benefit" },
    { label: "Platform", href: "#features", trackingWide: true },
    { label: "Contact", href: "#footer" },
  ] satisfies NavLink[],
  rightLinks: [
    { label: "Features", href: "#proof" },
    { label: "Pricing", href: "#benefit", trackingWide: true },
    { label: "Help", href: "#footer" },
  ] satisfies NavLink[],
  ctaLabel: "Get Started",
  ctaChevron: "/assets/chevron-down-white.svg",
};

export const heroData = {
  backgroundImage: "/images/hero-bg.jpg",
  headline: "Turn Every Meeting Into Clear AI-Powered Notes",
  socialProof: {
    prefix: "You and thousands",
    avatars: [
      { src: "/images/avatar-1.jpg", alt: "Product manager" },
      { src: "/images/avatar-2.jpg", alt: "Software engineer" },
      { src: "/images/avatar-3.jpg", alt: "UX designer" },
      { src: "/images/avatar-4.jpg", alt: "Startup founder" },
      { src: "/images/avatar-5.jpg", alt: "Marketing lead" },
    ],
    middle: "of others are having ",
    highlight: "more productive meetings.",
  },
  description:
    "Capture conversations, generate instant summaries, and keep every important detail organized automatically during your online meetings.",
  secondaryCta: {
    label: "Watch Demo",
    href: "#features",
    icon: "/assets/chevron-right-white.svg",
  },
  primaryCta: {
    label: "Start Free Trial",
    href: "#benefit",
    icon: "/assets/chevron-right-dark.svg",
  },
};

export const safariChromeAssets = {
  trafficLights: "/assets/safari-traffic-lights.svg",
  sidebar: "/assets/safari-sidebar.svg",
  back: "/assets/safari-back.svg",
  forward: "/assets/safari-forward.svg",
  shield: "/assets/safari-shield.svg",
  lock: "/assets/safari-lock.svg",
  toolbarItems: [
    "/assets/safari-toolbar-1.svg",
    "/assets/safari-toolbar-2.svg",
    "/assets/safari-toolbar-3.svg",
    "/assets/safari-toolbar-4.svg",
  ],
};

export const meetingParticipants: VideoParticipant[] = [
  {
    id: "yh",
    name: "Youhan H.",
    role: "Product Lead",
    initials: "YH",
    photo: "/images/participant-1.jpg",
    bgColor: "#f2fff2",
    avatarBg: "rgba(66,216,77,0.24)",
    textColor: "#45bd4d",
  },
  {
    id: "fp",
    name: "Fiona P.",
    role: "Design Lead",
    initials: "FP",
    photo: "/images/participant-2.jpg",
    bgColor: "#fff2f2",
    avatarBg: "rgba(242,60,97,0.24)",
    textColor: "#f23c61",
    isSpeaking: true,
  },
  {
    id: "jr",
    name: "Jordan R.",
    role: "Engineering",
    initials: "JR",
    photo: "/images/participant-3.jpg",
    bgColor: "#f2f8ff",
    avatarBg: "rgba(49,155,255,0.24)",
    textColor: "#319bff",
  },
  {
    id: "kl",
    name: "Kiran L.",
    role: "Research",
    initials: "KL",
    photo: "/images/participant-4.jpg",
    bgColor: "#fdfce7",
    avatarBg: "rgba(173,173,51,0.24)",
    textColor: "#bebe39",
  },
];

export const meetingToolbarActions: ToolbarAction[] = [
  {
    id: "mic",
    label: "Toggle microphone",
    icon: "/assets/mic-icon.svg",
    width: 24,
    height: 24,
    insetClass: "inset-[4.69%_15.73%_4.69%_15.77%]",
  },
  {
    id: "video",
    label: "Toggle camera",
    icon: "/assets/video-camera.svg",
    width: 28,
    height: 28,
  },
  {
    id: "captions",
    label: "Toggle captions",
    icon: "/assets/closed-captioning.svg",
    width: 23,
    height: 23,
  },
  {
    id: "emoji",
    label: "Send reaction",
    icon: "/assets/emoji-icon.svg",
    width: 26,
    height: 26,
  },
  {
    id: "screen",
    label: "Share screen",
    icon: "/assets/screen-share.svg",
    width: 28,
    height: 28,
    insetClass: "inset-[-0.08%_0.71%_0.08%_-0.71%]",
  },
  {
    id: "hand",
    label: "Raise hand",
    icon: "/assets/hand-icon.svg",
    width: 24,
    height: 24,
  },
  {
    id: "grid",
    label: "More options",
    icon: "/assets/more-grid-icon.svg",
    width: 24,
    height: 24,
  },
  {
    id: "end",
    label: "End meeting",
    icon: "/assets/end-call-icon.svg",
    width: 25,
    height: 24,
    isDanger: true,
  },
];

export const defaultTranscriptMessages: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "Emily",
    text: "Hey, how’s your day going so far?",
    isReply: false,
  },
  {
    id: "msg-2",
    sender: "Madison",
    text: "Pretty good, just a bit busy with several tasks today. How about you?",
    isReply: true,
  },
  {
    id: "msg-3",
    sender: "Emily",
    text: "Same here. I’ve been working on some UI revisions since this morning.",
    isReply: false,
  },
  {
    id: "msg-4",
    sender: "Madison",
    text: "Sounds productive. Is it for the current project?",
    isReply: true,
  },
  {
    id: "msg-5",
    sender: "Emily",
    text: "Yeah, I’m improving the dashboard layout and user flow.",
    isReply: false,
  },
  {
    id: "msg-6",
    sender: "Madison",
    text: "Nice! I’m excited to see the update later.",
    isReply: true,
  },
];

export const featuresData = {
  ctaLabel: "Get Started",
  chevronLeftIcons: [
    "/assets/chevron-left-1.svg",
    "/assets/chevron-left-2.svg",
    "/assets/chevron-left-3.svg",
  ],
  languageOptions: ["English", "Spanish", "French", "German"],
  controlIcons: {
    globe: "/assets/globe.svg",
    chevronDown: "/assets/chevron-down-dark.svg",
    settings: "/assets/settings.svg",
    type: "/assets/type-icon.svg",
    penTool: "/assets/pen-tool.svg",
  },
  tabs: [
    {
      id: "transcript",
      label: "Transcript",
      icon: "/assets/book-open.svg",
      heading: "Smarter Meetings with AI",
      description:
        "Capture conversations, generate notes, and turn meetings into actionable insights automatically.",
      url: "tactiq.ai",
      messages: defaultTranscriptMessages,
    },
    {
      id: "ai-chats",
      label: "AI Chats",
      heading: "Smarter Meetings with AI",
      description:
        "Ask AI anything about your live meeting, surface key decisions, and draft instant follow-ups.",
      url: "tactiq.ai/ai-chats",
      messages: [
        {
          id: "ai-1",
          sender: "Emily",
          text: "Can you summarize the UI revisions discussed so far?",
          isReply: false,
        },
        {
          id: "ai-2",
          sender: "Tactiq AI",
          text: "Emily is updating the dashboard layout and user flow; review is scheduled for later today.",
          isReply: true,
        },
        {
          id: "ai-3",
          sender: "Madison",
          text: "List the action items for the design handoff.",
          isReply: false,
        },
        {
          id: "ai-4",
          sender: "Tactiq AI",
          text: "1. Finalize dashboard hierarchy. 2. Share flow prototype with engineering.",
          isReply: true,
        },
      ],
    },
    {
      id: "workflows",
      label: "Workflows",
      heading: "Smarter Meetings with AI",
      description:
        "Automatically route meeting summaries, tasks, and follow-up emails directly to your favorite tools.",
      url: "tactiq.ai/workflows",
      messages: [
        {
          id: "wf-1",
          sender: "Workflow",
          text: "Auto-sync meeting notes to Notion Workspace after call ends.",
          isReply: false,
        },
        {
          id: "wf-2",
          sender: "Slack Bot",
          text: "Posted 3 action items and recording link to #product-design.",
          isReply: true,
        },
        {
          id: "wf-3",
          sender: "Workflow",
          text: "Assigned follow-up tickets in Linear for UI dashboard update.",
          isReply: false,
        },
        {
          id: "wf-4",
          sender: "CRM Sync",
          text: "Attached call transcript & summary to customer account timeline.",
          isReply: true,
        },
      ],
    },
    {
      id: "notes-comments",
      label: "Notes & Comments",
      heading: "Smarter Meetings with AI",
      description:
        "Highlight important moments, leave inline team comments, and collaborate in real time during calls.",
      url: "tactiq.ai/notes",
      messages: [
        {
          id: "nc-1",
          sender: "Emily",
          text: "Pinned highlight: Dashboard navigation needs a single primary CTA.",
          isReply: false,
        },
        {
          id: "nc-2",
          sender: "Madison",
          text: "Added comment: Agreed—let’s keep the header actions minimal.",
          isReply: true,
        },
        {
          id: "nc-3",
          sender: "Emily",
          text: "Tagged @Jordan for final copy review before Friday release.",
          isReply: false,
        },
        {
          id: "nc-4",
          sender: "Madison",
          text: "Marked UI revision checklist as ready for stakeholder demo.",
          isReply: true,
        },
      ],
    },
  ] satisfies FeatureTab[],
};

export const benefitData = {
  kicker: "AI Meeting Assistant",
  kickerIcon: "/assets/kicker-icon.png",
  headline: "Turn Every Meeting Into Actionable Insights",
  headlineTexture: "/assets/headline-texture.png",
  description:
    "Join your online meetings, record conversations, and receive accurate transcripts and summaries in seconds.",
  ctaLabel: "Start Free Trial",
  ctaArrowIcon: "/assets/right-arrow-dark.svg",
  mobileImages: {
    mainCaller: "/images/participant-4.jpg",
    mainCallerAlt: "Team member smiling on a video call",
    pipCaller: "/images/participant-3.jpg",
    pipCallerAlt: "Participant self-view video",
  },
  mobileControls: {
    volume: "/assets/mobile-volume.svg",
    video: "/assets/mobile-video.svg",
    hangup: "/assets/mobile-call-hangup.svg",
    mic: "/assets/mobile-mic.svg",
    more: "/assets/mobile-more.svg",
  },
  showcase: {
    headerBadge: "Live AI Workspace",
    meetingTitle: "Q4 Product Design & Onboarding Review",
    duration: "32:18 elapsed",
    speakers: [
      { name: "Fiona P.", time: "14m", color: "#ae69fd", avatar: "/images/avatar-1.jpg" },
      { name: "Jordan R.", time: "10m", color: "#f23c61", avatar: "/images/avatar-2.jpg" },
      { name: "Kiran L.", time: "8m", color: "#45bd4d", avatar: "/images/avatar-3.jpg" },
    ],
    cards: [
      {
        id: "summary",
        tag: "Instant Summary",
        title: "Key Decisions Captured",
        items: [
          {
            label: "Ship streamlined dashboard layout in v2.4 release",
            meta: "Agreed • 09:14",
            done: true,
          },
          {
            label: "Enable real-time multilingual captions by default",
            meta: "Agreed • 18:42",
            done: true,
          },
          {
            label: "Sync weekly sprint highlights to Notion & Slack",
            meta: "Automated",
            done: true,
          },
        ],
      },
      {
        id: "actions",
        tag: "Action Items",
        title: "Assigned Next Steps",
        items: [
          {
            label: "Finalize mobile transcript drawer polish",
            meta: "Fiona • Due Thu",
            avatar: "/images/avatar-1.jpg",
            done: true,
          },
          {
            label: "Connect Linear webhook for decision tags",
            meta: "Jordan • Due Fri",
            avatar: "/images/avatar-2.jpg",
            done: false,
          },
          {
            label: "Share customer call clips with growth team",
            meta: "Kiran • Due Mon",
            avatar: "/images/avatar-3.jpg",
            done: false,
          },
        ],
      },
    ] as BenefitHighlightCard[],
  },
};

export const proofData = {
  badge: "AI Meeting Assistant",
  badgeDot: "/assets/badge-dot.svg",
  headline: "Powerful AI Features for Smarter Meeting Notes",
  description:
    "Automatically record conversations, generate accurate summaries, highlight key points, and keep every meeting organized with AI-powered note-taking.",
  concentricRingsSvg: "/assets/proof-concentric-rings.svg",
  dotPatterns: {
    right: "/assets/dots-vertical-right.svg",
    left: "/assets/dots-vertical-left.svg",
    top: "/assets/dots-horizontal-top.svg",
  },
  floatingCards: [
    {
      id: "layout-draft",
      title: "Layout Draft",
      count: "12",
      rotationClass: "-rotate-4",
      positionClass: "left-[calc(50%-210.17px)] top-[-93.75px]",
      containerSizeClass: "h-[288.161px] w-[256.41px]",
      glow1: "/assets/card-glow-layout-1.svg",
      glow2: "/assets/card-glow-layout-2.svg",
      emojiType: "tears",
    },
    {
      id: "ai-integration",
      title: "AI Integration",
      count: "55",
      rotationClass: "rotate-[1.11deg]",
      positionClass:
        "left-[calc(50%+23.39px)] top-[calc(50%-208.48px)] -translate-y-1/2",
      containerSizeClass: "h-[276.778px] w-[243.225px]",
      glow1: "/assets/card-glow-ai-1.svg",
      glow2: "/assets/card-glow-ai-2.svg",
      emojiType: "birthday",
    },
    {
      id: "everyday-stuff",
      title: "Everyday Stuff",
      count: "48",
      rotationClass: "rotate-7",
      positionClass: "left-[calc(50%+254.7px)] top-[-83.67px]",
      containerSizeClass: "h-[299.198px] w-[269.402px]",
      glow1: "/assets/card-glow-everyday-1.svg",
      glow2: "/assets/card-glow-everyday-2.svg",
      emojiType: "star",
    },
  ] satisfies FloatingNoteCard[],
  emojiAssets: {
    birthday: "/assets/emoji-birthday.svg",
    starHead: "/assets/emoji-star-head.svg",
    starMouth: "/assets/emoji-star-mouth.svg",
    starEyes: "/assets/emoji-star-eyes.svg",
    tearsHead: "/assets/emoji-tears-head.svg",
    tearsFace: "/assets/emoji-tears-face.svg",
  },
  summaryWidget: {
    title: "Meeting Notes",
    subtitle: "Today’s Summary",
    count: "25",
    countLabel: "Meetings",
    overlayVector: "/assets/folder-overlay-vector.png",
    aiButton: {
      glow1: "/assets/ai-btn-glow-1.svg",
      glow2: "/assets/ai-btn-glow-2.svg",
      glow3: "/assets/ai-btn-glow-3.svg",
      glow4: "/assets/ai-btn-glow-4.svg",
      glow5: "/assets/ai-btn-glow-5.svg",
      glow6: "/assets/ai-btn-glow-6.svg",
      dots: "/assets/ai-btn-dots.svg",
      highlight: "/assets/ai-btn-highlight.svg",
      star: "/assets/ai-btn-star.svg",
    },
  },
  stats: [
    {
      id: "save-time",
      badge: "Save Time",
      value: "81%",
      label: "time saved on note-taking",
      description:
        "Our AI captures, summarizes, and organizes meeting notes automatically, so you can focus on the conversation.",
    },
    {
      id: "productive-meetings",
      badge: "More Productive Meetings",
      value: "2x",
      label: "more productive meetings",
      description:
        "AI highlights key points, decisions, and action items helping teams move faster and stay aligned.",
    },
    {
      id: "never-miss",
      badge: "Never Miss Anything",
      value: "100%",
      label: "important details captured",
      description:
        "From discussions to decisions, our AI ensures every important detail is recorded and easy to find.",
    },
  ] satisfies ProofStat[],
};

export const bannerData = {
  headline: "Instant Meeting Summaries",
  backgroundImage: "/images/banner-bg.jpg",
  companyLogos: [
    { id: "logo-1", src: "/assets/company-logo-1.svg", width: 140, alt: "Spotify" },
    { id: "logo-2", src: "/assets/company-logo-2.svg", width: 113, alt: "Google" },
    { id: "logo-3", src: "/assets/company-logo-3.svg", width: 72, alt: "Uber" },
    { id: "logo-4", src: "/assets/company-logo-4.svg", width: 164, alt: "Microsoft" },
    { id: "logo-5", src: "/assets/company-logo-5.svg", width: 127, alt: "Shopify" },
    { id: "logo-6", src: "/assets/company-logo-6.svg", width: 110, alt: "Amazon" },
  ],
};

export const footerData = {
  brandName: "Tactiq",
  logomark: "/assets/tactiq-logomark-footer.svg",
  newsletter: {
    lines: ["Stay in the know.", "Get the Tactiq Newsletter"],
    placeholder: "Email address",
    submitArrow: "/assets/newsletter-arrow-dark.svg",
  },
  columns: [
    {
      heading: "Products",
      links: [
        { label: "Features", href: "#features" },
        { label: "AI Note Organizer", href: "#proof" },
        { label: "Integrations", href: "#features" },
        { label: "Pricing", href: "#benefit" },
        { label: "Security", href: "#proof" },
      ],
    },
    {
      heading: "Resources",
      links: [
        { label: "Help Center", href: "#footer" },
        { label: "Documentation", href: "#footer" },
        { label: "API", href: "#footer" },
        { label: "System Status", href: "#footer" },
      ],
    },
    {
      heading: "Use Tactiq",
      links: [
        { label: "Device", href: "#benefit" },
        { label: "Tutorials", href: "#features" },
        { label: "Community", href: "#footer" },
        { label: "Privacy Policy", href: "#footer" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About us", href: "#hero" },
        { label: "Careers", href: "#footer" },
        { label: "Contact Us", href: "#footer" },
        { label: "Book a Demo", href: "#features" },
        { label: "Free Trial", href: "#benefit" },
      ],
    },
  ] satisfies FooterColumn[],
  copyright: "Thrive Training 2025",
  legalLinks: [
    { label: "Terms of Use", href: "#footer" },
    { label: "Privacy Policy", href: "#footer" },
    { label: "Copyright Dispute Policy", href: "#footer" },
  ],
  socials: [
    {
      id: "twitter",
      label: "Twitter",
      href: "https://twitter.com",
      icon: "/assets/social-twitter.svg",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com",
      icon: "/assets/social-instagram.svg",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://facebook.com",
      icon: "/assets/social-facebook.svg",
    },
  ] satisfies SocialLink[],
};
