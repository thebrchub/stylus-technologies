
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";

export default function Hero() {
  return (
    <section className="relative isolate -mt-[95px] flex min-h-[775px] overflow-hidden bg-[#211d1b] pt-[95px] text-white sm:-mt-[95px] sm:pt-[95px] lg:min-h-[855px]">
      {/* Full-bleed industrial photograph */}
      <div className="absolute inset-0 -z-20">
        <img
          src="/hero.png"
          alt="Industrial manufacturing and materials"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#171619]/95 via-[#171619]/75 to-[#171619]/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#171619]/65 via-transparent to-[#171619]/20" />

      <Container className="relative flex w-full flex-col justify-between py-16 sm:py-20 lg:py-24">

        {/* Main editorial content */}
       <div className="max-w-5xl py-0 lg:py-0">

          {/* Brand tagline */}
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light sm:text-sm">
              Industrial Sourcing... Simplified !!
            </p>
          </div>

          <h1 className="max-w-5xl font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
  Materials that
  <br />
  move industry
  <br />
  <span className="text-[#d3b17c]">
    forward.
  </span>
</h1>

          <div className="mt-9 flex max-w-2xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              Specialised industrial materials, tools and consumables —
              sourced around the requirements of modern industry.
            </p>

            <div className="flex shrink-0 flex-col items-start gap-5">
              <Link
                to="/products"
                className="group inline-flex items-center gap-4 border-b border-gold pb-3 text-sm font-semibold text-white transition hover:text-gold-light"
              >
                Explore our products
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                to="/contact#contact-form"
                className="group inline-flex items-center gap-3 text-sm text-white/65 transition hover:text-white"
              >
                Start an enquiry
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Editorial footer */}
        <div className="flex flex-col gap-4 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">
            Stylus Technologies
          </p>

          <div className="flex items-center gap-3 text-xs text-white/60">
            <span className="h-px w-8 bg-gold" />
            Sourcing for specialised industrial requirements
          </div>

          <a
            href="#about"
            className="hidden items-center gap-2 text-xs uppercase tracking-widest text-white/70 transition hover:text-gold-light sm:flex"
          >
            Discover more
            <ArrowDownRight size={15} />
          </a>
        </div>
      </Container>
    </section>
  );
}
