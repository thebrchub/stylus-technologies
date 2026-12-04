
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const categories = [
  {
    number: "01",
    title: "Speciality Adhesive Tapes",
    description:
      "Specialised adhesive tape solutions for demanding industrial applications.",
    image: "/images/categories/tapes.jpg",
    slug: "speciality-adhesive-tapes",
  },
  {
    number: "02",
    title: "Clean Room Applications",
    description:
      "Wipes, garments and products for controlled environments.",
    image: "/images/categories/wipes.jpg",
    slug: "clean-room-applications",
  },
  {
    number: "03",
    title: "Autoclave Applications",
    description:
      "Vacuum bagging and composite processing materials.",
    image: "/images/categories/autoclave1.png",
    slug: "autoclave-applications",
  },
  {
    number: "04",
    title: "Hand Tools & Power Tools",
    description:
      "Reliable tools for specialised industrial operations.",
    image: "/images/categories/power.jpg",
    slug: "hand-power-tools",
  },
  {
    number: "05",
    title: "Diamond Coated Cutters",
    description:
      "Specialised cutting products for industrial requirements.",
    image: "/images/categories/cutters.jpg",
    slug: "diamond-coated-cutters",
  },
  {
    number: "06",
    title: "Other Specialties",
    description:
      "Explore additional products across our industrial catalogue.",
    image: "/images/categories/others.png",
    slug: "other-specialties",
  },
];

export default function CategoryGrid() {
  return (
    <section className="bg-cream pt-12 pb-24 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32">
      <Container>
        {/* Section introduction */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Explore Our Products"
              title="Materials for every critical application."
              description="Discover specialised industrial materials, tools and consumables sourced to support the demands of modern industry."
            />
          </div>

          <Link
            to="/products"
            className="group inline-flex shrink-0 items-center gap-3 border-b border-brand/30 pb-2 text-sm font-semibold text-brand transition-colors hover:border-brand"
          >
            Explore Full Catalogue
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Category cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {categories.map((category) => (
            <Link
              key={category.number}
              to={`/products/${category.slug}`}
              className="group relative isolate block min-h-[360px] overflow-hidden rounded-2xl bg-charcoal shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl sm:min-h-[390px] lg:min-h-[420px]"
            >
              {/* Category image */}
              <img
                src={category.image}
                alt={category.title}
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Image overlays */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/15 to-black/85" />
              <div className="absolute inset-0 -z-10 bg-brand/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Card content */}
              <div className="flex h-full min-h-[360px] flex-col justify-between p-6 sm:min-h-[390px] sm:p-7 lg:min-h-[420px] lg:p-8">
                <div className="flex items-start justify-between">
                  <span className="font-heading text-sm font-semibold tracking-[0.18em] text-gold-light">
                    {category.number}
                  </span>

                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-gold-light group-hover:bg-gold group-hover:text-charcoal">
                    <ArrowUpRight
                      size={19}
                      className="transition-transform duration-300 group-hover:rotate-45"
                    />
                  </span>
                </div>

                <div>
                  <div className="mb-4 h-px w-10 bg-gold transition-all duration-500 group-hover:w-16" />

                  <h3 className="max-w-[290px] font-heading text-2xl font-semibold leading-tight text-white sm:text-[26px]">
                    {category.title}
                  </h3>

                  <p className="mt-3 max-w-[310px] text-sm leading-6 text-white/75">
                    {category.description}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-light transition-all duration-300 group-hover:gap-4">
                    Explore Category
                    <ArrowUpRight size={15} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-10 flex flex-col gap-3 border-t border-charcoal/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-charcoal/55">
            Specialised sourcing for diverse industrial requirements.
          </p>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand"
          >
            Have a specific requirement?
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
