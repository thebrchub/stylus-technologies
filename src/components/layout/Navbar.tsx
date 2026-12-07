
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Send,
  CheckCircle2,
} from "lucide-react";
import Container from "../common/Container";
import MegaMenu from "./MegaMenu";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

const interestOptions = [
  "Speciality Adhesive Tapes",
  "Clean Room Applications",
  "Autoclave & Composite Consumables",
  "Hand Tools & Power Tools",
  "Other Industrial Products",
  "General Enquiry",
];

type EnquiryForm = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string[];
  message: string;
};

const initialForm: EnquiryForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  interest: [],
  message: "",
};

function EnquiryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [form, setForm] = useState<EnquiryForm>(initialForm);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownError, setDropdownError] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  // Lock background scrolling while the modal is open.
  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    // Prevent layout shift when the browser scrollbar disappears.
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 120);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);

      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
      body.style.paddingRight = previousBodyPaddingRight;
    };
  }, [open, onClose]);

  // Close the category dropdown when clicking outside it.
  useEffect(() => {
    function handleOutsideDropdown(event: PointerEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideDropdown);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideDropdown,
      );
    };
  }, []);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function toggleInterest(option: string) {
    setForm((previous) => {
      const alreadySelected = previous.interest.includes(option);

      return {
        ...previous,
        interest: alreadySelected
          ? previous.interest.filter((item) => item !== option)
          : [...previous.interest, option],
      };
    });

    setDropdownError(false);
  }

  function removeInterest(option: string) {
    setForm((previous) => ({
      ...previous,
      interest: previous.interest.filter((item) => item !== option),
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.interest.length === 0) {
      setDropdownError(true);
      setDropdownOpen(true);
      return;
    }

    const message = [
      "Hello Stylus Technologies,",
      "",
      "I would like to make an enquiry.",
      "",
      `Name: ${form.name}`,
      `Company: ${form.company || "Not provided"}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Requirements: ${form.interest.join(", ")}`,
      "",
      "Message:",
      form.message || "No additional message provided.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/919449503261?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setDropdownOpen(false);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            overflow-hidden overscroll-none
            bg-[#171619]/45
            px-3 py-4
            backdrop-blur-md
            sm:px-6 sm:py-6
          "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          role="presentation"
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            className="
              relative flex w-full max-w-[760px]
              max-h-[calc(100dvh-2rem)]
              flex-col
              overflow-hidden
              rounded-[24px]
              border border-white/70
              bg-[#fffefa]
              shadow-[0_30px_100px_rgba(0,0,0,0.28)]
              sm:max-h-[calc(100dvh-3rem)]
              sm:rounded-[30px]
            "
            initial={{
              opacity: 0,
              y: 22,
              scale: 0.975,
              filter: "blur(5px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              y: 12,
              scale: 0.985,
              filter: "blur(3px)",
            }}
            transition={{
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            {/* Top accent line */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 shrink-0 bg-gradient-to-r from-brand via-gold to-brand" />

            {/* Modal heading - stays fixed */}
            <div className="flex shrink-0 items-start justify-between gap-5 px-5 pb-4 pt-7 sm:px-9 sm:pb-5 sm:pt-9">
              <div>
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-gold sm:text-[11px]">
                  <span className="h-px w-6 bg-gold" />
                  Stylus Technologies
                </p>

                <h2
                  id="enquiry-modal-title"
                  className="mt-2 font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
                >
                  Let’s discuss your requirement.
                </h2>

                <p className="mt-2 max-w-xl text-xs leading-6 text-charcoal/60 sm:text-sm">
                  Tell us a little about what you need. Our team will get in touch.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry form"
                className="
                  flex h-10 w-10 shrink-0 items-center justify-center
                  rounded-full border border-charcoal/10
                  bg-white text-charcoal/70
                  transition
                  hover:border-brand/20 hover:bg-brand hover:text-white
                "
              >
                <X size={18} />
              </button>
            </div>

            {/* Form - this is the ONLY main scrolling area */}
            <form
              onSubmit={handleSubmit}
              className="
                min-h-0 flex-1
                overflow-y-auto overflow-x-hidden
                overscroll-contain
                px-5 pb-6
                sm:px-9 sm:pb-9
              "
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(120, 35, 45, 0.35) transparent",
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="nav-enquiry-name"
                    className="mb-2 block text-xs font-semibold text-charcoal/80 sm:text-sm"
                  >
                    Your name <span className="text-brand">*</span>
                  </label>

                  <input
                    ref={firstInputRef}
                    id="nav-enquiry-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="
                      w-full rounded-xl
                      border border-charcoal/15 bg-white
                      px-4 py-3.5 text-sm text-charcoal
                      outline-none transition
                      placeholder:text-charcoal/35
                      focus:border-brand focus:ring-4 focus:ring-brand/10
                    "
                  />
                </div>

                {/* Company */}
                <div>
                  <label
                    htmlFor="nav-enquiry-company"
                    className="mb-2 block text-xs font-semibold text-charcoal/80 sm:text-sm"
                  >
                    Company name
                  </label>

                  <input
                    id="nav-enquiry-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your organisation"
                    className="
                      w-full rounded-xl
                      border border-charcoal/15 bg-white
                      px-4 py-3.5 text-sm text-charcoal
                      outline-none transition
                      placeholder:text-charcoal/35
                      focus:border-brand focus:ring-4 focus:ring-brand/10
                    "
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="nav-enquiry-email"
                    className="mb-2 block text-xs font-semibold text-charcoal/80 sm:text-sm"
                  >
                    Email address <span className="text-brand">*</span>
                  </label>

                  <input
                    id="nav-enquiry-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="
                      w-full rounded-xl
                      border border-charcoal/15 bg-white
                      px-4 py-3.5 text-sm text-charcoal
                      outline-none transition
                      placeholder:text-charcoal/35
                      focus:border-brand focus:ring-4 focus:ring-brand/10
                    "
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="nav-enquiry-phone"
                    className="mb-2 block text-xs font-semibold text-charcoal/80 sm:text-sm"
                  >
                    Phone number <span className="text-brand">*</span>
                  </label>

                  <input
                    id="nav-enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91"
                    className="
                      w-full rounded-xl
                      border border-charcoal/15 bg-white
                      px-4 py-3.5 text-sm text-charcoal
                      outline-none transition
                      placeholder:text-charcoal/35
                      focus:border-brand focus:ring-4 focus:ring-brand/10
                    "
                  />
                </div>

                {/* Multiple product/category selection */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-semibold text-charcoal/80 sm:text-sm">
                    What are you interested in?{" "}
                    <span className="text-brand">*</span>
                  </label>

                  <div ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={dropdownOpen}
                      aria-invalid={dropdownError}
                      onClick={() =>
                        setDropdownOpen((previous) => !previous)
                      }
                      className={`
                        flex w-full items-center justify-between
                        rounded-xl border bg-white
                        px-4 py-3.5 text-left text-sm
                        outline-none transition
                        ${
                          dropdownError
                            ? "border-red-500 ring-4 ring-red-500/10"
                            : dropdownOpen
                              ? "border-brand ring-4 ring-brand/10"
                              : "border-charcoal/15 hover:border-charcoal/30"
                        }
                      `}
                    >
                      <span
                        className={
                          form.interest.length
                            ? "text-charcoal"
                            : "text-charcoal/40"
                        }
                      >
                        {form.interest.length === 0
                          ? "Select one or more categories"
                          : `${form.interest.length} ${
                              form.interest.length === 1
                                ? "category"
                                : "categories"
                            } selected`}
                      </span>

                      <ChevronDown
                        size={18}
                        className={`
                          shrink-0 text-charcoal/55
                          transition-transform duration-300
                          ${dropdownOpen ? "rotate-180 text-brand" : ""}
                        `}
                      />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          role="listbox"
                          aria-label="Product categories"
                          aria-multiselectable="true"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.16 }}
                          className="
                            absolute left-0 right-0 top-full z-[120]
                            mt-2
                            max-h-[min(30dvh,220px)]
                            overflow-y-auto overscroll-contain
                            rounded-xl border border-charcoal/10
                            bg-white p-1.5
                            shadow-[0_16px_45px_rgba(23,22,25,0.16)]
                          "
                          style={{
                            scrollbarWidth: "thin",
                            scrollbarColor:
                              "rgba(120, 35, 45, 0.35) transparent",
                          }}
                        >
                          {interestOptions.map((option) => {
                            const selected =
                              form.interest.includes(option);

                            return (
                              <button
                                key={option}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                onClick={() => toggleInterest(option)}
                                className={`
                                  flex w-full items-center justify-between
                                  gap-3 rounded-lg px-3.5 py-3
                                  text-left text-sm transition
                                  ${
                                    selected
                                      ? "bg-brand/8 font-semibold text-brand"
                                      : "text-charcoal/75 hover:bg-cream hover:text-brand"
                                  }
                                `}
                              >
                                <span>{option}</span>

                                <span
                                  className={`
                                    flex h-[18px] w-[18px] shrink-0
                                    items-center justify-center
                                    rounded-md border transition
                                    ${
                                      selected
                                        ? "border-brand bg-brand text-white"
                                        : "border-charcoal/20 bg-white"
                                    }
                                  `}
                                >
                                  {selected && (
                                    <CheckCircle2 size={14} />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Selected categories */}
                    {form.interest.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {form.interest.map((option) => (
                          <span
                            key={option}
                            className="
                              inline-flex items-center gap-2
                              rounded-full border border-brand/15
                              bg-brand/5 py-1.5 pl-3 pr-2
                              text-xs font-medium text-brand
                            "
                          >
                            {option}

                            <button
                              type="button"
                              onClick={() => removeInterest(option)}
                              aria-label={`Remove ${option}`}
                              className="
                                flex h-5 w-5 items-center justify-center
                                rounded-full transition hover:bg-brand/10
                              "
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {dropdownError && (
                    <p className="mt-2 text-xs text-red-600">
                      Please select at least one product category.
                    </p>
                  )}

                  {!dropdownError && (
                    <p className="mt-2 text-[11px] text-charcoal/45">
                      You can select more than one category.
                    </p>
                  )}
                </div>

                {/* Additional message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="nav-enquiry-message"
                    className="mb-2 block text-xs font-semibold text-charcoal/80 sm:text-sm"
                  >
                    Tell us more about your requirement
                  </label>

                  <textarea
                    id="nav-enquiry-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share product details, quantities or any specific requirements..."
                    className="
                      min-h-[100px] w-full resize-y
                      rounded-xl border border-charcoal/15
                      bg-white px-4 py-3.5
                      text-sm text-charcoal
                      outline-none transition
                      placeholder:text-charcoal/35
                      focus:border-brand focus:ring-4 focus:ring-brand/10
                    "
                  />
                </div>
              </div>

              {/* Submit section */}
              <div className="
                mt-5 flex flex-col gap-3
                border-t border-charcoal/10 pt-5
                sm:flex-row sm:items-center sm:justify-between
              ">
                <p className="max-w-sm text-[11px] leading-5 text-charcoal/50 sm:text-xs">
                  Your details will be used to prepare an enquiry message to our team.
                </p>

                <button
                  type="submit"
                  className="
                    inline-flex w-full items-center justify-center gap-3
                    rounded-full bg-brand px-7 py-3.5
                    text-sm font-semibold text-white
                    shadow-[0_8px_24px_rgba(151,0,25,0.18)]
                    transition duration-300
                    hover:-translate-y-0.5 hover:bg-brand-dark
                    hover:shadow-[0_12px_30px_rgba(151,0,25,0.24)]
                    sm:w-auto
                  "
                >
                  Send enquiry
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const location = useLocation();
  const pathname = location.pathname;

  const isProductsActive =
    pathname === "/products" || pathname.startsWith("/products/");

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);

  const lastScrollY = useRef(0);

  const closeMenu = () => {
    setMobileOpen(false);
    setProductsOpen(false);
  };

  const closeEnquiry = useCallback(() => {
    setEnquiryOpen(false);
  }, []);

  const openEnquiry = () => {
    closeMenu();
    setEnquiryOpen(true);
  };

  const toggleMobile = () => {
    setMobileOpen((previous) => !previous);
    setProductsOpen(false);
  };

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  // Hide the navbar while scrolling down, reveal it while scrolling up.
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const previousScrollY = lastScrollY.current;
        const scrollDifference = currentScrollY - previousScrollY;

        if (currentScrollY < 40) {
          setHeaderVisible(true);
        } else if (scrollDifference > 6) {
          setHeaderVisible(false);

          if (mobileOpen) {
            closeMenu();
          }
        } else if (scrollDifference < -6) {
          setHeaderVisible(true);
        }

        lastScrollY.current = currentScrollY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`
          sticky top-0 z-50
          px-3 pt-3 sm:px-6 sm:pt-4
          transition-transform duration-300 ease-out
          ${headerVisible ? "translate-y-0" : "-translate-y-[120%]"}
        `}
      >
        <Container>
          <div className="relative mx-auto max-w-[1380px]">
            {/* Main navbar */}
            <div className="
              relative z-20 flex min-h-[76px]
              items-center justify-between gap-4
              rounded-full border border-white/70
              bg-[#fffefa]/95 px-5
              shadow-[0_8px_35px_rgba(30,20,15,0.09)]
              backdrop-blur-xl sm:px-8
            ">
              <Link
                to="/"
                onClick={closeMenu}
                aria-label="Stylus Technologies home"
                className="flex shrink-0 items-center gap-2.5 sm:gap-3"
              >
                <img
                  src="logo.png"
                  alt="Stylus Technologies logo"
                  className="h-10 w-auto max-w-[175px] object-contain sm:h-11"
                />

                <span className="
                  flex items-baseline gap-1.5 whitespace-nowrap
                  font-heading text-base sm:text-lg lg:text-xl
                ">
                  <span className="font-extrabold tracking-wide text-brand">
                    STYLUS
                  </span>
                  <span className="font-normal text-gold">
                    Technologies
                  </span>
                </span>
              </Link>

              {/* Desktop navigation */}
              <nav className="hidden items-center gap-7 xl:flex 2xl:gap-8">
                {links.slice(0, 2).map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={closeMenu}
                    aria-current={
                      isLinkActive(link.href) ? "page" : undefined
                    }
                    className={`
                      border-b-2 pb-1
                      text-[14px] font-semibold tracking-[0.01em]
                      transition-colors duration-200 xl:text-[15px]
                      ${
                        isLinkActive(link.href)
                          ? "border-brand text-brand"
                          : "border-transparent text-charcoal/90 hover:border-brand/40 hover:text-brand"
                      }
                    `}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Products mega menu */}
                <div
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                  onFocus={() => setProductsOpen(true)}
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node | null,
                      )
                    ) {
                      setProductsOpen(false);
                    }
                  }}
                >
                  <Link
                    to="/products"
                    onClick={closeMenu}
                    aria-current={
                      isProductsActive ? "page" : undefined
                    }
                    aria-haspopup="true"
                    aria-expanded={productsOpen}
                    className={`
                      flex items-center gap-2
                      border-b-2 pb-1
                      text-[14px] font-semibold tracking-[0.01em]
                      transition-colors xl:text-[15px]
                      ${
                        isProductsActive
                          ? "border-brand text-brand"
                          : "border-transparent text-charcoal/90 hover:border-brand/40 hover:text-brand"
                      }
                    `}
                  >
                    Products

                    <ChevronDown
                      size={15}
                      className={`
                        transition-transform duration-300 ease-out
                        ${productsOpen ? "rotate-180" : ""}
                      `}
                    />
                  </Link>

                  <div
                    aria-hidden={!productsOpen}
                    className={`
                      pointer-events-none absolute left-1/2 top-full
                      z-50 w-[min(850px,85vw)]
                      -translate-x-1/2 pt-5
                      transition-all duration-300 ease-out
                      ${
                        productsOpen
                          ? "visible translate-y-0 opacity-100 pointer-events-auto"
                          : "invisible -translate-y-2 opacity-0"
                      }
                    `}
                  >
                    <div className="
                      rounded-2xl border border-charcoal/5
                      bg-[#fffefa] p-8
                      shadow-[0_20px_60px_rgba(30,20,15,0.14)]
                    ">
                      <div className="
                        mb-6 flex items-center justify-between
                        border-b border-charcoal/10 pb-5
                      ">
                        <div>
                          <p className="
                            text-[10px] font-semibold uppercase
                            tracking-[0.2em] text-gold
                          ">
                            Product Catalogue
                          </p>

                          <h3 className="
                            mt-2 font-heading text-xl
                            font-semibold text-charcoal
                          ">
                            Explore our products
                          </h3>
                        </div>

                        <Link
                          to="/products"
                          onClick={closeMenu}
                          className="
                            inline-flex items-center gap-2
                            text-xs font-semibold text-brand
                            hover:text-brand-dark
                          "
                        >
                          View all
                          <ArrowUpRight size={15} />
                        </Link>
                      </div>

                      <MegaMenu onNavigate={closeMenu} />
                    </div>
                  </div>
                </div>

                {links.slice(2).map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={closeMenu}
                    aria-current={
                      isLinkActive(link.href) ? "page" : undefined
                    }
                    className={`
                      border-b-2 pb-1
                      text-[14px] font-semibold tracking-[0.01em]
                      transition-colors duration-200 xl:text-[15px]
                      ${
                        isLinkActive(link.href)
                          ? "border-brand text-brand"
                          : "border-transparent text-charcoal/90 hover:border-brand/40 hover:text-brand"
                      }
                    `}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Desktop quote button */}
              <button
                type="button"
                onClick={openEnquiry}
                className="
                  hidden shrink-0 items-center gap-2
                  rounded-full bg-brand px-5 py-3
                  text-[12px] font-semibold tracking-wide
                  text-[#fffaf2]
                  transition-all duration-300
                  hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg
                  xl:inline-flex
                  2xl:gap-3 2xl:px-6 2xl:py-3.5 2xl:text-[13px]
                "
              >
                Get a Quote
                <ArrowUpRight size={16} />
              </button>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={toggleMobile}
                className="
                  flex h-11 w-11 shrink-0 items-center justify-center
                  rounded-full border border-charcoal/10
                  text-charcoal transition-colors duration-200
                  hover:bg-cream xl:hidden
                "
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <Menu
                    size={21}
                    className={`
                      absolute transition-all duration-300 ease-out
                      ${
                        mobileOpen
                          ? "rotate-90 scale-50 opacity-0"
                          : "rotate-0 scale-100 opacity-100"
                      }
                    `}
                  />

                  <X
                    size={21}
                    className={`
                      absolute transition-all duration-300 ease-out
                      ${
                        mobileOpen
                          ? "rotate-0 scale-100 opacity-100"
                          : "-rotate-90 scale-50 opacity-0"
                      }
                    `}
                  />
                </span>
              </button>
            </div>

            {/* Mobile navigation */}
            <div
              id="mobile-navigation"
              aria-hidden={!mobileOpen}
              className={`
                absolute left-0 right-0 top-full z-10
                grid transition-[grid-template-rows,opacity,transform,visibility]
                duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]
                xl:hidden
                ${
                  mobileOpen
                    ? "visible translate-y-0 grid-rows-[1fr] opacity-100"
                    : "invisible -translate-y-3 grid-rows-[0fr] opacity-0"
                }
              `}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  className={`
                    mt-3 max-h-[calc(100dvh-115px)]
                    overflow-y-auto overscroll-contain
                    rounded-[26px] border border-charcoal/5
                    bg-[#fffefa] p-5
                    shadow-[0_20px_60px_rgba(30,20,15,0.14)]
                    transition-transform duration-400 ease-out
                    ${mobileOpen ? "scale-100" : "scale-[0.98]"}
                  `}
                  style={{ scrollbarWidth: "thin" }}
                >
                  <nav className="flex flex-col">
                    {links.slice(0, 2).map((link, index) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        onClick={closeMenu}
                        tabIndex={mobileOpen ? 0 : -1}
                        aria-current={
                          isLinkActive(link.href) ? "page" : undefined
                        }
                        style={{
                          transitionDelay: mobileOpen
                            ? `${index * 45}ms`
                            : "0ms",
                        }}
                        className={`
                          border-b border-charcoal/5 py-4
                          text-sm font-semibold
                          transition-all duration-300
                          hover:pl-2 hover:text-brand
                          ${
                            isLinkActive(link.href)
                              ? "text-brand"
                              : "text-charcoal/90"
                          }
                          ${
                            mobileOpen
                              ? "translate-y-0 opacity-100"
                              : "translate-y-2 opacity-0"
                          }
                        `}
                      >
                        {link.label}
                      </Link>
                    ))}

                    {/* Mobile products accordion */}
                    <div className="border-b border-charcoal/5">
                      <button
                        type="button"
                        onClick={() =>
                          setProductsOpen((previous) => !previous)
                        }
                        aria-expanded={productsOpen}
                        className={`
                          flex w-full items-center justify-between
                          py-4 text-left text-sm font-semibold
                          transition-colors hover:text-brand
                          ${
                            isProductsActive
                              ? "text-brand"
                              : "text-charcoal/90"
                          }
                        `}
                      >
                        Products

                        <ChevronDown
                          size={17}
                          className={`
                            transition-transform duration-300 ease-out
                            ${
                              productsOpen
                                ? "rotate-180 text-brand"
                                : ""
                            }
                          `}
                        />
                      </button>

                      <div className="pb-3">
                        <Link
                          to="/products"
                          onClick={closeMenu}
                          tabIndex={mobileOpen ? 0 : -1}
                          aria-current={
                            isProductsActive ? "page" : undefined
                          }
                          className="
                            inline-flex items-center gap-2
                            rounded-full bg-cream px-4 py-2
                            text-xs font-semibold text-brand
                            transition-colors hover:bg-brand hover:text-white
                          "
                        >
                          View all products
                          <ArrowUpRight size={14} />
                        </Link>
                      </div>

                      <div
                        aria-hidden={!productsOpen}
                        className={`
                          grid transition-[grid-template-rows,opacity]
                          duration-350
                          ease-[cubic-bezier(0.22,1,0.36,1)]
                          ${
                            productsOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }
                        `}
                      >
                        <div className="min-h-0 overflow-hidden">
                          <div className="
                            border-l border-gold/70
                            py-2 pl-4
                          ">
                            <MegaMenu onNavigate={closeMenu} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {links.slice(2).map((link, index) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        onClick={closeMenu}
                        tabIndex={mobileOpen ? 0 : -1}
                        aria-current={
                          isLinkActive(link.href) ? "page" : undefined
                        }
                        style={{
                          transitionDelay: mobileOpen
                            ? `${(index + 2) * 45}ms`
                            : "0ms",
                        }}
                        className={`
                          border-b border-charcoal/5 py-4
                          text-sm font-semibold
                          transition-all duration-300
                          hover:pl-2 hover:text-brand
                          ${
                            isLinkActive(link.href)
                              ? "text-brand"
                              : "text-charcoal/90"
                          }
                          ${
                            mobileOpen
                              ? "translate-y-0 opacity-100"
                              : "translate-y-2 opacity-0"
                          }
                        `}
                      >
                        {link.label}
                      </Link>
                    ))}

                    <button
                      type="button"
                      onClick={openEnquiry}
                      tabIndex={mobileOpen ? 0 : -1}
                      className="
                        mt-5 flex w-full items-center justify-center gap-3
                        rounded-full bg-brand px-6 py-4
                        text-sm font-semibold text-[#fffaf2]
                        transition-all duration-300
                        hover:bg-brand-dark
                      "
                    >
                      Request an Enquiry
                      <ArrowUpRight size={16} />
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </header>

      <EnquiryModal
        open={enquiryOpen}
        onClose={closeEnquiry}
      />
    </>
  );
}
