
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Package,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

import Container from "../components/common/Container";
import { categories, products } from "../data/products";

const categorySlugMap: Record<string, string> = {
  tapes: "tapes",
  "clean-room-applications": "clean-room",
  "autoclave-application": "autoclave",
  "stanley-hand-tools": "stanley",
  "dewalt-power-tools": "dewalt",
  "black-decker-range": "black-decker",
  "diamond-coated-cutters": "diamond-cutters",
  "other-specialties": "other",
};

const categoryIdToSlug: Record<string, string> = Object.fromEntries(
  Object.entries(categorySlugMap).map(([slug, id]) => [id, slug])
);

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [productsScrolled, setProductsScrolled] = useState(false);

  const requestedSlug = searchParams.get("category");

  const getCategoryFromUrl = () => {
    if (!requestedSlug) return "tapes";

    const categoryId = categorySlugMap[requestedSlug];

    return categories.some((category) => category.id === categoryId)
      ? categoryId
      : "tapes";
  };

  const [activeCategory, setActiveCategory] = useState(getCategoryFromUrl);

  useEffect(() => {
    setActiveCategory(getCategoryFromUrl());
  }, [requestedSlug]);

  const selectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);

    const slug = categoryIdToSlug[categoryId];
    setSearchParams(slug ? { category: slug } : {});

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }

    setProductsScrolled(false);
  };

  const handleProductsScroll = () => {
    if (!scrollContainerRef.current) return;

    setProductsScrolled(scrollContainerRef.current.scrollTop > 2);
  };

  const visibleProducts = products.filter(
    (product) => product.category === activeCategory
  );

  const activeCategoryName =
    categories.find((category) => category.id === activeCategory)?.name ?? "";

  return (
    <main className="min-h-screen bg-[#f7f6f3]">
      {/* HERO SECTION */}
      <section className="relative isolate -mt-[95px] flex min-h-[420px] items-center overflow-hidden bg-[#171619] pt-[95px] text-white lg:min-h-[470px]">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero/product.png')" }}
        />

        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-[#171619]/95 via-[#171619]/75 to-[#171619]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171619]/50 via-transparent to-[#171619]/20" />
          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_85%,rgba(184,138,75,0.17),transparent_45%)]" />
        </div>

        <Container>
          <div className="relative z-10 max-w-4xl py-20 sm:py-24">
            <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-light">
              <span className="h-px w-10 bg-gold" />
              Our Product Catalogue
            </div>

            <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-[72px]">
              Sourcing the right
              <span className="block text-gold-light">
                products for industry.
              </span>
            </h1>

            <div className="mt-8 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl text-sm leading-8 text-white/75 sm:text-base">
                Explore our range of industrial tools, specialist materials
                and application-specific consumables from trusted brands
                and product categories.
              </p>

              <Link
                to="/contact#contact-form"
                className="group inline-flex shrink-0 items-center gap-3 border-b border-gold pb-3 text-sm font-semibold text-white transition hover:text-gold-light"
              >
                Have a specific requirement?
                <ArrowUpRight
                  size={18}
                  className="text-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* PRODUCT CATALOGUE */}
      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid items-start gap-7 lg:grid-cols-[270px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">

            {/* CATEGORY SIDEBAR */}
            <aside className="self-start rounded-2xl border border-black/5 bg-white p-5 shadow-[0_8px_35px_rgba(0,0,0,0.035)] sm:p-6 lg:sticky lg:top-28">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  Browse Catalogue
                </p>

                <h2 className="mt-1.5 font-heading text-2xl font-semibold text-charcoal">
                  Categories
                </h2>

                <p className="mt-1.5 text-xs leading-5 text-gray-500">
                  Select a category to explore its available products.
                </p>
              </div>

              <nav
                className="flex flex-col gap-2"
                aria-label="Product categories"
              >
                {categories.map((category) => {
                  const active = activeCategory === category.id;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => selectCategory(category.id)}
                      aria-pressed={active}
                      className={`
                        group relative z-0 flex min-h-[52px] w-full
                        items-center justify-between gap-3
                        rounded-xl px-4 py-3 text-left text-sm font-medium
                        transform-gpu transition-all duration-300
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        lg:hover:z-10
                        lg:hover:translate-x-1.5
                        lg:hover:-translate-y-0.5
                        lg:hover:scale-[1.035]
                        lg:hover:shadow-[0_12px_24px_rgba(30,20,15,0.12)]
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-brand/30
                        focus-visible:ring-offset-2
                        ${
                          active
                            ? "bg-[#f2d47f] text-charcoal shadow-sm lg:hover:bg-[#f5da91]"
                            : "bg-[#f8f7f5] text-gray-700 hover:bg-[#f2eee7] hover:text-brand"
                        }
                      `}
                    >
                      <span className="transition-transform duration-300 lg:group-hover:translate-x-0.5">
                        {category.name}
                      </span>

                      <ArrowRight
                        size={17}
                        className={`
                          shrink-0 transition-all duration-300 ease-out
                          ${
                            active
                              ? "text-charcoal lg:group-hover:translate-x-1"
                              : "text-gray-400 group-hover:text-brand lg:group-hover:translate-x-1.5"
                          }
                        `}
                      />
                    </button>
                  );
                })}
              </nav>

              <div className="mt-6 rounded-xl border border-black/5 bg-[#faf9f6] p-4">
                <p className="text-xs leading-5 text-gray-500">
                  Looking for something specific?
                </p>

                <Link
                  to="/contact#contact-form"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition hover:text-brand-dark"
                >
                  Contact our team
                  <ChevronRight size={16} />
                </Link>
              </div>
            </aside>

            {/* PRODUCT LISTING */}
            <div className="min-w-0">
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-black/5 bg-white p-5 sm:p-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                    Product Catalogue
                  </p>

                  <h2 className="mt-2 font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
                    {activeCategoryName}
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    Browse our available products in this category.
                  </p>
                </div>

                <div className="rounded-full bg-[#f7f4ed] px-4 py-2 text-xs font-semibold text-charcoal">
                  {visibleProducts.length}{" "}
                  {visibleProducts.length === 1 ? "Product" : "Products"}
                </div>
              </div>

              {/* SCROLLABLE PRODUCTS CONTAINER */}
              <div
                ref={scrollContainerRef}
                onScroll={handleProductsScroll}
                className={`
                  product-scroll-area
                  rounded-2xl border p-2
                  transition-colors duration-300 ease-out
                  lg:max-h-[calc(100vh-8rem)]
                  lg:overflow-y-auto lg:pr-2
                  ${
                    productsScrolled
                      ? "border-gold/35 bg-white/50 shadow-[0_8px_28px_rgba(30,20,15,0.045)]"
                      : "border-transparent bg-transparent shadow-none"
                  }
                `}
                style={{ scrollbarWidth: "thin" }}
              >
                {visibleProducts.length ? (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleProducts.map((product) => (
                      <article
                        key={product.id}
                        className="group flex flex-col rounded-2xl border border-black/5 bg-white p-4 shadow-[0_5px_25px_rgba(0,0,0,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)]"
                      >
                        <Link
                          to={`/products/${product.slug}`}
                          className="block"
                          aria-label={`View ${product.name}`}
                        >
                          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[#f5f4f1]">
                            <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                              <Package size={38} strokeWidth={1} />
                            </div>

                            <img
                              src={product.image}
                              alt={product.name}
                              loading="lazy"
                              onError={(event) => {
                                event.currentTarget.style.display = "none";
                              }}
                              className="relative z-10 h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>

                          <h3 className="mt-5 min-h-[48px] text-center font-heading text-sm font-semibold uppercase leading-6 text-charcoal">
                            {product.name}
                          </h3>

                          <p className="mt-2 line-clamp-2 min-h-[40px] text-center text-xs leading-5 text-charcoal/55">
                            {product.shortDescription}
                          </p>
                        </Link>

                        <div className="mt-5 flex justify-center">
                          <Link
                            to={`/products/${product.slug}`}
                            className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-[#f5c400] px-7 py-3 text-xs font-bold uppercase tracking-wide text-charcoal transition-all duration-300 hover:bg-[#e8b900]"
                          >
                            View Details
                            <ArrowUpRight size={15} />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-[330px] flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 bg-white px-6 py-12 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f7f4ed] text-gold">
                      <Package size={28} strokeWidth={1.4} />
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-semibold text-charcoal">
                      Products coming soon
                    </h3>

                    <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                      We're updating this category. Contact our team if you have
                      a requirement for {activeCategoryName.toLowerCase()}.
                    </p>

                    <Link
                      to="/contact#contact-form"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
                    >
                      Send an enquiry
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                )}
              </div>
            </div>

          </div>
        </Container>
      </section>
    </main>
  );
}
