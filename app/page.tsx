"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  HeartHandshake,
  Menu,
  MessageCircle,
  Menu as MenuIcon,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
  Zap,
} from "lucide-react";

const clinic = {
  name: "Clinica Dental of Texas",
  tagline: "Healthy Smiles. Happy Lives.",
  location: "Texas, USA",
  hours: "Mon–Fri, 8:00 AM–5:00 PM",
  phone: "(512) 555-0187",
  email: "hello@clinicadental.example",
};

const services = [
  {
    title: "General Dentistry",
    text: "Thoughtful preventive and restorative care for every stage of life.",
    icon: Stethoscope,
    tone: "seafoam",
    image: "/service-general.png",
  },
  {
    title: "Cosmetic Dentistry",
    text: "Natural-looking options designed around the smile you want to share.",
    icon: Sparkles,
    tone: "peach",
    image: "/service-cosmetic.png",
  },
  {
    title: "Teeth Whitening",
    text: "A brighter, more confident smile with guidance from your care team.",
    icon: Zap,
    tone: "sun",
    image: "/clinic-patient.png",
  },
  {
    title: "Dental Implants",
    text: "Educational guidance for replacing missing teeth with lasting care in mind.",
    icon: ShieldCheck,
    tone: "sky",
    image: "/dental-hero.png",
  },
  {
    title: "Clear Aligners",
    text: "Explore discreet ways to move toward a more comfortable, confident smile.",
    icon: HeartHandshake,
    tone: "lavender",
    image: "/service-aligners.png",
  },
  {
    title: "Emergency Dentistry",
    text: "A calm first conversation when an unexpected dental concern comes up.",
    icon: Clock3,
    tone: "rose",
    image: "/service-emergency.png",
  },
];

const faqs = [
  [
    "How can I request an appointment?",
    "Use our appointment request form or call the clinic directly once our phone line is available. A team member will confirm availability with you.",
  ],
  [
    "What dental services are available?",
    "Our example catalog includes general, cosmetic, restorative, whitening, aligner, and emergency care. Please confirm current offerings with the clinic.",
  ],
  [
    "Do you accept dental insurance?",
    "Insurance participation and coverage vary. Our team can help you understand verification steps once clinic details are confirmed.",
  ],
  [
    "What should I bring to my first appointment?",
    "Bring a photo ID, insurance information if applicable, a list of current medications, and any questions you would like to discuss.",
  ],
];

const testimonials = [
  {
    quote:
      "The team made the whole experience feel calm, personal, and easy to understand.",
    name: "Sample patient review",
    note: "Example content — replace with an approved review",
  },
  {
    quote:
      "I appreciated having every step explained without feeling rushed. It made a big difference.",
    name: "Sample patient review",
    note: "Example content — replace with an approved review",
  },
  {
    quote:
      "A welcoming space and a thoughtful approach to care from the first conversation.",
    name: "Sample patient review",
    note: "Example content — replace with an approved review",
  },
];

function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-heading md:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-lg leading-8 text-slate-500">{text}</p>}
    </div>
  );
}

export default function Page() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [testimonial, setTestimonial] = useState(0);

  return (
    <main className="overflow-hidden bg-[#f8fcfc] text-slate-700">
      <div className="bg-[#173042] px-5 py-2.5 text-xs font-medium tracking-wide text-white/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <p className="hidden sm:block">Welcome to {clinic.name}</p>
          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#76ddd4]" />{" "}
              {clinic.location}
            </span>
            <span className="hidden items-center gap-2 md:inline-flex">
              <Clock3 className="size-3.5" /> {clinic.hours}
            </span>
            <span className="hidden lg:inline">{clinic.phone}</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-[#e3ecef]/80 bg-[#f8fcfc]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link
            href="#top"
            className="flex items-center gap-3"
            aria-label="Clinica Dental of Texas home"
          >
            <span className="grid size-10 place-items-center rounded-2xl bg-[#087e8b] text-white shadow-[0_8px_20px_rgba(8,126,139,0.18)]">
              <Sparkles className="size-5" />
            </span>
            <span className="leading-none">
              <span className="block font-semibold tracking-tight text-heading">
                Clinica Dental
              </span>
              <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.24em] text-[#087e8b]">
                of Texas
              </span>
            </span>
          </Link>
          <nav
            className="hidden items-center gap-5 text-sm font-medium text-slate-600 xl:flex 2xl:gap-8"
            aria-label="Primary navigation"
          >
            <a href="#top" className="text-[#087e8b]">
              Home
            </a>
            <a href="#about" className="hover:text-[#087e8b]">
              About us
            </a>
            <a href="#services" className="hover:text-[#087e8b]">
              Our services
            </a>
            <a href="#experience" className="hover:text-[#087e8b]">
              New patients
            </a>
            <a href="#faq" className="hover:text-[#087e8b]">
              Insurance & financing
            </a>
            <Link href="/contact" className="hover:text-[#087e8b]">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#appointment"
              className="hidden rounded-full bg-[#087e8b] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_rgba(8,126,139,0.18)] transition hover:-translate-y-0.5 hover:bg-[#075d68] md:inline-flex xl:px-5"
            >
              Book appointment <ArrowRight className="ml-2 size-4" />
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="grid size-11 place-items-center rounded-full border border-[#dce9eb] text-heading xl:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X /> : <MenuIcon />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-[#e3ecef] px-5 xl:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col gap-5 py-6 text-sm font-medium">
                <a href="#about" onClick={() => setMobileOpen(false)}>
                  About us
                </a>
                <a href="#services" onClick={() => setMobileOpen(false)}>
                  Our services
                </a>
                <a href="#experience" onClick={() => setMobileOpen(false)}>
                  New patients
                </a>
                <a href="#faq" onClick={() => setMobileOpen(false)}>
                  Insurance & financing
                </a>
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  Contact
                </Link>
                <a
                  href="#appointment"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-fit rounded-full bg-[#087e8b] px-5 py-3 text-white"
                >
                  Book appointment <ArrowRight className="ml-2 size-4" />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <section
        id="top"
        className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-24"
      >
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow"
          >
            Your smile, our priority
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-5 max-w-xl text-5xl font-semibold leading-[1.06] tracking-[-0.06em] text-heading md:text-7xl"
          >
            Exceptional dental care for every smile.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-6 max-w-lg text-lg leading-8 text-slate-500"
          >
            Discover personalized dental care in a welcoming environment, where
            your comfort and confidence come first.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#appointment"
              className="inline-flex items-center rounded-full bg-[#087e8b] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(8,126,139,0.2)] transition hover:-translate-y-1 hover:bg-[#075d68]"
            >
              Book an appointment <ArrowRight className="ml-2 size-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center rounded-full border border-[#d5e5e7] bg-white px-6 py-3.5 text-sm font-semibold text-heading transition hover:border-[#087e8b]"
            >
              Explore our services
            </a>
          </motion.div>
          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#dcefed] bg-white/80 px-4 py-4 shadow-[0_10px_25px_rgba(23,48,66,0.04)] transition hover:-translate-y-0.5 hover:border-[#aadbd7] hover:shadow-[0_14px_30px_rgba(23,48,66,0.08)]">
              <span className="grid size-9 place-items-center rounded-xl bg-[#e2f6f3] text-[#087e8b]"><HeartHandshake className="size-4.5" /></span>
              <p className="mt-3 text-sm font-semibold leading-5 text-heading">
                Patient First<br />Care
              </p>
            </div>
            <div className="rounded-2xl border border-[#f0e5d8] bg-[#fffaf5] px-4 py-4 shadow-[0_10px_25px_rgba(23,48,66,0.04)] transition hover:-translate-y-0.5 hover:border-[#e9c9a8] hover:shadow-[0_14px_30px_rgba(23,48,66,0.08)]">
              <span className="grid size-9 place-items-center rounded-xl bg-[#fbe9dc] text-[#b66a43]"><Sparkles className="size-4.5" /></span>
              <p className="mt-3 text-sm font-semibold leading-5 text-heading">
                Comfortable Every<br />Visit
              </p>
            </div>
            <div className="rounded-2xl border border-[#e3e8f0] bg-[#f8fbff] px-4 py-4 shadow-[0_10px_25px_rgba(23,48,66,0.04)] transition hover:-translate-y-0.5 hover:border-[#b9cce0] hover:shadow-[0_14px_30px_rgba(23,48,66,0.08)]">
              <span className="grid size-9 place-items-center rounded-xl bg-[#e2f0f7] text-[#37718d]"><ShieldCheck className="size-4.5" /></span>
              <p className="mt-3 text-sm font-semibold leading-5 text-heading">
                Modern Dental<br />Approach
              </p>
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative h-[360px] sm:h-[450px] lg:h-[570px]"
        >
          <div className="absolute -right-14 -top-10 size-48 rounded-full bg-[#d6f3f1] blur-2xl" />
          <div className="absolute -bottom-10 left-0 size-36 rounded-full bg-[#fbe8d8] blur-2xl" />
          <div className="relative h-full overflow-hidden rounded-[2.5rem] rounded-bl-[8rem] bg-[#cdebea] shadow-[0_24px_70px_rgba(23,48,66,0.14)]">
            <Image
                src="/clinic-hero-v2.png"
              alt="Dentist talking with a smiling patient in a bright dental clinic"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>
          <div className="absolute bottom-8 -left-3 flex max-w-[225px] items-center gap-3 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-[0_15px_35px_rgba(23,48,66,0.16)] sm:-left-8">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e2f6f3] text-[#087e8b]">
              <MessageCircle className="size-5" />
            </span>
            <p className="text-xs font-semibold leading-5 text-heading">
              Care that feels personal from the very first visit.
            </p>
          </div>
        </motion.div>
      </section>

      <section id="services" className="bg-white px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What we offer"
            title="Complete dental care, all in one place."
            text="A thoughtful starting point for your oral health journey. Our service catalog is example content until the clinic confirms its current treatments."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.a
                  href="#appointment"
                  key={service.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.05 }}
                  className="group rounded-3xl border border-[#e3ecef] bg-[#fbfdfd] p-6 transition hover:-translate-y-1 hover:border-[#aadbd7] hover:bg-[#f5fbfa] hover:shadow-[0_18px_35px_rgba(23,48,66,0.07)]"
                >
                  <div className="relative mb-6 aspect-[1.55] overflow-hidden rounded-2xl bg-[#dff5f2]">
                    <Image src={service.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw" />
                  </div>
                  <span className={`service-icon ${service.tone}`}>
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-heading">
                    {service.title}
                  </h3>
                  <p className="mt-3 min-h-14 text-sm leading-6 text-slate-500">
                    {service.text}
                  </p>
                  <span className="mt-6 inline-flex items-center text-sm font-semibold text-[#087e8b]">
                    Learn more{" "}
                    <ArrowRight className="ml-2 size-4 transition group-hover:translate-x-1" />
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="mx-auto grid max-w-7xl gap-14 px-5 py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-8 lg:py-28"
      >
        <div className="relative min-h-[470px]">
          <div className="absolute left-0 top-0 h-[410px] w-[82%] overflow-hidden rounded-[2rem] rounded-tr-[7rem] bg-[#d6f3f1]">
            <Image
                src="/clinic-story.png"
              alt="A patient sharing a confident smile with the dental care team"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 90vw, 40vw"
            />
          </div>
          <div className="absolute bottom-0 right-0 h-48 w-48 overflow-hidden rounded-[1.75rem] border-[10px] border-[#f8fcfc] bg-[#f4ded2] shadow-xl">
            <Image
              src="/clinic-team-v2.png"
              alt="Dentist welcoming a patient in a bright dental clinic"
              fill
              className="object-cover object-center"
              sizes="192px"
            />
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="Get to know us"
            title="Compassionate care. Beautiful smiles."
            text="At Clinica Dental of Texas, we believe every patient deserves to feel comfortable, heard, and confident about their dental care."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "Patient-first philosophy",
              "Personalized treatment plans",
              "Welcoming environment",
              "Clear communication",
            ].map((item) => (
              <div
                className="flex items-center gap-3 text-sm font-semibold text-heading"
                key={item}
              >
                <span className="grid size-6 place-items-center rounded-full bg-[#d6f3f1] text-[#087e8b]">
                  <Check className="size-3.5" />
                </span>
                {item}
              </div>
            ))}
          </div>
          <a
            href="#appointment"
            className="mt-9 inline-flex items-center rounded-full bg-[#173042] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#087e8b]"
          >
            More about our practice <ArrowRight className="ml-2 size-4" />
          </a>
        </div>
      </section>

      <section className="bg-[#173042] px-5 py-20 text-white lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
            <div>
              <p className="eyebrow text-[#76ddd4]">Why choose us</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
                A better kind of dental visit.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-white/65">
              From your first question to your next check-in, we are designing a
              care experience that feels clear, calm, and centered around you.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              [
                "01",
                "Personalized patient care",
                "Your goals and comfort guide every conversation.",
              ],
              [
                "02",
                "Comfortable visits",
                "A warm environment that helps you feel at ease.",
              ],
              [
                "03",
                "Clear guidance",
                "Understand your options without the jargon.",
              ],
              [
                "04",
                "Modern dentistry",
                "A considered approach to contemporary care.",
              ],
            ].map(([num, title, text], i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[.07] p-7 transition hover:-translate-y-1 hover:border-[#76ddd4]/50 hover:bg-white/[.11]"
              >
                <span className="absolute -right-3 -top-7 font-semibold text-[8rem] leading-none text-white/[.04]">
                  {num}
                </span>
                <span className="relative inline-flex size-10 items-center justify-center rounded-2xl bg-[#76ddd4]/15 text-sm font-semibold text-[#76ddd4]">
                  {num}
                </span>
                <h3 className="relative mt-10 text-xl font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="relative mt-3 text-sm leading-6 text-white/60">
                  {text}
                </p>
                <span className="relative mt-6 block h-px w-10 bg-[#76ddd4] transition-all group-hover:w-20" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="bg-white px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.78fr_1.22fr] lg:items-center">
          <div className="relative min-h-[430px] overflow-hidden rounded-[2.5rem] bg-[#d6f3f1] shadow-[0_24px_60px_rgba(23,48,66,0.1)]">
            <Image
                src="/clinic-team.png"
              alt="Patient feeling comfortable during a dental consultation"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 38vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#173042]/45 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/30 bg-white/90 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-[#d6f3f1] text-[#087e8b]">
                  <HeartHandshake className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-heading">
                    Care that feels human
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Comfort, clarity, and confidence at every step.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Your patient experience"
              title="Your comfort comes first."
              text="A simple, supportive path to getting the care and clarity you deserve."
            />
            <div className="mt-10 flex flex-col gap-3">
              {[
                [
                  "01",
                  "Schedule your visit",
                  "Request a time that works for you and tell us what you would like to discuss.",
                ],
                [
                  "02",
                  "Meet your care team",
                  "Start with a welcoming conversation focused on your needs and questions.",
                ],
                [
                  "03",
                  "Explore your care plan",
                  "Review options together and decide on the next step at your own pace.",
                ],
              ].map(([num, title, text]) => (
                <div
                  className="group flex gap-4 rounded-2xl border border-[#e3ecef] bg-[#fbfdfd] p-5 transition hover:-translate-y-0.5 hover:border-[#aadbd7] hover:shadow-[0_14px_30px_rgba(23,48,66,0.06)]"
                  key={num}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#d6f3f1] text-sm font-semibold text-[#087e8b] transition group-hover:bg-[#087e8b] group-hover:text-white">
                    {num}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-heading">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#eef9f7] px-5 py-20 lg:px-8 lg:py-28">
        <div className="absolute -left-24 top-16 size-72 rounded-full bg-white/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <p className="eyebrow">Patient stories</p>
            <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-[-0.04em] text-heading md:text-5xl">
              Smiles that tell our story.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-500">
              Real care is measured in the little moments: feeling heard,
              knowing what to expect, and leaving with more confidence.
            </p>
            <div className="relative mt-10 max-w-xl overflow-hidden rounded-[2rem] border border-white/80 bg-white p-7 shadow-[0_20px_55px_rgba(23,48,66,0.10)] sm:p-9">
              <div className="absolute right-6 top-5 flex gap-1 text-[#f1b96b]">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <span className="text-6xl leading-none text-[#76cfc8]">“</span>
              <p className="mt-2 max-w-lg text-2xl leading-9 tracking-tight text-heading">
                {testimonials[testimonial].quote}
              </p>
              <div className="mt-8 flex items-end justify-between gap-4 border-t border-[#e3ecef] pt-5">
                <div>
                  <p className="text-sm font-semibold text-heading">
                    {testimonials[testimonial].name}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {testimonials[testimonial].note}
                  </p>
                </div>
                <span className="rounded-full bg-[#eef9f7] px-3 py-1 text-[11px] font-semibold text-[#087e8b]">
                  Verified experience
                </span>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <button
                className="grid size-12 place-items-center rounded-full border border-[#c7dddc] bg-white text-heading shadow-sm transition hover:-translate-y-0.5 hover:border-[#087e8b] hover:text-[#087e8b]"
                onClick={() =>
                  setTestimonial(
                    (testimonial + testimonials.length - 1) %
                      testimonials.length,
                  )
                }
                aria-label="Previous patient story"
              >
                <ChevronLeft />
              </button>
              <button
                className="grid size-12 place-items-center rounded-full border border-[#c7dddc] bg-white text-heading shadow-sm transition hover:-translate-y-0.5 hover:border-[#087e8b] hover:text-[#087e8b]"
                onClick={() =>
                  setTestimonial((testimonial + 1) % testimonials.length)
                }
                aria-label="Next patient story"
              >
                <ChevronRight />
              </button>
              <div
                className="ml-2 flex gap-2"
                aria-label="Patient story selection"
              >
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTestimonial(i)}
                    aria-label={`View patient story ${i + 1}`}
                    aria-current={testimonial === i}
                    className={`size-2.5 rounded-full transition ${testimonial === i ? "bg-[#087e8b]" : "bg-[#b9d8d5] hover:bg-[#76cfc8]"}`}
                  />
                ))}
              </div>
              <span className="ml-auto text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                0{testimonial + 1} / 0{testimonials.length}
              </span>
            </div>
          </div>
          <div className="relative min-h-[390px] lg:min-h-[500px]">
            <div className="absolute inset-5 overflow-hidden rounded-[2.5rem] rounded-tl-[7rem] rounded-br-[7rem] bg-[#d3ebe7] shadow-[0_25px_60px_rgba(23,48,66,0.14)]">
              <Image
                src="/clinic-story-v2.png"
                alt="Smiling patient leaving a welcoming dental clinic"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="absolute bottom-0 left-0 rounded-2xl border border-white/70 bg-white/95 px-5 py-4 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#087e8b]">
                The Clinica difference
              </p>
              <p className="mt-1 text-sm font-semibold text-heading">
                Care you can feel good about.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="appointment" className="px-5 py-20 lg:px-8 lg:py-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#087e8b] p-8 text-white shadow-[0_24px_70px_rgba(8,126,139,0.22)] md:p-14 lg:p-16">
          <div className="absolute -right-20 -top-28 size-80 rounded-full border-[40px] border-white/10" />
          <div className="absolute bottom-[-5rem] right-28 size-48 rounded-full bg-[#76ddd4]/15 blur-2xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#d7fffb]">
                <HeartHandshake className="size-3.5" /> A thoughtful first step
              </div>
              <p className="eyebrow text-[#b5eeea]">Take the first step</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
                Ready for a healthier, happier smile?
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/75">
                Request an appointment with Clinica Dental of Texas. Start with
                a simple conversation about what you need and what matters most.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:hello@clinicadental.example"
                className="inline-flex items-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#075d68] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#effffc]"
              >
                Request an appointment <ArrowRight className="ml-2 size-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                Contact our team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-white px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <SectionHeading
            eyebrow="Good to know"
            title="Questions, answered."
            text="Helpful general guidance while we prepare the clinic's verified details."
          />
          <div className="flex flex-col gap-3">
            {faqs.map(([question, answer], i) => (
              <div className={`overflow-hidden rounded-2xl border transition-all ${activeFaq === i ? "border-[#aadbd7] bg-[#f5fbfa] shadow-[0_14px_32px_rgba(8,126,139,0.08)]" : "border-[#e3ecef] bg-[#fbfdfd] hover:border-[#c7e2df]"}`} key={question}>
                <button
                  type="button"
                  id={`faq-button-${i}`}
                  onClick={() => setActiveFaq(activeFaq === i ? -1 : i)}
                  className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-heading transition-colors hover:text-[#087e8b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#087e8b] sm:px-6 sm:text-lg"
                  aria-expanded={activeFaq === i}
                  aria-controls={`faq-panel-${i}`}
                >
                  <span className="flex min-w-0 items-center gap-3"><span className={`grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold ${activeFaq === i ? "bg-[#087e8b] text-white" : "bg-[#e2f6f3] text-[#087e8b]"}`}>0{i + 1}</span><span>{question}</span></span>
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full transition ${activeFaq === i ? "bg-[#087e8b] text-white" : "bg-white text-[#087e8b] shadow-sm"}`}><ChevronDown className={`size-4 transition-transform ${activeFaq === i ? "rotate-180" : ""}`} /></span>
                </button>
                <AnimatePresence initial={false}>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-[#dcefed] px-5 pb-5 pt-4 text-sm leading-7 text-slate-500 sm:px-6">
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="bg-[#173042] px-5 pb-8 pt-16 text-white lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/[0.07] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#76ddd4]">Ready when you are</p>
              <h2 className="mt-3 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">Let&apos;s make your next visit feel easier.</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-white/55">Have a question or want to request an appointment? Our team is here to help.</p>
            </div>
            <a href="#appointment" className="inline-flex w-fit shrink-0 items-center rounded-full bg-[#76ddd4] px-5 py-3 text-sm font-semibold text-[#173042] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76ddd4]">Book an appointment <ArrowRight className="ml-2 size-4" /></a>
          </div>
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-[#087e8b]">
                  <Sparkles className="size-5" />
                </span>
                <span className="font-semibold">{clinic.name}</span>
              </div>
              <p className="mt-5 max-w-xs text-sm leading-7 text-white/55">
                {clinic.tagline} Thoughtful dental care for families, adults,
                and every smile in between.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold">Quick links</h3>
              <div className="mt-5 flex flex-col gap-3 text-sm text-white/55">
                <a className="transition hover:translate-x-1 hover:text-white" href="#about">About us</a>
                <a className="transition hover:translate-x-1 hover:text-white" href="#services">Our services</a>
                <a className="transition hover:translate-x-1 hover:text-white" href="#experience">New patients</a>
                <a className="transition hover:translate-x-1 hover:text-white" href="#appointment">Book appointment</a>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold">Dental services</h3>
              <div className="mt-5 flex flex-col gap-3 text-sm text-white/55">
                <a className="transition hover:translate-x-1 hover:text-white" href="#services">General dentistry</a>
                <a className="transition hover:translate-x-1 hover:text-white" href="#services">Cosmetic dentistry</a>
                <a className="transition hover:translate-x-1 hover:text-white" href="#services">Clear aligners</a>
                <a className="transition hover:translate-x-1 hover:text-white" href="#services">Emergency care</a>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold">Contact</h3>
              <div className="mt-5 flex flex-col gap-3 text-sm text-white/55">
                <Link href="/contact" className="transition hover:text-[#76ddd4]">
                  Contact our team
                </Link>
                <span>{clinic.location}</span>
                <span>{clinic.phone}</span>
                <span>{clinic.email}</span>
                <span>{clinic.hours}</span>
              </div>
            </div>
          </div>
          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
            <span>© 2026 {clinic.name}. Demo content for review.</span>
            <div className="flex gap-5">
              <a href="#contact">Privacy policy</a>
              <a href="#contact">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
