
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Layers3,
  Plane,
  CarFront,
  Microscope,
  Cpu,
  PackageCheck,
  Handshake,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";

const industries = [
  {
    number: "01",
    title: "Composites",
    subtitle: "Materials for composite manufacturing",
    description:
      "Materials used across composite processing workflows, where dependable consumables and careful material selection matter.",
    applications: [
      "Vacuum films",
      "Release films",
      "Breather fabrics",
      "Peel ply",
      "Flash breaker tape",
    ],
    image: "/images/industries/composites.png",
    imageAlt: "Composite manufacturing materials and consumables",
    icon: Layers3,
  },
  {
    number: "02",
    title: "Aerospace",
    subtitle: "Supporting precision-led environments",
    description:
      "Industrial materials and consumables for aerospace-related manufacturing and maintenance requirements.",
    applications: [
      "Composite consumables",
      "Speciality adhesive tapes",
      "Lint-free wipes",
      "Industrial tools",
    ],
    image: "/images/industries/aerospace.png",
    imageAlt: "Aerospace manufacturing environment",
    icon: Plane,
  },
  {
    number: "03",
    title: "Defence",
    subtitle: "Sourcing for demanding applications",
    description:
      "A range of industrial products to support sourcing requirements across defence-related manufacturing environments.",
    applications: [
      "Speciality tapes",
      "Hand and power tools",
      "Protective consumables",
      "Industrial accessories",
    ],
    image: "/images/industries/defence.png",
    imageAlt: "Defence manufacturing and industrial environment",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Automotive",
    subtitle: "Materials for production environments",
    description:
      "Industrial sourcing support for automotive manufacturing, assembly and associated production operations.",
    applications: [
      "Adhesive tapes",
      "Hand tools",
      "Power tools",
      "Wipes and garments",
    ],
    image: "/images/industries/automotive.png",
    imageAlt: "Automotive production and assembly environment",
    icon: CarFront,
  },
  {
    number: "05",
    title: "Pharmaceuticals",
    subtitle: "Cleanroom-focused consumables",
    description:
      "Consumables suited to controlled working environments, including cleanroom-related applications.",
    applications: [
      "Lint-free wipes",
      "Cleanroom garments",
      "Nitrile gloves",
      "Sticky mats",
    ],
    image: "/images/industries/pharmaceuticals.png",
    imageAlt: "Pharmaceutical cleanroom environment",
    icon: Microscope,
  },
  {
    number: "06",
    title: "Electronics & Electrical",
    subtitle: "Specialised industrial requirements",
    description:
      "Industrial products for electronics and electrical environments, where suitable materials and tools are important.",
    applications: [
      "Speciality adhesive tapes",
      "Lint-free wipes",
      "Hand tools",
      "Protective consumables",
    ],
    image: "/images/industries/electronics.png",
    imageAlt: "Electronics and electrical manufacturing environment",
    icon: Cpu,
  },
];

const approach = [
  {
    number: "01",
    title: "Understand the requirement",
    description:
      "We begin by understanding your application, operating environment and product requirements.",
    icon: Search,
  },
  {
    number: "02",
    title: "Identify suitable products",
    description:
      "We work around your stated specifications and sourcing needs to identify relevant product options.",
    icon: PackageCheck,
  },
  {
    number: "03",
    title: "Build a reliable connection",
    description:
      "We focus on clear communication and dependable business relationships throughout the enquiry process.",
    icon: Handshake,
  },
];

export default function Industries() {
  return (
    <main className="bg-[#f8f6f3] text-[#19171a]">
      {/* HERO */}
      <section className="relative isolate -mt-[95px] flex min-h-[650px] items-end overflow-hidden bg-[#171619] pt-[95px] text-white sm:min-h-[710px]">
        <div className="absolute inset-0 -z-20">
          <img
            src="/images/hero/industries.png"
            alt="Industrial manufacturing environment"
            className="h-full w-full object-cover object-center opacity-35"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#171619] via-[#171619]/90 to-[#171619]/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#171619]/80 via-transparent to-[#171619]/10" />

        <div className="pointer-events-none absolute -right-28 top-40 h-[480px] w-[480px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-12 top-56 h-[300px] w-[300px] rounded-full border border-[#b88a4b]/25" />

        <div className="container-main relative w-full pb-20 pt-28 sm:pb-24 lg:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">
                Industries we support
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Every industry has
              <br />
              its own demands.
              <br />
              <span className="font-normal italic text-[#d3b17c]">
                We understand that.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              From composite manufacturing to cleanroom environments, Stylus
              Technologies connects businesses with industrial materials,
              tools and consumables suited to their sourcing requirements.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-7">
              <Link
                to="/contact#contact-form"
                className="group inline-flex items-center gap-4 rounded-full bg-gold px-7 py-4 text-sm font-semibold text-[#171619] transition hover:bg-[#d3b17c]"
              >
                Discuss your requirement
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#industries"
                className="inline-flex items-center gap-3 text-sm font-medium text-white/70 transition hover:text-white"
              >
                Explore industries
                <ArrowDown size={16} />
              </a>
            </div>
          </motion.div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
              Stylus Technologies
            </span>
            <span className="text-xs text-white/45">
              Industrial Sourcing... Simplified !!
            </span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-28">
        <div className="container-main grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
              Industry-led sourcing
            </p>
            <h2 className="mt-5 max-w-xl font-heading text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              Different industries.
              <span className="text-brand"> Different needs.</span>
            </h2>
          </div>

          <div className="max-w-2xl lg:justify-self-end">
            <p className="text-base leading-8 text-[#68656a]">
              Industrial sourcing is rarely one-size-fits-all. The materials,
              tools and consumables required by one sector can differ
              significantly from another. Stylus approaches each enquiry with
              an understanding of the application and the requirements behind
              it.
            </p>
            <p className="mt-5 text-base leading-8 text-[#68656a]">
              Our industry coverage brings together a range of specialised
              products to support businesses across varied industrial
              environments.
            </p>
          </div>
        </div>
      </section>

      {/* INDUSTRY GRID */}
      <section id="industries" className="relative bg-[#f3f0ec] py-20 sm:py-28">
        <div className="container-main">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
                Our industry landscape
              </p>
              <h2 className="mt-4 max-w-2xl font-heading text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Sourcing across
                <br className="hidden sm:block" /> specialised sectors.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#777178]">
              Explore the sectors we support and some of the product
              categories relevant to their industrial requirements.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <motion.article
                  key={industry.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_5px_25px_rgba(0,0,0,0.035)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(35,22,25,0.10)]"
                >
                  {/* INDUSTRY IMAGE */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#eae6df]">
                    <img
                      src={industry.image}
                      alt={industry.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#171619]/35 via-transparent to-transparent" />

                    <span className="absolute bottom-5 left-6 font-heading text-sm font-semibold tracking-[0.18em] text-white drop-shadow-sm">
                      {industry.number}
                    </span>

                    <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/50 bg-white/90 text-brand shadow-sm backdrop-blur-sm transition duration-500 group-hover:bg-brand group-hover:text-white">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* INDUSTRY CONTENT */}
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
                        {industry.subtitle}
                      </p>

                      <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-[27px]">
                        {industry.title}
                      </h3>

                      <p className="mt-4 min-h-[72px] text-sm leading-7 text-[#777178]">
                        {industry.description}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-black/[0.07] pt-5">
                      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#999198]">
                        Relevant product categories
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {industry.applications.map((application) => (
                          <span
                            key={application}
                            className="rounded-full border border-[#e9e4de] bg-[#faf9f7] px-3 py-2 text-[11px] font-medium text-[#5e5960]"
                          >
                            {application}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="relative overflow-hidden bg-[#171619] py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full border border-white/[0.05]" />
        <div className="pointer-events-none absolute -left-20 top-20 h-[350px] w-[350px] rounded-full border border-gold/10" />

        <div className="container-main relative">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-light">
              How we work
            </p>

            <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              A considered approach
              <br />
              to every requirement.
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              Good sourcing starts with understanding. Our approach is built
              around the requirement, the application and the relationship
              behind every enquiry.
            </p>
          </div>

          <div className="mt-16 grid gap-0 border-t border-white/15 md:grid-cols-3">
            {approach.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group border-b border-white/15 py-9 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm tracking-widest text-gold">
                      {step.number}
                    </span>
                    <Icon
                      size={23}
                      strokeWidth={1.4}
                      className="text-white/40 transition-colors group-hover:text-gold"
                    />
                  </div>

                  <h3 className="mt-9 font-heading text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-white/50">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-main">
          <div className="relative overflow-hidden rounded-3xl bg-[#f5f1eb] px-7 py-14 sm:px-12 sm:py-16 lg:px-16">
            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-brand/10" />
            <div className="pointer-events-none absolute -right-4 -top-16 h-52 w-52 rounded-full border border-gold/20" />

            <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
                  Have a requirement?
                </p>

                <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                  Let's find the right
                  <br />
                  sourcing solution.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-[#777178]">
                  Tell us what your business needs. Our team will be glad to
                  understand your requirement and discuss the next steps.
                </p>
              </div>

              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center justify-center gap-4 rounded-full bg-brand px-7 py-4 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                Talk to our team
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
