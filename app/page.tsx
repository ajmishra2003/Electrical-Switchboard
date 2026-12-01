"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock,
  Flame,
  Home,
  Lightbulb,
  Phone,
  Plug,
  ShieldCheck,
  Zap,
} from "lucide-react";

const phone = "0401 421 541";
const phoneLink = "tel:+61401421541";

const services = [
  {
    icon: Zap,
    title: "Switchboard Upgrades",
    description:
      "Upgrade outdated electrical switchboards with modern components designed to improve safety and reliability.",
  },
  {
    icon: ShieldCheck,
    title: "Safety Switch Installation",
    description:
      "Install safety switches to help protect your household from electrical faults and reduce the risk of electric shock.",
  },
  {
    icon: Plug,
    title: "Electrical Repairs",
    description:
      "Get help with electrical faults, damaged fittings, power issues and other electrical repairs.",
  },
  {
    icon: Home,
    title: "Residential Electrical",
    description:
      "Electrical services for homes, renovations, upgrades and general residential electrical requirements.",
  },
  {
    icon: Building2,
    title: "Commercial Electrical",
    description:
      "Electrical installation, maintenance and repair services for commercial properties and workplaces.",
  },
  {
    icon: Lightbulb,
    title: "Lighting & Power",
    description:
      "Lighting installations, power points and electrical improvements for your property.",
  },
];

const warningSigns = [
  "Your switchboard has ceramic fuses",
  "Circuit breakers trip frequently",
  "Lights flicker or dim unexpectedly",
  "You notice a burning smell near the switchboard",
  "Your electrical system is old or outdated",
  "Your home does not have safety switches",
];

const benefits = [
  "Improved electrical safety",
  "Better protection against electrical faults",
  "Support for modern electrical appliances",
  "Reduced risk associated with outdated equipment",
  "A more reliable electrical system",
  "Professional installation and workmanship",
];

const process = [
  {
    number: "01",
    title: "Get in Touch",
    description:
      "Contact our team and tell us about your switchboard or electrical requirements.",
  },
  {
    number: "02",
    title: "Assessment",
    description:
      "We discuss your requirements and arrange an assessment where needed.",
  },
  {
    number: "03",
    title: "Receive a Quote",
    description:
      "You receive information about the recommended work and associated costs.",
  },
  {
    number: "04",
    title: "Professional Service",
    description:
      "Once approved, the agreed electrical work is completed by a qualified professional.",
  },
];

const areas = [
  "Sydney CBD",
  "Western Sydney",
  "Inner West",
  "Eastern Suburbs",
  "North Sydney",
  "South Sydney",
  "Hills District",
];

const faqs = [
  {
    question: "When should I upgrade my electrical switchboard?",
    answer:
      "You may need an upgrade if your switchboard has old ceramic fuses, frequently tripping breakers, no safety switches or cannot support your property's electrical requirements. An electrician can assess your existing installation.",
  },
  {
    question: "How long does a switchboard upgrade take?",
    answer:
      "The time required depends on the condition of your existing switchboard, the property's electrical setup and the work involved. Your electrician can provide a more accurate timeframe after assessing the installation.",
  },
  {
    question: "Do I need safety switches?",
    answer:
      "Safety switches provide important protection by monitoring electrical circuits and disconnecting power when certain faults are detected. An electrician can advise on the appropriate protection for your property.",
  },
  {
    question: "Do you provide residential and commercial services?",
    answer:
      "Yes. Prime Spark Electrical provides electrical services for residential and commercial properties across its service areas.",
  },
  {
    question: "Which areas do you service?",
    answer:
      "Service areas include Sydney CBD, Western Sydney, Inner West, Eastern Suburbs, North Sydney, South Sydney and the Hills District.",
  },
  {
    question: "How can I request a quote?",
    answer:
      "You can call the team directly or complete the callback form on this page with your contact details and a brief description of the work required.",
  },
];

function CallbackForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center text-[#05070C] shadow-2xl sm:p-10">
        <CheckCircle2 className="mx-auto text-[#007DE3]" size={64} />
        <h3 className="mt-5 text-2xl font-black">Thank You!</h3>
        <p className="mt-3 leading-7 text-gray-600">
          Your demo form has been submitted successfully.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          This is a demonstration only. No information has been sent or stored.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 rounded-lg bg-[#007DE3] px-6 py-3 font-bold text-white transition hover:bg-[#0065B8]"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-7 text-[#05070C] shadow-2xl sm:p-9">
      <div className="mb-7">
        <p className="text-sm font-bold uppercase tracking-[3px] text-[#007DE3]">
          Get Started
        </p>
        <h3 className="mt-2 text-2xl font-black sm:text-3xl">
          Request a Callback
        </h3>
        <p className="mt-3 text-sm leading-6 text-gray-500">
          Tell us about your electrical requirements.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-bold">Full Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#007DE3] focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#007DE3] focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#007DE3] focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold">Suburb *</label>
          <input
            type="text"
            name="suburb"
            placeholder="Enter your suburb"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#007DE3] focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold">
            Service Required *
          </label>
          <select
            name="service"
            required
            defaultValue=""
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-600 outline-none transition focus:border-[#007DE3] focus:ring-2 focus:ring-blue-100"
          >
            <option value="" disabled>
              Select a service
            </option>
            <option>Switchboard Upgrade</option>
            <option>Safety Switch Installation</option>
            <option>Electrical Repairs</option>
            <option>Residential Electrical</option>
            <option>Commercial Electrical</option>
            <option>ASP Level 2 Services</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold">Your Message</label>
          <textarea
            name="message"
            rows={4}
            placeholder="Tell us more about your requirements..."
            className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#007DE3] focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#007DE3] px-6 py-4 font-bold text-white transition hover:bg-[#0065B8]"
        >
          Submit Request
          <ArrowRight size={19} />
        </button>

        <p className="text-center text-xs text-gray-400">
          Demo form only. No information will be sent or stored.
        </p>
      </form>
    </div>
  );
}

export default function HomePage() {
  useEffect(() => {
    const revealItems = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main section:not(#home) .mx-auto > *, main section:not(#home) .mx-auto > .grid > *, main section:not(#home) .mx-auto > * > .grid > *",
      ),
    );

    if (!("IntersectionObserver" in window)) {
      return;
    }

    document.documentElement.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );

    revealItems.forEach((item) => {
      const siblingIndex = Array.from(item.parentElement?.children ?? []).indexOf(
        item,
      );
      item.classList.add("scroll-reveal");
      item.style.setProperty(
        "--reveal-delay",
        `${Math.min(siblingIndex, 5) * 90}ms`,
      );
      observer.observe(item);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return (
    <main className="overflow-hidden bg-white text-[#05070C]">

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[680px] items-center bg-[#05070C] text-white"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="Professional electrician working on electrical equipment"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/40" />
          <div
            aria-hidden="true"
            className="hero-glow absolute -right-36 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#007DE3]/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-48 left-1/3 h-[24rem] w-[24rem] rounded-full bg-[#FCAA2B]/10 blur-[100px]"
          />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center">
          <div className="hero-copy">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#007DE3]/50 bg-[#007DE3]/10 px-4 py-2 text-sm font-semibold text-blue-200 backdrop-blur-sm">
              <Zap size={16} className="text-[#FCAA2B]" />
              Electrical Services Across Sydney
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
              Reliable
              <span className="text-[#007DE3]"> switchboard </span>
              upgrades & electrical services
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Keep your property safe and ready for modern electrical demands
              with professional electrical services from Prime Spark Electrical.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="cta-shine inline-flex items-center justify-center gap-3 rounded-lg bg-[#007DE3] px-7 py-4 font-bold text-white shadow-lg shadow-[#007DE3]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#0065B8] hover:shadow-xl hover:shadow-[#007DE3]/25"
              >
                Request a Free Quote
                <ArrowRight size={19} />
              </a>

              <a
                href={phoneLink}
                className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#05070C]"
              >
                <Phone size={19} />
                {phone}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm text-gray-300">
              <span className="flex items-center gap-2">
                <ShieldCheck className="text-[#FCAA2B]" size={18} />
                Licensed & Insured
              </span>
              <span className="flex items-center gap-2">
                <Clock className="text-[#FCAA2B]" size={18} />
                24/7 Emergency Service
              </span>
              <span className="flex items-center gap-2">
                <Award className="text-[#FCAA2B]" size={18} />
                ASP Level 2 Accredited
              </span>
            </div>
          </div>

          <div className="hero-visual hidden lg:block">
            <div className="relative ml-auto max-w-md rounded-2xl border border-white/20 bg-white/10 p-3 shadow-2xl shadow-black/30 backdrop-blur-md">
              <div className="absolute -right-5 -top-5 z-10 flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#05070C] bg-[#FCAA2B] text-[#05070C] shadow-lg">
                <Zap size={28} fill="currentColor" />
              </div>
              <Image
                src="/images/hero.jpg"
                alt="Electrical switchboard equipment"
                width={900}
                height={700}
                sizes="(max-width: 1024px) 100vw, 450px"
                className="h-[390px] w-full rounded-xl object-cover"
              />
              <div className="p-5">
                <p className="text-xl font-bold">
                  Professional Electrical Solutions
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-300">
                  Electrical services for residential and commercial properties
                  across Sydney.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-gray-100 bg-white py-6 text-[#05070C]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-6 md:grid-cols-4">
          {[
            "24/7 Emergency Service",
            "Licensed & Insured",
            "10+ Years Experience",
            "ASP Level 2 Accredited",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#F5F8FC] px-3 py-4 font-bold"
            >
              <BadgeCheck className="shrink-0 text-[#007DE3]" size={20} />
              <span className="text-xs sm:text-sm">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 sm:py-24" id="about">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div className="relative isolate m-2">
            <div
              aria-hidden="true"
              className="absolute -inset-x-2 -bottom-2 -top-3 -z-10 -rotate-2 rounded-[1.75rem] border-2 border-[#007DE3]/30"
            />
            <Image
              src="/images/about.jpg"
              alt="Electrician completing electrical installation"
              width={1000}
              height={800}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-[420px] w-full rounded-2xl object-cover shadow-xl"
            />
            <div className="absolute -bottom-6 -right-4 rounded-xl bg-[#FCAA2B] p-6 text-[#05070C] shadow-xl sm:right-6">
              <p className="text-3xl font-black">10+</p>
              <p className="text-sm font-bold">Years Experience</p>
            </div>
          </div>

          <div>
            <p className="section-kicker font-bold uppercase tracking-[3px] text-[#007DE3]">
              About Prime Spark
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
              Electrical Solutions You Can Rely On
            </h2>
            <p className="mt-6 leading-8 text-gray-600">
              Your electrical system plays an important role in keeping your
              home or business operating safely. Prime Spark Electrical
              provides electrical services designed around your property&apos;s
              requirements.
            </p>
            <p className="mt-4 leading-8 text-gray-600">
              From switchboard upgrades and safety switch installations to
              general electrical work, our focus is on professional service,
              clear communication and reliable workmanship.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                "Professional workmanship",
                "Residential & commercial",
                "Safety-focused solutions",
                "Sydney service coverage",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="shrink-0 text-[#007DE3]" size={20} />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#05070C] px-7 py-4 font-bold text-white transition hover:bg-[#007DE3]"
            >
              Talk to Our Team
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* WARNING SIGNS */}
      <section id="warning-signs" className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker font-bold uppercase tracking-[3px] text-[#007DE3]">
              Know the Warning Signs
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Does Your Switchboard Need an Upgrade?
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              An outdated or faulty switchboard can create electrical safety
              concerns. Look out for these common warning signs.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {warningSigns.map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#007DE3]/40 hover:shadow-lg"
              >
                <div className="rounded-lg bg-orange-100 p-3 text-orange-600">
                  <Flame size={22} />
                </div>
                <p className="font-semibold leading-7">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker font-bold uppercase tracking-[3px] text-[#007DE3]">
              What We Do
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Our Electrical Services
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Electrical solutions for residential and commercial properties
              across Sydney.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              const isFeatured = service.title === "Switchboard Upgrades";

              return (
                <div
                  key={service.title}
                  className={`group rounded-2xl border border-gray-200/80 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#007DE3] hover:shadow-xl sm:p-8 ${
                    isFeatured
                      ? "service-feature border-transparent bg-gradient-to-br from-[#05070C] to-[#10243B] text-white"
                      : ""
                  }`}
                >
                  <div
                    className={`inline-flex rounded-xl p-4 transition ${
                      isFeatured
                        ? "bg-[#FCAA2B]/15 text-[#FCAA2B] group-hover:bg-[#FCAA2B] group-hover:text-[#05070C]"
                        : "bg-blue-50 text-[#007DE3] group-hover:bg-[#007DE3] group-hover:text-white"
                    }`}
                  >
                    <Icon size={29} />
                  </div>
                  <h3 className="mt-6 text-xl font-black">{service.title}</h3>
                  <p
                    className={`mt-4 leading-7 ${
                      isFeatured ? "text-white/70" : "text-gray-600"
                    }`}
                  >
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className={`mt-6 inline-flex items-center gap-2 font-bold ${
                      isFeatured ? "text-[#FCAA2B]" : "text-[#007DE3]"
                    }`}
                  >
                    Enquire Now
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEVEL 2 */}
      <section id="level-two" className="section-dark bg-[#05070C] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="section-kicker font-bold uppercase tracking-[3px] text-[#FCAA2B]">
              Specialist Electrical Services
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
              ASP Level 2 Electrical Services
            </h2>
            <p className="mt-6 leading-8 text-gray-300">
              Need specialist electrical work involving your property&apos;s
              connection to the electricity network? Speak with the team
              about your requirements and the appropriate Level 2 services.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Electrical service connection requirements",
                "Metering and related electrical work",
                "Overhead and underground service work",
                "Electrical supply and connection enquiries",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="shrink-0 text-[#FCAA2B]" size={21} />
                  <span className="text-gray-200">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#FCAA2B] px-7 py-4 font-bold text-[#05070C] transition hover:bg-white"
            >
              Enquire About Level 2 Services
              <ArrowRight size={18} />
            </a>
          </div>

          <Image
            src="/images/three.jpg"
            alt="Electrical equipment and wiring"
            width={1000}
            height={800}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="h-[360px] w-full rounded-2xl object-cover shadow-2xl shadow-black/30 sm:h-[420px]"
          />
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div className="relative">
            <Image
              src="/images/light.jpg"
              alt="Electrical professional inspecting equipment"
              width={1000}
              height={800}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-[360px] w-full rounded-2xl object-cover shadow-xl sm:h-[420px]"
            />
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-xl sm:left-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#007DE3]/10 text-[#007DE3]">
                <ShieldCheck size={23} />
              </span>
              <span>
                <span className="block text-sm font-black text-[#05070C]">
                  Safety comes first
                </span>
                <span className="mt-1 block text-xs text-gray-500">
                  Thoughtful, professional service
                </span>
              </span>
            </div>
          </div>

          <div>
            <p className="section-kicker font-bold uppercase tracking-[3px] text-[#007DE3]">
              The Benefits
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Why Consider a Switchboard Upgrade?
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              A suitable, modern switchboard can help improve the safety and
              functionality of your electrical installation.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {benefits.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-1 shrink-0 text-[#007DE3]"
                  />
                  <p className="font-semibold leading-7">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="bg-[#F5F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker font-bold uppercase tracking-[3px] text-[#007DE3]">
              How It Works
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Our Simple Process
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              From your first enquiry to the completion of your electrical
              work, we keep the process straightforward.
            </p>
          </div>

          <div className="process-grid relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div
                key={item.number}
                className="relative z-10 rounded-2xl border border-gray-200/80 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#007DE3]/40 hover:shadow-lg"
              >
                <p className="grid h-13 w-13 place-items-center rounded-2xl bg-[#007DE3]/10 text-xl font-black text-[#007DE3]">
                  {item.number}
                </p>
                <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                <p className="mt-4 leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker font-bold uppercase tracking-[3px] text-[#007DE3]">
              Why Prime Spark
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Electrical Service with Your Needs in Mind
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              We aim to make arranging electrical work straightforward, with
              a focus on communication, safety and professional service.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Safety Focused",
                text: "Electrical work approached with safety and compliance in mind.",
              },
              {
                icon: Award,
                title: "Professional Workmanship",
                text: "A focus on quality workmanship and suitable electrical solutions.",
              },
              {
                icon: Clock,
                title: "Emergency Enquiries",
                text: "A team available for emergency service enquiries.",
              },
              {
                icon: Building2,
                title: "Residential & Commercial",
                text: "Services for homes, businesses and other properties.",
              },
              {
                icon: CheckCircle2,
                title: "Clear Communication",
                text: "Understand the proposed work and next steps before proceeding.",
              },
              {
                icon: Zap,
                title: "Range of Services",
                text: "Support for switchboards, repairs, installations and more.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-200/80 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#007DE3] hover:shadow-lg"
                >
                  <Icon
                    className="rounded-2xl bg-[#007DE3]/[0.07] p-3 text-[#007DE3]"
                    size={58}
                  />
                  <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                  <p className="mt-3 leading-7 text-gray-600">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section id="service-areas" className="section-dark bg-[#05070C] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="section-kicker font-bold uppercase tracking-[3px] text-[#FCAA2B]">
              Where We Work
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Electrical Services Across Sydney
            </h2>
            <p className="mt-5 leading-8 text-gray-300">
              Prime Spark Electrical services a range of suburbs and
              surrounding areas across Greater Sydney. Contact the team to
              check availability in your location.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-4">
              {areas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-[#FCAA2B]/50 hover:bg-white/[0.08]"
                >
                  <CheckCircle2 className="shrink-0 text-[#FCAA2B]" size={19} />
                  <span className="font-semibold">{area}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[360px] overflow-hidden rounded-3xl border border-white/10 sm:h-[430px]">
            <Image
              src="/images/cta.jpg"
              alt="Sydney city skyline"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="rounded-2xl object-cover"
            />
            <div className="absolute inset-0 flex items-end rounded-2xl bg-gradient-to-t from-[#05070C]/90 via-[#05070C]/10 to-transparent p-8">
              <div>
                <p className="text-2xl font-black">Greater Sydney</p>
                <p className="mt-2 text-gray-200">
                  Contact us to discuss your location and electrical needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className="section-kicker font-bold uppercase tracking-[3px] text-[#007DE3]">
              Have Questions?
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm transition hover:border-[#007DE3]/50 hover:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold">
                  {faq.question}
                  <span className="text-2xl text-[#007DE3] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-5 leading-8 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-dark bg-[#05070C] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div>
            <p className="section-kicker font-bold uppercase tracking-[3px] text-[#FCAA2B]">
              Get in Touch
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              Need an Electrician?
              <span className="text-[#007DE3]"> Let&apos;s Talk.</span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-300">
              Whether you need a switchboard upgrade, electrical repairs or
              another electrical service, get in touch with Prime Spark
              Electrical to discuss your requirements.
            </p>

            <a
              href={phoneLink}
              className="mt-9 inline-flex items-center gap-4 rounded-xl bg-[#007DE3] px-7 py-5 transition hover:bg-[#0065B8]"
            >
              <Phone size={27} />
              <span>
                <span className="block text-sm text-blue-100">
                  Call Our Team
                </span>
                <span className="text-xl font-black">{phone}</span>
              </span>
            </a>

            <div className="mt-9 space-y-4 text-gray-300">
              <p className="flex items-center gap-3">
                <Clock className="text-[#FCAA2B]" size={20} />
                24/7 Emergency Service
              </p>
              <p className="flex items-center gap-3">
                <ShieldCheck className="text-[#FCAA2B]" size={20} />
                Licensed & Insured
              </p>
              <p className="flex items-center gap-3">
                <Award className="text-[#FCAA2B]" size={20} />
                ASP Level 2 Accredited
              </p>
            </div>
          </div>

          <CallbackForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#030407] py-12 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <a
                href="#home"
                aria-label="Prime Spark Electrical home"
                className="inline-flex items-center"
              >
                <Image
                  src="/images/logo.png"
                  alt="Prime Spark Electrical"
                  width={220}
                  height={75}
                  className="h-16 w-auto object-contain"
                />
              </a>
              <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
                Electrical services and switchboard upgrades for residential
                and commercial properties across Sydney.
              </p>
            </div>

            <div>
              <h3 className="font-black">Quick Links</h3>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-gray-400">
                <a href="#home" className="hover:text-white">Home</a>
                <a href="#about" className="hover:text-white">About Us</a>
                <a href="#services" className="hover:text-white">Services</a>
                <a href="#why-us" className="hover:text-white">Why Choose Us</a>
                <a href="#service-areas" className="hover:text-white">Service Areas</a>
                <a href="#faqs" className="hover:text-white">FAQs</a>
                <a href="#contact" className="hover:text-white">Contact</a>
              </div>
            </div>

            <div>
              <h3 className="font-black">Contact Us</h3>
              <a
                href={phoneLink}
                className="mt-5 block text-gray-400 transition hover:text-white"
              >
                {phone}
              </a>
              <a
                href="mailto:info@primesparkelectrical.com.au"
                className="mt-3 block break-all text-gray-400 transition hover:text-white"
              >
                info@primesparkelectrical.com.au
              </a>
              <p className="mt-3 text-sm text-gray-400">
                Greater Sydney, Australia
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-7 text-center text-sm text-gray-500">
            © Prime Spark Electrical. All rights reserved.
          </div>
        </div>
      </footer>

      {/* MOBILE CALL BUTTON */}
      <a
        href={phoneLink}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-[#FCAA2B] px-5 py-4 font-black text-[#05070C] shadow-2xl transition hover:bg-white md:hidden"
      >
        <Phone size={19} />
        Call Now
      </a>
    </main>
  );
}
