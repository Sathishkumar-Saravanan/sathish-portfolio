import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Code2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  Monitor,
  Target,
  ShieldCheck,
  SearchCheck,
  Workflow,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

const RESUME_PATH = "/resume/SATHISH_KUMAR_S_DEVELOPER_RESUME.pdf";

const professionalExperience = [
  {
    number: "01",
    role: "Processing Executive",
    company: "ATS Healthcare",
    location: "Namakkal, Tamil Nadu",
    period: "July 2025 — August 2026",
    type: "Full-time",
    description:
      "Worked in healthcare operations, handling data processing activities with a strong focus on accuracy, compliance, and timely delivery.",
    responsibilities: [
      "Maintained 99%+ data accuracy while processing healthcare-related information.",
      "Reviewed records and resolved data discrepancies to maintain information quality.",
      "Followed established workflows and compliance requirements while handling operational data.",
      "Supported productivity and turnaround-time targets through consistent process execution.",
      "Developed strong attention to detail, problem-solving, and professional communication skills.",
    ],
    skills: [
      "Healthcare Operations",
      "Data Processing",
      "Data Accuracy",
      "Quality Control",
      "HIPAA Awareness",
      "Process Compliance",
    ],
  },
];

const technicalTraining = [
  {
    number: "02",
    title: "MERN Stack Development",
    institution: "SDLC",
    location: "Namakkal, Tamil Nadu",
    period: "September 2025 — May 2026",
    description:
      "Completed technical training focused on full-stack web development, building practical knowledge of frontend and backend technologies.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
      "REST APIs",
    ],
  },
];

const education = [
  {
    number: "03",
    degree: "Bachelor of Computer Applications",
    institution: "Muthayammal College of Arts and Science",
    location: "Namakkal, Tamil Nadu",
    period: "2022 — 2025",
    description:
      "Completed a Bachelor of Computer Applications with an academic foundation in computer science, programming, and application development.",
    highlights: [
      "Computer Applications",
      "Programming Fundamentals",
      "Database Concepts",
      "Software Development",
    ],
  },
];

const transferableSkills = [
  {
    number: "01",
    icon: SearchCheck,
    title: "Attention to Detail",
    description:
      "Experience maintaining data accuracy and reviewing information carefully translates into writing reliable code, identifying issues, and validating application functionality.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Quality & Responsibility",
    description:
      "Working with structured healthcare processes developed an understanding of accuracy, responsibility, data handling, and following defined standards.",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Process Management",
    description:
      "Experience working within established workflows helps me understand application processes, organize development tasks, and approach problems systematically.",
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Reviewing records and resolving discrepancies strengthened my ability to investigate issues, evaluate information, and work toward practical solutions.",
  },
];

const careerFocus = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Building responsive web applications and developing complete solutions across frontend and backend systems.",
  },
  {
    icon: Monitor,
    title: "Practical Application Development",
    description:
      "Applying technical knowledge through real-world projects, including business platforms and corporate websites.",
  },
  {
    icon: Target,
    title: "Continuous Improvement",
    description:
      "Strengthening problem-solving abilities, learning modern technologies, and improving software development practices.",
  },
];

export default function ExperiencePage() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden">
        {/* =====================================================
            HERO SECTION
        ===================================================== */}

        <section className="relative border-b border-[#DFE2D9] bg-[#F8F8F4]">
          <div className="mx-auto w-full max-w-[1180px] px-6 pb-20 pt-32 sm:px-10 sm:pt-36 lg:pb-24 lg:pt-40">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#A45D42]" />

              <span className="font-mono text-xs font-medium uppercase tracking-[2px] text-[#A45D42]">
                Career & Background
              </span>
            </div>

            <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
              <div>
                <h1 className="max-w-[800px] font-heading text-5xl font-bold leading-[1.1] tracking-[-2px] text-[#252A25] sm:text-6xl lg:text-[68px]">
                  My professional
                  <span className="text-[#A45D42]"> journey.</span>
                </h1>

                <p className="mt-8 max-w-[650px] text-lg leading-9 text-[#73796F] sm:text-xl">
                  A combination of professional experience, technical
                  training, and academic learning that has shaped my
                  journey toward becoming a full-stack developer.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-12 items-center gap-3 bg-[#293C30] px-7 py-4 text-sm font-semibold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#405442] hover:!text-white"
                  >
                    Get in touch
                    <ArrowUpRight size={17} className="!text-white" />
                  </Link>

                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-[#293C30] transition-colors hover:text-[#A45D42]"
                  >
                    Explore my projects
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>

              <div className="relative border-l border-[#DFE2D9] pl-7 lg:ml-auto lg:max-w-[300px] lg:pl-9">
                <span className="font-mono text-xs uppercase tracking-[1.8px] text-[#92988D]">
                  Current direction
                </span>

                <h2 className="mt-5 font-heading text-2xl font-bold leading-snug text-[#293C30] sm:text-3xl">
                  Building a career in software development.
                </h2>

                <p className="mt-5 text-base leading-8 text-[#73796F]">
                  Focused on full-stack development, practical engineering,
                  and creating useful digital products.
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6B9367] opacity-40" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#6B9367]" />
                  </span>

                  <span className="text-sm font-semibold text-[#405442]">
                    Open to software development opportunities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            PROFESSIONAL EXPERIENCE
        ===================================================== */}

        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
            <div className="mb-14">
              <div className="mb-5 flex items-center gap-3">
                <BriefcaseBusiness size={18} className="text-[#A45D42]" />

                <span className="font-mono text-xs uppercase tracking-[2px] text-[#A45D42]">
                  01 / Employment
                </span>
              </div>

              <h2 className="font-heading text-3xl font-bold tracking-[-1px] text-[#252A25] sm:text-4xl lg:text-5xl">
                Professional experience
              </h2>

              <p className="mt-5 max-w-[650px] text-base leading-8 text-[#73796F] sm:text-lg">
                My professional experience and the operational skills
                developed through working in a structured business
                environment.
              </p>
            </div>

            <div className="relative border-l border-[#DFE2D9] pl-7 sm:pl-10">
              {professionalExperience.map((item) => (
                <article key={item.number} className="relative">
                  <span className="absolute -left-[33px] top-1 flex h-3 w-3 items-center justify-center rounded-full border-[3px] border-[#A45D42] bg-white sm:-left-[47px]" />

                  <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
                    <div>
                      <span className="font-mono text-xs tracking-[1.5px] text-[#A45D42]">
                        EXPERIENCE {item.number}
                      </span>

                      <h3 className="mt-5 font-heading text-2xl font-bold text-[#252A25] sm:text-3xl">
                        {item.role}
                      </h3>

                      <div className="mt-4 flex items-center gap-3 text-base font-semibold text-[#405442]">
                        <Building2 size={18} />
                        {item.company}
                      </div>

                      <div className="mt-6 space-y-4">
                        <div className="flex items-center gap-3 text-sm text-[#73796F] sm:text-base">
                          <CalendarDays size={17} />
                          {item.period}
                        </div>

                        <div className="flex items-center gap-3 text-sm text-[#73796F] sm:text-base">
                          <MapPin size={17} />
                          {item.location}
                        </div>

                        <div className="inline-flex bg-[#F0F1EC] px-4 py-2 text-sm font-semibold text-[#405442]">
                          {item.type}
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#F8F8F4] p-7 sm:p-9 lg:p-10">
                      <p className="text-base leading-8 text-[#73796F] sm:text-lg">
                        {item.description}
                      </p>

                      <h4 className="mb-5 mt-9 font-heading text-lg font-bold text-[#252A25]">
                        Key responsibilities
                      </h4>

                      <ul className="space-y-5">
                        {item.responsibilities.map((responsibility) => (
                          <li
                            key={responsibility}
                            className="flex items-start gap-3 text-base leading-8 text-[#73796F]"
                          >
                            <span className="mt-[11px] h-2 w-2 shrink-0 bg-[#A45D42]" />

                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-9 border-t border-[#DFE2D9] pt-7">
                        <h4 className="mb-5 font-heading text-base font-bold text-[#252A25]">
                          Skills developed
                        </h4>

                        <div className="flex flex-wrap gap-2.5">
                          {item.skills.map((skill) => (
                            <span
                              key={skill}
                              className="border border-[#DFE2D9] bg-white px-4 py-2.5 text-sm font-medium text-[#73796F]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            TRANSFERABLE SKILLS
        ===================================================== */}

        <section className="border-y border-[#DFE2D9] bg-[#F8F8F4] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <Target size={18} className="text-[#A45D42]" />

                  <span className="font-mono text-xs uppercase tracking-[2px] text-[#A45D42]">
                    Professional strengths
                  </span>
                </div>

                <h2 className="max-w-[470px] font-heading text-3xl font-bold leading-tight tracking-[-1px] text-[#252A25] sm:text-4xl lg:text-5xl">
                  Skills that go beyond technology.
                </h2>

                <p className="mt-6 max-w-[450px] text-base leading-8 text-[#73796F] sm:text-lg">
                  My experience in healthcare operations has helped me
                  develop professional qualities that are valuable
                  in software development as well. I bring these
                  strengths into the way I approach technical work
                  and solve problems.
                </p>

                <div className="mt-8 border-l-2 border-[#A45D42] pl-5">
                  <p className="text-base leading-8 text-[#405442]">
                    Technical knowledge matters, but reliability,
                    attention to detail, and a structured approach
                    are equally important when building software.
                  </p>
                </div>
              </div>

              <div className="grid gap-px bg-[#DFE2D9] sm:grid-cols-2">
                {transferableSkills.map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.number}
                      className="bg-white p-7 sm:p-8"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs tracking-[1.5px] text-[#A45D42]">
                          {item.number}
                        </span>

                        <Icon
                          size={23}
                          strokeWidth={1.5}
                          className="text-[#405442]"
                        />
                      </div>

                      <h3 className="mt-7 font-heading text-xl font-bold text-[#252A25]">
                        {item.title}
                      </h3>

                      <p className="mt-4 text-base leading-8 text-[#73796F]">
                        {item.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            TECHNICAL TRAINING
        ===================================================== */}

        <section className="bg-[#F8F8F4] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
            <div className="mb-14">
              <div className="mb-5 flex items-center gap-3">
                <Code2 size={18} className="text-[#A45D42]" />

                <span className="font-mono text-xs uppercase tracking-[2px] text-[#A45D42]">
                  02 / Technical development
                </span>
              </div>

              <h2 className="font-heading text-3xl font-bold tracking-[-1px] text-[#252A25] sm:text-4xl lg:text-5xl">
                Technical training
              </h2>

              <p className="mt-5 max-w-[650px] text-base leading-8 text-[#73796F] sm:text-lg">
                Focused technical learning that helped me build a
                foundation in modern full-stack web development.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              {technicalTraining.map((item) => (
                <div
                  key={item.number}
                  className="relative flex min-h-[370px] flex-col justify-between overflow-hidden bg-[#293C30] p-8 text-white sm:p-10"
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />

                  <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/10" />

                  <div className="relative">
                    <span className="font-mono text-xs tracking-[2px] text-[#D5BD87]">
                      TRAINING {item.number}
                    </span>

                    <div className="mt-9 flex h-14 w-14 items-center justify-center border border-white/15 bg-white/5">
                      <Code2 size={27} className="text-[#D5BD87]" />
                    </div>

                    <h3 className="mt-7 max-w-[350px] font-heading text-3xl font-bold leading-tight sm:text-4xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-base text-[#C3CFC4]">
                      {item.institution}
                    </p>
                  </div>

                  <div className="relative mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/15 pt-7 text-sm text-[#C3CFC4]">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      {item.period}
                    </span>

                    <span className="flex items-center gap-2">
                      <MapPin size={16} />
                      {item.location}
                    </span>
                  </div>
                </div>
              ))}

              <div className="flex flex-col justify-center border border-[#DFE2D9] bg-white p-8 sm:p-10">
                <span className="font-mono text-xs uppercase tracking-[1.8px] text-[#A45D42]">
                  Learning & development
                </span>

                <h3 className="mt-6 font-heading text-2xl font-bold leading-snug text-[#252A25] sm:text-3xl">
                  From fundamentals to full-stack development.
                </h3>

                <p className="mt-5 text-base leading-8 text-[#73796F] sm:text-lg">
                  {technicalTraining[0].description}
                </p>

                <h4 className="mb-5 mt-9 font-heading text-base font-bold text-[#252A25]">
                  Technologies covered
                </h4>

                <div className="flex flex-wrap gap-2.5">
                  {technicalTraining[0].technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-[#DFE2D9] bg-[#F8F8F4] px-4 py-2.5 text-sm font-medium text-[#405442]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            EDUCATION
        ===================================================== */}

        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
            <div className="mb-14">
              <div className="mb-5 flex items-center gap-3">
                <GraduationCap size={19} className="text-[#A45D42]" />

                <span className="font-mono text-xs uppercase tracking-[2px] text-[#A45D42]">
                  03 / Academic background
                </span>
              </div>

              <h2 className="font-heading text-3xl font-bold tracking-[-1px] text-[#252A25] sm:text-4xl lg:text-5xl">
                Education
              </h2>

              <p className="mt-5 max-w-[650px] text-base leading-8 text-[#73796F] sm:text-lg">
                The academic foundation behind my interest in programming,
                technology, and software development.
              </p>
            </div>

            <div className="space-y-6">
              {education.map((item) => (
                <article
                  key={item.number}
                  className="grid gap-8 border border-[#DFE2D9] p-7 transition-all duration-300 hover:border-[#A45D42]/50 sm:p-9 lg:grid-cols-[1fr_1fr] lg:gap-12"
                >
                  <div>
                    <span className="font-mono text-xs tracking-[1.5px] text-[#A45D42]">
                      EDUCATION {item.number}
                    </span>

                    <h3 className="mt-5 font-heading text-2xl font-bold leading-snug text-[#252A25] sm:text-3xl">
                      {item.degree}
                    </h3>

                    <p className="mt-4 text-base font-semibold leading-7 text-[#405442]">
                      {item.institution}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4 text-sm text-[#73796F]">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        {item.period}
                      </span>

                      <span className="flex items-center gap-2">
                        <MapPin size={16} />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center border-t border-[#DFE2D9] pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                    <p className="text-base leading-8 text-[#73796F] sm:text-lg">
                      {item.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2.5">
                      {item.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="bg-[#F0F1EC] px-4 py-2.5 text-sm font-medium text-[#405442]"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            RESUME DOWNLOAD
        ===================================================== */}

        <section className="bg-[#F0F1EC] py-20 sm:py-24">
          <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
            <div className="relative overflow-hidden border border-[#DFE2D9] bg-[#F8F8F4] p-7 sm:p-10 lg:p-12">
              <div className="pointer-events-none absolute -right-12 -top-16 select-none font-heading text-[220px] font-bold leading-none text-[#293C30]/[0.035]">
                CV
              </div>

              <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="max-w-[650px]">
                  <div className="mb-5 flex items-center gap-3">
                    <FileText size={19} className="text-[#A45D42]" />

                    <span className="font-mono text-xs uppercase tracking-[2px] text-[#A45D42]">
                      My Resume
                    </span>
                  </div>

                  <h2 className="font-heading text-2xl font-bold leading-tight tracking-[-0.8px] text-[#252A25] sm:text-3xl lg:text-4xl">
                    A closer look at my professional journey.
                  </h2>

                  <p className="mt-6 max-w-[600px] text-base leading-8 text-[#73796F] sm:text-lg">
                    Explore my resume for a detailed overview of my
                    professional experience, technical skills, projects,
                    training, and educational background.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm text-[#73796F]">
                    <span className="flex items-center gap-2">
                      <BriefcaseBusiness size={16} className="text-[#A45D42]" />
                      Professional experience
                    </span>

                    <span className="flex items-center gap-2">
                      <Code2 size={16} className="text-[#A45D42]" />
                      Technical skills
                    </span>

                    <span className="flex items-center gap-2">
                      <GraduationCap size={17} className="text-[#A45D42]" />
                      Education
                    </span>
                  </div>
                </div>

                <div className="relative flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={RESUME_PATH}
                    download="SATHISH_KUMAR_S_DEVELOPER_RESUME.pdf"
                    className="inline-flex min-h-14 min-w-[200px] items-center justify-center gap-3 bg-[#293C30] px-6 py-4 text-sm font-bold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#405442] hover:!text-white"
                  >
                    <Download size={18} className="!text-white" />
                    Download Resume
                  </a>

                  <a
                    href={RESUME_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-14 min-w-[200px] items-center justify-center gap-3 border border-[#DFE2D9] bg-white px-6 py-4 text-sm font-bold text-[#293C30] transition-all duration-300 hover:-translate-y-1 hover:border-[#293C30]"
                  >
                    <ExternalLink size={17} />
                    View Resume
                  </a>

                  <span className="mt-2 text-center font-mono text-xs uppercase tracking-[1.3px] text-[#92988D]">
                    PDF Document
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            CAREER FOCUS
        ===================================================== */}

        <section className="bg-[#F0F1EC] pb-20 sm:pb-24 lg:pb-28">
          <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
            <div className="mb-14 max-w-[680px]">
              <div className="mb-5 flex items-center gap-3">
                <Target size={18} className="text-[#A45D42]" />

                <span className="font-mono text-xs uppercase tracking-[2px] text-[#A45D42]">
                  Looking ahead
                </span>
              </div>

              <h2 className="font-heading text-3xl font-bold tracking-[-1px] text-[#252A25] sm:text-4xl lg:text-5xl">
                Where I&apos;m heading.
              </h2>

              <p className="mt-6 text-base leading-8 text-[#73796F] sm:text-lg">
                My professional background has helped me develop discipline,
                accuracy, and a structured approach to problem-solving.
                I&apos;m now focused on applying those qualities to software
                development and building practical digital solutions.
              </p>
            </div>

            <div className="grid gap-px bg-[#DFE2D9] sm:grid-cols-2 lg:grid-cols-3">
              {careerFocus.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="bg-white p-8 sm:p-9 lg:p-10"
                  >
                    <span className="font-mono text-xs text-[#A45D42]">
                      0{index + 1}
                    </span>

                    <div className="mt-7 flex h-12 w-12 items-center justify-center bg-[#F0F1EC] text-[#293C30]">
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-7 font-heading text-xl font-bold text-[#252A25] sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-base leading-8 text-[#73796F]">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            CONTACT CTA
        ===================================================== */}

        <section className="bg-[#293C30] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-10 px-6 sm:px-10 lg:flex-row lg:items-center">
            <div className="max-w-[680px]">
              <span className="font-mono text-xs uppercase tracking-[2px] text-[#D5BD87]">
                Let&apos;s connect
              </span>

              <h2 className="mt-6 font-heading text-3xl font-bold leading-tight tracking-[-1px] text-white sm:text-4xl lg:text-5xl">
                Let&apos;s build something meaningful.
              </h2>

              <p className="mt-6 max-w-[560px] text-base leading-8 text-[#C3CFC4] sm:text-lg">
                I&apos;m interested in software development opportunities
                where I can contribute, learn, and grow as a developer.
                Let&apos;s connect and explore how we can work together.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-14 items-center gap-3 bg-white px-7 py-4 text-sm font-bold text-[#293C30] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D5BD87]"
              >
                Contact me
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/projects"
                className="inline-flex min-h-14 items-center gap-2 border border-white/25 px-7 py-4 text-sm font-semibold !text-white transition-all duration-300 hover:border-white hover:bg-white/10 hover:!text-white"
              >
                View projects
                <ArrowDownRight size={17} className="!text-white" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}