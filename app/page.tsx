"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Zap,
  House,
  Building2,
  Factory,
  Wind,
  CheckCircle2,
  ShieldCheck,
  Users,
  Clock3,
  ChevronRight,
  Send,
} from "lucide-react";

const PHONE = "+61417674106";
const PHONE_DISPLAY = "+61 417 674 106";
const EMAIL = "matt.crust@enviouselectrical.com.au";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    number: "01",
    title: "Residential Electrical",
    description:
      "Electrical solutions for homes, renovations and residential projects.",
    icon: House,
  },
  {
    number: "02",
    title: "Commercial Electrical",
    description:
      "Professional electrical services for commercial spaces and businesses.",
    icon: Building2,
  },
  {
    number: "03",
    title: "Industrial Electrical",
    description:
      "Electrical solutions for industrial environments and larger projects.",
    icon: Factory,
  },
  {
    number: "04",
    title: "Air Conditioning",
    description:
      "Air conditioning solutions for residential and commercial spaces.",
    icon: Wind,
  },
];

const credentials = [
  {
    title: "Electrical Contractors",
    number: "81143",
  },
  {
    title: "ARTICK Licence",
    number: "L124652",
  },
  {
    title: "TITAB Cablers",
    number: "T38512",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#103D4A]">
      {/* NAVIGATION */}

      <header className="fixed top-0 z-50 w-full border-b border-[#E7F2F4] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[82px] max-w-[1400px] items-center justify-between px-5 md:px-10 lg:px-16">
          <a href="#home" className="flex items-center gap-3">
            <Image
              src="/images/logo.webp"
              alt="Envious Electrical logo"
              width={55}
              height={55}
              priority
              className="h-12 w-12 object-contain"
            />
            <div className="leading-tight">
              <span className="block text-xl font-extrabold tracking-tight text-[#103D4A]">
                ENVIOUS
              </span>
              <span className="text-[10px] font-bold tracking-[0.25em] text-[#01B9D1]">
                ELECTRICAL & AIR
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-semibold text-[#54717A] transition hover:text-[#01B9D1]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={`tel:${PHONE}`}
            className="hidden items-center gap-2 rounded-full bg-[#01B9D1] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#01B9D1]/20 transition hover:-translate-y-1 hover:bg-[#00A7BF] lg:flex"
          >
            <Phone size={16} />
            Call Us
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            className="rounded-xl bg-[#EAF9FB] p-3 text-[#103D4A] lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-[#E7F2F4] bg-white lg:hidden"
            >
              <div className="flex flex-col gap-1 px-5 py-5">
                {navigation.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-4 py-3 font-semibold text-[#103D4A] hover:bg-[#EFFBFC]"
                  >
                    {item.label}
                  </a>
                ))}

                <a
                  href={`tel:${PHONE}`}
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#01B9D1] p-4 font-bold text-white"
                >
                  <Phone size={17} />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}

      <section
        id="home"
        className="relative scroll-mt-20 overflow-hidden bg-[#F0FAFC] pt-32 pb-20 md:pt-44 md:pb-28"
      >
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border-[80px] border-[#01B9D1]/[0.04]" />

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="relative z-10"
          >
            <motion.div variants={fadeUp}>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#BCEBF1] bg-white px-4 py-2 text-xs font-bold tracking-wider text-[#01A9C0]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#01B9D1]" />
                FAMILY OWNED · SOUTH EAST QUEENSLAND
              </div>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="max-w-[650px] text-[46px] leading-[1.08] font-extrabold tracking-[-0.055em] text-[#103D4A] sm:text-6xl lg:text-[76px]"
            >
              Powering your world.
              <span className="mt-2 block text-[#01B9D1]">
                The Envious way.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-[510px] text-base leading-8 text-[#64818A] md:text-lg"
            >
              From residential homes to commercial and industrial projects,
              Envious Electrical delivers electrical solutions across South East
              Queensland.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="group flex items-center gap-3 rounded-full bg-[#01B9D1] px-7 py-4 font-bold text-white shadow-xl shadow-[#01B9D1]/20 transition hover:-translate-y-1 hover:bg-[#009EB6]"
              >
                Get in Touch
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </a>

              <a
                href="#services"
                className="flex items-center gap-2 rounded-full border border-[#B7DCE1] bg-white px-7 py-4 font-bold text-[#103D4A] transition hover:border-[#01B9D1] hover:text-[#01AFC7]"
              >
                Explore Services
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-12 flex flex-wrap items-center gap-7 border-t border-[#DCEEF1] pt-7"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-[#01B9D1] shadow-sm">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#103D4A]">Licensed</p>
                  <p className="text-xs text-[#79939B]">
                    Electrical contractors
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-[#01B9D1] shadow-sm">
                  <Users size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#103D4A]">
                    Family Owned
                  </p>
                  <p className="text-xs text-[#79939B]">Local business</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* HERO IMAGE */}

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -right-5 -bottom-5 h-2/3 w-2/3 rounded-[35px] bg-[#01B9D1]/15" />

            <div className="relative overflow-hidden rounded-[28px] border-[7px] border-white shadow-2xl shadow-[#103D4A]/10">
              <Image
                src="/images/van.webp"
                alt="Envious Electrical work van at a residential project"
                width={1000}
                height={750}
                priority
                className="h-[340px] w-full object-cover sm:h-[440px] lg:h-[510px]"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082C38]/80 via-[#082C38]/20 to-transparent p-7 pt-24">
                <p className="text-sm font-semibold tracking-wider text-white/75">
                  ENVIOUS ELECTRICAL & AIR
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                  Local expertise. Quality work.
                </h2>
              </div>
            </div>

            <div className="absolute -left-5 top-10 hidden items-center gap-3 rounded-2xl border border-[#E4F2F4] bg-white p-4 shadow-xl md:flex">
              <div className="rounded-xl bg-[#E6F9FB] p-3 text-[#01B9D1]">
                <Zap size={25} fill="currentColor" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#103D4A]">
                  Electrical
                </p>
                <p className="text-xs text-[#79939B]">
                  Residential · Commercial
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST STRIP */}

      <section className="border-y border-[#EAF3F5] bg-white py-8">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-7 px-5 text-center md:grid-cols-4 md:px-10">
          {[
            "Family Owned Business",
            "Licensed Contractors",
            "South East Queensland",
            "Residential & Commercial",
          ].map((item, i) => (
            <div
              key={item}
              className="flex items-center justify-center gap-2 text-xs font-bold text-[#54717A] sm:text-sm"
            >
              <CheckCircle2 size={17} className="shrink-0 text-[#01B9D1]" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}

      <section
        id="services"
        className="scroll-mt-24 bg-white px-5 py-24 md:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-[1250px]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto mb-14 max-w-[650px] text-center"
          >
            <span className="text-xs font-extrabold tracking-[0.25em] text-[#01B9D1]">
              WHAT WE DO
            </span>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#103D4A] md:text-5xl">
              Electrical solutions for every project.
            </h2>

            <p className="mt-5 leading-8 text-[#79939B]">
              From homes to larger commercial environments, explore the
              electrical services offered by Envious Electrical.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  variants={fadeUp}
                  className="group relative overflow-hidden rounded-2xl border border-[#E6F1F3] bg-[#F8FCFD] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#A5E6EE] hover:bg-white hover:shadow-xl hover:shadow-[#01B9D1]/10"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl bg-[#E4F9FB] p-4 text-[#01B9D1] transition group-hover:bg-[#01B9D1] group-hover:text-white">
                      <Icon size={27} />
                    </div>

                    <span className="text-sm font-bold text-[#B5D1D7]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-extrabold text-[#103D4A]">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-[75px] text-sm leading-7 text-[#79939B]">
                    {service.description}
                  </p>

                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#01AFC7] transition group-hover:gap-3"
                  >
                    Enquire now
                    <ArrowRight size={16} />
                  </a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* VIDEO SHOWCASE */}

      <section
        id="projects"
        className="relative scroll-mt-24 overflow-hidden bg-[#082F3B]"
      >
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/van.webp"
            className="h-full w-full object-cover opacity-50"
          >
            <source src="/videos/video.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#062D39]/95 via-[#062D39]/80 to-[#062D39]/50" />

        <div className="relative mx-auto flex min-h-[470px] max-w-[1250px] items-center px-5 py-24 md:px-10 lg:px-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-[700px]"
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-extrabold tracking-[0.3em] text-[#01C1D9]"
            >
              QUALITY IN EVERY PROJECT
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-white md:text-6xl"
            >
              Good work speaks
              <span className="text-[#01C1D9]"> for itself.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-[550px] text-base leading-8 text-white/70 md:text-lg"
            >
              Every project is an opportunity to deliver quality electrical
              solutions. Take a closer look at the work behind Envious
              Electrical.
            </motion.p>

            <motion.a
              variants={fadeUp}
              href="#contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#01B9D1] px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#103D4A]"
            >
              Discuss Your Project
              <ArrowUpRight size={19} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}

      <section
        id="about"
        className="scroll-mt-24 bg-[#F0FAFC] px-5 py-24 md:px-10 lg:px-16"
      >
        <div className="mx-auto grid max-w-[1250px] items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[25px] shadow-xl">
              <Image
                src="/images/van.webp"
                alt="Envious Electrical branded work vehicle"
                width={1000}
                height={750}
                className="h-[350px] w-full object-cover md:h-[470px]"
              />
            </div>

            <div className="absolute -bottom-7 -right-3 rounded-2xl bg-white p-5 shadow-xl md:-right-7 md:p-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#E4F9FB] p-3 text-[#01B9D1]">
                  <Users size={27} />
                </div>
                <div>
                  <p className="font-extrabold text-[#103D4A]">Family Owned</p>
                  <p className="text-xs text-[#79939B]">
                    Local Queensland Business
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-extrabold tracking-[0.25em] text-[#01B9D1]"
            >
              GET TO KNOW US
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-4xl leading-tight font-extrabold tracking-tight text-[#103D4A] md:text-5xl"
            >
              A local business with a focus on quality.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 leading-8 text-[#64818A]"
            >
              Envious Electrical is a family-owned business operating throughout
              South East Queensland.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 leading-8 text-[#64818A]"
            >
              With services spanning residential, commercial and industrial
              electrical work, the team works across a variety of projects.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 space-y-4">
              {[
                "Family-owned electrical business",
                "Residential, commercial and industrial",
                "Operating across South East Queensland",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={19} className="shrink-0 text-[#01B9D1]" />
                  <span className="text-sm font-semibold text-[#365D68]">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.a
              variants={fadeUp}
              href="#contact"
              className="mt-10 inline-flex items-center gap-3 font-bold text-[#01AFC7] transition hover:gap-5"
            >
              Get in touch with us
              <ArrowRight size={19} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* LICENCES */}

      <section className="bg-white px-5 py-20 md:px-10 lg:px-16">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-12 text-center">
            <span className="text-xs font-extrabold tracking-[0.25em] text-[#01B9D1]">
              PROFESSIONAL CREDENTIALS
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#103D4A] md:text-4xl">
              Licensed and registered.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#79939B]">
              Envious Electrical's listed industry licences and registrations.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {credentials.map((item) => (
              <div
                key={item.number}
                className="flex items-center gap-5 rounded-2xl border border-[#E6F1F3] bg-[#F8FCFD] p-6"
              >
                <div className="rounded-xl bg-[#E4F9FB] p-4 text-[#01B9D1]">
                  <ShieldCheck size={27} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#79939B]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold tracking-wide text-[#103D4A]">
                    {item.number}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}

      <section
        id="contact"
        className="scroll-mt-24 bg-[#F0FAFC] px-5 py-24 md:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-[#01B9D1] shadow-2xl shadow-[#01B9D1]/15">
          <div className="relative grid gap-12 p-8 md:p-14 lg:grid-cols-[1.1fr_0.9fr] lg:p-16">
            <div className="pointer-events-none absolute -right-24 -top-32 h-[400px] w-[400px] rounded-full border-[65px] border-white/[0.09]" />

            <div className="relative z-10">
              <span className="text-xs font-extrabold tracking-[0.25em] text-white/75">
                LET'S TALK
              </span>

              <h2 className="mt-5 max-w-[600px] text-4xl leading-tight font-extrabold tracking-tight text-white md:text-6xl">
                Have a project in mind?
              </h2>

              <p className="mt-6 max-w-[480px] leading-8 text-white/80">
                Get in touch with Envious Electrical to discuss your next
                residential, commercial or industrial project.
              </p>

              <a
                href={`tel:${PHONE}`}
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-extrabold text-[#01AFC7] shadow-lg transition hover:-translate-y-1 hover:bg-[#103D4A] hover:text-white"
              >
                <Phone size={18} />
                Call {PHONE_DISPLAY}
              </a>
            </div>

            <div className="relative z-10 flex flex-col justify-center gap-5 rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-sm md:p-9">
              <h3 className="text-2xl font-extrabold text-white">
                Contact Envious
              </h3>

              <a
                href={`tel:${PHONE}`}
                className="group flex items-center gap-4 rounded-xl p-3 transition hover:bg-white/10"
              >
                <div className="rounded-xl bg-white/20 p-3 text-white">
                  <Phone size={21} />
                </div>
                <div>
                  <p className="text-xs text-white/65">Give us a call</p>
                  <p className="mt-1 font-bold text-white">{PHONE_DISPLAY}</p>
                </div>
                <ChevronRight className="ml-auto text-white/70 transition group-hover:translate-x-1" />
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="group flex items-center gap-4 rounded-xl p-3 transition hover:bg-white/10"
              >
                <div className="rounded-xl bg-white/20 p-3 text-white">
                  <Mail size={21} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-white/65">Send an email</p>
                  <p className="mt-1 break-all text-sm font-bold text-white">
                    {EMAIL}
                  </p>
                </div>
                <ChevronRight className="ml-auto shrink-0 text-white/70 transition group-hover:translate-x-1" />
              </a>

              <div className="flex items-center gap-4 rounded-xl p-3">
                <div className="rounded-xl bg-white/20 p-3 text-white">
                  <MapPin size={21} />
                </div>
                <div>
                  <p className="text-xs text-white/65">Service area</p>
                  <p className="mt-1 font-bold text-white">
                    South East Queensland
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bg-[#082F3B] px-5 pt-16 pb-8 text-white md:px-10 lg:px-16">
        <div className="mx-auto max-w-[1250px]">
          <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/logo.webp"
                  alt="Envious Electrical"
                  width={55}
                  height={55}
                  className="h-12 w-12 object-contain"
                />
                <div>
                  <p className="text-xl font-extrabold">ENVIOUS</p>
                  <p className="text-[10px] font-bold tracking-[0.25em] text-[#01B9D1]">
                    ELECTRICAL & AIR
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-[320px] text-sm leading-7 text-white/55">
                A family-owned electrical business operating throughout South
                East Queensland.
              </p>
            </div>

            <div>
              <h3 className="mb-5 font-bold text-white">Quick Links</h3>

              <div className="grid grid-cols-2 gap-4">
                {navigation.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-sm text-white/55 transition hover:text-[#01B9D1]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-5 font-bold text-white">Get in Touch</h3>

              <div className="space-y-4">
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center gap-3 text-sm text-white/65 transition hover:text-[#01B9D1]"
                >
                  <Phone size={17} />
                  {PHONE_DISPLAY}
                </a>

                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3 break-all text-sm text-white/65 transition hover:text-[#01B9D1]"
                >
                  <Mail size={17} />
                  {EMAIL}
                </a>

                <div className="flex items-center gap-3 text-sm text-white/65">
                  <MapPin size={17} />
                  South East Queensland
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 pt-8 text-xs text-white/40 md:flex-row">
            {/* <p>
              {"© "}
              {new Date().getFullYear()}
              {" Envious Electrical & Air. All rights reserved."}
            </p> */}

            <p>Electrical Contractor Licence: 81143</p>
          </div>
        </div>
      </footer>

      {/* MOBILE CALL BUTTON */}

      <a
        href={`tel:${PHONE}`}
        className="fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-[#01B9D1] px-5 py-4 font-bold text-white shadow-2xl shadow-[#01B9D1]/30 transition hover:scale-105 lg:hidden"
      >
        <Phone size={19} />
        Call Now
      </a>
    </main>
  );
}
