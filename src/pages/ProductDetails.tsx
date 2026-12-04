
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  Package,
  Send,
} from "lucide-react";

import Container from "../components/common/Container";
import {
  getCategoryName,
  getProductBySlug,
  products,
} from "../data/products";

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  useEffect(() => {
    if (!product) {
      document.title = "Product Not Found | Stylus Technologies";
      return;
    }

    document.title = product.seo.title;

    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = product.seo.description;

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = `${window.location.origin}/products/${product.slug}`;
  }, [product]);

  if (!product) {
    return (
      <main className="min-h-[65vh] bg-[#f7f6f3] py-20">
        <Container>
          <div className="mx-auto max-w-xl rounded-3xl border border-black/5 bg-white px-6 py-14 text-center shadow-sm">
            <Package
              size={34}
              className="mx-auto text-gold"
              strokeWidth={1.4}
            />

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Stylus Technologies
            </p>

            <h1 className="mt-3 font-heading text-2xl font-semibold text-charcoal">
              Product not found
            </h1>

            <p className="mt-3 text-sm leading-6 text-charcoal/60">
              This product may have moved or is no longer listed in our
              catalogue.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              <ArrowLeft size={16} />
              Back to products
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  const related = products
    .filter(
      (item) =>
        item.category === product.category && item.slug !== product.slug
    )
    .slice(0, 3);

  const enquiryUrl = `/contact?product=${encodeURIComponent(product.name)}`;

  const gallery = product.gallery?.length
    ? product.gallery
    : [product.image];

  return (
    <main className="min-h-screen bg-[#f7f6f3]">
      {/* Breadcrumb */}
      <div className="-mt-[95px] border-b border-black/5 bg-white pt-[95px]">
        <Container className="py-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-charcoal/55"
          >
            <Link to="/" className="transition hover:text-brand">
              Home
            </Link>

            <ChevronRight size={13} />

            <Link to="/products" className="transition hover:text-brand">
              Products
            </Link>

            <ChevronRight size={13} />

            <span className="font-medium text-charcoal/80">
              {product.name}
            </span>
          </nav>
        </Container>
      </div>

      {/* Main product hero */}
      <section className="overflow-hidden border-b border-black/5 bg-white">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            {/* Product information */}
            <div className="order-2 lg:order-1">
              <Link
                to="/products"
                className="mb-9 inline-flex items-center gap-2 text-xs font-semibold text-charcoal/55 transition hover:text-brand"
              >
                <ArrowLeft size={15} />
                Back to catalogue
              </Link>

              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-gold sm:text-xs">
                <span className="h-px w-7 bg-gold" />
                {getCategoryName(product.category)}
              </p>

              <h1 className="mt-5 max-w-2xl font-heading text-3xl font-semibold leading-[1.15] tracking-tight text-charcoal sm:text-4xl lg:text-[46px]">
                {product.name}
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-charcoal/65 sm:text-base sm:leading-8">
                {product.shortDescription}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={enquiryUrl}
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(151,0,25,0.16)] transition hover:-translate-y-0.5 hover:bg-brand-dark"
                >
                  Enquire about this product
                  <ArrowUpRight size={17} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-charcoal/15 px-6 py-3.5 text-sm font-semibold text-charcoal transition hover:border-brand/30 hover:text-brand"
                >
                  Contact our team
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-3 border-t border-black/8 pt-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f7f2e8] text-gold">
                  <Check size={17} />
                </span>

                <p className="text-xs leading-5 text-charcoal/55">
                  Share your specifications and quantity requirements with our
                  sourcing team.
                </p>
              </div>
            </div>

            {/* Product images */}
            <div className="order-1 lg:order-2">
              <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-[26px] border border-black/5 bg-[#f5f4f1] p-5 sm:rounded-[32px] sm:p-9">
                <div className="absolute left-5 top-5 z-10 rounded-full border border-white/80 bg-white/85 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.17em] text-charcoal/65 shadow-sm backdrop-blur">
                  Product overview
                </div>

                <Package
                  size={54}
                  strokeWidth={0.8}
                  className="absolute text-charcoal/10"
                />

                <img
                  src={gallery[0]}
                  alt={product.name}
                  className="relative z-[1] h-full w-full object-contain"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>

              {gallery.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {gallery.slice(0, 4).map((image, index) => (
                    <div
                      key={`${image}-${index}`}
                      className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-black/5 bg-white p-2"
                    >
                      <img
                        src={image}
                        alt={`${product.name} view ${index + 1}`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* About and specifications */}
      <section className="border-y border-black/5 bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
            {/* About this product */}
            <div className="flex min-h-[340px] flex-col rounded-2xl bg-[#f7f6f3] p-7 sm:p-9 lg:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                Product information
              </p>

              <h2 className="mt-4 font-heading text-2xl font-semibold leading-tight text-charcoal sm:text-3xl">
                About this product
              </h2>

              <p className="mt-6 text-sm leading-8 text-charcoal/70 sm:text-base">
                {product.description}
              </p>
            </div>

            {/* Specifications */}
            {!!product.specifications?.length && (
              <div className="flex min-h-[340px] flex-col rounded-2xl border border-black/8 bg-[#faf9f6] p-7 sm:p-9 lg:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  Product details
                </p>

                <h2 className="mt-4 font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
                  Specifications
                </h2>

                <dl className="mt-7 divide-y divide-black/8">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-2 gap-4 py-5 text-sm"
                    >
                      <dt className="font-medium leading-6 text-charcoal/60">
                        {spec.label}
                      </dt>

                      <dd className="text-right font-semibold leading-6 text-charcoal">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          {/* Key features */}
          {!!product.features?.length && (
            <div className="mt-12 border-t border-black/5 pt-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                At a glance
              </p>

              <h2 className="mt-3 font-heading text-2xl font-semibold text-charcoal">
                Key features
              </h2>

              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-6 text-charcoal/70"
                  >
                    <Check
                      size={17}
                      className="mt-0.5 shrink-0 text-brand"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Applications */}
          {!!product.applications?.length && (
            <div className="mt-12 border-t border-black/5 pt-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                Where it is used
              </p>

              <h2 className="mt-3 font-heading text-2xl font-semibold text-charcoal">
                Applications
              </h2>

              <div className="mt-6 flex flex-wrap gap-3">
                {product.applications.map((app) => (
                  <span
                    key={app}
                    className="rounded-full border border-charcoal/10 bg-[#f7f6f3] px-4 py-2.5 text-sm text-charcoal/75"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Enquiry CTA */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-[26px] bg-[#211d1b] px-6 py-10 text-white sm:rounded-[32px] sm:px-10 sm:py-14 lg:px-16">
            <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -right-8 -top-16 h-52 w-52 rounded-full border border-gold/20" />

            <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  Have a requirement?
                </p>

                <h2 className="mt-3 font-heading text-2xl font-semibold leading-tight sm:text-3xl">
                  Let’s find the right solution for your needs.
                </h2>

                <p className="mt-3 text-sm leading-7 text-white/60">
                  Tell us what you are looking for. Our team can help you
                  discuss the product and sourcing requirements.
                </p>
              </div>

              <Link
                to={enquiryUrl}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Enquire now
                <Send size={16} />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Related products */}
      {!!related.length && (
        <section className="border-t border-black/5 bg-white py-14 sm:py-20">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  Continue exploring
                </p>

                <h2 className="mt-3 font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
                  Related products
                </h2>
              </div>

              <Link
                to="/products"
                className="hidden items-center gap-2 text-sm font-semibold text-brand transition hover:text-brand-dark sm:inline-flex"
              >
                View catalogue
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/products/${item.slug}`}
                  className="group rounded-2xl border border-black/5 bg-[#f8f7f4] p-4 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)]"
                >
                  <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-white p-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 px-1 pb-1 pt-5">
                    <h3 className="font-heading text-sm font-semibold leading-6 text-charcoal">
                      {item.name}
                    </h3>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand transition group-hover:bg-brand group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}
