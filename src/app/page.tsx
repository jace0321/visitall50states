import Link from "next/link";
import OpenRoad from "@/components/OpenRoad";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import StatBar from "@/components/StatBar";
import EmailSignup from "@/components/EmailSignup";
import VisitedStatesExperience from "@/components/VisitedStatesExperience";


const WHAT_YOU_CAN_DO = [
  {
    title: "Make a photo map",
    body: "Drop your trip photos onto a U.S. map in the browser. No account needed to try it — download a PNG when you like how it looks.",
    href: "/map-maker",
    linkLabel: "Open map maker",
  },
  {
    title: "Your map becomes your page",
    body: "With a free account, the same map lives on a shareable traveler page. Tap a state to open that trip’s photos, videos, and written memories — not just a colored shape.",
    href: "/login?next=/map-maker",
    linkLabel: "Sign in to save",
  },
  {
    title: "Explore states & travelers",
    body: "Read quick guides for all 50 states and see how other people are chasing the same mission.",
    href: "/states",
    linkLabel: "Browse states",
    secondaryHref: "/travelers",
    secondaryLabel: "Travelers",
  },
] as const;

const SITE_URL = "https://www.visitall50states.com";

export const metadata = { alternates: { canonical: SITE_URL } };

const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Visit All 50 States",
      description:
        "Free interactive U.S. photo map maker and traveler pages. Click any state on your map to open photos, videos, and travel stories from that stop.",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Visit All 50 States",
      url: SITE_URL,
      description: "Tools and community for road trippers tracking all 50 U.S. states.",
    },
    {
      "@type": "WebApplication",
      name: "Visit All 50 States photo map maker",
      url: `${SITE_URL}/map-maker`,
      applicationCategory: "TravelApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description:
        "Build a printable and shareable photo map of the United States. Mark visited states and place trip photos on the map.",
    },
  ],
};

const ROAD_VALUES = [
  {
    title: "Start with what you’ve already lived",
    body: "You don’t need a perfect grid. Add the states you’ve hit and the photos that still make you smile.",
  },
  {
    title: "Built to show off, not to scroll past",
    body: "The map is meant for the wall, the group chat, or the dinner-table story — not another forgotten album on your phone.",
  },
  {
    title: "Room for the long story later",
    body: "When you’re ready, add words per state on your traveler page so the map isn’t the only place the memory lives.",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSON_LD) }}
      />
      <OpenRoad />
      <section className="bg-night px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <div>
            <aside className="home-hero-reveal home-hero-reveal-delay-7 rounded-[1.75rem] border border-amber-400/20 bg-[#0c0f14]/80 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-200/70">What you can do here</p>
              <ul className="mt-5 grid gap-6 md:grid-cols-3">
                {WHAT_YOU_CAN_DO.map((item) => (
                  <li key={item.title} className="border-b border-white/10 pb-6 last:border-0 last:pb-0">
                    <p className="font-bold text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{item.body}</p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                      <Link href={item.href} className="text-sm font-semibold text-amber-brand hover:text-amber-200">
                        {item.linkLabel} →
                      </Link>
                      {"secondaryHref" in item && item.secondaryHref ? (
                        <Link href={item.secondaryHref} className="text-sm font-semibold text-white/55 hover:text-white/80">
                          {item.secondaryLabel} →
                        </Link>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <div className="home-hero-reveal home-hero-reveal-delay-8 mt-14 rounded-[1.5rem] border border-white/10 bg-black/25 px-6 py-5 sm:px-8 sm:py-6">
            <p className="text-center font-heading text-lg font-medium italic leading-relaxed text-white/85 sm:text-xl">
              &ldquo;The goal isn&apos;t just to visit all 50. It&apos;s to remember what each one meant.&rdquo;
            </p>
            <p className="mt-3 text-center text-xs text-white/45">From our story — we started as one family on the road.</p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ROAD_VALUES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6"
              >
                <p className="text-base font-bold leading-snug text-amber-100">{item.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/68">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatBar />
      <Marquee />

      <section className="bg-cloud px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-deep mb-4">
            Why 50 states hits different
          </p>
          <h2 className="font-heading text-4xl font-extrabold tracking-tight text-asphalt sm:text-5xl mb-8">
            Because the map becomes part of your story.
          </h2>
          <div className="space-y-6 text-left text-lg leading-relaxed text-asphalt/72 sm:text-center">
            <p>
              There&apos;s something different about pulling onto a two-lane highway in the middle of Kansas at golden hour. Or standing on a rocky Maine coast at sunrise, watching lobster boats head out. Or that moment you cross a state line and it actually feels like something.
            </p>
            <p>
              This isn&apos;t about checking boxes. It&apos;s about the stories, the roadside diners, the impulse detours, and the feeling of watching the country change around you one state at a time.
            </p>
            <p className="text-xl font-semibold text-amber-deep">
              Your miles deserve more than a camera roll. This is where they live.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-night px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-brand mb-4">
              How it works
            </p>
            <h2 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
              From first state to finished map in minutes.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Mark the states you've hit",
                desc: "Start with where you've already been and watch your progress come to life on the map.",
              },
              {
                step: "02",
                title: "Drop in your photos",
                desc: "Pair each state with a photo from the trip — the one that actually captures what it felt like to be there.",
              },
              {
                step: "03",
                title: "Download something worth keeping",
                desc: "Walk away with a personal, print-worthy map you can post, frame, or put on the wall.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="pop-card rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center shadow-xl"
              >
                <div className="mb-4 text-6xl font-black text-amber-brand">{item.step}</div>
                <h3 className="mb-3 text-2xl font-bold">{item.title}</h3>
                <p className="leading-relaxed text-white/62">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VisitedStatesExperience />

      <section className="bg-cloud px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-deep mb-4">
              From the road
            </p>
            <h2 className="font-heading text-4xl font-extrabold tracking-tight text-asphalt sm:text-5xl">
              Why people keep coming back to the map.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                quote:
                  "We printed our map and hung it in the living room. The kids point to it every day and talk about where we're going next.",
                name: "The Martinez Family",
                from: "32 states and counting",
              },
              {
                quote:
                  "I never thought I'd care about visiting North Dakota. Then I drove through Theodore Roosevelt National Park and it became one of my favorite memories.",
                name: "Jake R.",
                from: "Solo road tripper, 47 states",
              },
              {
                quote:
                  "This site turned our road trips from vacations into a mission. Now everyone's asking what state is next. Best problem ever.",
                name: "Sarah & Tom",
                from: "28 states and still going",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="pop-card rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm"
              >
                <div className="mb-4 text-4xl text-amber-brand">&ldquo;</div>
                <p className="mb-6 leading-relaxed text-asphalt/70">{t.quote}</p>
                <div>
                  <p className="font-bold text-asphalt">{t.name}</p>
                  <p className="text-sm text-asphalt/50">{t.from}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmailSignup />
      <Footer />
    </>
  );
}
