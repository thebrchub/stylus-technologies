
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";

const products = [
  {
    name: "Stanley Hand Tools",
    count: 70,
    image: "/images/products/stanley.jpg",
    slug: "stanley-hand-tools",
  },
  {
    name: "Dewalt Power Tools",
    count: 34,
    image: "/images/products/dewalt.jpg",
    slug: "dewalt-power-tools",
  },
  {
    name: "BLACK & DECKER Range",
    count: 9,
    image: "/images/products/deker.jpg",
    slug: "black-decker-range",
  },
  {
    name: "Diamond Coated Cutters",
    count: 0,
    image: "/images/products/cutter.jpg",
    slug: "diamond-coated-cutters",
  },
  {
    name: "Other Specialties",
    count: 3,
    image: "/images/products/fastners.jpg",
    slug: "other-specialties",
  },
  {
    name: "Tapes",
    count: 6,
    image: "/images/products/tapes.jpg",
    slug: "tapes",
  },
  {
    name: "Clean Room Applications",
    count: 10,
    image: "/images/products/clean-room.jpg",
    slug: "clean-room-applications",
  },
  {
    name: "Autoclave Application",
    count: 6,
    image: "/images/products/autoclave.jpg",
    slug: "autoclave-application",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="overflow-hidden bg-charcoal py-24 text-white sm:py-28 lg:py-32">
      <Container>
        {/* Section introduction */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Product Catalogue
              </span>
            </div>

            <h2 className="max-w-2xl font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Explore our range of
              <span className="text-gold"> specialised products.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              Browse our product ranges, from industrial tools to specialist
              materials and application-specific consumables.
            </p>
          </div>

          <Link
            to="/products"
            className="group inline-flex shrink-0 items-center gap-3 self-start border-b border-gold/50 pb-3 text-sm font-semibold text-white transition hover:border-gold sm:self-auto"
          >
            View Full Catalogue
            <ArrowUpRight
              size={18}
              className="text-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Product range cards */}
        <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-16">
          {products.map((product) => (
            <Link
              key={product.slug}
              to={`/products?category=${product.slug}`}
              className="group flex flex-col items-center text-center"
            >
              {/* Product image */}
              <div className="relative flex aspect-square w-full max-w-[190px] items-center justify-center rounded-full border border-white/15 bg-white/[0.04] p-2 transition-all duration-500 group-hover:border-gold/70 group-hover:bg-white/[0.08]">
                <div className="h-full w-full overflow-hidden rounded-full bg-white">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <span className="absolute -bottom-2 -right-1 flex h-9 w-9 items-center justify-center rounded-full border border-charcoal bg-gold text-charcoal transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={17} />
                </span>
              </div>

              {/* Product title and count */}
              <div className="mt-6 flex min-h-[66px] flex-col items-center justify-start">
                <h3 className="max-w-[220px] font-heading text-base font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-gold sm:text-lg">
                  {product.name}
                </h3>

                <p className="mt-2 text-xs font-medium tracking-wide text-white/45">
                  {product.count}{" "}
                  {product.count === 1 ? "Product" : "Products"}
                </p>
              </div>

              <span className="mt-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                Explore Range
                <ArrowUpRight size={13} />
              </span>
            </Link>
          ))}
        </div>

        {/* Bottom enquiry strip */}
        <div className="mt-20 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-lg font-semibold text-white">
              Have a specific sourcing requirement?
            </p>
            <p className="mt-2 text-sm text-white/45">
              Let's discuss the materials and products your business needs.
            </p>
          </div>

          <Link
            to="/contact#contact-form"
            className="group inline-flex items-center gap-3 self-start rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-light"
          >
            Send an Enquiry
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
