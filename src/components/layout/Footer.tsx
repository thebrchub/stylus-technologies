
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Container from "../common/Container";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Contact Us", href: "/contact" },
];

const productLinks = [
  "Speciality Adhesive Tapes",
  "Clean Room Applications",
  "Autoclave Applications",
  "Stanley Hand Tools",
  "Dewalt Power Tools",
  "Black & Decker Range",
  "Diamond Coated Cutters",
  "Other Specialities",
];

const contactDetails = [
  {
    icon: Phone,
    label: "+91 9449503261",
    href: "tel:+919449503261",
  },
  {
    icon: Mail,
    label: "stylusbangalore@gmail.com",
    href: "mailto:stylusbangalore@gmail.com",
  },
];



function FooterHeading({ children }: { children: string }) {
  return (
    <h3 className="footer-heading relative mb-8 w-fit pb-4 font-heading text-lg font-bold uppercase tracking-tight text-white">
      {children}
      <span className="footer-heading-line" />
    </h3>
  );
}

export default function Footer() {

  const location = useLocation();

const handleSamePageClick = (href: string) => {
  const targetPath = href.split("#")[0];

  if (location.pathname === targetPath && !href.includes("#")) {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
};
  return (
    <footer className="footer-shell relative isolate overflow-hidden bg-[#111114] text-white">
      {/* Atmospheric background details */}
      <div className="footer-ambient footer-ambient-one" />
      <div className="footer-ambient footer-ambient-two" />
      <div className="footer-line-pattern" />

      <Container>
        <div className="relative z-10 grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.35fr_0.8fr_1.15fr_1.2fr] lg:gap-12 lg:py-24">

          {/* Company introduction */}
          <div>
            <Link
              to="/"
              aria-label="Stylus Technologies home"
              className="inline-flex items-center gap-3"
            >
              <img
                src="/logo.png"
                alt="Stylus Technologies logo"
                className="h-14 w-auto max-w-[220px] object-contain"
              />

              <span className="flex items-baseline gap-1 whitespace-nowrap font-heading text-xl sm:text-2xl">
                <span className="font-extrabold text-brand tracking-wide">
  STYLUS
</span>
                <span className="font-normal text-gold">
                  Technologies
                </span>
              </span>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-white/60">
              Connecting industrial businesses with specialised products,
              trusted sourcing solutions and the materials their operations
              depend on.
            </p>

            <div className="mt-8 inline-flex items-center gap-3">
              <span className="h-px w-9 bg-gold" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                Industrial Sourcing... Simplified !!
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <FooterHeading>Useful Links</FooterHeading>

            <ul className="space-y-5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
  to={link.href}
  onClick={() => handleSamePageClick(link.href)}
  className="footer-link group inline-flex items-center gap-3 text-sm text-white/65"
>
                    <ArrowRight
                      size={15}
                      className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1"
                    />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product categories */}
          <div>
            <FooterHeading>Our Products</FooterHeading>

            <ul className="space-y-5">
              {productLinks.map((product) => (
                <li key={product}>
                  <Link
                    to="/products"
                    className="footer-link group inline-flex items-start gap-3 text-sm text-white/65"
                  >
                    <ArrowRight
                      size={15}
                      className="mt-0.5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1"
                    />
                    <span>{product}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>Contact Us</FooterHeading>

            <div className="space-y-7">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group flex items-start gap-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold text-charcoal transition-all duration-300 group-hover:bg-white group-hover:shadow-[0_0_22px_rgba(184,138,75,0.25)]">
                      <Icon size={17} />
                    </span>

                    <span className="pt-2 text-sm leading-6 text-white/70 transition-colors duration-300 group-hover:text-gold">
                      {item.label}
                    </span>
                  </a>
                );
              })}

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold text-charcoal">
                  <MapPin size={17} />
                </span>

                <p className="pt-1 text-sm leading-7 text-white/65">
                  Stylus Technologies, 39/3,
                  <br />
                  Shig B Kapila, KHB Colony,
                  <br />
                  5th Phase, Yelahanka New Town,
                  <br />
                  Bangalore - 560064
                </p>
              </div>
            </div>

            <Link
              to="/contact#contact-form"
              className="group mt-9 inline-flex items-center gap-3 border-b border-gold/50 pb-2 text-sm font-semibold text-gold transition-colors hover:border-gold hover:text-white"
            >
              Get in touch
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#1B1D25]">
        <Container>
          <div className="flex flex-col gap-4 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Stylus Technologies. All rights reserved.
            </p>

            <p className="font-medium tracking-wide text-white/70">
              Industrial Sourcing... Simplified !!
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
