import { useEffect, useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

type Route = "/" | "/pricing" | "/app" | "/dashboard" | "/admin";
type BillingMode = "monthly" | "annual";
type Tone = "Professional" | "Playful" | "Emotional" | "Urgent";
type Platform = "Meta Ads" | "Instagram" | "Google Search" | "Email" | "SMS";

type DemoForm = {
  product: string;
  audience: string;
  tone: Tone;
};

type AppForm = DemoForm & {
  platform: Platform;
};

type CopyBlock = {
  title: string;
  content: string;
  version: number;
  accent: string;
};

type PricingPlan = {
  name: string;
  price: string;
  cadence: string;
  sublabel: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
  badge?: string;
  lifetime?: string;
  accent: string;
  gradient: string;
};

const VALID_ROUTES: Route[] = ["/", "/pricing", "/app", "/dashboard", "/admin"];
const TONES: Tone[] = ["Professional", "Playful", "Emotional", "Urgent"];
const PLATFORMS: Platform[] = ["Meta Ads", "Instagram", "Google Search", "Email", "SMS"];
const OUTPUT_TITLES = [
  "Facebook ad",
  "Instagram caption",
  "Google ad",
  "Email subject",
  "Email body",
  "SMS promo",
] as const;

const toneLibrary: Record<
  Tone,
  {
    hook: string;
    promise: string;
    signoff: string;
    details: string[];
  }
> = {
  Professional: {
    hook: "Move from blank page to launch-ready copy with sharp strategic clarity.",
    promise: "predictable, polished performance",
    signoff: "Warmly",
    details: [
      "boardroom clarity",
      "brand-safe polish",
      "clean conversion language",
    ],
  },
  Playful: {
    hook: "Make your campaign feel flirtier, faster, and impossible to scroll past.",
    promise: "high-energy clicks with personality",
    signoff: "Cheering you on",
    details: ["sparkly hooks", "cheeky confidence", "playful momentum"],
  },
  Emotional: {
    hook: "Write to the feeling behind the purchase, not just the feature list.",
    promise: "deeper resonance that still converts",
    signoff: "With feeling",
    details: ["warm empathy", "story-first nuance", "heart-forward positioning"],
  },
  Urgent: {
    hook: "Create the kind of momentum that makes the next click feel necessary.",
    promise: "faster decisions and sharper urgency",
    signoff: "Act quickly",
    details: ["high-intent urgency", "scarcity framing", "fast-moving offers"],
  },
};

const stats = [
  { value: "12,400+", label: "users writing faster every week" },
  { value: "$2M+", label: "revenue influenced by generated campaigns" },
  { value: "4.9★", label: "average founder and agency rating" },
  { value: "60 sec", label: "to draft a full multi-channel campaign" },
];

const features = [
  {
    icon: "✦",
    title: "Brand voice memory",
    description:
      "Save your tone once and every ad, caption, and email comes back feeling unmistakably like your brand.",
    tint: "#efe7fb",
  },
  {
    icon: "◎",
    title: "Channel-perfect formatting",
    description:
      "Generate ready-to-edit copy for paid social, email, SMS, search, and launch pages in the right structure.",
    tint: "#fff0e4",
  },
  {
    icon: "✺",
    title: "Luxury-performance prompts",
    description:
      "Editorial taste meets direct response logic so the copy looks elevated and still works hard.",
    tint: "#e4f5f0",
  },
  {
    icon: "↗",
    title: "Fast campaign variations",
    description:
      "Spin multiple emotional angles, urgency passes, seasonal hooks, and offer frames in one click.",
    tint: "#fbe7ee",
  },
  {
    icon: "⌘",
    title: "Folders and saved drafts",
    description:
      "Organize launches, evergreen winners, and client work in elegant pastel-labeled folders.",
    tint: "#f2ebfb",
  },
  {
    icon: "∞",
    title: "Built for conversion",
    description:
      "Usage bars, lifetime deal urgency, and affiliate offers turn free curiosity into paid momentum.",
    tint: "#e7f5f1",
  },
];

const steps = [
  {
    number: "01",
    title: "Add your product brief",
    description:
      "Drop in the offer, audience, and desired tone. SwiftCopy frames the angle instantly.",
  },
  {
    number: "02",
    title: "Choose the channel",
    description:
      "Switch between Meta Ads, Instagram, Google, email, or SMS to shape the output for the right surface.",
  },
  {
    number: "03",
    title: "Generate, refine, publish",
    description:
      "Create six polished assets at once, copy the winners, and save the rest to your dashboard.",
  },
];

const testimonials = [
  {
    initials: "CL",
    name: "Camille Laurent",
    role: "Founder, Maison Fleur",
    quote:
      "SwiftCopy feels like a copy strategist and an art director in one window. Our launch ads finally sound expensive in the best way.",
  },
  {
    initials: "JR",
    name: "Jules Rivera",
    role: "Growth Lead, Halo Skin",
    quote:
      "We went from scattered briefs to six on-brand variations in under a minute. The Pro plan paid for itself in a single campaign.",
  },
  {
    initials: "ME",
    name: "Mina Elson",
    role: "Agency Owner, Velvet Social",
    quote:
      "The luxury feel is not just cosmetic. Clients feel the polish, and our team saves hours every week on first drafts.",
  },
  {
    initials: "AS",
    name: "Arlo Sato",
    role: "Lifecycle Manager, Lune Home",
    quote:
      "The email and SMS outputs are shockingly usable. We barely edit before sending, which never happens with other AI tools.",
  },
];

const faqs = [
  {
    question: "What does the free plan include?",
    answer:
      "Free includes 3 generations per day, watermarked exports, and a simple workspace for testing angles before you upgrade.",
  },
  {
    question: "What changes when I upgrade to Pro?",
    answer:
      "Pro unlocks unlimited generations, brand voice memory, folder saves, premium templates, and cleaner exports without watermarks.",
  },
  {
    question: "Can agencies manage multiple brands?",
    answer:
      "Yes. Agency adds 10 sub-accounts, white-label PDF exports, team collaboration, and more workspace controls for client delivery.",
  },
  {
    question: "How fast does it generate copy?",
    answer:
      "Most campaigns are drafted in around 60 seconds, including multiple channel variations and alternative hooks.",
  },
  {
    question: "Is there a lifetime deal?",
    answer:
      "Yes. The Pro card includes a limited one-time offer with a live countdown and scarcity messaging to drive fast decisions.",
  },
];

const folderCards = [
  {
    label: "Launch",
    color: "#f5c4a8",
    name: "Spring Serum Drop",
    items: ["Meta hooks × 12", "IG captions × 8", "Urgency refresh"],
  },
  {
    label: "Evergreen",
    color: "#9b7ec8",
    name: "Always-On Acquisition",
    items: ["Google ads × 15", "Founder story email", "CTA experiments"],
  },
  {
    label: "Retention",
    color: "#a8d5cc",
    name: "Post-Purchase Flow",
    items: ["Welcome SMS", "VIP restock message", "Cross-sell body copy"],
  },
  {
    label: "Agency",
    color: "#f3a7bf",
    name: "Client Studio",
    items: ["Maison Fleur", "Halo Skin", "Nord Atelier"],
  },
];

const revenuePath = [
  {
    headline: "106 Pro users",
    value: "$2,014/day",
    description: "A surprisingly small pool of paid operators gets the business over the $2k/day line.",
  },
  {
    headline: "26 Agency users",
    value: "$2,054/day",
    description: "A handful of agencies on premium plans pushes daily recurring revenue past the goal.",
  },
  {
    headline: "14 lifetime deals",
    value: "$2,086/day",
    description: "Strategic bursts of lifetime conversions create extra cash while subscriptions compound underneath.",
  },
];

function currentRoute(): Route {
  if (typeof window === "undefined") {
    return "/";
  }

  const pathname = window.location.pathname as Route;
  return VALID_ROUTES.includes(pathname) ? pathname : "/";
}

function pad(value: number) {
  return value.toString().padStart(2, "0");
}

function formatCountdown(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function cleanValue(value: string, fallback: string) {
  return value.trim() || fallback;
}

function buildDemoOutputs(form: DemoForm, seed: number) {
  const product = cleanValue(form.product, "Velvet Glow Serum");
  const audience = cleanValue(form.audience, "DTC beauty founders");
  const tone = toneLibrary[form.tone];
  const detail = tone.details[seed % tone.details.length];

  return [
    {
      title: "Paid social hook",
      content: `${tone.hook} ${product} helps ${audience} turn one idea into launch-ready ads with ${detail}.`,
    },
    {
      title: "Instagram caption",
      content: `${product} for ${audience}, but make it effortless. SwiftCopy spins luxe captions, crisp hooks, and CTAs before your coffee cools.`,
    },
    {
      title: "Google teaser",
      content: `${product} copy in 60 seconds. ${tone.promise.charAt(0).toUpperCase()}${tone.promise.slice(1)} for ${audience}.`,
    },
    {
      title: "Email subject",
      content: `${product} just found your next best-performing campaign angle`,
    },
  ];
}

function buildChannelCopy(title: string, form: AppForm, version: number) {
  const product = cleanValue(form.product, "SwiftCopy.ai");
  const audience = cleanValue(form.audience, "high-growth marketing teams");
  const tone = toneLibrary[form.tone];
  const detail = tone.details[version % tone.details.length];
  const openers = [tone.hook, `Meet ${product}.`, "From blank page to polished campaign."];
  const ctas = [
    "Start free today.",
    "Generate your first campaign in under a minute.",
    "Unlock your next best-performing angle now.",
  ];
  const opener = openers[version % openers.length];
  const cta = ctas[version % ctas.length];

  switch (title) {
    case "Facebook ad":
      return `${opener} ${product} helps ${audience} create ${form.tone.toLowerCase()} ${form.platform.toLowerCase()} copy with ${detail}. Build ads, test angles, and launch faster. ${cta}`;
    case "Instagram caption":
      return `${product} turns one product brief into glossy captions for ${audience}. Think ${detail}, clean hooks, and scroll-stopping polish without the late-night draft spiral. ✨`;
    case "Google ad":
      return `${product} AI Copy Generator | ${tone.promise.charAt(0).toUpperCase()}${tone.promise.slice(1)} | Built for ${audience} | Try free today`;
    case "Email subject":
      return `${product}: the faster way to write campaigns that actually sound on-brand`;
    case "Email body":
      return `Hi there,\n\n${product} helps ${audience} turn one idea into launch-ready ${form.platform.toLowerCase()} campaigns with ${detail}. Generate ads, captions, lifecycle emails, and SMS in one polished workspace.\n\nIf you want copy that feels premium from draft one, start with SwiftCopy and build your next campaign in under a minute.\n\n${tone.signoff},\nThe SwiftCopy team`;
    case "SMS promo":
      return `${product}: generate ${tone.promise.toLowerCase()} for ${audience} in 60 sec. Start free and launch the next angle today → swiftcopy.ai`;
    default:
      return `${product} helps ${audience} create polished marketing copy faster.`;
  }
}

function buildAppOutputs(form: AppForm, seed: number): CopyBlock[] {
  const accents = ["#9b7ec8", "#d58f69", "#6eb6a8", "#c37fa0", "#8f82cf", "#69b3a5"];

  return OUTPUT_TITLES.map((title, index) => ({
    title,
    content: buildChannelCopy(title, form, seed + index),
    version: seed + index,
    accent: accents[index % accents.length],
  }));
}

function getPricingPlans(mode: BillingMode): PricingPlan[] {
  return [
    {
      name: "Free",
      price: "$0",
      cadence: "/forever",
      sublabel: "For testing your first angles",
      description: "A beautiful starter workspace for curious founders and tiny teams.",
      features: [
        "3 generations / day",
        "Watermarked exports",
        "Single brand profile",
        "Basic campaign templates",
      ],
      cta: "Start Free",
      accent: "#d58f69",
      gradient: "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(252,228,214,0.72) 100%)",
    },
    {
      name: "Pro",
      price: mode === "monthly" ? "$19" : "$190",
      cadence: mode === "monthly" ? "/mo" : "/year",
      sublabel: mode === "monthly" ? "Unlimited generations" : "$15.83/mo billed annually",
      description: "For operators who care about speed, brand consistency, and polished conversion copy.",
      features: [
        "Unlimited generations",
        "Brand voice memory",
        "Folder saves",
        "No watermarks",
        "Priority copy refinement",
      ],
      cta: "Unlock Pro",
      popular: true,
      badge: "Most Popular",
      lifetime: "$149 one-time — LIMITED SPOTS",
      accent: "#9b7ec8",
      gradient: "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(232,224,245,0.88) 100%)",
    },
    {
      name: "Agency",
      price: mode === "monthly" ? "$79" : "$790",
      cadence: mode === "monthly" ? "/mo" : "/year",
      sublabel: mode === "monthly" ? "For client teams" : "$65.83/mo billed annually",
      description: "A client-ready workspace with more structure, seats, and white-label delivery.",
      features: [
        "10 sub-accounts",
        "White-label PDF exports",
        "Shared brand libraries",
        "Advanced folders + approvals",
        "Agency priority support",
      ],
      cta: "Talk to Sales",
      accent: "#6eb6a8",
      gradient: "linear-gradient(180deg, rgba(255,255,255,0.86) 0%, rgba(212,237,232,0.88) 100%)",
    },
  ];
}

function App() {
  const [route, setRoute] = useState<Route>(() => currentRoute());
  const [pricingMode, setPricingMode] = useState<BillingMode>("monthly");
  const [demoForm, setDemoForm] = useState<DemoForm>({
    product: "Velvet Glow Serum",
    audience: "DTC beauty founders",
    tone: "Professional",
  });
  const [demoUses, setDemoUses] = useState(0);
  const [demoOutputs, setDemoOutputs] = useState(() =>
    buildDemoOutputs(
      {
        product: "Velvet Glow Serum",
        audience: "DTC beauty founders",
        tone: "Professional",
      },
      0,
    ),
  );
  const [appForm, setAppForm] = useState<AppForm>({
    product: "SwiftCopy.ai",
    audience: "ecommerce marketing teams",
    tone: "Professional",
    platform: "Meta Ads",
  });
  const [appUsage, setAppUsage] = useState(2);
  const [appOutputs, setAppOutputs] = useState(() =>
    buildAppOutputs(
      {
        product: "SwiftCopy.ai",
        audience: "ecommerce marketing teams",
        tone: "Professional",
        platform: "Meta Ads",
      },
      1,
    ),
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [exitDismissed, setExitDismissed] = useState(false);
  const [countdown, setCountdown] = useState(11 * 3600 + 42 * 60 + 13);
  const [spotsLeft] = useState(47);

  const pricingPlans = useMemo(() => getPricingPlans(pricingMode), [pricingMode]);

  useEffect(() => {
    const onPopState = () => setRoute(currentRoute());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const titles: Record<Route, string> = {
      "/": "SwiftCopy.ai — Dreamy AI Ad Copy Generator",
      "/pricing": "SwiftCopy.ai Pricing — Elegant Plans for Fast Growth",
      "/app": "SwiftCopy.ai App — Generate Campaign Copy in Seconds",
      "/dashboard": "SwiftCopy.ai Dashboard — Saved Copy, Billing & Referrals",
      "/admin": "SwiftCopy.ai Admin — Revenue Path to $2k/Day",
    };

    document.title = titles[route];
  }, [route]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown((value) => (value > 1 ? value - 1 : 11 * 3600 + 42 * 60 + 13));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (route === "/") {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        window.setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [route]);

  useEffect(() => {
    if (route !== "/" || exitDismissed) {
      return undefined;
    }

    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 16) {
        setShowExitPopup(true);
      }
    };

    const mobileTimer = window.setTimeout(() => {
      setShowExitPopup(true);
    }, 18000);

    document.addEventListener("mouseout", onMouseLeave);

    return () => {
      document.removeEventListener("mouseout", onMouseLeave);
      window.clearTimeout(mobileTimer);
    };
  }, [route, exitDismissed]);

  const navigate = (nextRoute: Route) => {
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, "", nextRoute);
    }
    setRoute(nextRoute);
    setShowExitPopup(false);
  };

  const goToSection = (sectionId: string) => {
    if (route !== "/") {
      window.history.pushState({}, "", `/#${sectionId}`);
      setRoute("/");
      return;
    }

    window.history.replaceState({}, "", `/#${sectionId}`);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleDemoGenerate = () => {
    const nextUses = demoUses + 1;
    setDemoUses(nextUses);
    setDemoOutputs(buildDemoOutputs(demoForm, nextUses));

    if (nextUses >= 3) {
      setShowExitPopup(true);
    }
  };

  const handleAppGenerate = () => {
    const nextUsage = Math.min(appUsage + 1, 3);
    setAppUsage(nextUsage);
    setAppOutputs(buildAppOutputs(appForm, Date.now() % 13));

    if (nextUsage >= 3) {
      setShowExitPopup(true);
    }
  };

  const regenerateBlock = (index: number) => {
    setAppOutputs((current) =>
      current.map((block, blockIndex) =>
        blockIndex === index
          ? {
              ...block,
              version: block.version + 1,
              content: buildChannelCopy(block.title, appForm, block.version + 1),
            }
          : block,
      ),
    );
  };

  const handleCopy = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1400);
    } catch {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1400);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#2a2035]">
      <div className="blob blob-lavender left-[-5rem] top-[4rem] h-[22rem] w-[22rem]" />
      <div className="blob blob-peach right-[-5rem] top-[10rem] h-[24rem] w-[24rem]" />
      <div className="blob blob-mint bottom-[8rem] left-[18%] h-[20rem] w-[20rem]" />
      <div className="blob blob-blush bottom-[-4rem] right-[15%] h-[18rem] w-[18rem]" />
      <div className="grain-overlay" />

      <div className="relative z-10">
        <Navbar route={route} navigate={navigate} goToSection={goToSection} />

        <main className="px-4 pb-12 pt-28 sm:px-6 lg:px-8">
          {route === "/" && (
            <LandingPage
              demoForm={demoForm}
              setDemoForm={setDemoForm}
              demoUses={demoUses}
              demoOutputs={demoOutputs}
              onGenerate={handleDemoGenerate}
              onCopy={handleCopy}
              copiedId={copiedId}
              pricingPlans={pricingPlans}
              pricingMode={pricingMode}
              setPricingMode={setPricingMode}
              navigate={navigate}
              goToSection={goToSection}
              openFaq={openFaq}
              setOpenFaq={setOpenFaq}
              countdown={countdown}
              spotsLeft={spotsLeft}
            />
          )}

          {route === "/pricing" && (
            <PricingPage
              pricingPlans={pricingPlans}
              pricingMode={pricingMode}
              setPricingMode={setPricingMode}
              navigate={navigate}
              countdown={countdown}
              spotsLeft={spotsLeft}
            />
          )}

          {route === "/app" && (
            <AppWorkspace
              appForm={appForm}
              setAppForm={setAppForm}
              appOutputs={appOutputs}
              appUsage={appUsage}
              onGenerate={handleAppGenerate}
              onCopy={handleCopy}
              onRegenerate={regenerateBlock}
              copiedId={copiedId}
              navigate={navigate}
            />
          )}

          {route === "/dashboard" && <DashboardPage navigate={navigate} />}
          {route === "/admin" && <AdminPage navigate={navigate} />}
        </main>

        <Footer navigate={navigate} goToSection={goToSection} />
      </div>

      {showExitPopup && (
        <ExitIntentPopup
          countdown={countdown}
          spotsLeft={spotsLeft}
          onClose={() => {
            setShowExitPopup(false);
            setExitDismissed(true);
          }}
          onPrimary={() => {
            setShowExitPopup(false);
            setExitDismissed(true);
            navigate("/pricing");
          }}
          onSecondary={() => {
            setShowExitPopup(false);
            setExitDismissed(true);
            navigate("/app");
          }}
        />
      )}
    </div>
  );
}

function Navbar({
  route,
  navigate,
  goToSection,
}: {
  route: Route;
  navigate: (route: Route) => void;
  goToSection: (sectionId: string) => void;
}) {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/70 bg-white/60 px-4 py-3 shadow-[0_20px_70px_rgba(114,91,149,0.16)] backdrop-blur-2xl">
        <button className="flex items-center gap-3 text-left" onClick={() => navigate("/")}>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,#e8e0f5,#fce4d6)] text-lg font-semibold text-[#2a2035] shadow-[0_10px_30px_rgba(155,126,200,0.22)]">
            S
          </div>
          <div>
            <div className="display-font text-lg font-semibold leading-none">SwiftCopy.ai</div>
            <div className="text-xs text-[#6d6179]">AI copy, dressed beautifully</div>
          </div>
        </button>

        <nav className="hidden items-center gap-6 text-sm text-[#4b3f59] md:flex">
          <button className="transition hover:text-[#9b7ec8]" onClick={() => goToSection("features")}>
            Features
          </button>
          <button className="transition hover:text-[#9b7ec8]" onClick={() => navigate("/pricing")}>
            Pricing
          </button>
          <button className="transition hover:text-[#9b7ec8]" onClick={() => navigate("/app")}>
            App
          </button>
          <button className="transition hover:text-[#9b7ec8]" onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>
          <button className="transition hover:text-[#9b7ec8]" onClick={() => navigate("/admin")}>
            Revenue
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden rounded-full bg-white/60 px-3 py-2 text-xs text-[#6d6179] sm:block">
            {route === "/pricing" ? "Save $38 annually" : "Only 47 lifetime spots left"}
          </div>
          <button className="button-shimmer rounded-full bg-[#2a2035] px-5 py-3 text-sm font-medium text-white shadow-[0_14px_35px_rgba(42,32,53,0.22)]" onClick={() => navigate("/app")}>
            Start Free
          </button>
        </div>
      </div>
    </header>
  );
}

function LandingPage({
  demoForm,
  setDemoForm,
  demoUses,
  demoOutputs,
  onGenerate,
  onCopy,
  copiedId,
  pricingPlans,
  pricingMode,
  setPricingMode,
  navigate,
  goToSection,
  openFaq,
  setOpenFaq,
  countdown,
  spotsLeft,
}: {
  demoForm: DemoForm;
  setDemoForm: Dispatch<SetStateAction<DemoForm>>;
  demoUses: number;
  demoOutputs: { title: string; content: string }[];
  onGenerate: () => void;
  onCopy: (value: string, id: string) => void;
  copiedId: string | null;
  pricingPlans: PricingPlan[];
  pricingMode: BillingMode;
  setPricingMode: Dispatch<SetStateAction<BillingMode>>;
  navigate: (route: Route) => void;
  goToSection: (sectionId: string) => void;
  openFaq: number | null;
  setOpenFaq: Dispatch<SetStateAction<number | null>>;
  countdown: number;
  spotsLeft: number;
}) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:gap-14">
      <section id="hero" className="reveal grid gap-8 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
        <div className="space-y-7">
          <div className="inline-flex rounded-full border border-white/70 bg-white/60 px-4 py-2 text-sm text-[#5e506c] shadow-[0_10px_30px_rgba(155,126,200,0.08)] backdrop-blur-xl">
            Dreamy AI copy for founders, brands, and agencies
          </div>
          <div className="space-y-5">
            <h1 className="display-font max-w-4xl text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
              Write ad copy that feels <span className="text-[#9b7ec8] italic">editorial</span>, not automated.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[#5f536b] sm:text-xl">
              SwiftCopy.ai turns a single brief into polished ads, captions, emails, and SMS campaigns with a soft-luxury interface that feels more magazine atelier than dashboard.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button className="button-shimmer rounded-full bg-[#2a2035] px-6 py-4 text-sm font-medium text-white shadow-[0_18px_40px_rgba(42,32,53,0.22)]" onClick={() => navigate("/app")}>
              Start Free
            </button>
            <button className="rounded-full border border-white/70 bg-white/60 px-6 py-4 text-sm font-medium text-[#2a2035] shadow-[0_18px_40px_rgba(155,126,200,0.10)] backdrop-blur-xl" onClick={() => navigate("/pricing")}>
              View Pricing
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              "3 free live generations",
              "Lifetime deal urgency built in",
              "Designed for elegant brand teams",
            ].map((item, index) => (
              <div key={item} className="reveal glass-panel luxury-card rounded-[22px] px-4 py-3 text-sm text-[#5f536b]" style={{ animationDelay: `${index * 120}ms` }}>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative reveal" style={{ animationDelay: "120ms" }}>
          <div className="pointer-events-none absolute -left-6 top-10 hidden rounded-full border border-white/70 bg-white/65 px-4 py-2 text-sm text-[#6d6179] shadow-[0_18px_40px_rgba(155,126,200,0.16)] backdrop-blur-xl lg:block">
            4 ready-to-use outputs
          </div>
          <div className="pointer-events-none absolute -right-4 bottom-10 hidden rounded-full border border-white/70 bg-white/65 px-4 py-2 text-sm text-[#6d6179] shadow-[0_18px_40px_rgba(155,126,200,0.16)] backdrop-blur-xl lg:block">
            60 second average draft
          </div>

          <div className="glass-panel luxury-card rounded-[30px] border border-white/75 p-5 sm:p-6">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm uppercase tracking-[0.22em] text-[#8b7a9f]">Interactive demo</div>
                <h2 className="display-font mt-2 text-3xl">Generate your first campaign feel</h2>
              </div>
              <div className="rounded-full bg-[#f4edf9] px-4 py-2 text-xs font-medium text-[#7c63a5]">
                {Math.max(0, 3 - demoUses)} free generations left
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-[#5f536b]">
                <span>Product</span>
                <input
                  className="field-luxury w-full rounded-[20px] border border-white/70 bg-white/70 px-4 py-3 outline-none"
                  value={demoForm.product}
                  onChange={(event) => setDemoForm((current) => ({ ...current, product: event.target.value }))}
                  placeholder="Velvet Glow Serum"
                />
              </label>
              <label className="space-y-2 text-sm text-[#5f536b]">
                <span>Audience</span>
                <input
                  className="field-luxury w-full rounded-[20px] border border-white/70 bg-white/70 px-4 py-3 outline-none"
                  value={demoForm.audience}
                  onChange={(event) => setDemoForm((current) => ({ ...current, audience: event.target.value }))}
                  placeholder="DTC beauty founders"
                />
              </label>
              <label className="space-y-2 text-sm text-[#5f536b] sm:col-span-2">
                <span>Tone</span>
                <select
                  className="field-luxury w-full rounded-[20px] border border-white/70 bg-white/70 px-4 py-3 outline-none"
                  value={demoForm.tone}
                  onChange={(event) => setDemoForm((current) => ({ ...current, tone: event.target.value as Tone }))}
                >
                  {TONES.map((tone) => (
                    <option key={tone} value={tone}>
                      {tone}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#6d6179]">Live preview for paid social, search, and lifecycle copy.</p>
              <button className="button-shimmer rounded-full bg-[#2a2035] px-5 py-3 text-sm font-medium text-white" onClick={onGenerate}>
                Generate
              </button>
            </div>

            <div className="relative mt-6">
              <div className={`grid gap-3 transition ${demoUses >= 3 ? "blur-sm" : ""}`}>
                {demoOutputs.map((output, index) => (
                  <div key={output.title} className="reveal rounded-[22px] border border-white/65 bg-white/55 p-4 shadow-[0_14px_35px_rgba(155,126,200,0.08)]" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div className="text-sm font-medium text-[#4f425f]">{output.title}</div>
                      <button className="rounded-full bg-white/75 px-3 py-1 text-xs text-[#6d6179]" onClick={() => onCopy(output.content, `demo-${index}`)}>
                        {copiedId === `demo-${index}` ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <p className="text-sm leading-7 text-[#5e516b]">{output.content}</p>
                  </div>
                ))}
              </div>

              {demoUses >= 3 && (
                <div className="absolute inset-0 flex items-center justify-center rounded-[24px] border border-white/70 bg-[#fdf8f2]/78 p-6 text-center backdrop-blur-sm">
                  <div className="max-w-sm space-y-4">
                    <div className="inline-flex rounded-full bg-[#efe7fb] px-4 py-2 text-xs font-medium text-[#7c63a5]">
                      Free preview complete
                    </div>
                    <h3 className="display-font text-3xl">Unlock full campaign generation</h3>
                    <p className="text-sm leading-7 text-[#5f536b]">
                      Upgrade to Pro for unlimited outputs, saved brand voice, folder organization, and clean exports.
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                      <button className="rounded-full bg-[#2a2035] px-5 py-3 text-sm font-medium text-white" onClick={() => navigate("/pricing")}>
                        See Pro pricing
                      </button>
                      <button className="rounded-full border border-white/70 bg-white/65 px-5 py-3 text-sm font-medium text-[#2a2035]" onClick={() => navigate("/app")}>
                        Open full app
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="reveal grid gap-4 sm:grid-cols-2 xl:grid-cols-4" style={{ animationDelay: "160ms" }}>
        {stats.map((stat, index) => (
          <div key={stat.label} className="glass-panel luxury-card rounded-[24px] p-6" style={{ animationDelay: `${index * 100}ms` }}>
            <div className="display-font text-4xl text-[#2a2035]">{stat.value}</div>
            <p className="mt-3 text-sm leading-7 text-[#60546d]">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="reveal section-tint section-peach rounded-[32px] px-5 py-6 sm:px-8" style={{ animationDelay: "220ms" }}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.22em] text-[#9a6d4f]">Affiliate program</div>
            <h2 className="display-font mt-2 text-3xl">Earn 30% recurring — join 800+ affiliates</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="rounded-full bg-white/70 px-4 py-3 text-sm text-[#6a5667]">Creator payouts monthly</div>
            <button className="rounded-full bg-[#2a2035] px-5 py-3 text-sm font-medium text-white" onClick={() => navigate("/dashboard")}>
              View dashboard
            </button>
          </div>
        </div>
      </section>

      <section id="features" className="section-tint section-lavender rounded-[36px] px-5 py-10 sm:px-8 lg:px-10">
        <div className="reveal max-w-3xl space-y-4">
          <div className="text-sm uppercase tracking-[0.22em] text-[#8166ad]">Features</div>
          <h2 className="display-font text-4xl sm:text-5xl">
            A copy studio wrapped in <span className="italic text-[#9b7ec8]">soft glass</span>.
          </h2>
          <p className="text-lg leading-8 text-[#60546d]">
            Every touchpoint is designed to feel elevated: frosted cards, dreamy motion, and outputs structured for real campaigns.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <article key={feature.title} className="reveal glass-panel luxury-card rounded-[28px] p-6" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-[18px] text-2xl" style={{ backgroundColor: feature.tint }}>
                {feature.icon}
              </div>
              <h3 className="display-font text-2xl">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#60546d]">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-tint section-mint rounded-[36px] px-5 py-10 sm:px-8 lg:px-10">
        <div className="reveal max-w-3xl space-y-4">
          <div className="text-sm uppercase tracking-[0.22em] text-[#5b9a8f]">How it works</div>
          <h2 className="display-font text-4xl sm:text-5xl">From one brief to a complete campaign flow.</h2>
        </div>

        <div className="relative mt-8 grid gap-5 lg:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.number} className="reveal glass-panel luxury-card relative rounded-[28px] p-6" style={{ animationDelay: `${index * 140}ms` }}>
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/75 text-sm font-semibold tracking-[0.2em] text-[#6eb6a8] shadow-[0_12px_30px_rgba(110,182,168,0.16)]">
                {step.number}
              </div>
              <h3 className="display-font text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#5f536b]">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className="section-tint section-lavender rounded-[36px] px-5 py-10 sm:px-8 lg:px-10">
        <div className="reveal max-w-3xl space-y-4">
          <div className="text-sm uppercase tracking-[0.22em] text-[#8166ad]">Pricing</div>
          <h2 className="display-font text-4xl sm:text-5xl">Start free, then scale with tasteful urgency.</h2>
          <p className="text-lg leading-8 text-[#60546d]">
            Monthly for flexibility, annual for savings, or grab the limited lifetime deal before the countdown hits zero.
          </p>
        </div>

        <PricingGrid
          pricingPlans={pricingPlans}
          pricingMode={pricingMode}
          setPricingMode={setPricingMode}
          countdown={countdown}
          spotsLeft={spotsLeft}
          navigate={navigate}
        />
      </section>

      <section id="testimonials" className="section-tint section-peach rounded-[36px] px-5 py-10 sm:px-8 lg:px-10">
        <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="text-sm uppercase tracking-[0.22em] text-[#9a6d4f]">Testimonials</div>
            <h2 className="display-font text-4xl sm:text-5xl">Loved by founders who want their copy to feel premium.</h2>
          </div>
          <button className="rounded-full border border-white/70 bg-white/60 px-5 py-3 text-sm font-medium text-[#2a2035]" onClick={() => goToSection("faq")}>Read FAQ</button>
        </div>

        <div className="mt-8 flex snap-x gap-5 overflow-x-auto pb-4">
          {testimonials.map((testimonial, index) => (
            <article key={testimonial.name} className="reveal glass-panel luxury-card min-w-[300px] snap-center rounded-[28px] p-6 sm:min-w-[360px]" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/80 text-sm font-semibold text-[#7c63a5] shadow-[0_12px_30px_rgba(155,126,200,0.16)]">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-medium text-[#2a2035]">{testimonial.name}</div>
                  <div className="text-sm text-[#6d6179]">{testimonial.role}</div>
                </div>
              </div>
              <p className="text-sm leading-8 text-[#5f536b]">“{testimonial.quote}”</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="section-tint section-mint rounded-[36px] px-5 py-10 sm:px-8 lg:px-10">
        <div className="reveal max-w-3xl space-y-4">
          <div className="text-sm uppercase tracking-[0.22em] text-[#5b9a8f]">FAQ</div>
          <h2 className="display-font text-4xl sm:text-5xl">The practical questions, answered beautifully.</h2>
        </div>

        <div className="mt-8 space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={item.question} className="reveal glass-panel rounded-[24px] border border-white/70 p-5" style={{ animationDelay: `${index * 90}ms` }}>
                <button className="flex w-full items-center justify-between gap-4 text-left" onClick={() => setOpenFaq(isOpen ? null : index)}>
                  <span className="display-font text-2xl">{item.question}</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-lg text-[#6d6179]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div className="accordion-content" data-open={isOpen ? "true" : "false"}>
                  <div>
                    <p className="pt-4 text-sm leading-8 text-[#5f536b]">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function PricingPage({
  pricingPlans,
  pricingMode,
  setPricingMode,
  navigate,
  countdown,
  spotsLeft,
}: {
  pricingPlans: PricingPlan[];
  pricingMode: BillingMode;
  setPricingMode: Dispatch<SetStateAction<BillingMode>>;
  navigate: (route: Route) => void;
  countdown: number;
  spotsLeft: number;
}) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8">
      <section className="section-tint section-lavender rounded-[36px] px-5 py-10 sm:px-8 lg:px-10">
        <div className="reveal max-w-4xl space-y-5">
          <div className="inline-flex rounded-full border border-white/70 bg-white/60 px-4 py-2 text-sm text-[#6d6179] backdrop-blur-xl">
            Pricing designed to nudge free users into momentum
          </div>
          <h1 className="display-font text-5xl leading-[0.98] sm:text-6xl">Choose the plan that fits your creative ambition.</h1>
          <p className="max-w-3xl text-lg leading-8 text-[#5f536b]">
            Start free, upgrade when your team needs unlimited speed, or secure the Pro lifetime deal while the clock is still running.
          </p>
        </div>

        <div className="reveal mt-6 flex flex-wrap items-center gap-3" style={{ animationDelay: "120ms" }}>
          <div className="rounded-full bg-white/70 px-4 py-3 text-sm text-[#6d6179]">Annual plans include 2 months free</div>
          <div className="rounded-full bg-emerald-100 px-4 py-3 text-sm font-medium text-emerald-700">Save $38 on Pro annually</div>
          <div className="rounded-full bg-[#2a2035] px-4 py-3 text-sm font-medium text-white">Only {spotsLeft} lifetime spots left</div>
        </div>

        <PricingGrid
          pricingPlans={pricingPlans}
          pricingMode={pricingMode}
          setPricingMode={setPricingMode}
          countdown={countdown}
          spotsLeft={spotsLeft}
          navigate={navigate}
        />
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="reveal section-tint section-peach rounded-[32px] px-5 py-8 sm:px-8">
          <div className="text-sm uppercase tracking-[0.22em] text-[#9a6d4f]">Why teams upgrade</div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              ["Unlimited campaigns", "No more rationing prompts when launches get serious."],
              ["Brand memory", "Your voice stays coherent across ads, emails, and SMS."],
              ["Saved folders", "Keep launch ideas, client assets, and evergreen winners tidy."],
              ["White-label delivery", "Agency gets export-ready files for polished client handoff."],
            ].map(([title, description], index) => (
              <article key={title} className="reveal glass-panel luxury-card rounded-[24px] p-5" style={{ animationDelay: `${index * 100}ms` }}>
                <h3 className="display-font text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5f536b]">{description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="reveal section-tint section-mint rounded-[32px] px-5 py-8 sm:px-8" style={{ animationDelay: "120ms" }}>
          <div className="text-sm uppercase tracking-[0.22em] text-[#5b9a8f]">Scarcity</div>
          <h2 className="display-font mt-3 text-4xl">Lifetime deal ends in {formatCountdown(countdown)}</h2>
          <p className="mt-4 text-sm leading-7 text-[#5f536b]">
            $149 one-time for Pro access. High urgency, elegant framing, and a clean CTA for faster conversion from free to paid.
          </p>
          <div className="mt-6 space-y-3">
            <div className="rounded-[22px] bg-white/70 p-4 text-sm text-[#5f536b]">Only {spotsLeft} spots left right now</div>
            <div className="rounded-[22px] bg-white/70 p-4 text-sm text-[#5f536b]">Exit-intent offer recaptures users before they leave</div>
            <div className="rounded-[22px] bg-white/70 p-4 text-sm text-[#5f536b]">Affiliate program adds 30% recurring partner growth</div>
          </div>
          <button className="button-shimmer mt-6 rounded-full bg-[#2a2035] px-6 py-4 text-sm font-medium text-white" onClick={() => navigate("/app")}>
            Start in the app
          </button>
        </div>
      </section>

      <section className="reveal section-tint section-peach rounded-[32px] px-5 py-7 sm:px-8" style={{ animationDelay: "180ms" }}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.22em] text-[#9a6d4f]">Affiliate program</div>
            <h2 className="display-font mt-2 text-3xl">Earn 30% recurring — Join 800+ affiliates</h2>
          </div>
          <button className="rounded-full bg-[#2a2035] px-5 py-3 text-sm font-medium text-white" onClick={() => navigate("/dashboard")}>
            View referral dashboard
          </button>
        </div>
      </section>
    </div>
  );
}

function PricingGrid({
  pricingPlans,
  pricingMode,
  setPricingMode,
  countdown,
  spotsLeft,
  navigate,
}: {
  pricingPlans: PricingPlan[];
  pricingMode: BillingMode;
  setPricingMode: Dispatch<SetStateAction<BillingMode>>;
  countdown: number;
  spotsLeft: number;
  navigate: (route: Route) => void;
}) {
  return (
    <div className="mt-8">
      <div className="reveal flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between" style={{ animationDelay: "160ms" }}>
        <div className="glass-panel inline-flex items-center gap-2 rounded-full p-1">
          {[
            { id: "monthly", label: "Monthly" },
            { id: "annual", label: "Annual" },
          ].map((option) => {
            const active = pricingMode === option.id;
            return (
              <button
                key={option.id}
                className={`rounded-full px-4 py-2 text-sm transition ${active ? "bg-[#2a2035] text-white" : "text-[#6d6179]"}`}
                onClick={() => setPricingMode(option.id as BillingMode)}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-[#5f536b]">
          <span className="rounded-full bg-emerald-100 px-4 py-2 font-medium text-emerald-700">Save $38</span>
          <span className="rounded-full bg-white/70 px-4 py-2">2 months free on annual</span>
          <span className="rounded-full bg-white/70 px-4 py-2">{formatCountdown(countdown)} left on lifetime</span>
        </div>
      </div>

      <div className="mt-8 flex snap-x gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
        {pricingPlans.map((plan, index) => (
          <article
            key={plan.name}
            className="reveal pricing-tilt glass-panel luxury-card min-w-[285px] snap-center rounded-[30px] border border-white/75 p-6"
            style={{
              animationDelay: `${index * 120}ms`,
              background: plan.gradient,
              boxShadow: plan.popular
                ? "0 28px 90px rgba(155,126,200,0.24)"
                : "0 18px 60px rgba(114,91,149,0.10)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm uppercase tracking-[0.22em]" style={{ color: plan.accent }}>
                  {plan.name}
                </div>
                <h3 className="display-font mt-3 text-4xl">{plan.name}</h3>
              </div>
              {plan.badge && (
                <div className="rounded-full px-3 py-2 text-xs font-medium text-white" style={{ backgroundColor: plan.accent }}>
                  {plan.badge}
                </div>
              )}
            </div>

            <div className="mt-6 flex items-end gap-2">
              <span className="display-font text-5xl leading-none">{plan.price}</span>
              <span className="pb-1 text-[#6d6179]">{plan.cadence}</span>
            </div>

            <div className="mt-3 text-sm text-[#6d6179]">{plan.sublabel}</div>
            <p className="mt-4 text-sm leading-7 text-[#5f536b]">{plan.description}</p>

            {plan.lifetime && (
              <div className="mt-5 rounded-[22px] border border-white/70 bg-white/70 p-4">
                <div className="text-sm font-medium" style={{ color: plan.accent }}>
                  {plan.lifetime}
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.18em] text-[#6d6179]">
                  Only {spotsLeft} spots left · ends in {formatCountdown(countdown)}
                </div>
              </div>
            )}

            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-[#4f425f]">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/80 text-xs font-medium" style={{ color: plan.accent }}>
                    ✓
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button className="button-shimmer mt-8 w-full rounded-full px-5 py-4 text-sm font-medium text-white" style={{ backgroundColor: plan.accent }} onClick={() => navigate("/app")}>
              {plan.cta}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

function AppWorkspace({
  appForm,
  setAppForm,
  appOutputs,
  appUsage,
  onGenerate,
  onCopy,
  onRegenerate,
  copiedId,
  navigate,
}: {
  appForm: AppForm;
  setAppForm: Dispatch<SetStateAction<AppForm>>;
  appOutputs: CopyBlock[];
  appUsage: number;
  onGenerate: () => void;
  onCopy: (value: string, id: string) => void;
  onRegenerate: (index: number) => void;
  copiedId: string | null;
  navigate: (route: Route) => void;
}) {
  const usagePercent = (appUsage / 3) * 100;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="reveal section-tint section-lavender rounded-[32px] px-5 py-7 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="text-sm uppercase tracking-[0.22em] text-[#8166ad]">Workspace</div>
            <h1 className="display-font text-4xl sm:text-5xl">Generate six polished assets in one pass.</h1>
            <p className="max-w-2xl text-sm leading-8 text-[#5f536b]">
              Build ads, captions, search headlines, email, and SMS from the same brief with a beautifully restrained interface.
            </p>
          </div>
          <button className="rounded-full bg-[#2a2035] px-5 py-3 text-sm font-medium text-white" onClick={() => navigate("/pricing")}>
            Upgrade to Pro
          </button>
        </div>

        <div className="mt-6 glass-panel rounded-[24px] p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-medium text-[#2a2035]">{appUsage} of 3 free generations used today</div>
              <div className="mt-1 text-sm text-[#6d6179]">Upgrade for unlimited generations, brand memory, and folder saves.</div>
            </div>
            <div className="rounded-full bg-white/70 px-4 py-2 text-sm text-[#6d6179]">Watermark removed on Pro</div>
          </div>
          <div className="mt-4 h-3 rounded-full bg-white/70">
            <div className="h-full rounded-full bg-[linear-gradient(90deg,#9b7ec8,#f5c4a8,#a8d5cc)] transition-all duration-500" style={{ width: `${usagePercent}%` }} />
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="reveal glass-panel rounded-[30px] p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm uppercase tracking-[0.22em] text-[#8166ad]">Inputs</div>
              <h2 className="display-font mt-2 text-3xl">Shape the brief</h2>
            </div>
            <div className="rounded-full bg-[#efe7fb] px-4 py-2 text-xs font-medium text-[#7c63a5]">Free mode</div>
          </div>

          <div className="space-y-4">
            <label className="block space-y-2 text-sm text-[#5f536b]">
              <span>Product name</span>
              <input className="field-luxury w-full rounded-[20px] border border-white/70 bg-white/70 px-4 py-3 outline-none" value={appForm.product} onChange={(event) => setAppForm((current) => ({ ...current, product: event.target.value }))} />
            </label>
            <label className="block space-y-2 text-sm text-[#5f536b]">
              <span>Audience</span>
              <input className="field-luxury w-full rounded-[20px] border border-white/70 bg-white/70 px-4 py-3 outline-none" value={appForm.audience} onChange={(event) => setAppForm((current) => ({ ...current, audience: event.target.value }))} />
            </label>
            <label className="block space-y-2 text-sm text-[#5f536b]">
              <span>Tone</span>
              <select className="field-luxury w-full rounded-[20px] border border-white/70 bg-white/70 px-4 py-3 outline-none" value={appForm.tone} onChange={(event) => setAppForm((current) => ({ ...current, tone: event.target.value as Tone }))}>
                {TONES.map((tone) => (
                  <option key={tone} value={tone}>
                    {tone}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-2 text-sm text-[#5f536b]">
              <span>Platform focus</span>
              <select className="field-luxury w-full rounded-[20px] border border-white/70 bg-white/70 px-4 py-3 outline-none" value={appForm.platform} onChange={(event) => setAppForm((current) => ({ ...current, platform: event.target.value as Platform }))}>
                {PLATFORMS.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-6 space-y-3">
            <button className="button-shimmer w-full rounded-full bg-[#2a2035] px-5 py-4 text-sm font-medium text-white" onClick={onGenerate}>
              Generate 6 assets
            </button>
            <div className="rounded-[22px] bg-white/60 p-4 text-sm leading-7 text-[#5f536b]">
              Prompt memory, folder saves, and clean exports unlock on Pro. Perfect for turning one idea into a daily publishing rhythm.
            </div>
          </div>
        </div>

        <div className="reveal glass-panel relative rounded-[30px] p-6" style={{ animationDelay: "120ms" }}>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm uppercase tracking-[0.22em] text-[#8166ad]">Outputs</div>
              <h2 className="display-font mt-2 text-3xl">Drafted and ready</h2>
            </div>
            <div className="rounded-full bg-white/70 px-4 py-2 text-xs font-medium text-[#6d6179]">6 formats</div>
          </div>

          <div className={`grid gap-4 transition ${appUsage >= 3 ? "blur-sm" : ""}`}>
            {appOutputs.map((output, index) => (
              <article key={`${output.title}-${output.version}`} className="glass-panel luxury-card rounded-[24px] border border-white/70 p-5">
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full px-3 py-2 text-xs font-medium text-white" style={{ backgroundColor: output.accent }}>
                      {output.title}
                    </span>
                    <span className="text-xs text-[#6d6179]">{output.content.length} chars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="rounded-full bg-white/75 px-3 py-2 text-xs text-[#6d6179]" onClick={() => onRegenerate(index)}>
                      ↻ Regenerate
                    </button>
                    <button className="rounded-full bg-white/75 px-3 py-2 text-xs text-[#6d6179]" onClick={() => onCopy(output.content, `app-${index}`)}>
                      {copiedId === `app-${index}` ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
                <pre className="whitespace-pre-wrap text-sm leading-8 text-[#5f536b]">{output.content}</pre>
              </article>
            ))}
          </div>

          {appUsage >= 3 && (
            <div className="absolute inset-0 flex items-center justify-center rounded-[30px] border border-white/70 bg-[#fdf8f2]/78 p-6 text-center backdrop-blur-sm">
              <div className="max-w-sm space-y-4">
                <div className="inline-flex rounded-full bg-[#efe7fb] px-4 py-2 text-xs font-medium text-[#7c63a5]">Generation limit reached</div>
                <h3 className="display-font text-3xl">Upgrade to keep the flow going</h3>
                <p className="text-sm leading-7 text-[#5f536b]">
                  Pro removes the daily cap, remembers your voice, and keeps every campaign neatly saved.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <button className="rounded-full bg-[#2a2035] px-5 py-3 text-sm font-medium text-white" onClick={() => navigate("/pricing")}>
                    Unlock Pro
                  </button>
                  <button className="rounded-full border border-white/70 bg-white/65 px-5 py-3 text-sm font-medium text-[#2a2035]" onClick={() => navigate("/dashboard")}>
                    View dashboard
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function DashboardPage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="reveal glass-panel h-fit rounded-[30px] p-5 lg:sticky lg:top-28">
          <div className="text-sm uppercase tracking-[0.22em] text-[#8166ad]">Sidebar</div>
          <div className="mt-4 space-y-2">
            {[
              "Overview",
              "Saved folders",
              "Usage stats",
              "Billing",
              "Referrals",
            ].map((item, index) => (
              <button key={item} className={`flex w-full items-center justify-between rounded-[18px] px-4 py-3 text-left text-sm transition ${index === 0 ? "bg-[#efe7fb] text-[#6f56a0]" : "bg-white/60 text-[#5f536b] hover:bg-white/75"}`}>
                <span>{item}</span>
                <span>•</span>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-[22px] bg-[linear-gradient(135deg,rgba(232,224,245,0.8),rgba(252,228,214,0.8))] p-4 text-sm leading-7 text-[#5f536b]">
            Pro plan active · Next billing on May 16, 2026
          </div>
        </aside>

        <div className="space-y-6">
          <section className="reveal section-tint section-lavender rounded-[32px] px-5 py-8 sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="text-sm uppercase tracking-[0.22em] text-[#8166ad]">Dashboard</div>
                <h1 className="display-font mt-2 text-4xl sm:text-5xl">A soft-glass home for everything you’ve written.</h1>
              </div>
              <button className="rounded-full bg-[#2a2035] px-5 py-3 text-sm font-medium text-white" onClick={() => navigate("/app")}>
                New generation
              </button>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ["284", "Generations this month"],
                ["18.4k", "Words written"],
                ["Meta Ads", "Top platform used"],
              ].map(([value, label], index) => (
                <article key={label} className="reveal glass-panel luxury-card rounded-[24px] p-5" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="display-font text-4xl">{value}</div>
                  <div className="mt-2 text-sm text-[#6d6179]">{label}</div>
                </article>
              ))}
            </div>
          </section>

          <section className="section-tint section-peach rounded-[32px] px-5 py-8 sm:px-8">
            <div className="reveal flex items-center justify-between gap-4">
              <div>
                <div className="text-sm uppercase tracking-[0.22em] text-[#9a6d4f]">Saved copy</div>
                <h2 className="display-font mt-2 text-4xl">Pastel-labeled folders</h2>
              </div>
              <div className="rounded-full bg-white/70 px-4 py-2 text-sm text-[#6d6179]">24 saved campaigns</div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {folderCards.map((folder, index) => (
                <article key={folder.name} className="reveal glass-panel luxury-card rounded-[26px] p-5" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="inline-flex rounded-full px-3 py-2 text-xs font-medium text-white" style={{ backgroundColor: folder.color }}>
                    {folder.label}
                  </div>
                  <h3 className="display-font mt-4 text-2xl">{folder.name}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-[#5f536b]">
                    {folder.items.map((item) => (
                      <li key={item} className="rounded-[16px] bg-white/65 px-3 py-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="reveal section-tint section-mint rounded-[32px] px-5 py-8 sm:px-8">
              <div className="text-sm uppercase tracking-[0.22em] text-[#5b9a8f]">Billing</div>
              <h2 className="display-font mt-2 text-4xl">Current plan: Pro</h2>
              <p className="mt-3 text-sm leading-7 text-[#5f536b]">Next billing date: May 16, 2026 · Lifetime deal still available for a one-time upgrade.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <div className="rounded-full bg-white/70 px-4 py-3 text-sm text-[#5f536b]">Unlimited generations</div>
                <div className="rounded-full bg-white/70 px-4 py-3 text-sm text-[#5f536b]">Brand memory on</div>
              </div>
              <button className="button-shimmer mt-6 rounded-full bg-[#2a2035] px-5 py-3 text-sm font-medium text-white" onClick={() => navigate("/pricing")}>
                Upgrade plan
              </button>
            </div>

            <div className="reveal rounded-[32px] border border-white/70 bg-[linear-gradient(135deg,rgba(232,224,245,0.92),rgba(212,237,232,0.9),rgba(252,228,214,0.9))] px-5 py-8 shadow-[0_20px_70px_rgba(114,91,149,0.12)]" style={{ animationDelay: "120ms" }}>
              <div className="text-sm uppercase tracking-[0.22em] text-[#6d6179]">Referral</div>
              <h2 className="display-font mt-2 text-4xl">Give 1 month, Get 1 month</h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#5f536b]">
                Share your pastel referral link and trade free months with every new Pro signup you send.
              </p>
              <div className="mt-6 rounded-[24px] bg-white/75 p-4 text-sm text-[#5f536b]">swiftcopy.ai/r/swift-camille</div>
              <div className="mt-4 flex flex-wrap gap-3">
                <div className="rounded-full bg-white/70 px-4 py-3 text-sm text-[#5f536b]">12 referrals sent</div>
                <div className="rounded-full bg-white/70 px-4 py-3 text-sm text-[#5f536b]">3 converted</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function AdminPage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="reveal section-tint section-lavender rounded-[32px] px-5 py-8 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <div className="text-sm uppercase tracking-[0.22em] text-[#8166ad]">Revenue path</div>
            <h1 className="display-font text-4xl sm:text-5xl">The quiet route to $2,000+ a day.</h1>
            <p className="max-w-3xl text-sm leading-8 text-[#5f536b]">
              SwiftCopy monetizes through Pro subscriptions, Agency seats, lifetime bursts, affiliate loops, and upgrade nudges placed throughout the experience.
            </p>
          </div>
          <button className="rounded-full bg-[#2a2035] px-5 py-3 text-sm font-medium text-white" onClick={() => navigate("/pricing")}>
            Review pricing levers
          </button>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {revenuePath.map((item, index) => (
          <article key={item.headline} className="reveal glass-panel luxury-card rounded-[30px] p-6" style={{ animationDelay: `${index * 120}ms` }}>
            <div className="text-sm uppercase tracking-[0.22em] text-[#8166ad]">{item.headline}</div>
            <div className="display-font mt-4 text-5xl">{item.value}</div>
            <p className="mt-4 text-sm leading-8 text-[#5f536b]">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="reveal section-tint section-peach rounded-[32px] px-5 py-8 sm:px-8">
          <div className="text-sm uppercase tracking-[0.22em] text-[#9a6d4f]">Monetization stack</div>
          <h2 className="display-font mt-2 text-4xl">Designed to convert from every angle.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              ["Free → Pro prompts", "Usage bars, blurred outputs, and gated exports push upgrades gracefully."],
              ["Lifetime scarcity", "Animated countdown plus limited spots creates tasteful urgency on the Pro plan."],
              ["Affiliate loop", "30% recurring commissions turns customers into marketers."],
              ["Email nudges", "A 5-email, 3-day upgrade sequence keeps interest warm after first use."],
            ].map(([title, body], index) => (
              <article key={title} className="reveal glass-panel rounded-[24px] p-5" style={{ animationDelay: `${index * 100}ms` }}>
                <h3 className="display-font text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5f536b]">{body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="reveal section-tint section-mint rounded-[32px] px-5 py-8 sm:px-8" style={{ animationDelay: "120ms" }}>
          <div className="text-sm uppercase tracking-[0.22em] text-[#5b9a8f]">Stack-ready</div>
          <h2 className="display-font mt-2 text-4xl">Tech foundations</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              "Supabase auth + DB",
              "Stripe subscriptions",
              "OpenAI GPT-4o",
              "Resend email drip",
              "Vercel deploy",
            ].map((item) => (
              <div key={item} className="rounded-full bg-white/70 px-4 py-3 text-sm text-[#5f536b]">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[24px] bg-white/70 p-5 text-sm leading-7 text-[#5f536b]">
            Pair polished UX with dependable infrastructure: auth, billing, email nudges, and AI generation all mapped to a clean revenue machine.
          </div>
        </div>
      </section>
    </div>
  );
}

function ExitIntentPopup({
  countdown,
  spotsLeft,
  onClose,
  onPrimary,
  onSecondary,
}: {
  countdown: number;
  spotsLeft: number;
  onClose: () => void;
  onPrimary: () => void;
  onSecondary: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2a2035]/18 px-4 backdrop-blur-sm">
      <div className="glass-panel relative w-full max-w-xl rounded-[32px] border border-white/80 p-6 sm:p-8">
        <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-[#6d6179]" onClick={onClose}>
          ×
        </button>
        <div className="space-y-4">
          <div className="inline-flex rounded-full bg-[#efe7fb] px-4 py-2 text-xs font-medium text-[#7c63a5]">Before you go</div>
          <h2 className="display-font text-4xl">Claim the Pro lifetime deal for $149.</h2>
          <p className="text-sm leading-8 text-[#5f536b]">
            Unlimited generations, brand voice memory, folder saves, and clean exports — with only {spotsLeft} spots left and the timer running.
          </p>
          <div className="rounded-[24px] bg-white/70 p-4 text-center">
            <div className="text-xs uppercase tracking-[0.22em] text-[#6d6179]">Ends in</div>
            <div className="display-font mt-2 text-4xl">{formatCountdown(countdown)}</div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button className="button-shimmer flex-1 rounded-full bg-[#2a2035] px-5 py-4 text-sm font-medium text-white" onClick={onPrimary}>
              View pricing
            </button>
            <button className="flex-1 rounded-full border border-white/70 bg-white/65 px-5 py-4 text-sm font-medium text-[#2a2035]" onClick={onSecondary}>
              Keep using app
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer({
  navigate,
  goToSection,
}: {
  navigate: (route: Route) => void;
  goToSection: (sectionId: string) => void;
}) {
  return (
    <footer className="px-4 pb-10 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[30px] border border-white/70 bg-[#fffaf5]/80 px-5 py-8 shadow-[0_18px_60px_rgba(114,91,149,0.08)] backdrop-blur-xl sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="display-font text-3xl">SwiftCopy.ai</div>
            <p className="mt-2 max-w-xl text-sm leading-7 text-[#5f536b]">
              AI-powered ad copy and marketing content generation with a dreamy editorial finish.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-[#5f536b]">
            <button className="rounded-full bg-white/70 px-4 py-3" onClick={() => navigate("/")}>Home</button>
            <button className="rounded-full bg-white/70 px-4 py-3" onClick={() => navigate("/pricing")}>Pricing</button>
            <button className="rounded-full bg-white/70 px-4 py-3" onClick={() => navigate("/app")}>App</button>
            <button className="rounded-full bg-white/70 px-4 py-3" onClick={() => navigate("/dashboard")}>Dashboard</button>
            <button className="rounded-full bg-white/70 px-4 py-3" onClick={() => goToSection("faq")}>FAQ</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default App;
