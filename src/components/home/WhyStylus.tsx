
import {
  ArrowUpRight,
  Boxes,
  Crosshair,
  MessagesSquare,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";

const advantages = [
  {
    number: "01",
    icon: Crosshair,
    title: "Application-led sourcing",
    description:
      "Every industrial requirement is different. We focus on understanding the intended application before exploring suitable materials and products.",
  },
  {
    number: "02",
    icon: Boxes,
    title: "Specialised product range",
    description:
      "From industrial tools and adhesive tapes to composite processing materials and cleanroom products, explore sourcing options across multiple categories.",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Requirements over assumptions",
    description:
      "Product selection starts with your operational needs, specifications and application context — not a one-size-fits-all recommendation.",
  },
  {
    number: "04",
    icon: MessagesSquare,
    title: "Direct, practical communication",
    description:
      "Discuss your requirements with us directly and get clarity on the products and sourcing options relevant to your business.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Left editorial panel */}
          <div className="relative flex min-h-[470px] flex-col justify-between overflow-hidden rounded-[2rem] bg-brand-dark p-8 text-white sm:p-11 lg:min-h-[610px] lg:p-12">

            {/* Decorative background detail */}
            <div className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-12 -top-10 h-48 w-48 rounded-full border border-gold/20" />
            <div className="pointer-events-none absolute bottom-20 right-0 h-px w-2/3 bg-white/10" />

            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-gold" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                  The Stylus Advantage
                </span>
              </div>

              <h2 className="mt-10 max-w-lg font-heading text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.6rem]">
                Sourcing that starts with
                <span className="text-gold"> understanding.</span>
              </h2>

              <p className="mt-7 max-w-md text-sm leading-8 text-white/65 sm:text-base">
                Industrial sourcing is more than finding a product. It is
                about understanding the application, the materials and the
                requirements behind every decision.
              </p>
            </div>

            <div className="relative z-10 mt-14">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                Our philosophy
              </p>
              <p className="mt-3 max-w-sm font-heading text-xl font-medium leading-relaxed text-white">
                The right conversation leads to better sourcing decisions.
              </p>

              <Link
                to="/about"
                className="group mt-8 inline-flex items-center gap-3 border-b border-gold/50 pb-3 text-sm font-semibold text-white transition-colors hover:text-gold"
              >
                Get to know Stylus
                <ArrowUpRight
                  size={18}
                  className="text-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            <span className="pointer-events-none absolute bottom-5 right-8 select-none font-heading text-[100px] font-bold leading-none text-white/[0.035] sm:text-[140px]">
              ST
            </span>
          </div>

          {/* Right advantage list */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                Why businesses explore Stylus
              </p>
              <h3 className="mt-4 max-w-xl font-heading text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
                A considered approach to industrial requirements.
              </h3>
            </div>

            <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
              {advantages.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="group grid grid-cols-[38px_1fr] gap-4 py-7 sm:grid-cols-[48px_1fr_44px] sm:gap-6 sm:py-8"
                  >
                    <span className="pt-1 font-heading text-sm font-semibold tabular-nums text-gold">
                      {item.number}
                    </span>

                    <div>
                      <div className="flex items-center gap-3">
                        <Icon
                          size={19}
                          strokeWidth={1.5}
                          className="shrink-0 text-brand transition-transform duration-300 group-hover:scale-110"
                        />
                        <h4 className="font-heading text-lg font-semibold text-charcoal transition-colors duration-300 group-hover:text-brand sm:text-xl">
                          {item.title}
                        </h4>
                      </div>

                      <p className="mt-3 max-w-lg text-sm leading-7 text-charcoal/60">
                        {item.description}
                      </p>
                    </div>

                    <span className="hidden h-10 w-10 items-center justify-center self-center rounded-full border border-charcoal/10 text-charcoal/40 transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white sm:flex">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-sm leading-6 text-charcoal/55">
                Have a requirement in mind? Let's start with a conversation.
              </p>

              <Link
                to="/contact#contact-form"
                className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-dark"
              >
                Discuss Your Requirements
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
