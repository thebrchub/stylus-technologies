
import { useEffect, useState } from "react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const clients = [
  {
    name: "Hindustan Aeronautics Limited (HAL) & Rolls-Royce",
    logo: "/images/clients/1.jpg",
  },
  {
    name: "Bharat Electronics Limited (BEL)",
    logo: "/images/clients/2.jpg",
  },
  {
    name: "Bangalore Metro Rail Corporation (BMRCL)",
    logo: "/images/clients/3.jpg",
  },
  {
    name: "Vishnu TroleX India Private Limited",
    logo: "/images/clients/4.jpg",
  },
  {
    name: "Norton Saint-Gobain",
    logo: "/images/clients/5.jpg",
  },
  {
    name: "L&T Construction Equipment",
    logo: "/images/clients/6.jpg",
  },
  {
    name: "BEML",
    logo: "/images/clients/7.jpg",
  },
  {
    name: "AB Carter India Pvt. Ltd.",
    logo: "/images/clients/8.jpg",
  },
  {
    name: "KDDL Limited",
    logo: "/images/clients/9.jpg",
  },
  {
    name: "IDIC EMS Electronics Pvt. Ltd.",
    logo: "/images/clients/10.jpg",
  },
  {
    name: "Frenzelit",
    logo: "/images/clients/11.jpg",
  },
  {
    name: "Curtiss-Wright Controls Industrial",
    logo: "/images/clients/12.jpg",
  },
  {
    name: "AstraZeneca",
    logo: "/images/clients/13.jpg",
  },
  {
    name: "Berry",
    logo: "/images/clients/14.jpg",
  },
  {
    name: "Adroit USA Inc.",
    logo: "/images/clients/15.jpg",
  },
  {
    name: "Larsen & Toubro (L&T)",
    logo: "/images/clients/16.jpg",
  },
  {
    name: "Precimeasure",
    logo: "/images/clients/17.jpg",
  },
  {
    name: "Glowtronics",
    logo: "/images/clients/18.jpg",
  },
  {
    name: "Browndove",
    logo: "/images/clients/19.jpg",
  },
  {
    name: "IBC",
    logo: "/images/clients/20.jpg",
  },
  {
    name: "Industrylane",
    logo: "/images/clients/21.jpg",
  },
];

const layoutOptions = [
  {
    id: "muted",
    number: "01",
    name: "Minimal Grid",
    description: "Original layout with grayscale logos",
  },
  {
    id: "color",
    number: "02",
    name: "Full Color Grid",
    description: "Original layout with natural logo colors",
  },
  {
    id: "expand",
    number: "03",
    name: "Show More",
    description: "Display selected logos with an expand option",
  },
  {
    id: "marquee",
    number: "04",
    name: "Infinite Slider",
    description: "Continuously moving horizontal logo strip",
  },
] as const;

type LayoutOption = (typeof layoutOptions)[number]["id"];

const STORAGE_KEY = "stylus-client-layout";

function ClientLogo({
  client,
  index,
  colored = false,
  compact = false,
}: {
  client: (typeof clients)[number];
  index: number;
  colored?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`group relative flex items-center justify-center overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_45px_rgba(23,22,25,0.07)] ${
        compact
          ? "h-32 min-w-[210px] px-7 py-6 sm:h-36 sm:min-w-[250px]"
          : "min-h-36 px-4 py-8 sm:min-h-44 sm:px-6"
      }`}
    >
      {!compact && (
        <span className="absolute left-5 top-4 text-[10px] font-semibold tracking-[0.18em] text-charcoal/30">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}

      <img
        src={client.logo}
        alt={client.name}
        loading="lazy"
        draggable={false}
        className={`max-h-20 w-full max-w-[190px] object-contain transition-all duration-500 group-hover:scale-105 ${
          colored
            ? "opacity-100"
            : "opacity-75 grayscale group-hover:opacity-100 group-hover:grayscale-0"
        }`}
      />

      {!compact && (
        <span className="absolute inset-x-8 bottom-0 h-px origin-center scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
      )}
    </div>
  );
}

export default function ClientsSection() {
  const [activeLayout, setActiveLayout] = useState<LayoutOption>("muted");
  const [showAll, setShowAll] = useState(false);
  const [showPreviewControls, setShowPreviewControls] = useState(true);

  useEffect(() => {
    try {
      const savedLayout = localStorage.getItem(STORAGE_KEY);

      if (
        savedLayout &&
        layoutOptions.some((option) => option.id === savedLayout)
      ) {
        setActiveLayout(savedLayout as LayoutOption);
      }
    } catch {
      // The layout selector still works if browser storage is unavailable.
    }
  }, []);

  const selectLayout = (layout: LayoutOption) => {
    setActiveLayout(layout);
    setShowAll(false);

    try {
      localStorage.setItem(STORAGE_KEY, layout);
    } catch {
      // Ignore storage restrictions.
    }
  };

  const visibleClients = showAll ? clients : clients.slice(0, 10);

  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-28 lg:py-32">
      <Container>
        {/* Section heading */}
        <div className="flex flex-col gap-5 border-b border-charcoal/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Our Clients"
              title="Relationships built on trust."
              description="We work with organisations across industrial sectors, supporting their sourcing requirements with dependable product access."
            />
          </div>

          <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            01 — 21
          </span>
        </div>

        {/* Layout selector */}
<div className="mt-10">
  <div className="mb-4 flex justify-end">
    <button
      type="button"
      onClick={() => setShowPreviewControls((previous) => !previous)}
      aria-expanded={showPreviewControls}
      className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/65 transition-all duration-300 hover:border-brand hover:text-brand"
    >
      <span>
        {showPreviewControls
          ? "Hide Preview Controls"
          : "Show Preview Controls"}
      </span>

      <span className="text-sm">
        {showPreviewControls ? "−" : "+"}
      </span>
    </button>
  </div>

  {showPreviewControls && (
    <div className="rounded-2xl border border-charcoal/10 bg-white/70 p-5 sm:p-7">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
            Design Preview
          </p>

          <h3 className="mt-2 text-xl font-semibold tracking-tight text-charcoal sm:text-2xl">
            Choose your preferred layout
          </h3>

          <p className="mt-1 text-sm leading-6 text-charcoal/55">
            Explore the four presentation styles and select the one you prefer.
          </p>
        </div>

        <span className="text-xs font-medium text-charcoal/45">
          4 layout options
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {layoutOptions.map((option) => {
          const isActive = activeLayout === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => selectLayout(option.id)}
              aria-pressed={isActive}
              className={`group relative flex min-h-[112px] flex-col items-start rounded-xl border p-4 text-left transition-all duration-300 ${
                isActive
                  ? "border-brand bg-brand/[0.045] shadow-[0_8px_24px_rgba(23,22,25,0.06)]"
                  : "border-charcoal/10 bg-white hover:border-gold/60 hover:bg-cream/60"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={`text-[10px] font-semibold tracking-[0.18em] ${
                    isActive ? "text-brand" : "text-charcoal/35"
                  }`}
                >
                  OPTION {option.number}
                </span>

                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border text-[11px] transition-all ${
                    isActive
                      ? "border-brand bg-brand text-white"
                      : "border-charcoal/20 text-transparent group-hover:border-gold"
                  }`}
                >
                  ✓
                </span>
              </div>

              <span className="mt-3 text-sm font-semibold text-charcoal">
                {option.name}
              </span>

              <span className="mt-1 text-xs leading-5 text-charcoal/50">
                {option.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  )}
</div>

        {/* Layout preview */}
        <div className="mt-10">
          {activeLayout === "muted" && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {clients.map((client, index) => (
                <ClientLogo
                  key={client.name}
                  client={client}
                  index={index}
                />
              ))}
            </div>
          )}

          {activeLayout === "color" && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {clients.map((client, index) => (
                <ClientLogo
                  key={client.name}
                  client={client}
                  index={index}
                  colored
                />
              ))}
            </div>
          )}

          {activeLayout === "expand" && (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {visibleClients.map((client, index) => (
                  <ClientLogo
                    key={client.name}
                    client={client}
                    index={index}
                    colored
                  />
                ))}
              </div>

              {clients.length > 10 && (
                <div className="mt-9 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAll((previous) => !previous)}
                    aria-expanded={showAll}
                    className="group inline-flex items-center gap-3 rounded-full border border-charcoal/15 bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
                  >
                    {showAll ? "Show Less" : "View All Clients"}

                    <span className="text-base transition-transform duration-300 group-hover:translate-y-0.5">
                      {showAll ? "↑" : "↓"}
                    </span>
                  </button>
                </div>
              )}
            </>
          )}

          {activeLayout === "marquee" && (
            <div className="relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-cream to-transparent sm:w-24" />

              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-cream to-transparent sm:w-24" />

              <div className="marquee-track flex w-max gap-4 py-4">
                {[0, 1].map((group) => (
                  <div
                    key={group}
                    className="flex shrink-0 gap-4"
                    aria-hidden={group === 1}
                  >
                    {clients.map((client, index) => (
                      <ClientLogo
                        key={`${group}-${client.name}`}
                        client={client}
                        index={index}
                        colored
                        compact
                      />
                    ))}
                  </div>
                ))}
              </div>

              <p className="mt-5 text-center text-xs text-charcoal/45">
                Hover over the logos to pause the animation.
              </p>
            </div>
          )}
        </div>

        {/* Section footer */}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-7 text-charcoal/60">
            Every relationship represents a commitment to understanding
            requirements and delivering reliable sourcing support.
          </p>

          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            Built on lasting partnerships
          </span>
        </div>
      </Container>

      {/* Infinite slider animation */}
      <style>{`
        .marquee-track {
          animation: clients-marquee 55s linear infinite;
          will-change: transform;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes clients-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
