"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  BriefcaseBusiness,
  Code2,
  MessageCircle,
  ShieldCheck,
  Clock3,
  ChevronDown,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

const EMAIL = "sathishkumarsaravanan31@gmail.com";
const WHATSAPP_NUMBER = "919344292396";
const DISPLAY_PHONE = "+91 93442 92396";

const DEFAULT_MESSAGE = `Hello Sathish,
I visited your portfolio and would like to connect with you.`;

const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "Software Developer",
];

const subjectOptions = [
  "Job Opportunity",
  "Website Development",
  "Software Development",
  "Freelance / Project Collaboration",
  "Technical Discussion",
  "Other Enquiry",
];

const discussionTopics = [
  {
    number: "01",
    icon: BriefcaseBusiness,
    title: "Career Opportunities",
    description:
      "Recruitment opportunities, full-time positions, internships, and software development roles.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Website & Software Projects",
    description:
      "Business websites, web applications, custom software solutions, and development projects.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Ideas & Collaboration",
    description:
      "Technical discussions, project collaborations, innovative ideas, and knowledge sharing.",
  },
];

const connectionSteps = [
  {
    number: "01",
    title: "Share your details",
    description:
      "Enter your name, email address, subject, and a brief message.",
  },
  {
    number: "02",
    title: "Choose your channel",
    description:
      "Select Email or WhatsApp, whichever is more convenient for you.",
  },
  {
    number: "03",
    title: "Send your message",
    description:
      "Review your pre-filled message and send it through your selected application.",
  },
];

const faqs = [
  {
    question: "Are you currently open to job opportunities?",
    answer:
      "Yes. I am actively exploring Full Stack Developer, Frontend Developer, and Software Developer opportunities.",
  },
  {
    question: "Can I contact you for a website or software project?",
    answer:
      "Absolutely. You can reach out to discuss website development, web applications, business solutions, or other software projects.",
  },
  {
    question: "Are you available for remote opportunities?",
    answer:
      "Yes. I am based in Tamil Nadu, India, and am open to discussing suitable remote opportunities.",
  },
  {
    question: "How can I send an enquiry?",
    answer:
      "Use the contact form and choose either Email or WhatsApp. Your message details will be prepared automatically in the selected application.",
  },
];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [customSubject, setCustomSubject] = useState("");
  const [subjectOpen, setSubjectOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const getFinalSubject = () => {
    if (selectedSubject === "Other Enquiry") {
      return customSubject.trim();
    }

    return selectedSubject;
  };

  const getContactMessage = () => {
    return `${DEFAULT_MESSAGE}

------------------------------
CONTACT DETAILS
------------------------------

Name: ${formData.name.trim()}
Email: ${formData.email.trim()}
Subject: ${getFinalSubject()}

Message:
${formData.message.trim()}`;
  };

  const handleEmailSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = getContactMessage();
    const subject = getFinalSubject();

    const mailtoLink = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;

    window.location.href = mailtoLink;
  };

  const handleWhatsAppSubmit = (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const message = getContactMessage();

    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(
      whatsappLink,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleBottomWhatsApp = () => {
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      DEFAULT_MESSAGE
    )}`;

    window.open(
      whatsappLink,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const defaultWhatsAppLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    DEFAULT_MESSAGE
  )}`;

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#F8F8F4] text-[#252A25]">

        {/* =====================================================
            01. OPEN TO OPPORTUNITIES
        ===================================================== */}

        <section className="border-b border-[#DFE2D9] bg-[#F0F1EC] px-5 pt-28 sm:px-8 lg:px-12 lg:pt-32">
          <div className="mx-auto max-w-[1180px]">
            <div className="flex flex-col gap-7 py-8 md:flex-row md:items-center md:justify-between">

              <div className="flex items-start gap-4">
                <div className="relative mt-1 flex h-3 w-3 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#66866B] opacity-60" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-[#405442]" />
                </div>

                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#A45D42]">
                    Currently Open
                  </p>

                  <h2 className="mt-2 font-heading text-xl font-bold tracking-[-0.035em] text-[#293C30] sm:text-2xl">
                    Open to new opportunities.
                  </h2>

                  <p className="mt-2 max-w-xl font-body text-sm leading-7 text-[#73796F] sm:text-[15px]">
                    Actively looking for opportunities to contribute,
                    collaborate, and grow as a software developer.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 md:max-w-[520px] md:justify-end">
                {roles.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center gap-2 border border-[#D1D6CB] bg-[#F8F8F4] px-3 py-2 font-body text-xs font-semibold text-[#405442] transition-colors duration-300 hover:border-[#405442] hover:bg-white"
                  >
                    <BriefcaseBusiness size={13} />
                    {role}
                  </span>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* =====================================================
            02. CONTACT HERO
        ===================================================== */}

        <section className="px-5 pb-20 pt-16 sm:px-8 sm:pb-24 lg:px-12 lg:pt-20">
          <div className="mx-auto max-w-[1180px]">

            <div className="mb-12 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A45D42]" />

              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#A45D42]">
                Let&apos;s Connect
              </span>

              <span className="ml-auto font-mono text-[10px] tracking-[0.16em] text-[#92988D]">
                04 / 04
              </span>
            </div>

            <div className="grid gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:gap-16">

              <div>
                <h1 className="max-w-[850px] font-heading text-[clamp(3.2rem,7vw,6rem)] font-bold leading-[1.04] tracking-[-0.065em] text-[#252A25]">
                  Have an idea?
                  <br />
                  <span className="text-[#A45D42]">
                    Let&apos;s make it happen.
                  </span>
                </h1>

                <p className="mt-8 max-w-[720px] font-body text-base leading-[1.9] text-[#73796F] sm:text-[18px]">
                  Whether you&apos;re a recruiter looking for a developer,
                  a business with a project in mind, or someone interested
                  in collaborating, I&apos;d be happy to hear from you.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-8">

                  <Link
                    href="#contact-details"
                    className="group inline-flex items-center gap-5 bg-[#293C30] px-7 py-4 font-body text-[13px] font-semibold !text-white transition-colors duration-300 hover:bg-[#405442] hover:!text-white"
                  >
                    <span className="!text-white">
                      Get in touch
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="!text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-3 font-body text-[13px] font-semibold text-[#252A25] transition-colors duration-300 hover:text-[#A45D42]"
                  >
                    Explore my projects

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                </div>
              </div>

              <div className="border-l border-[#DFE2D9] py-2 pl-7 sm:pl-9">

                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#92988D]">
                  Current Direction
                </p>

                <h2 className="mt-7 max-w-[320px] font-heading text-2xl font-bold leading-[1.35] tracking-[-0.04em] text-[#293C30] sm:text-[29px]">
                  Building meaningful digital experiences.
                </h2>

                <p className="mt-5 max-w-[330px] font-body text-sm leading-[1.9] text-[#73796F] sm:text-[15px]">
                  Focused on full-stack development, practical engineering,
                  and creating useful digital products.
                </p>

                <div className="mt-8 flex items-center gap-3">
                  <span className="relative flex h-3 w-3 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#66866B] opacity-40" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-[#719477]" />
                  </span>

                  <p className="max-w-[220px] font-body text-xs font-semibold leading-5 text-[#405442]">
                    Open to software development opportunities
                  </p>
                </div>

              </div>
            </div>

            <div className="mt-20 grid grid-cols-2 gap-7 border-t border-[#DFE2D9] pt-7 sm:grid-cols-3">

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#92988D]">
                  Based In
                </p>

                <p className="mt-3 font-body text-sm font-semibold text-[#293C30]">
                  Tamil Nadu, India
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#92988D]">
                  Availability
                </p>

                <p className="mt-3 font-body text-sm font-semibold text-[#293C30]">
                  Open to opportunities
                </p>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#92988D]">
                  Response
                </p>

                <p className="mt-3 font-body text-sm font-semibold text-[#293C30]">
                  As soon as possible
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* =====================================================
            03. WHAT WE CAN DISCUSS
        ===================================================== */}

        <section className="border-y border-[#DFE2D9] bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1180px]">

            <div className="mb-12 max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#A45D42]" />

                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#A45D42]">
                  Start A Conversation
                </span>
              </div>

              <h2 className="font-heading text-[clamp(2.1rem,4vw,3.3rem)] font-bold leading-[1.12] tracking-[-0.055em] text-[#293C30]">
                What can we
                <span className="text-[#A45D42]"> discuss?</span>
              </h2>

              <p className="mt-5 font-body text-base leading-[1.9] text-[#73796F] sm:text-[17px]">
                I&apos;m open to meaningful conversations across software
                development, career opportunities, and new ideas.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">

              {discussionTopics.map((topic) => {
                const Icon = topic.icon;

                return (
                  <div
                    key={topic.number}
                    className="group border border-[#DFE2D9] bg-[#F8F8F4] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#A45D42] hover:bg-white sm:p-8"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center bg-[#293C30] text-white transition-colors duration-300 group-hover:bg-[#405442]">
                        <Icon size={21} />
                      </div>

                      <span className="font-mono text-xs tracking-[0.15em] text-[#A45D42]">
                        {topic.number}
                      </span>
                    </div>

                    <h3 className="mt-8 font-heading text-xl font-bold tracking-[-0.035em] text-[#293C30]">
                      {topic.title}
                    </h3>

                    <p className="mt-4 font-body text-sm leading-[1.9] text-[#73796F]">
                      {topic.description}
                    </p>

                    <div className="mt-7 h-px w-10 bg-[#A45D42] transition-all duration-300 group-hover:w-16" />
                  </div>
                );
              })}

            </div>
          </div>
        </section>

        {/* =====================================================
            04. CONTACT DETAILS + FORM
        ===================================================== */}

        <section
          id="contact-details"
          className="scroll-mt-24 bg-[#F0F1EC] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
        >
          <div className="mx-auto grid max-w-[1180px] gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

            {/* LEFT CONTACT INFORMATION */}

            <div>

              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-8 bg-[#A45D42]" />

                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#A45D42]">
                  Get In Touch
                </span>
              </div>

              <h2 className="font-heading text-[clamp(2.2rem,4vw,3.3rem)] font-bold leading-[1.12] tracking-[-0.055em] text-[#293C30]">
                Let&apos;s start a
                <br />
                <span className="text-[#A45D42]">conversation.</span>
              </h2>

              <p className="mt-6 max-w-md font-body text-[15px] leading-[1.9] text-[#73796F]">
                Have a position to discuss, a project to build, or simply
                want to connect? Reach out through any of the channels below.
              </p>

              {/* EMAIL CARD */}

              <div className="mt-10 border border-[#D1D6CB] bg-[#F8F8F4] p-5 sm:p-6">

                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center bg-[#293C30] text-white">
                    <Mail size={18} />
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#92988D]">
                    Email
                  </span>
                </div>

                <p className="mt-6 break-all font-heading text-base font-bold tracking-[-0.025em] text-[#293C30] sm:text-lg">
                  {EMAIL}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">

                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-2 bg-[#293C30] px-4 py-3 font-body text-xs font-semibold !text-white transition-colors duration-300 hover:bg-[#405442] hover:!text-white"
                  >
                    <span className="!text-white">
                      Send an email
                    </span>

                    <ArrowUpRight size={14} className="!text-white" />
                  </a>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 border border-[#D1D6CB] px-4 py-3 font-body text-xs font-semibold text-[#405442] transition-colors duration-300 hover:border-[#293C30] hover:bg-white"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}

                    {copied ? "Copied" : "Copy email"}
                  </button>

                </div>
              </div>

              {/* WHATSAPP CARD */}

              <div className="mt-5 border border-[#D1D6CB] bg-[#F8F8F4] p-5 sm:p-6">

                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center bg-[#405442] text-white">
                    <FaWhatsapp size={20} />
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#92988D]">
                    WhatsApp
                  </span>
                </div>

                <p className="mt-6 font-heading text-lg font-bold tracking-[-0.025em] text-[#293C30]">
                  {DISPLAY_PHONE}
                </p>

                <p className="mt-2 font-body text-xs leading-6 text-[#92988D]">
                  Prefer a quick conversation? Send me a message directly
                  on WhatsApp.
                </p>

                <a
                  href={defaultWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 bg-[#405442] px-4 py-3 font-body text-xs font-semibold !text-white transition-colors duration-300 hover:bg-[#293C30] hover:!text-white"
                >
                  <FaWhatsapp size={16} className="!text-white" />

                  <span className="!text-white">
                    Chat on WhatsApp
                  </span>

                  <ArrowUpRight size={14} className="!text-white" />
                </a>

              </div>

              {/* LOCATION */}

              <div className="mt-6 flex items-start gap-4 border-b border-[#D1D6CB] pb-6">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D1D6CB] text-[#405442]">
                  <MapPin size={17} />
                </div>

                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#92988D]">
                    Location
                  </p>

                  <p className="mt-2 font-body text-sm font-semibold text-[#293C30]">
                    Tamil Nadu, India
                  </p>

                  <p className="mt-1 font-body text-xs leading-6 text-[#92988D]">
                    Available for remote opportunities
                  </p>
                </div>

              </div>

              {/* SOCIAL LINKS */}

              <div className="mt-7">

                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#92988D]">
                  Find Me Online
                </p>

                <div className="mt-4 flex flex-wrap gap-3">

                  <a
                    href="https://github.com/Sathishkumar-Saravanan"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="group flex items-center gap-3 border border-[#D1D6CB] bg-[#F8F8F4] px-4 py-3 transition-all duration-300 hover:border-[#293C30] hover:bg-[#293C30] hover:!text-white"
                  >
                    <FaGithub size={17} />

                    <span className="font-body text-xs font-semibold">
                      GitHub
                    </span>

                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>

                  <a
                    href="https://linkedin.com/in/sathishkumar-saravanan-664538299"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="group flex items-center gap-3 border border-[#D1D6CB] bg-[#F8F8F4] px-4 py-3 transition-all duration-300 hover:border-[#293C30] hover:bg-[#293C30] hover:!text-white"
                  >
                    <FaLinkedinIn size={17} />

                    <span className="font-body text-xs font-semibold">
                      LinkedIn
                    </span>

                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>

                </div>
              </div>

            </div>

            {/* RIGHT CONTACT FORM */}

            <div className="relative bg-[#F8F8F4] p-6 sm:p-9 lg:p-10">

              <div className="absolute right-0 top-0 h-1 w-24 bg-[#A45D42]" />

              <div className="mb-9">

                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#A45D42]">
                  Send A Message
                </p>

                <h2 className="mt-4 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-[1.2] tracking-[-0.05em] text-[#293C30]">
                  Tell me what&apos;s on your mind.
                </h2>

                <p className="mt-4 font-body text-sm leading-[1.9] text-[#73796F]">
                  Fill in your details, select an enquiry type, and
                  choose your preferred way to send your message.
                </p>

              </div>

              <form
                onSubmit={handleEmailSubmit}
                className="space-y-6"
              >

                {/* NAME */}

                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-body text-[13px] font-semibold text-[#405442]"
                  >
                    Your name <span className="text-[#A45D42]">*</span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    placeholder="Enter your name"
                    className="w-full border border-[#DFE2D9] bg-white px-4 py-3.5 font-body text-sm text-[#252A25] outline-none transition-all duration-300 placeholder:text-[#A5AA9F] focus:border-[#405442]"
                  />
                </div>

                {/* EMAIL */}

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-body text-[13px] font-semibold text-[#405442]"
                  >
                    Email address <span className="text-[#A45D42]">*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    placeholder="you@example.com"
                    className="w-full border border-[#DFE2D9] bg-white px-4 py-3.5 font-body text-sm text-[#252A25] outline-none transition-all duration-300 placeholder:text-[#A5AA9F] focus:border-[#405442]"
                  />
                </div>

                {/* SUBJECT DROPDOWN */}

                <div className="relative">
                  <label
                    id="subject-label"
                    className="mb-2 block font-body text-[13px] font-semibold text-[#405442]"
                  >
                    Enquiry subject <span className="text-[#A45D42]">*</span>
                  </label>

                  <button
                    type="button"
                    aria-labelledby="subject-label"
                    aria-haspopup="listbox"
                    aria-expanded={subjectOpen}
                    onClick={() => setSubjectOpen((previous) => !previous)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        setSubjectOpen(false);
                      }

                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        setSubjectOpen(true);
                      }
                    }}
                    className={`flex w-full items-center justify-between border px-4 py-3.5 text-left font-body text-sm outline-none transition-all duration-300 ${
                      subjectOpen
                        ? "border-[#A45D42] ring-1 ring-[#A45D42]/15"
                        : "border-[#DFE2D9]"
                    } bg-[#F8F8F4]`}
                  >
                    <span
                      className={
                        selectedSubject
                          ? "text-[#252A25]"
                          : "text-[#92988D]"
                      }
                    >
                      {selectedSubject || "Select your enquiry type"}
                    </span>

                    <ChevronDown
                      size={17}
                      className={`shrink-0 text-[#73796F] transition-transform duration-300 ${
                        subjectOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {subjectOpen && (
                    <div
                      role="listbox"
                      aria-labelledby="subject-label"
                      className="absolute left-0 top-full z-30 mt-2 w-full overflow-hidden border border-[#DFE2D9] bg-white shadow-[0_12px_35px_rgba(37,42,37,0.12)]"
                    >
                      {subjectOptions.map((subject) => (
                        <button
                          key={subject}
                          type="button"
                          role="option"
                          aria-selected={selectedSubject === subject}
                          onClick={() => {
                            setSelectedSubject(subject);
                            setCustomSubject("");
                            setSubjectOpen(false);
                          }}
                          className={`flex w-full items-center justify-between px-4 py-3.5 text-left font-body text-sm transition-colors duration-200 ${
                            selectedSubject === subject
                              ? "bg-[#A45D42] text-white"
                              : "bg-white text-[#252A25] hover:bg-[#A45D42] hover:text-white"
                          }`}
                        >
                          <span>{subject}</span>

                          {selectedSubject === subject && (
                            <Check size={15} />
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Hidden required field for form validation */}
                  <input
                    type="text"
                    name="subject"
                    value={selectedSubject}
                    required
                    readOnly
                    tabIndex={-1}
                    aria-hidden="true"
                    className="pointer-events-none absolute h-px w-px opacity-0"
                  />
                </div>

                {/* CUSTOM SUBJECT */}

                {selectedSubject === "Other Enquiry" && (
                  <div>
                    <label
                      htmlFor="customSubject"
                      className="mb-2 block font-body text-[13px] font-semibold text-[#405442]"
                    >
                      Specify your subject{" "}
                      <span className="text-[#A45D42]">*</span>
                    </label>

                    <input
                      id="customSubject"
                      name="customSubject"
                      type="text"
                      required
                      value={customSubject}
                      onChange={(e) =>
                        setCustomSubject(e.target.value)
                      }
                      placeholder="Enter your enquiry subject"
                      className="w-full border border-[#DFE2D9] bg-white px-4 py-3.5 font-body text-sm text-[#252A25] outline-none transition-all duration-300 placeholder:text-[#A5AA9F] focus:border-[#405442]"
                    />
                  </div>
                )}

                {/* MESSAGE */}

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-body text-[13px] font-semibold text-[#405442]"
                  >
                    Your message <span className="text-[#A45D42]">*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        message: e.target.value,
                      })
                    }
                    placeholder="Write your message here..."
                    className="w-full resize-none border border-[#DFE2D9] bg-white px-4 py-3.5 font-body text-sm text-[#252A25] outline-none transition-all duration-300 placeholder:text-[#A5AA9F] focus:border-[#405442]"
                  />
                </div>

                {/* SUBMISSION OPTIONS */}

                <div className="border-t border-[#DFE2D9] pt-6">

                  <p className="mb-4 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#92988D]">
                    Choose How To Send
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">

                    {/* EMAIL BUTTON */}

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-between gap-3 bg-[#293C30] px-5 py-4 font-body text-[13px] font-semibold !text-white transition-colors duration-300 hover:bg-[#405442] hover:!text-white"
                    >
                      <span className="flex items-center gap-2 !text-white">
                        <Mail size={16} className="!text-white" />

                        <span className="!text-white">
                          Send via Email
                        </span>
                      </span>

                      <ArrowUpRight
                        size={17}
                        className="shrink-0 !text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </button>

                    {/* WHATSAPP BUTTON */}

                    <button
                      type="button"
                      onClick={(e) => {
                        const form = e.currentTarget.form;

                        if (!form?.reportValidity()) {
                          return;
                        }

                        handleWhatsAppSubmit(
                          new Event("submit", {
                            cancelable: true,
                          }) as unknown as FormEvent<HTMLFormElement>
                        );
                      }}
                      className="group flex w-full items-center justify-between gap-3 bg-[#405442] px-5 py-4 font-body text-[13px] font-semibold !text-white transition-colors duration-300 hover:bg-[#293C30] hover:!text-white"
                    >
                      <span className="flex items-center gap-2 !text-white">
                        <FaWhatsapp size={18} className="!text-white" />

                        <span className="!text-white">
                          Send via WhatsApp
                        </span>
                      </span>

                      <ArrowUpRight
                        size={17}
                        className="shrink-0 !text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </button>

                  </div>

                  <p className="mt-5 text-center font-body text-[11px] leading-6 text-[#92988D]">
                    Your name, email, selected subject, and message
                    will be included automatically. Review and send
                    them through your selected application.
                  </p>

                </div>

              </form>
            </div>

          </div>
        </section>

        {/* =====================================================
            05. HOW TO CONNECT
        ===================================================== */}

        <section className="border-b border-[#DFE2D9] bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1180px]">

            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#A45D42]" />

                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#A45D42]">
                    Simple Process
                  </span>
                </div>

                <h2 className="font-heading text-[clamp(2.2rem,4vw,3.3rem)] font-bold leading-[1.12] tracking-[-0.055em] text-[#293C30]">
                  Getting in touch
                  <br />
                  <span className="text-[#A45D42]">
                    is simple.
                  </span>
                </h2>

                <p className="mt-6 max-w-md font-body text-base leading-[1.9] text-[#73796F]">
                  I&apos;ve kept the contact process straightforward.
                  Share your details, choose your preferred channel,
                  and send your message.
                </p>

                <div className="mt-8 flex items-center gap-3 text-[#405442]">
                  <Clock3 size={18} />

                  <span className="font-body text-sm font-semibold">
                    A straightforward way to connect
                  </span>
                </div>
              </div>

              <div className="space-y-0">

                {connectionSteps.map((step, index) => (
                  <div
                    key={step.number}
                    className={`flex gap-6 py-7 ${
                      index !== connectionSteps.length - 1
                        ? "border-b border-[#DFE2D9]"
                        : ""
                    }`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D1D6CB] font-mono text-xs font-semibold text-[#A45D42]">
                      {step.number}
                    </div>

                    <div>
                      <h3 className="font-heading text-lg font-bold tracking-[-0.025em] text-[#293C30]">
                        {step.title}
                      </h3>

                      <p className="mt-2 font-body text-sm leading-[1.9] text-[#73796F]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            06. FREQUENTLY ASKED QUESTIONS
        ===================================================== */}

        <section className="bg-[#F8F8F4] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1180px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#A45D42]" />

                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#A45D42]">
                  A Few Answers
                </span>
              </div>

              <h2 className="font-heading text-[clamp(2.2rem,4vw,3.3rem)] font-bold leading-[1.12] tracking-[-0.055em] text-[#293C30]">
                Before you
                <br />
                <span className="text-[#A45D42]">
                  reach out.
                </span>
              </h2>

              <p className="mt-6 max-w-md font-body text-base leading-[1.9] text-[#73796F]">
                A few common questions about my availability, project
                discussions, and ways to get in touch.
              </p>

              <div className="mt-8 inline-flex items-center gap-3 border border-[#D1D6CB] bg-white px-4 py-3">
                <MessageCircle size={17} className="text-[#405442]" />

                <span className="font-body text-xs font-semibold text-[#405442]">
                  Still have a question? Contact me.
                </span>
              </div>
            </div>

            <div className="border-t border-[#DFE2D9]">

              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border-b border-[#DFE2D9] py-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                    <span className="font-heading text-base font-bold leading-7 text-[#293C30] transition-colors duration-300 group-hover:text-[#A45D42] sm:text-lg">
                      {faq.question}
                    </span>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#D1D6CB] text-[#405442] transition-all duration-300 group-open:rotate-45 group-open:border-[#293C30] group-open:bg-[#293C30] group-open:text-white">
                      <span className="text-xl leading-none">
                        +
                      </span>
                    </span>
                  </summary>

                  <p className="max-w-2xl pt-5 pr-10 font-body text-sm leading-[1.9] text-[#73796F]">
                    {faq.answer}
                  </p>
                </details>
              ))}

            </div>
          </div>
        </section>

        {/* =====================================================
            07. CONTACT PRIVACY & CONTROL
        ===================================================== */}

        <section className="px-5 pb-20 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1180px] border border-[#DFE2D9] bg-[#F0F1EC] p-6 sm:p-8 lg:p-10">

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#293C30] text-white">
                <ShieldCheck size={22} />
              </div>

              <div>
                <h3 className="font-heading text-xl font-bold tracking-[-0.035em] text-[#293C30]">
                  Your message, your choice.
                </h3>

                <p className="mt-3 max-w-3xl font-body text-sm leading-[1.9] text-[#73796F]">
                  The contact form does not automatically send or store
                  your information on this website. It prepares your
                  message in your selected Email or WhatsApp application.
                  You can review the details and decide whether to send
                  the message.
                </p>

                <div className="mt-5 flex flex-wrap gap-5">

                  <div className="flex items-center gap-2">
                    <Mail size={15} className="text-[#405442]" />

                    <span className="font-body text-xs font-semibold text-[#405442]">
                      Email option
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <FaWhatsapp size={15} className="text-[#405442]" />

                    <span className="font-body text-xs font-semibold text-[#405442]">
                      WhatsApp option
                    </span>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =====================================================
            08. COLLABORATION CTA
        ===================================================== */}

        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="relative mx-auto max-w-[1180px] overflow-hidden bg-[#293C30] px-7 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">

            <div className="pointer-events-none absolute -right-10 -top-24 font-heading text-[260px] font-bold leading-none text-white/[0.035]">
              08
            </div>

            <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_0.75fr] lg:items-center">

              <div>
                <div className="mb-7 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#D5BD87]" />

                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#D5BD87]">
                    Have Something In Mind?
                  </span>
                </div>

                <h2 className="max-w-2xl font-heading text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.055em] text-[#F8F8F4]">
                  Good ideas deserve
                  <br />
                  <span className="text-[#D5BD87]">
                    great execution.
                  </span>
                </h2>

                <p className="mt-6 max-w-lg font-body text-sm leading-[1.9] text-white/65 sm:text-[15px]">
                  Let&apos;s connect and explore how we can turn an idea
                  into something meaningful.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">

                  <a
                    href={`mailto:${EMAIL}`}
                    className="group inline-flex w-fit items-center gap-4 border border-white/25 px-5 py-4 font-body text-[13px] font-semibold !text-white transition-all duration-300 hover:border-[#D5BD87] hover:bg-white/5 hover:!text-white"
                  >
                    <Mail size={17} className="!text-white" />

                    <span className="!text-white">
                      Email Me
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="!text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={handleBottomWhatsApp}
                    className="group inline-flex w-fit items-center gap-4 bg-[#D5BD87] px-5 py-4 font-body text-[13px] font-semibold !text-[#293C30] transition-all duration-300 hover:bg-[#E3CEA0] hover:!text-[#293C30]"
                  >
                    <FaWhatsapp size={18} className="!text-[#293C30]" />

                    <span className="!text-[#293C30]">
                      WhatsApp Me
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="!text-[#293C30] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </button>

                </div>
              </div>

              {/* WHATSAPP CALL TO ACTION */}

              <div className="border border-white/15 bg-white/[0.06] p-5 sm:p-6">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center bg-[#D5BD87] text-[#293C30]">
                    <FaWhatsapp size={20} />
                  </div>

                  <div>
                    <p className="font-heading text-sm font-bold text-[#F8F8F4]">
                      Connect on WhatsApp
                    </p>

                    <p className="font-body text-[11px] text-white/50">
                      Quick and direct communication
                    </p>
                  </div>
                </div>

                <p className="mt-5 font-body text-sm leading-[1.9] text-white/65">
                  Click the WhatsApp button to open a conversation.
                  A short introductory message will be prepared
                  automatically for you.
                </p>

                <a
                  href={defaultWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 font-body text-xs font-semibold !text-[#D5BD87] transition-colors duration-300 hover:!text-white"
                >
                  <FaWhatsapp size={16} />

                  Start a WhatsApp conversation

                  <ArrowUpRight size={14} />
                </a>

              </div>

            </div>
          </div>
        </section>

        {/* =====================================================
            09. BACK HOME
        ===================================================== */}

        <section className="border-t border-[#DFE2D9] px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <p className="font-body text-xs leading-6 text-[#92988D]">
              Thanks for stopping by. Looking forward to connecting.
            </p>

            <Link
              href="/"
              className="group inline-flex items-center gap-2 font-body text-[13px] font-semibold text-[#405442] transition-colors duration-300 hover:text-[#A45D42]"
            >
              Back to homepage

              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}