
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import Container from "../components/common/Container";

const contactDetails = {
  phone: "+91 94495 03261",
  phoneLink: "tel:+919449503261",
  email: "stylusbangalore@gmail.com",
  address:
    "No. 39/3, SHIG B 'Kapila, Yelahanka 5th Phase, KHB Colony, Yelahanka, Bengaluru, Karnataka 560064, India",
  mapQuery:
    "No 39/3 SHIG B Kapila Yelahanka 5th Phase KHB Colony Yelahanka Bengaluru Karnataka 560064",
};

const branches = [
  {
    id: "branch-01",
    name: "Branch 01",
    title: "Yelahanka New Town",
    area: "KHB Colony · 5th Phase",
    address: contactDetails.address,
    mapQuery:
      "Stylus Technologies, 39/3, SHIG B Kapila, Yelahanka 5th Phase, KHB Colony, Bengaluru, Karnataka 560064",
    directionsUrl:
      "https://www.google.com/maps/place/Stylus+Technologies/data=!4m2!3m1!1s0x0:0xeb5171cd502bf2f7?sa=X&ved=1t:2428&ictx=111",
  },
  {
    id: "branch-02",
    name: "Branch 02",
    title: "RWF West Colony",
    area: "Yelahanka New Town",
    address:
      "4H5J+84R, RWF West Colony, Yelahanka New Town, Bengaluru, Karnataka 560064, India",
    mapQuery:
      "4H5J+84R, RWF West Colony, Yelahanka New Town, Bengaluru, Karnataka 560064, India",
    directionsUrl:
      "https://www.google.com/maps/place/Stylus+office+2/data=!4m2!3m1!1s0x0:0x1fb1a65e1c446b97?sa=X&ved=1t:2428&hl=en-US&ictx=111",
  },
];

const contactCards = [
  {
    number: "01",
    title: "Call our team",
    detail: contactDetails.phone,
    description: "Speak to us about your industrial requirements.",
    action: "Call Stylus",
    href: contactDetails.phoneLink,
    icon: Phone,
  },
  {
    number: "02",
    title: "Write to us",
    detail: contactDetails.email,
    description: "Send us your enquiry and product requirements.",
    action: "Send an email",
    href: `mailto:${contactDetails.email}`,
    icon: Mail,
  },
  {
    number: "03",
    title: "Visit our office",
    detail: "Two branch listings",
    description: "Explore our office locations and find directions.",
    action: "View branches",
    href: "#locations",
    icon: MapPin,
  },
];

const interestOptions = [
  "Speciality Adhesive Tapes",
  "Clean Room Applications",
  "Autoclave & Composite Consumables",
  "Hand Tools & Power Tools",
  "Other Industrial Products",
  "General Enquiry",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

type EnquiryForm = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interests: string[];
  message: string;
};

const initialForm: EnquiryForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  interests: [],
  message: "",
};

export default function Contact() {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState<EnquiryForm>(() => ({
  ...initialForm,
  interests: searchParams.getAll("products").filter(Boolean),
}));

  const [interestOpen, setInterestOpen] = useState(false);
  const [interestError, setInterestError] = useState(false);
  const [activeBranch, setActiveBranch] = useState(0);
  const [submissionNotice, setSubmissionNotice] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

// Update preselected products if the URL query changes.
// Automatically preselect products passed through the URL.
useEffect(() => {
  const selectedProducts = searchParams
    .getAll("products")
    .filter(Boolean);

  if (selectedProducts.length > 0) {
    setForm((previous) => ({
      ...previous,
      interests: [
        ...new Set([
          ...previous.interests,
          ...selectedProducts,
        ]),
      ],
    }));
  }
}, [searchParams]);

  // Close the dropdown when clicking outside it.
  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setInterestOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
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

    setSubmissionNotice(false);
  }

  function handleInterestSelect(option: string) {
    setForm((previous) => {
      const alreadySelected = previous.interests.includes(option);

      return {
        ...previous,
        interests: alreadySelected
          ? previous.interests.filter((item) => item !== option)
          : [...previous.interests, option],
      };
    });

    setInterestError(false);
    setSubmissionNotice(false);
  }

  // Include individually selected products alongside standard categories.
const availableInterestOptions = [
  ...new Set([
    ...form.interests,
    ...interestOptions,
  ]),
];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.interests.length === 0) {
      setInterestError(true);
      setInterestOpen(true);
      return;
    }

    // Backend integration will be added later.
    // Do not display a success message or claim that the enquiry was sent.
    setSubmissionNotice(true);
  }

  return (
    <main className="relative -mt-[95px] overflow-hidden bg-white text-charcoal">
      {/* HERO */}
      <section className="relative isolate flex min-h-[490px] items-center overflow-hidden bg-[#171619] pt-[95px] text-white lg:min-h-[550px]">
        <div className="absolute inset-0 -z-20">
          <img
            src="/images/hero/contact.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-[#171619]/75" />

        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#171619]/95 via-[#171619]/75 to-[#171619]/30" />

        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        </div>

        <Container>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="relative z-10 max-w-4xl py-20 sm:py-24"
          >
            <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-light">
              <span className="h-px w-10 bg-gold" />
              Contact Stylus
            </div>

            <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-[76px]">
              Let's talk about
              <span className="block text-gold-light">
                what your industry needs.
              </span>
            </h1>

            <div className="mt-8 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl text-sm leading-8 text-white/75 sm:text-base">
                Whether you have a specific product requirement or need help
                identifying the right sourcing solution, our team is ready
                to hear from you.
              </p>

              <a
                href="#contact-form"
                className="group inline-flex shrink-0 items-center gap-3 border-b border-gold pb-3 text-sm font-semibold text-white transition hover:text-gold-light"
              >
                Send an enquiry
                <ArrowDownRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
                />
              </a>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* CONTACT OPTIONS */}
      <section className="relative py-20 sm:py-24 lg:py-28">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-12 max-w-2xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
              Get in touch
            </p>

            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              A conversation is where
              <span className="text-brand"> it begins.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-charcoal/60 sm:text-base">
              Reach out to us through any of the channels below. We look
              forward to understanding your requirements.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {contactCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.article
                  key={card.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  className="group relative flex min-h-[275px] flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-[0_24px_60px_rgba(23,22,25,0.08)] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-xs font-bold tracking-[0.2em] text-gold">
                      {card.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icon size={21} strokeWidth={1.7} />
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-heading text-xl font-semibold">
                      {card.title}
                    </h3>

                    <p className="mt-3 break-words text-base font-semibold text-brand">
                      {card.detail}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-charcoal/55">
                      {card.description}
                    </p>
                  </div>

                  <a
                    href={card.href}
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-charcoal transition-colors hover:text-brand"
                  >
                    {card.action}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>

                  <span className="pointer-events-none absolute -bottom-12 -right-3 font-heading text-[130px] font-bold leading-none text-charcoal/[0.025]">
                    {card.number}
                  </span>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ENQUIRY FORM */}
      <section
        id="contact-form"
        className="relative scroll-mt-28 overflow-hidden bg-cream py-20 sm:py-28"
      >
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full border border-gold/15" />
        <div className="pointer-events-none absolute -right-20 top-20 h-[350px] w-[350px] rounded-full border border-brand/10" />

        <Container>
          <div className="relative grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="lg:sticky lg:top-32 lg:self-start"
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
                Start a conversation
              </p>

              <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Tell us what
                <span className="block text-brand">you are looking for.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-charcoal/60 sm:text-base">
                Share a few details about your requirement. Whether it is a
                product enquiry, a bulk requirement or a specialised
                industrial application, we'd be glad to hear from you.
              </p>

              <div className="mt-10 space-y-6 border-t border-charcoal/10 pt-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-brand shadow-sm">
                    <MessageCircle size={19} />
                  </div>
                  <div>
                    <p className="font-semibold">Direct communication</p>
                    <p className="mt-1 text-sm leading-6 text-charcoal/55">
                      Our team is available to discuss your requirements and
                      help identify suitable products.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-brand shadow-sm">
                    <Building2 size={19} />
                  </div>
                  <div>
                    <p className="font-semibold">Business requirements welcome</p>
                    <p className="mt-1 text-sm leading-6 text-charcoal/55">
                      Share your company and product requirements so we can
                      understand your enquiry.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="relative rounded-2xl border border-charcoal/10 bg-white p-6 shadow-[0_25px_80px_rgba(23,22,25,0.06)] sm:p-10 lg:p-12"
            >
              <div className="mb-9">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  Enquiry form
                </p>
                <h3 className="mt-3 font-heading text-2xl font-semibold">
                  How can we help?
                </h3>
                <p className="mt-2 text-sm text-charcoal/55">
                  Fields marked with * are required.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Your name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-charcoal/15 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-charcoal/35 focus:border-brand focus:ring-2 focus:ring-brand/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Company name
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Your organisation"
                      className="w-full rounded-lg border border-charcoal/15 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-charcoal/35 focus:border-brand focus:ring-2 focus:ring-brand/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Email address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-charcoal/15 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-charcoal/35 focus:border-brand focus:ring-2 focus:ring-brand/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Phone number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91"
                      className="w-full rounded-lg border border-charcoal/15 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-charcoal/35 focus:border-brand focus:ring-2 focus:ring-brand/10"
                    />
                  </div>
                </div>

                {/* MULTI-SELECT PRODUCT CATEGORIES */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    What are you interested in? *
                  </label>

                  <div ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={interestOpen}
                      aria-invalid={interestError}
                      onClick={() => setInterestOpen((previous) => !previous)}
                      className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-lg border bg-white px-4 py-3.5 text-left text-sm outline-none transition-all ${
                        interestError
                          ? "border-red-500 ring-2 ring-red-500/10"
                          : interestOpen
                            ? "border-brand ring-2 ring-brand/10"
                            : "border-charcoal/15 hover:border-charcoal/30"
                      }`}
                    >
                      <span
                        className={
                          form.interests.length > 0
                            ? "font-medium text-charcoal"
                            : "text-charcoal/45"
                        }
                      >
                        {form.interests.length > 0
                          ? `${form.interests.length} option${form.interests.length > 1 ? "s" : ""} selected`
                          : "Select one or more product categories"}
                      </span>

                      <ChevronDown
                        size={19}
                        className={`shrink-0 text-charcoal/55 transition-transform duration-300 ${
                          interestOpen ? "rotate-180 text-brand" : ""
                        }`}
                      />
                    </button>

                    {interestOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                        role="listbox"
                        aria-multiselectable="true"
                        aria-label="Product categories"
                        className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 max-h-72 overflow-y-auto rounded-xl border border-charcoal/10 bg-white p-2 shadow-[0_18px_50px_rgba(23,22,25,0.14)]"
                      >
                        <p className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal/40">
                          Select all that apply
                        </p>

                        {availableInterestOptions.map((option) => {
                          const selected = form.interests.includes(option);

                          return (
                            <button
                              key={option}
                              type="button"
                              role="option"
                              aria-selected={selected}
                              onClick={() => handleInterestSelect(option)}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors duration-200 ${
                                selected
                                  ? "bg-brand/5 font-semibold text-brand"
                                  : "text-charcoal/75 hover:bg-cream hover:text-brand"
                              }`}
                            >
                              <span>{option}</span>

                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                                  selected
                                    ? "border-brand bg-brand text-white"
                                    : "border-charcoal/25"
                                }`}
                              >
                                {selected && <Check size={13} />}
                              </span>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </div>

                  {form.interests.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {form.interests.map((interest) => (
                        <span
                          key={interest}
                          className="inline-flex items-center gap-2 rounded-full bg-brand/5 px-3 py-1.5 text-xs font-medium text-brand"
                        >
                          {interest}

                          <button
                            type="button"
                            aria-label={`Remove ${interest}`}
                            onClick={() => handleInterestSelect(interest)}
                            className="text-brand/60 transition hover:text-brand"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  {interestError && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                      Please select at least one category.
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Tell us about your requirement *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe the product, application, quantity or any other details that may help us understand your requirement..."
                    className="w-full resize-y rounded-lg border border-charcoal/15 bg-white px-4 py-3.5 text-sm leading-7 outline-none transition placeholder:text-charcoal/35 focus:border-brand focus:ring-2 focus:ring-brand/10"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-brand-dark sm:w-auto"
                >
                  Review enquiry
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                {submissionNotice && (
                  <p
                    role="status"
                    className="rounded-xl border border-gold/30 bg-cream px-4 py-3 text-sm leading-6 text-charcoal/70"
                  >
                    Your details have been filled in, but online enquiry
                    submission is not connected yet. Your information has not
                    been sent. Please contact us directly by phone or email
                    until the enquiry system is enabled.
                  </p>
                )}

                <p className="text-xs leading-6 text-charcoal/45">
                  Our online enquiry system is being prepared. You can contact
                  our team directly by phone or email in the meantime.
                </p>
              </form>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* OFFICE LOCATIONS + GOOGLE MAP */}
      <section
        id="locations"
        className="relative scroll-mt-28 overflow-hidden bg-[#F7F4F1] py-20 sm:py-28"
      >
        <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full border border-gold/15" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full border border-brand/10" />

        <Container>
          <div className="relative">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="mx-auto mb-12 max-w-2xl text-center"
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
                Find us
              </p>
              <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Two locations.
                <span className="block text-brand">
                  One trusted connection.
                </span>
              </h2>
              <p className="mt-5 text-sm leading-8 text-charcoal/60 sm:text-base">
                Choose a Stylus Technologies branch to view its address and
                location on the map. You can get directions directly through
                Google Maps.
              </p>
            </motion.div>

            <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-charcoal/10 bg-white shadow-[0_28px_90px_rgba(23,22,25,0.09)]">
              <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
                <div className="relative flex flex-col p-6 sm:p-9 lg:p-10">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                        Our locations
                      </p>
                      <p className="mt-1 font-heading text-xl font-semibold text-charcoal">
                        Select a branch
                      </p>
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-brand">
                      <Building2 size={20} strokeWidth={1.7} />
                    </div>
                  </div>

                  <div
                    className="mt-7 grid grid-cols-2 rounded-full bg-[#F4F1ED] p-1.5"
                    role="tablist"
                    aria-label="Stylus branch locations"
                  >
                    {branches.map((branch, index) => (
                      <button
                        key={branch.id}
                        type="button"
                        role="tab"
                        aria-selected={activeBranch === index}
                        onClick={() => setActiveBranch(index)}
                        className={`relative rounded-full px-3 py-3 text-xs font-bold transition-colors duration-300 sm:text-sm ${
                          activeBranch === index
                            ? "bg-brand text-white shadow-[0_5px_18px_rgba(151,0,25,0.2)]"
                            : "text-charcoal/55 hover:text-brand"
                        }`}
                      >
                        {branch.name}
                      </button>
                    ))}
                  </div>

                  <motion.div
                    key={branches[activeBranch].id}
                    initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-9 flex-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal/45">
                        Office location · Bengaluru
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-2xl font-semibold leading-tight text-charcoal sm:text-3xl">
                      {branches[activeBranch].title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-gold">
                      {branches[activeBranch].area}
                    </p>

                    <div className="mt-7 flex items-start gap-4 border-t border-charcoal/10 pt-6">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-brand">
                        <MapPin size={19} strokeWidth={1.8} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-charcoal/40">
                          Branch address
                        </p>
                        <p className="mt-2 text-sm leading-7 text-charcoal/70">
                          {branches[activeBranch].address}
                        </p>
                      </div>
                    </div>

                    <a
                      href={branches[activeBranch].directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_12px_28px_rgba(151,0,25,0.2)] sm:w-auto"
                    >
                      Get directions
                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </motion.div>

                  <div className="mt-9 flex items-start gap-3 border-t border-charcoal/10 pt-6">
                    <Clock3 size={18} className="mt-0.5 shrink-0 text-gold" />
                    <p className="text-xs leading-6 text-charcoal/55">
                      Planning a visit? Please contact our team beforehand to
                      coordinate your appointment.
                    </p>
                  </div>
                </div>

                <div className="relative min-h-[390px] bg-[#E9E5DF] p-2 sm:min-h-[520px] lg:min-h-full">
                  <motion.div
                    key={`map-${branches[activeBranch].id}`}
                    initial={{ opacity: 0, filter: "blur(5px)", scale: 1.015 }}
                    animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-2 overflow-hidden rounded-[20px] bg-[#E9E5DF]"
                  >
                    <iframe
                      title={`Stylus Technologies ${branches[activeBranch].name} map`}
                      src={`https://www.google.com/maps?q=${encodeURIComponent(branches[activeBranch].mapQuery)}&output=embed`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      className="h-full min-h-[390px] w-full sm:min-h-[520px]"
                    />
                  </motion.div>

                  <div className="pointer-events-none absolute right-6 top-6 z-10 rounded-full border border-white/70 bg-white/90 px-4 py-2 shadow-lg backdrop-blur-md">
                    <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-charcoal">
                      <MapPin size={13} className="text-brand" />
                      {branches[activeBranch].name}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
              <p className="text-xs leading-6 text-charcoal/45">
                Stylus Technologies · Bengaluru, Karnataka
              </p>
              <a
                href={contactDetails.phoneLink}
                className="inline-flex items-center gap-2 text-xs font-bold text-brand transition-colors hover:text-brand-dark"
              >
                <Phone size={14} />
                Need help finding us? Call our team
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden bg-brand py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-44 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-12 -top-32 h-[320px] w-[320px] rounded-full border border-white/10" />

        <Container>
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-light">
                Industrial Sourcing... Simplified !!
              </p>
              <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
                Have a requirement?
                <span className="block text-gold-light">
                  Let's find a way forward.
                </span>
              </h2>
            </div>

            <a
              href={contactDetails.phoneLink}
              className="group inline-flex items-center gap-3 self-start rounded-full bg-white px-7 py-4 text-sm font-bold text-brand transition hover:bg-gold-light hover:text-charcoal"
            >
              <Phone size={17} />
              Talk to our team
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
}
