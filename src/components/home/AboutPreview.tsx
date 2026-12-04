
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";

const focusAreas = [
  {
    number: "01",
    title: "Specialised industrial materials",
    description: "Materials selected around specific industrial applications.",
  },
  {
    number: "02",
    title: "Tools and consumables",
    description: "Products supporting day-to-day industrial operations.",
  },
  {
    number: "03",
    title: "Application-led sourcing",
    description: "Understanding requirements before identifying suitable products.",
  },
  {
    number: "04",
    title: "Cross-industry requirements",
    description: "Sourcing across diverse industrial sectors and applications.",
  },
];

export default function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-[#F7F4F1] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">

      <Container>
        {/* Section introduction */}
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          <div className="relative">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                About Stylus Technologies
              </span>
            </div>

            <h2 className="mt-9 max-w-xl font-heading text-4xl font-semibold leading-[1.13] tracking-tight text-charcoal sm:text-5xl lg:text-[58px]">
              Industrial sourcing
              <span className="block text-brand">
                needs more than
              </span>
              finding a product.
            </h2>

            <p className="mt-8 max-w-lg text-[15px] leading-8 text-charcoal/65 sm:text-base">
              Industrial requirements are rarely one-size-fits-all.
              Identifying suitable materials and products starts with
              understanding the application, specifications and the
              requirements of the business.
            </p>

            <p className="mt-5 max-w-lg text-[15px] leading-8 text-charcoal/65 sm:text-base">
              Stylus Technologies connects businesses with specialised
              industrial materials, tools and consumables, with a focus
              on sourcing around individual requirements.
            </p>

            <Link
              to="/about"
              className="group mt-10 inline-flex items-center gap-4 border-b border-brand/30 pb-3 text-sm font-semibold text-brand transition-colors hover:border-brand"
            >
              Discover Stylus Technologies
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Sourcing focus */}
          <div className="lg:pt-5">

            <div className="mb-8 flex items-center justify-between border-b border-charcoal/15 pb-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
                What we focus on
              </p>

              <span className="text-xs font-medium tracking-wider text-gold">
                OUR APPROACH
              </span>
            </div>

            <div>
              {focusAreas.map((item) => (
                <div
                  key={item.number}
                  className="group grid grid-cols-[42px_1fr] gap-4 border-b border-charcoal/10 py-7 transition-all duration-300 sm:grid-cols-[55px_1fr] sm:gap-6"
                >
                  <span className="pt-1 font-heading text-sm font-semibold text-gold">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="font-heading text-lg font-semibold text-charcoal transition-colors duration-300 group-hover:text-brand sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 max-w-md text-sm leading-7 text-charcoal/55">
                      {item.description}
                    </p>
                  </div>

                  <div className="col-span-2 mt-1 flex justify-end">
                    <span className="h-px w-0 bg-brand transition-all duration-500 group-hover:w-12" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-gold" />
              <p className="text-xs font-medium tracking-wide text-charcoal/55">
                Industrial Sourcing... Simplified !!
              </p>
            </div>
          </div>
        </div>

        {/* Bottom brand statement */}
        <div className="mt-16 border-t border-charcoal/10 pt-8 sm:mt-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-2xl font-heading text-2xl font-medium leading-relaxed tracking-tight text-charcoal sm:text-3xl">
              The right products begin with
              <span className="text-brand"> understanding the requirement.</span>
            </p>

            <Link
              to="/contact#contact-form"
              className="group inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-brand"
            >
              Discuss your requirements
              <MoveUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
