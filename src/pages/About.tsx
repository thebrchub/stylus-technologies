
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Compass,
  Factory,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Truck,
  Zap,
  Quote,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";

// Experience starts at 25 years in 2026.
// The value increases automatically every January 1.
const EXPERIENCE_START_YEAR = 2026;
const EXPERIENCE_START_VALUE = 25;

const experienceYears =
  EXPERIENCE_START_VALUE +
  (new Date().getFullYear() - EXPERIENCE_START_YEAR);

const industries = [
  {
    name: "Defence",
    icon: ShieldCheck,
    image: "/images/industries/1.png",
  },
  {
    name: "Aerospace",
    icon: Factory,
    image: "/images/industries/2.png",
  },
  {
    name: "Automotive",
    icon: Truck,
    image: "/images/industries/3.png",
  },
  {
    name: "Pharmaceuticals",
    icon: BriefcaseBusiness,
    image: "/images/industries/4.png",
  },
  {
    name: "Electrical & Electronics",
    icon: Zap,
    image: "/images/industries/5.png",
  },
  {
    name: "Shipping",
    icon: Truck,
    image: "/images/industries/6.png",
  },
  {
    name: "Locomotive",
    icon: Factory,
    image: "/images/industries/7.png",
  },
  {
    name: "Renewable Energy",
    icon: Lightbulb,
    image: "/images/industries/8.png",
  },
];

const principles = [
  {
    number: "01",
    title: "Our Vision",
    description:
      "To build an enduring organisation recognised for strong relationships, dependable practices and a clear understanding of evolving customer needs.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Our Mission",
    description:
      "To connect businesses with suitable industrial sourcing solutions through collaboration, reliability and a commitment to understanding each requirement.",
    icon: Target,
  },
  {
    number: "03",
    title: "Our Commitment",
    description:
      "To work with integrity, value long-term partnerships and approach every business requirement with responsibility and care.",
    icon: Handshake,
  },
];

const leadership = [
  {
    name: "Darshan C.S.",
    designation: "President",
    image: "/images/team/darshan-cs.jpg",
    quote:
      "Our focus has always been on building dependable relationships and understanding the needs of every customer we work with.",
    quoteLabel: "Leadership perspective",
  },
  {
    name: "Sahitya C. Darshan",
    designation: "Executive – Business Development",
    image: "/images/team/sahitya-c-darshan.jpg",
    quote:
      "Strong business relationships begin with listening, understanding requirements and working towards the right solutions.",
    quoteLabel: "Business development perspective",
  },
];

const teamMembers = [
  {
    name: "Saraswathi P. B.",
    designation: "Executive – Office Administration",
    image: "/images/team/saraswathi-p-b.jpg",
  },
  {
    name: "M. S. Venugopal",
    designation: "Manager – Admin",
    image: "/images/team/ms-venugopal.jpg",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

function ImagePlaceholder({
  src,
  alt,
  className = "",
  imageClassName = "",
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden bg-[#eae5dc] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${imageClassName}`}
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />

      <div className="pointer-events-none absolute inset-0 -z-0 flex items-center justify-center">
        <div className="text-center text-charcoal/35">
          <Users size={30} strokeWidth={1.2} className="mx-auto" />
          <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.18em]">
            Image placeholder
          </span>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <main className="overflow-x-clip bg-white text-charcoal">

      {/* HERO */}
      <section className="relative isolate -mt-[95px] flex min-h-[650px] overflow-hidden bg-[#171619] pt-[95px] text-white sm:-mt-[95px] sm:pt-[95px] lg:min-h-[720px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero/about.png')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101014]/95 via-[#101014]/75 to-[#101014]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/65 via-transparent to-transparent" />

        <Container>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="relative z-10 w-full pt-10 pb-20 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
          >
            <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-gold-light">
              <span className="h-px w-10 bg-gold" />
              Get to know Stylus
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Built on experience.
              <span className="mt-2 block text-gold-light">
                Driven by trust.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              We bring businesses and industrial sourcing solutions together,
              with a focus on relationships, reliability and understanding
              what each industry needs.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-sm font-bold text-charcoal transition-all duration-300 hover:bg-white"
              >
                Let's work together
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#our-story"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-gold-light"
              >
                Discover our story
                <ArrowDown size={16} />
              </a>
            </div>
          </motion.div>
        </Container>

        <div className="pointer-events-none absolute bottom-0 right-0 hidden h-44 w-44 translate-x-1/3 translate-y-1/3 rounded-full border border-gold/20 lg:block" />
        <div className="pointer-events-none absolute bottom-0 right-0 hidden h-72 w-72 translate-x-1/3 translate-y-1/3 rounded-full border border-white/10 lg:block" />
      </section>

      {/* INTRODUCTION / OUR STORY */}
      <section id="our-story" className="relative py-20 sm:py-28 lg:py-32">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="relative"
            >
              <div className="relative min-h-[390px] overflow-hidden rounded-2xl bg-cream sm:min-h-[520px]">
                <img
                  src="/about.png"
                  alt="Industrial tools and sourcing environment"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/35 to-transparent" />
              </div>

              <div className="absolute -bottom-7 right-5 w-[190px] rounded-2xl border border-gold/30 bg-charcoal p-5 text-white shadow-2xl sm:-right-7 sm:w-[220px] sm:p-7">
                <div className="font-heading text-5xl font-bold tracking-tight text-gold sm:text-6xl">
                  {experienceYears}+
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  Years of Experience
                </p>
                <div className="mt-4 h-px w-12 bg-gold" />
                <p className="mt-3 text-xs leading-5 text-white/55">
                  Experience that shapes the way we work.
                </p>
              </div>

              <div className="absolute -left-3 top-10 hidden h-24 w-24 rounded-full border border-gold/50 sm:block" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="pt-5 lg:pt-0"
            >
              <SectionHeading
                eyebrow="About our company"
                title="Connecting industry with the right solutions."
                description="Industrial sourcing is about more than finding a product. It is about understanding requirements, building dependable relationships and helping businesses move forward."
              />

              <div className="mt-8 space-y-5 text-[15px] leading-8 text-charcoal/65">
                <p>
                  Stylus Technologies brings together experience in industrial
                  sales and marketing to help bridge the gap between buyers
                  and sellers across diverse applications and industries.
                </p>

                <p>
                  We work with businesses looking for industrial products,
                  materials, tools and specialised requirements. Our approach
                  is centred on understanding what customers need and
                  connecting those requirements with suitable sourcing
                  options.
                </p>

                <p>
                  We believe that good business is built through trust,
                  consistent communication and relationships that stand the
                  test of time.
                </p>
              </div>

              <div className="mt-9 flex items-center gap-4 border-t border-charcoal/10 pt-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-brand">
                  <Award size={23} />
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-charcoal">
                    Experience. Understanding. Partnership.
                  </p>
                  <p className="mt-1 text-sm text-charcoal/55">
                    The values behind the Stylus approach.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* EXPERIENCE STATEMENT */}
      <section className="relative overflow-hidden bg-charcoal py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full border border-gold/10" />
        <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-gold/10" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/5" />

        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="relative grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
                Experience that matters
              </p>
              <div className="mt-5 flex items-end gap-3">
                <span className="font-heading text-7xl font-bold leading-none tracking-tight text-white sm:text-8xl">
                  {experienceYears}
                </span>
                <span className="pb-2 font-heading text-3xl font-semibold text-gold">
                  years
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-white/55">
                Of industry experience
              </p>
            </div>

            <div className="max-w-2xl lg:border-l lg:border-white/15 lg:pl-14">
              <h2 className="font-heading text-2xl font-semibold leading-snug text-white sm:text-3xl">
                A foundation of experience. A mindset focused on what comes
                next.
              </h2>
              <p className="mt-5 text-sm leading-8 text-white/60 sm:text-base">
                Every business has different requirements. Our experience
                helps us approach each conversation with perspective,
                understand the application and work towards a suitable
                sourcing solution.
              </p>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* INDUSTRIES WE SERVE */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <SectionHeading
              eyebrow="Industries we serve"
              title="Supporting a range of industrial sectors."
              description="Different industries. Different demands. We understand that sourcing requirements need to be approached with the right context."
              align="center"
            />
          </motion.div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <motion.article
                  key={industry.name}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group relative min-h-[260px] overflow-hidden rounded-xl bg-charcoal"
                >
                  <img
                    src={industry.image}
                    alt={`${industry.name} industry`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/95 via-[#101014]/35 to-[#101014]/10 transition-colors duration-500 group-hover:from-[#101014]/90" />

                  <div className="relative flex min-h-[260px] flex-col justify-between p-6 sm:p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-gold-light backdrop-blur-md">
                      <Icon size={21} strokeWidth={1.6} />
                    </div>

                    <div>
                      <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                        Industry {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3 className="font-heading text-xl font-semibold text-white">
                        {industry.name}
                      </h3>

                      <div className="mt-4 h-px w-10 bg-gold transition-all duration-500 group-hover:w-16" />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* EXPLORE ALL INDUSTRIES LINK */}
<div className="mt-12 flex justify-center">
  <Link
    to="/industries"
    className="group inline-flex items-center gap-3 border-b border-gold/60 pb-2 text-sm font-semibold text-charcoal transition-colors duration-300 hover:text-brand"
  >
    Explore our industries in detail
    <ArrowUpRight
      size={17}
      className="text-brand transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
    />
  </Link>
</div>
        </Container>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <SectionHeading
              eyebrow="The people behind Stylus"
              title="Leadership built on experience and relationships."
              description="Meet the people guiding our organisation and building relationships with our customers and partners."
              align="center"
            />
          </motion.div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {leadership.map((person, index) => (
              <motion.article
                key={person.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-charcoal/10 bg-[#faf9f6] shadow-[0_12px_40px_rgba(23,22,25,0.04)]"
              >
                <div className="grid sm:grid-cols-[0.85fr_1.15fr]">
                  <ImagePlaceholder
                    src={person.image}
                    alt={person.name}
                    className="min-h-[320px] sm:min-h-[410px]"
                  />

                  <div className="flex flex-col justify-between p-7 sm:p-9">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                        Leadership
                      </p>

                      <h3 className="mt-3 font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                        {person.name}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-brand">
                        {person.designation}
                      </p>
                    </div>

                    <div className="mt-10 border-t border-charcoal/10 pt-7">
                      <Quote size={27} className="text-gold" />

                      <blockquote className="mt-4 font-heading text-lg leading-8 text-charcoal/75">
                        “{person.quote}”
                      </blockquote>

                      <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal/40">
                        {person.quoteLabel}
                      </p>

                      
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* OUR TEAM */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <SectionHeading
              eyebrow="Our team"
              title="The people who keep things moving."
              description="Behind every customer interaction is a team working across administration and operations to support our day-to-day work."
              align="center"
            />
          </motion.div>

          <div className="mx-auto mt-14 grid max-w-4xl gap-7 sm:grid-cols-2">
            {teamMembers.map((person, index) => (
              <motion.article
                key={person.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-[0_10px_35px_rgba(23,22,25,0.04)]"
              >
                <ImagePlaceholder
                  src={person.image}
                  alt={person.name}
                  className="h-[320px] sm:h-[360px]"
                />

                <div className="p-7 sm:p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                    Our team
                  </p>

                  <h3 className="mt-3 font-heading text-xl font-bold text-charcoal sm:text-2xl">
                    {person.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-charcoal/60">
                    {person.designation}
                  </p>

                  <div className="mt-6 h-px w-12 bg-gold transition-all duration-500 group-hover:w-20" />
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* VISION / MISSION / COMMITMENT */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-28">
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cream blur-3xl" />

        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <SectionHeading
              eyebrow="What guides us"
              title="Principles behind every partnership."
              description="The way we think, work and build relationships is shaped by a few simple principles."
              align="center"
            />
          </motion.div>

          <div className="relative mt-14 grid gap-6 lg:grid-cols-3">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.article
                  key={principle.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="group relative overflow-hidden rounded-2xl border border-charcoal/10 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-[0_24px_60px_rgba(23,22,25,0.08)] sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-bold tracking-[0.2em] text-gold">
                      {principle.number}
                    </span>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>
                  </div>

                  <h3 className="mt-12 font-heading text-2xl font-bold text-charcoal">
                    {principle.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-charcoal/60">
                    {principle.description}
                  </p>

                  <div className="mt-9 h-px w-full bg-charcoal/10">
                    <div className="h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
                  </div>

                  <span className="pointer-events-none absolute -bottom-12 -right-5 font-heading text-[150px] font-bold leading-none text-charcoal/[0.025]">
                    {principle.number}
                  </span>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CLOSING CTA */}
      <section className="relative overflow-hidden bg-brand py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-32 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-1/3 bg-gold" />

        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="relative flex flex-col gap-9 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-light">
                Let's start a conversation
              </p>
              <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Have an industrial requirement?
                <span className="block text-gold-light">
                  Let's talk about it.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                Tell us what your business needs. We'd be glad to understand
                your requirement and discuss the next step.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full bg-white px-8 py-4 text-sm font-bold text-brand transition-all duration-300 hover:bg-gold hover:text-charcoal lg:self-center"
            >
              Get in touch
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}
