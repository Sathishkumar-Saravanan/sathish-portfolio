import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Database,
  Mail,
  Monitor,
  Server,
  Terminal,
  Code2,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
  Download,
  FileText,
  ExternalLink,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const RESUME_PATH = "/resume/SATHISH_KUMAR_S_DEVELOPER_RESUME.pdf";

/* =========================================================
   PROJECTS
========================================================= */

const projects = [
  {
    number: "01",
    category: "FULL-STACK DEVELOPMENT",
    title: "Poster Paradise",
    description:
      "A role-based retail management platform designed to streamline business operations, inventory management, employee workflows and sales activities.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Supabase"],
    link: "https://poster-paradise.vercel.app/",
    linkLabel: "Visit website",
  },
  {
    number: "02",
    category: "MERN STACK DEVELOPMENT",
    title: "TalentIQ",
    description:
      "An AI-assisted career platform focused on resume analysis, job-role recommendations and application tracking to support the job search process.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    link: "",
    linkLabel: "Project details",
  },
  {
    number: "03",
    category: "CORPORATE WEBSITE REDESIGN",
    title: "Fumigation Technologies",
    description:
      "A responsive corporate website redesign for Fumigation Technologies (India) Pvt. Ltd., presenting its services, industry expertise and global reach through a professional digital experience.",
    technologies: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
  },
];

/* =========================================================
   SKILLS
========================================================= */

const skillGroups = [
  {
    icon: Monitor,
    number: "01",
    title: "Frontend",
    description: "Building responsive and interactive user interfaces.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    icon: Server,
    number: "02",
    title: "Backend",
    description:
      "Developing application logic and server-side functionality.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
      "Next.js API Routes",
    ],
  },
  {
    icon: Database,
    number: "03",
    title: "Databases",
    description:
      "Designing and working with structured application data.",
    skills: ["PostgreSQL", "Supabase", "MongoDB", "MySQL", "SQL"],
  },
  {
    icon: Terminal,
    number: "04",
    title: "Tools & Practices",
    description:
      "Working with development tools and engineering workflows.",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "npm",
      "API Integration",
    ],
  },
];

/* =========================================================
   EXPERIENCE
========================================================= */

const experience = [
  {
    type: "WORK EXPERIENCE",
    icon: BriefcaseBusiness,
    title: "Processing Executive",
    organization: "ATS Healthcare",
    location: "Namakkal, Tamil Nadu",
    period: "July 2025 — August 2026",
    description:
      "Worked in a healthcare operations environment, maintaining data accuracy, resolving discrepancies and following structured processing and compliance procedures.",
  },
  {
    type: "TECHNICAL TRAINING",
    icon: Code2,
    title: "MERN Stack Development",
    organization: "SDLC, Namakkal",
    location: "Namakkal, Tamil Nadu",
    period: "September 2025 — May 2026",
    description:
      "Developed practical knowledge of full-stack web development through hands-on learning with MongoDB, Express.js, React and Node.js.",
  },
  {
    type: "EDUCATION",
    icon: GraduationCap,
    title: "Bachelor of Computer Applications",
    organization: "Muthayammal College of Arts and Science",
    location: "Namakkal, Tamil Nadu",
    period: "2022 — 2025",
    description:
      "Built a foundation in computer applications, programming concepts, databases and software development.",
  },
];

/* =========================================================
   TECHNOLOGIES
========================================================= */

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "Tailwind CSS",
];

/* =========================================================
   HOMEPAGE
========================================================= */

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#F8F8F4] text-[#252A25]">
        {/* =====================================================
            HERO SECTION
        ===================================================== */}

        <section className="px-5 pb-20 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-24">
          <div className="mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            {/* Hero Content */}

            <div className="max-w-[660px]">
              {/* Availability Badge */}

              <div className="mb-7 inline-flex flex-wrap items-center gap-x-3 gap-y-1 border border-[#DCE3D7] bg-white/70 px-4 py-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#78966F] opacity-40" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#78966F]" />
                </span>

                <span className="text-xs font-semibold tracking-wide text-[#405442]">
                  Open to Opportunities
                </span>

                <span className="hidden h-4 w-px bg-[#D7DCD2] sm:block" />

                <span className="text-xs text-[#73796F]">
                  Software Developer · Full Stack Developer
                </span>
              </div>

              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-9 bg-[#A45D42]" />

                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#A45D42]">
                  Full Stack Developer
                </p>
              </div>

              <h1 className="font-heading text-[clamp(3.2rem,7vw,6.2rem)] font-semibold leading-[1.02] tracking-[-0.075em] text-[#293C30]">
                I build things
                <br />
                for the <span className="text-[#A45D42]">web.</span>
              </h1>

              <p className="mt-8 max-w-[530px] text-base leading-[1.9] text-[#73796F] sm:text-lg">
                I'm Sathish Kumar, a full stack developer focused on building
                practical web applications, business systems and digital
                experiences that solve real problems.
              </p>

              {/* Hero Buttons */}

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/projects"
                  className="group inline-flex min-h-12 items-center justify-center gap-3 bg-[#293C30] px-6 py-3 text-sm font-medium !text-white transition-colors duration-300 hover:bg-[#A45D42] hover:!text-white"
                >
                  Explore my work

                  <ArrowUpRight
                    size={16}
                    className="text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#D7DCD2] px-6 py-3 text-sm font-medium text-[#293C30] transition-colors duration-300 hover:border-[#293C30]"
                >
                  Get in touch
                  <ArrowRight size={15} />
                </Link>
              </div>

              {/* Social Links */}

              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[#DFE2D9] pt-7">
                <a
                  href="https://github.com/Sathishkumar-Saravanan"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex items-center gap-2 text-sm text-[#73796F] transition-colors hover:text-[#A45D42]"
                >
                  <FaGithub size={17} />
                  GitHub
                  <ArrowUpRight size={12} />
                </a>

                <a
                  href="https://linkedin.com/in/sathishkumar-saravanan-664538299"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex items-center gap-2 text-sm text-[#73796F] transition-colors hover:text-[#A45D42]"
                >
                  <FaLinkedinIn size={17} />
                  LinkedIn
                  <ArrowUpRight size={12} />
                </a>

                <a
                  href="mailto:sathishkumarsaravanan31@gmail.com"
                  className="flex items-center gap-2 text-sm text-[#73796F] transition-colors hover:text-[#A45D42]"
                >
                  <Mail size={16} />
                  Email
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>

            {/* Profile Photograph */}

            <div className="relative mx-auto w-full max-w-[450px] lg:ml-auto">
              <div className="absolute -right-4 -top-4 h-24 w-24 border-r border-t border-[#D5BD87] sm:-right-6 sm:-top-6" />

              <div className="relative border border-[#DFE2D9] bg-[#F0F1EC] p-3 sm:p-4">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E5E8DF]">
                  <Image
                    src="/images/sathish-kumar.png"
                    alt="Sathish Kumar S — Full Stack Developer"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-center"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#17271E]/75 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] !text-white/80">
                      Developer Profile
                    </p>
                    <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight !text-white sm:text-3xl">
                      Sathish Kumar S
                    </h2>
                    <p className="mt-1 text-sm !text-white/90 sm:text-base">
                      Full Stack Developer
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-4 sm:px-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73796F]">
                    Building useful digital experiences
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#405442]">
                    <span className="h-2 w-2 rounded-full bg-[#78966F]" />
                    Open to opportunities
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 h-20 w-20 border-b border-l border-[#D5BD87] sm:-bottom-6 sm:-left-6" />
            </div>
          </div>

          {/* Technologies */}

          <div className="mx-auto mt-20 max-w-[1180px] border-t border-[#DFE2D9] pt-7 lg:mt-28">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A9085]">
                Technologies I work with
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="text-xs font-medium text-[#73796F] sm:text-sm"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            RESUME SECTION
        ===================================================== */}

        <section className="border-b border-[#DFE2D9] bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[1180px]">
            <div className="relative overflow-hidden border border-[#DFE2D9] bg-[#F8F8F4] p-7 sm:p-10 lg:p-12">
              {/* Decorative background */}

              <div className="pointer-events-none absolute -right-8 -top-12 select-none font-heading text-[180px] font-bold leading-none text-[#293C30]/[0.035] sm:text-[230px]">
                CV
              </div>

              <div className="relative grid gap-9 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="max-w-[650px]">
                  <div className="mb-5 flex items-center gap-3">
                    <FileText size={17} className="text-[#A45D42]" />

                    <span className="font-mono text-[10px] uppercase tracking-[2px] text-[#A45D42]">
                      Resume / Professional Profile
                    </span>
                  </div>

                  <h2 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.05em] text-[#293C30] sm:text-3xl lg:text-4xl">
                    Interested in my background?
                    <br className="hidden sm:block" />
                    Take a closer look.
                  </h2>

                  <p className="mt-5 max-w-[570px] text-base leading-8 text-[#73796F]">
                    Explore my resume for an overview of my technical skills,
                    professional experience, education and development
                    projects.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] text-[#73796F]">
                    <span className="flex items-center gap-2">
                      <BriefcaseBusiness
                        size={14}
                        className="text-[#A45D42]"
                      />
                      Experience
                    </span>

                    <span className="flex items-center gap-2">
                      <Code2 size={14} className="text-[#A45D42]" />
                      Technical skills
                    </span>

                    <span className="flex items-center gap-2">
                      <GraduationCap
                        size={15}
                        className="text-[#A45D42]"
                      />
                      Education
                    </span>
                  </div>
                </div>

                <div className="relative flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={RESUME_PATH}
                    download="SATHISH_KUMAR_S_DEVELOPER_RESUME.pdf"
                    className="inline-flex min-w-[190px] items-center justify-center gap-3 bg-[#293C30] px-6 py-4 text-xs font-bold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#405442]"
                  >
                    <Download size={16} className="!text-white" />
                    Download Resume
                  </a>

                  <a
                    href={RESUME_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-w-[190px] items-center justify-center gap-3 border border-[#DFE2D9] bg-white px-6 py-4 text-xs font-bold text-[#293C30] transition-all duration-300 hover:-translate-y-1 hover:border-[#293C30]"
                  >
                    <ExternalLink size={15} />
                    View Resume
                  </a>

                  <span className="mt-1 text-center font-mono text-[9px] uppercase tracking-[1.3px] text-[#92988D]">
                    PDF Document
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            INTRODUCTION
        ===================================================== */}

        <section className="border-y border-[#DFE2D9] bg-[#F0F1EC] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-20">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A45D42]">
                A little introduction
              </p>

              <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-[-0.05em] text-[#293C30] sm:text-4xl">
                Technology with a purpose.
              </h2>
            </div>

            <div className="max-w-[690px]">
              <p className="text-lg leading-[1.9] text-[#555E53]">
                I enjoy turning ideas into working software. My focus is on
                understanding how applications work as a whole — from the
                interface people interact with to the backend systems and
                databases that support them.
              </p>

              <p className="mt-5 text-lg leading-[1.85] text-[#73796F]">
                I approach development with curiosity, attention to detail
                and a practical mindset. I am particularly interested in
                building useful applications that make everyday business
                processes simpler and more efficient.
              </p>

              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#293C30]"
              >
                More about me

                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* =====================================================
            PROJECTS
        ===================================================== */}

        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A45D42]">
                  Selected work
                </p>

                <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.06em] text-[#293C30] sm:text-5xl">
                  Projects I've built.
                </h2>
              </div>

              <p className="max-w-[350px] text-base leading-8 text-[#73796F]">
                A selection of web applications and digital projects that
                reflect my development experience.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.number}
                  className="group flex h-full flex-col border border-[#DFE2D9] bg-[#F8F8F4] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8C0B2] hover:bg-white sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#A45D42]">
                      {project.number}
                    </span>

                    <ArrowUpRight
                      size={19}
                      className="text-[#A0A69B] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#A45D42]"
                    />
                  </div>

                  <p className="mt-10 font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-[#92988D]">
                    {project.category}
                  </p>

                  <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.04em] text-[#293C30]">
                    {project.title}
                  </h3>

                  <p className="mt-4 flex-1 text-base leading-[1.85] text-[#73796F]">
                    {project.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-[#E1E4DC] bg-[#F2F3EE] px-2.5 py-1.5 text-[10px] font-medium text-[#626B60]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-8 inline-flex items-center gap-2 border-t border-[#DFE2D9] pt-5 text-sm font-semibold text-[#293C30] transition-colors hover:text-[#A45D42]"
                    >
                      {project.linkLabel}
                      <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <div className="mt-8 border-t border-[#DFE2D9] pt-5">
                      <span className="text-sm text-[#92988D]">
                        Project in development
                      </span>
                    </div>
                  )}
                </article>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 border border-[#D7DCD2] px-6 py-3.5 text-sm font-semibold text-[#293C30] transition-all duration-300 hover:border-[#293C30] hover:bg-[#293C30] hover:!text-white"
              >
                View all projects

                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* =====================================================
            ABOUT
        ===================================================== */}

        <section className="bg-[#293C30] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D5BD87]">
                About me
              </p>

              <h2 className="mt-5 font-heading text-4xl font-semibold leading-[1.15] tracking-[-0.06em] sm:text-5xl">
                Curious by nature.
                <br />
                Developer by choice.
              </h2>

              <div className="mt-9 h-px w-16 bg-[#D5BD87]" />

              <p className="mt-7 max-w-[340px] text-base leading-8 text-[#D0D7CE]">
                I believe good software comes from understanding problems
                first, then building thoughtful solutions around them.
              </p>
            </div>

            <div className="space-y-6 text-base leading-[1.9] text-[#D0D7CE]">
              <p>
                My journey into software development began with an interest
                in understanding how technology can solve practical
                problems. Since then, I have been developing my skills
                across frontend development, backend engineering and
                database management.
              </p>

              <p>
                Through hands-on projects, I have worked on business
                applications, responsive websites, database integrations,
                authentication systems and REST API development. These
                experiences have helped me understand the different parts
                involved in building and maintaining a web application.
              </p>

              <p>
                I value clean code, continuous learning and building
                applications that are reliable, maintainable and useful.
                I am looking forward to growing as a developer while
                contributing to meaningful software projects.
              </p>

              <div className="grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
                <div>
                  <p className="font-heading text-2xl font-semibold text-white">
                    Full Stack
                  </p>

                  <p className="mt-2 text-sm text-[#B9C5B8]">
                    Development focus
                  </p>
                </div>

                <div>
                  <p className="font-heading text-2xl font-semibold text-white">
                    Web Apps
                  </p>

                  <p className="mt-2 text-sm text-[#B9C5B8]">
                    Project experience
                  </p>
                </div>

                <div>
                  <p className="font-heading text-2xl font-semibold text-white">
                    Learning
                  </p>

                  <p className="mt-2 text-sm text-[#B9C5B8]">
                    Always ongoing
                  </p>
                </div>
              </div>

              <Link
                href="/about"
                className="group inline-flex items-center gap-3 border-b border-white/30 pb-2 text-sm font-semibold text-white transition-colors hover:border-[#D5BD87] hover:text-[#D5BD87]"
              >
                Discover more about me

                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* =====================================================
            SKILLS
        ===================================================== */}

        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A45D42]">
                Technical capabilities
              </p>

              <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.06em] text-[#293C30] sm:text-5xl">
                Tools of my trade.
              </h2>

              <p className="mt-5 max-w-[560px] text-base leading-8 text-[#73796F]">
                Technologies and tools I use to design, develop and maintain
                modern web applications.
              </p>
            </div>

            <div className="grid gap-px border border-[#DFE2D9] bg-[#DFE2D9] sm:grid-cols-2">
              {skillGroups.map((group) => {
                const Icon = group.icon;

                return (
                  <div
                    key={group.number}
                    className="bg-[#F8F8F4] p-7 transition-colors duration-300 hover:bg-white sm:p-9"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center border border-[#DFE2D9] text-[#A45D42]">
                        <Icon size={19} strokeWidth={1.6} />
                      </div>

                      <span className="font-mono text-xs text-[#A4AA9F]">
                        {group.number}
                      </span>
                    </div>

                    <h3 className="mt-7 font-heading text-xl font-semibold tracking-tight text-[#293C30]">
                      {group.title}
                    </h3>

                    <p className="mt-2 text-base leading-7 text-[#73796F]">
                      {group.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="border border-[#DFE2D9] px-3 py-2 text-xs text-[#626B60]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex justify-center">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#293C30] transition-colors hover:text-[#A45D42]"
              >
                Explore my technical background

                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* =====================================================
            EXPERIENCE & EDUCATION
        ===================================================== */}

        <section className="border-y border-[#DFE2D9] bg-[#F0F1EC] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A45D42]">
                My background
              </p>

              <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.06em] text-[#293C30] sm:text-5xl">
                Experience & education.
              </h2>
            </div>

            <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
              <div>
                <p className="max-w-[300px] text-base leading-8 text-[#73796F]">
                  My professional experience and learning journey have shaped
                  the way I approach technology, teamwork and problem-solving.
                </p>

                <div className="mt-8 flex items-center gap-3 text-sm text-[#73796F]">
                  <MapPin size={16} className="text-[#A45D42]" />
                  Namakkal, Tamil Nadu, India
                </div>
              </div>

              <div className="space-y-0">
                {experience.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.title}
                      className={`relative grid gap-4 pb-10 sm:grid-cols-[145px_1fr] sm:gap-8 ${
                        index !== experience.length - 1
                          ? "mb-8 border-b border-[#D9DDD3]"
                          : ""
                      }`}
                    >
                      <div>
                        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A45D42]">
                          <Icon size={14} />
                          {item.type}
                        </span>
                      </div>

                      <div>
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                          <div>
                            <h3 className="font-heading text-xl font-semibold tracking-tight text-[#293C30]">
                              {item.title}
                            </h3>

                            <p className="mt-2 text-base font-medium text-[#626B60]">
                              {item.organization}
                            </p>
                          </div>

                          <span className="inline-flex shrink-0 items-center gap-2 text-xs text-[#858B80]">
                            <CalendarDays size={13} />
                            {item.period}
                          </span>
                        </div>

                        <p className="mt-4 text-base leading-8 text-[#73796F]">
                          {item.description}
                        </p>

                        <p className="mt-3 text-sm text-[#92988D]">
                          {item.location}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex justify-center lg:justify-end">
              <Link
                href="/experience"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#293C30] transition-colors hover:text-[#A45D42]"
              >
                View full experience

                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* =====================================================
            CONTACT
        ===================================================== */}

        <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-[1180px]">
            <div className="grid gap-12 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:gap-20">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A45D42]">
                  Let's connect
                </p>

                <h2 className="mt-5 max-w-[760px] font-heading text-5xl font-semibold leading-[1.08] tracking-[-0.07em] text-[#293C30] sm:text-6xl lg:text-7xl">
                  Open to the
                  <br />
                  <span className="text-[#A45D42]">next opportunity.</span>
                  <br />
                  Ready to build, too.
                </h2>

                <p className="mt-7 max-w-[560px] text-base leading-8 text-[#73796F]">
                  I'm currently looking for opportunities as a Full Stack
                  Developer or Software Developer, where I can contribute to a
                  team, keep learning and build useful products. I'm also happy
                  to connect with people who have an interesting website or
                  software project in mind.
                </p>

                <div className="mt-9 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 bg-[#293C30] px-6 py-4 text-sm font-semibold !text-white transition-colors duration-300 hover:bg-[#A45D42] hover:!text-white"
                  >
                    Discuss a job opportunity

                    <ArrowUpRight
                      size={16}
                      className="!text-white transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 border border-[#D1D6CB] px-6 py-4 text-sm font-semibold text-[#293C30] transition-colors duration-300 hover:border-[#293C30] hover:bg-[#F0F1EC]"
                  >
                    Start a project

                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>

              <div className="border-t border-[#DFE2D9] pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#92988D]">
                  Get in touch
                </p>

                <a
                  href="mailto:sathishkumarsaravanan31@gmail.com"
                  className="group mt-5 flex items-center justify-between gap-3 border-b border-[#DFE2D9] pb-5 text-sm font-medium text-[#293C30] transition-colors hover:text-[#A45D42] sm:text-base"
                >
                  <span className="break-all">
                    sathishkumarsaravanan31@gmail.com
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>

                <div className="mt-7 flex flex-wrap gap-5">
                  <a
                    href="https://github.com/Sathishkumar-Saravanan"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#73796F] transition-colors hover:text-[#A45D42]"
                  >
                    <FaGithub size={17} />
                    GitHub
                    <ArrowUpRight size={13} />
                  </a>

                  <a
                    href="https://linkedin.com/in/sathishkumar-saravanan-664538299"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#73796F] transition-colors hover:text-[#A45D42]"
                  >
                    <FaLinkedinIn size={17} />
                    LinkedIn
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>

            {/* Homepage Footer Link */}

            <div className="mt-20 flex flex-col gap-4 border-t border-[#DFE2D9] pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#92988D]">
                Based in Namakkal, Tamil Nadu, India.
              </p>

              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#626B60] transition-colors hover:text-[#A45D42]"
              >
                Back to top

                <ArrowDown size={13} className="rotate-180" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}