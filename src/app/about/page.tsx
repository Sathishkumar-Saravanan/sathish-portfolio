import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  Terminal,
  ExternalLink,
  Users,
  Lightbulb,
  Laptop,
  Target,
  CheckCircle2,
  Mail,
} from "lucide-react";

const RESUME_PATH = "/resume/SATHISH_KUMAR_S_DEVELOPER_RESUME.pdf";

const highlights = [
  {
    number: "01",
    title: "Full Stack Development",
    description:
      "Building complete web applications, from responsive user interfaces to server-side logic, API development and database integration.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Problem Solving",
    description:
      "Breaking complex requirements into practical solutions with a focus on maintainability, performance and usability.",
    icon: Terminal,
  },
  {
    number: "03",
    title: "Database Engineering",
    description:
      "Designing structured data models, implementing relationships and building reliable data-driven applications.",
    icon: Database,
  },
];

const technologies = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Supabase",
  "MongoDB",
  "MySQL",
  "Tailwind CSS",
  "Git",
];

const journey = [
  {
    year: "2022 — 2025",
    title: "Bachelor of Computer Applications",
    organization: "Muthayammal College of Arts and Science",
    description:
      "Built my foundation in computer applications, programming concepts, databases and software development.",
    icon: GraduationCap,
  },
  {
    year: "2025 — 2026",
    title: "Processing Executive",
    organization: "ATS Healthcare",
    description:
      "Worked with operational data, accuracy-focused processes, discrepancy resolution and compliance-driven workflows. Developed a strong understanding of data quality and structured processes.",
    icon: BriefcaseBusiness,
  },
  {
    year: "2025 — Present",
    title: "Full Stack Development",
    organization: "Independent Projects & Continuous Learning",
    description:
      "Developing practical web applications using modern JavaScript technologies, working across frontend interfaces, backend services, APIs and databases.",
    icon: Code2,
  },
];

const approach = [
  {
    number: "01",
    title: "Understand first",
    description:
      "Understand the actual problem and requirements before deciding how to build the solution.",
  },
  {
    number: "02",
    title: "Keep it maintainable",
    description:
      "Write organized, reusable code that can be understood, maintained and improved over time.",
  },
  {
    number: "03",
    title: "Focus on usability",
    description:
      "Build interfaces and workflows that are straightforward and practical for the people using them.",
  },
  {
    number: "04",
    title: "Never stop learning",
    description:
      "Keep exploring technologies, improving existing skills and learning through real projects.",
  },
];

const opportunities = [
  {
    number: "01",
    title: "Full Stack Developer Roles",
    description:
      "I'm looking for opportunities to work on frontend and backend development, build web applications and contribute to real-world software solutions.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Software Development Teams",
    description:
      "I'd like to collaborate with developers, designers and other professionals, learn from shared experience and contribute to a team's development goals.",
    icon: Users,
  },
  {
    number: "03",
    title: "Project Collaborations",
    description:
      "I'm also open to connecting with businesses and individuals who need responsive websites, business applications or practical software solutions.",
    icon: Laptop,
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F8F4] text-[#252A25]">
        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden border-b border-[#DFE2D9]">
          <div className="mx-auto max-w-[1200px] px-6 pb-20 pt-32 sm:px-10 sm:pt-40 lg:px-12 lg:pb-28">
            <div className="mb-10 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A45D42]" />

              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A45D42]">
                A little about me
              </span>
            </div>

            <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div>
                <h1 className="max-w-[850px] font-heading text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#293C30] sm:text-6xl lg:text-[76px]">
                  Building my path
                  <br />
                  through{" "}
                  <span className="font-normal italic text-[#A45D42]">
                    technology.
                  </span>
                </h1>

                <p className="mt-8 max-w-[680px] font-body text-lg leading-9 text-[#73796F] sm:text-xl">
                  I&apos;m Sathish Kumar S, a Full Stack Developer interested
                  in creating useful digital products and solving real-world
                  problems through software engineering.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <Link
                    href="#my-story"
                    className="group inline-flex items-center gap-3 bg-[#293C30] px-6 py-4 font-body text-sm font-medium !text-white transition-colors duration-300 hover:bg-[#A45D42] hover:!text-white"
                  >
                    Get to know me

                    <ArrowDownRight
                      size={16}
                      className="!text-white transition-transform duration-300 group-hover:translate-y-1"
                    />
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 font-body text-sm font-semibold text-[#293C30] transition-colors hover:text-[#A45D42]"
                  >
                    Let&apos;s connect
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>

              {/* PROFILE INFORMATION */}

              <div className="border-l border-[#DFE2D9] pl-7 lg:mb-2 lg:pl-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#92988D]">
                  Currently focused on
                </p>

                <h2 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-[#293C30]">
                  Full Stack Development
                </h2>

                <p className="mt-3 max-w-[340px] font-body text-base leading-8 text-[#73796F]">
                  Developing modern web applications with a focus on clean
                  architecture, practical functionality and user experience.
                </p>

                <div className="mt-8 flex items-center gap-2 font-body text-sm text-[#73796F]">
                  <MapPin size={16} className="shrink-0 text-[#A45D42]" />
                  Tamil Nadu, India
                </div>

                <div className="mt-4 flex items-start gap-2 font-body text-sm leading-6 text-[#73796F]">
                  <span className="relative mt-1.5 flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6C9774] opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6C9774]" />
                  </span>

                  Open to software development opportunities
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            MY STORY
        ===================================================== */}

        <section
          id="my-story"
          className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
        >
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#A45D42]">
                <span className="h-px w-8 bg-[#A45D42]" />
                01 / My story
              </p>

              <h2 className="mt-7 max-w-[350px] font-heading text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#293C30] sm:text-5xl">
                Curiosity turned into a career.
              </h2>
            </div>

            <div className="space-y-7 font-body text-base leading-[2] text-[#73796F] sm:text-lg">
              <p>
                My journey into technology started with an interest in
                understanding how software works and how digital solutions
                can make everyday tasks easier. Over time, that curiosity
                developed into a genuine interest in building web
                applications.
              </p>

              <p>
                After completing my Bachelor of Computer Applications, I
                continued developing my technical skills through practical
                learning and hands-on projects. I became particularly
                interested in full stack development because it allows me to
                work across the entire application — from the interface
                people interact with to the systems that power it.
              </p>

              <p>
                My professional experience in healthcare operations also
                helped me develop an appreciation for accuracy, structured
                workflows and handling information responsibly. These
                experiences influence the way I approach software
                development today.
              </p>

              <p>
                I believe the best way to become a better developer is to
                keep building, learning from mistakes, understanding the
                problem and improving the solution. That is the approach I
                bring to every project I work on.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            RESUME DOWNLOAD
        ===================================================== */}

        <section className="border-y border-[#DFE2D9] bg-[#F0F1EC]">
          <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
            <div className="relative overflow-hidden border border-[#D1D6CB] bg-[#F8F8F4] p-7 sm:p-10 lg:p-12">
              <div className="pointer-events-none absolute -right-8 -top-12 font-heading text-[190px] font-bold leading-none text-[#293C30]/[0.035]">
                CV
              </div>

              <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center bg-[#293C30] text-white">
                      <FileText size={20} />
                    </span>

                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#A45D42]">
                      Professional Profile
                    </span>
                  </div>

                  <h2 className="mt-7 max-w-[650px] font-heading text-3xl font-bold leading-tight tracking-[-0.05em] text-[#293C30] sm:text-4xl">
                    A closer look at my
                    <span className="text-[#A45D42]">
                      {" "}
                      professional journey.
                    </span>
                  </h2>

                  <p className="mt-5 max-w-[620px] font-body text-base leading-8 text-[#73796F] sm:text-lg">
                    Explore my resume for a detailed overview of my technical
                    skills, software development projects, professional
                    experience, education and career background.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-body text-sm font-medium text-[#73796F]">
                    <span className="flex items-center gap-2">
                      <Code2 size={15} className="text-[#A45D42]" />
                      Technical Skills
                    </span>

                    <span className="flex items-center gap-2">
                      <BriefcaseBusiness
                        size={15}
                        className="text-[#A45D42]"
                      />
                      Experience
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

                {/* RESUME ACTIONS */}

                <div className="relative flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={RESUME_PATH}
                    download="SATHISH_KUMAR_S_DEVELOPER_RESUME.pdf"
                    className="group inline-flex min-h-14 items-center justify-center gap-3 bg-[#293C30] px-7 py-4 font-body text-sm font-semibold !text-white transition-all duration-300 hover:bg-[#405442] hover:!text-white"
                  >
                    <Download size={17} className="!text-white" />

                    <span className="!text-white">Download Resume</span>

                    <ArrowDownRight
                      size={16}
                      className="!text-white transition-transform duration-300 group-hover:translate-y-1"
                    />
                  </a>

                  <a
                    href={RESUME_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-14 items-center justify-center gap-3 border border-[#D1D6CB] px-7 py-4 font-body text-sm font-semibold text-[#293C30] transition-all duration-300 hover:border-[#293C30] hover:bg-white"
                  >
                    <span>View Resume</span>

                    <ExternalLink
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            WHAT I DO
        ===================================================== */}

        <section className="border-b border-[#DFE2D9] bg-[#F0F1EC]">
          <div className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#A45D42]">
                  <span className="h-px w-8 bg-[#A45D42]" />
                  02 / What I do
                </p>

                <h2 className="mt-6 font-heading text-4xl font-semibold tracking-[-0.045em] text-[#293C30] sm:text-5xl">
                  Turning ideas into applications.
                </h2>
              </div>

              <p className="max-w-[390px] font-body text-base leading-8 text-[#73796F]">
                I enjoy working across different parts of software
                development, connecting design, functionality and data
                into complete solutions.
              </p>
            </div>

            <div className="grid gap-px border border-[#DFE2D9] bg-[#DFE2D9] md:grid-cols-3">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.number}
                    className="group bg-[#F8F8F4] p-8 transition-colors duration-300 hover:bg-white sm:p-10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#A45D42]">
                        {item.number}
                      </span>

                      <Icon
                        size={23}
                        strokeWidth={1.5}
                        className="text-[#293C30] transition-transform duration-300 group-hover:-translate-y-1"
                      />
                    </div>

                    <h3 className="mt-12 font-heading text-xl font-semibold tracking-tight text-[#293C30]">
                      {item.title}
                    </h3>

                    <p className="mt-4 font-body text-base leading-8 text-[#73796F]">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            TECHNOLOGIES
        ===================================================== */}

        <section className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#A45D42]">
                <span className="h-px w-8 bg-[#A45D42]" />
                03 / Technologies
              </p>

              <h2 className="mt-6 font-heading text-4xl font-semibold tracking-[-0.045em] text-[#293C30] sm:text-5xl">
                Tools I work with.
              </h2>

              <p className="mt-6 max-w-[370px] font-body text-base leading-8 text-[#73796F]">
                Technologies I use to build responsive interfaces, develop
                application logic, manage data and bring projects together.
              </p>
            </div>

            <div className="flex flex-wrap content-start gap-3 lg:pt-12">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="border border-[#DFE2D9] bg-white px-5 py-3 font-body text-sm font-medium text-[#405442] transition-all duration-300 hover:border-[#A45D42] hover:text-[#A45D42]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            JOURNEY
        ===================================================== */}

        <section className="border-y border-[#DFE2D9] bg-[#F0F1EC]">
          <div className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
            <div className="mb-16">
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#A45D42]">
                <span className="h-px w-8 bg-[#A45D42]" />
                04 / My journey
              </p>

              <h2 className="mt-6 font-heading text-4xl font-semibold tracking-[-0.045em] text-[#293C30] sm:text-5xl">
                Learning, working, building.
              </h2>
            </div>

            <div className="max-w-[900px]">
              {journey.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="relative grid gap-5 border-t border-[#D1D6CB] py-9 sm:grid-cols-[180px_1fr] sm:gap-10"
                  >
                    <div>
                      <span className="font-mono text-xs tracking-wide text-[#A45D42]">
                        {item.year}
                      </span>
                    </div>

                    <div className="flex gap-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D1D6CB] bg-[#F8F8F4] text-[#405442]">
                        <Icon size={19} strokeWidth={1.5} />
                      </div>

                      <div>
                        <h3 className="font-heading text-xl font-semibold tracking-tight text-[#293C30]">
                          {item.title}
                        </h3>

                        <p className="mt-2 font-body text-base font-medium text-[#A45D42]">
                          {item.organization}
                        </p>

                        <p className="mt-4 max-w-[620px] font-body text-base leading-8 text-[#73796F]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}

              <div className="border-t border-[#D1D6CB]" />
            </div>
          </div>
        </section>

        {/* =====================================================
            PERSONAL APPROACH
        ===================================================== */}

        <section className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#A45D42]">
                <span className="h-px w-8 bg-[#A45D42]" />
                05 / My approach
              </p>

              <h2 className="mt-6 font-heading text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#293C30] sm:text-5xl">
                How I think about building software.
              </h2>

              <p className="mt-6 max-w-[390px] font-body text-base leading-8 text-[#73796F]">
                Every project is an opportunity to understand a problem,
                explore a solution and create something better through
                thoughtful development.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              {approach.map((item) => (
                <div
                  key={item.number}
                  className="border-t border-[#DFE2D9] pt-6"
                >
                  <span className="font-mono text-xs text-[#A45D42]">
                    {item.number}
                  </span>

                  <h3 className="mt-4 font-heading text-lg font-semibold text-[#293C30]">
                    {item.title}
                  </h3>

                  <p className="mt-3 font-body text-base leading-8 text-[#73796F]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            CAREER OPPORTUNITIES
        ===================================================== */}

        <section className="border-y border-[#DFE2D9] bg-[#F0F1EC]">
          <div className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#A45D42]">
                  <span className="h-px w-8 bg-[#A45D42]" />
                  06 / What I'm looking for
                </p>

                <h2 className="mt-6 font-heading text-4xl font-semibold leading-tight tracking-[-0.05em] text-[#293C30] sm:text-5xl">
                  Ready for the next step.
                </h2>

                <p className="mt-6 max-w-[410px] font-body text-base leading-8 text-[#73796F]">
                  I'm looking forward to applying my development skills in
                  a professional environment, learning from experienced
                  people and contributing to meaningful work.
                </p>

                <div className="mt-8 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center border border-[#D1D6CB] bg-[#F8F8F4] text-[#405442]">
                    <Target size={18} />
                  </span>

                  <div>
                    <p className="font-body text-sm font-semibold text-[#293C30]">
                      Career focus
                    </p>

                    <p className="mt-1 font-body text-sm text-[#73796F]">
                      Software & Full Stack Development
                    </p>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-9 inline-flex items-center gap-3 bg-[#293C30] px-6 py-4 font-body text-sm font-semibold !text-white transition-colors duration-300 hover:bg-[#A45D42] hover:!text-white"
                >
                  Discuss an opportunity

                  <ArrowUpRight size={16} className="!text-white" />
                </Link>
              </div>

              <div className="space-y-0">
                {opportunities.map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.number}
                      className="grid gap-5 border-t border-[#D1D6CB] py-8 sm:grid-cols-[55px_1fr]"
                    >
                      <div className="flex h-11 w-11 items-center justify-center border border-[#D1D6CB] bg-[#F8F8F4] text-[#405442]">
                        <Icon size={19} strokeWidth={1.5} />
                      </div>

                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#A45D42]">
                            {item.number}
                          </span>

                          <h3 className="font-heading text-xl font-semibold tracking-tight text-[#293C30]">
                            {item.title}
                          </h3>
                        </div>

                        <p className="mt-4 font-body text-base leading-8 text-[#73796F]">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  );
                })}

                <div className="border-t border-[#D1D6CB]" />
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            CTA
        ===================================================== */}

        <section className="bg-[#293C30]">
          <div className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5A68F]">
                  Let's connect
                </p>

                <h2 className="mt-6 max-w-[720px] font-heading text-4xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
                  The next opportunity could start with a conversation.
                </h2>

                <p className="mt-6 max-w-[650px] font-body text-base leading-8 text-white/75 sm:text-lg">
                  Whether you're hiring for a software development role,
                  looking for someone to contribute to your development
                  team, or planning a website or software project, I'd be
                  glad to hear from you. Let's connect and explore how we
                  can work together.
                </p>

                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                  <span className="flex items-center gap-2 font-body text-sm text-white/75">
                    <CheckCircle2 size={15} className="text-[#D5BD87]" />
                    Open to job opportunities
                  </span>

                  <span className="flex items-center gap-2 font-body text-sm text-white/75">
                    <CheckCircle2 size={15} className="text-[#D5BD87]" />
                    Open to project collaborations
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-13 items-center justify-center gap-3 bg-white px-7 py-4 font-body text-sm font-semibold !text-[#293C30] transition-colors duration-300 hover:bg-[#A45D42] hover:!text-white"
                >
                  <BriefcaseBusiness size={16} />

                  Discuss a job opportunity

                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex min-h-13 items-center justify-center gap-3 border border-white/30 px-7 py-4 font-body text-sm font-semibold !text-white transition-colors duration-300 hover:border-white hover:bg-white/10 hover:!text-white"
                >
                  <Mail size={16} className="!text-white" />

                  Start a conversation

                  <ArrowRight
                    size={16}
                    className="!text-white transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}