import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
  ArrowUpRight,
  Code2,
  Database,
  ExternalLink,
  Layers3,
  Monitor,
  Lightbulb,
  ClipboardList,
  Wrench,
  CheckCircle2,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Poster Paradise",
    category: "Full Stack Web Application",
    type: "Business Management System",
    description:
      "A role-based retail management platform designed to streamline business operations, inventory management, employee workflows, and sales activities through a centralized system.",
    overview:
      "Built to bring essential retail operations together in one application, with separate experiences for administrators, sales officers, and designers.",
    features: [
      "Role-based authentication and access control",
      "Product and inventory management",
      "Employee and stall assignment management",
      "Location-based attendance tracking",
      "QR-based billing workflow",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS",
    ],
    icon: Database,
    status: "Deployed",
    liveUrl: "https://poster-paradise.vercel.app/",
    visualLabel: "RETAIL OPERATIONS",
    visualDescription: "One platform. Multiple workflows.",
  },
  {
    number: "02",
    name: "TalentIQ",
    category: "MERN Stack Application",
    type: "AI-Assisted Career Platform",
    description:
      "An AI-assisted career platform designed to help job seekers better understand their professional profiles, explore relevant opportunities, and organize their job search.",
    overview:
      "The platform brings career-related tools into one place, combining resume analysis, role recommendations, and application tracking.",
    features: [
      "Resume analysis",
      "Job role recommendations",
      "Career-focused insights",
      "Job application tracking",
      "Centralized career management",
    ],
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
    ],
    icon: Layers3,
    status: "In Development",
    liveUrl: "",
    visualLabel: "CAREER INTELLIGENCE",
    visualDescription: "Making career decisions more informed.",
  },
  {
    number: "03",
    name: "Fumigation Technologies",
    category: "Corporate Website Redesign",
    type: "Business Website",
    description:
      "A website redesign for Fumigation Technologies (India) Pvt. Ltd., focused on presenting the company's services, expertise, and global reach through a professional and responsive digital experience.",
    overview:
      "Redesigned the corporate website with a structured layout, consistent branding, responsive navigation, and dedicated sections for the company's services and business information.",
    features: [
      "Responsive website layout",
      "Professional navigation and page structure",
      "Service and company information sections",
      "Reusable navbar and footer components",
      "Responsive layouts for desktop and mobile",
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "Bootstrap 5",
      "JavaScript",
      "Bootstrap Icons",
    ],
    icon: Monitor,
    status: "In Development",
    visualLabel: "CORPORATE DIGITAL EXPERIENCE",
    visualDescription: "A refreshed digital presence for business.",
  },
];

const developmentSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the requirements, identify the problem, and define what the application needs to achieve.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Structure the application, choose suitable technologies, and plan the user experience and functionality.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Build",
    description:
      "Develop responsive interfaces, implement application logic, and connect the required services and database.",
    icon: Wrench,
  },
  {
    number: "04",
    title: "Validate",
    description:
      "Test important workflows, identify issues, refine the experience, and prepare the application for deployment.",
    icon: CheckCircle2,
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F8F4] text-[#252A25]">
        {/* HERO */}

        <section className="border-b border-[#DFE2D9]">
          <div className="mx-auto max-w-[1200px] px-6 pb-20 pt-32 sm:px-10 sm:pt-40 lg:px-12 lg:pb-24">
            <div className="mb-10 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A45D42]" />

              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A45D42]">
                Selected work
              </span>
            </div>

            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div>
                <h1 className="max-w-[850px] text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#293C30] sm:text-6xl lg:text-[76px]">
                  Things I&apos;ve
                  <br />
                  <span className="font-normal italic text-[#A45D42]">
                    built and created.
                  </span>
                </h1>

                <p className="mt-8 max-w-[650px] text-lg leading-9 text-[#73796F] sm:text-xl sm:leading-9">
                  A collection of projects that reflect my journey in
                  software development — from full stack applications
                  and business platforms to corporate website redesign.
                </p>
              </div>

              <div className="border-l border-[#DFE2D9] pl-7 lg:pl-10">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#92988D]">
                  Project overview
                </p>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-5xl font-semibold tracking-tight text-[#293C30]">
                    03
                  </span>

                  <span className="text-base text-[#73796F]">
                    Featured projects
                  </span>
                </div>

                <p className="mt-4 max-w-[300px] text-base leading-8 text-[#73796F]">
                  Different challenges, technologies, and approaches
                  to building practical digital solutions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECT LIST */}

        <section className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
          <div className="mb-12 flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#92988D]">
              01 — 03 / Project archive
            </p>

            <span className="hidden items-center gap-2 text-sm text-[#73796F] sm:flex">
              <Code2 size={16} />
              Development & Design
            </span>
          </div>

          <div className="space-y-20 lg:space-y-28">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <article
                  key={project.number}
                  className="grid gap-8 border-t border-[#DFE2D9] pt-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14"
                >
                  {/* PROJECT SHOWCASE PANEL */}

                  <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden border border-[#293C30] bg-[#293C30] p-7 sm:min-h-[440px] sm:p-9">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.09]"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
                        backgroundSize: "32px 32px",
                      }}
                    />

                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

                    <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />

                    {/* Top row */}

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.18em] text-white/60">
                        PROJECT / {project.number}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center border border-white/20 bg-white/5 text-[#D5BD87]">
                        <Icon size={23} strokeWidth={1.5} />
                      </div>
                    </div>

                    {/* Main content */}

                    <div className="relative z-10 py-12">
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D5BD87]">
                        {project.visualLabel}
                      </p>

                      <h2 className="mt-5 max-w-[420px] text-4xl font-semibold leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl">
                        {project.name}
                      </h2>

                      <p className="mt-5 max-w-[370px] text-base leading-8 text-white/70">
                        {project.visualDescription}
                      </p>
                    </div>

                    {/* Bottom technology preview */}

                    <div className="relative z-10 border-t border-white/15 pt-6">
                      <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-white/45">
                        Built with
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((technology) => (
                          <span
                            key={technology}
                            className="border border-white/20 bg-white/5 px-3 py-2 text-xs font-medium text-white/85"
                          >
                            {technology}
                          </span>
                        ))}

                        {project.technologies.length > 4 && (
                          <span className="border border-white/20 px-3 py-2 text-xs text-white/60">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Large background number */}

                    <span className="pointer-events-none absolute -bottom-12 -right-3 select-none text-[190px] font-semibold leading-none tracking-[-0.1em] text-white/[0.035]">
                      {project.number}
                    </span>
                  </div>

                  {/* PROJECT DETAILS */}

                  <div className="flex flex-col justify-center">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-[0.15em] text-[#A45D42]">
                        {project.number} / {project.category}
                      </span>

                      <span className="border border-[#DFE2D9] px-3 py-2 text-xs font-medium text-[#73796F]">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-7 text-3xl font-semibold tracking-[-0.04em] text-[#293C30] sm:text-4xl">
                      {project.name}
                    </h3>

                    <p className="mt-5 text-base leading-8 text-[#73796F] sm:text-lg sm:leading-9">
                      {project.description}
                    </p>

                    {/* OVERVIEW */}

                    <div className="mt-7 border-l-2 border-[#A45D42] pl-5">
                      <p className="text-base leading-8 text-[#73796F]">
                        {project.overview}
                      </p>
                    </div>

                    {/* FEATURES */}

                    <div className="mt-9">
                      <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#92988D]">
                        Key highlights
                      </h4>

                      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3 text-base leading-7 text-[#405442]"
                          >
                            <span className="mt-[10px] h-2 w-2 shrink-0 bg-[#A45D42]" />

                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* TECHNOLOGIES */}

                    <div className="mt-9 border-t border-[#DFE2D9] pt-6">
                      <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#92988D]">
                        Technologies used
                      </h4>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="border border-[#DFE2D9] bg-white px-4 py-2.5 text-sm font-medium text-[#405442] transition-colors duration-300 hover:border-[#A45D42] hover:text-[#A45D42]"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* PROJECT LINK */}

                    {project.liveUrl ? (
                      <div className="mt-9">
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-3 text-base font-semibold text-[#293C30] transition-colors duration-300 hover:text-[#A45D42]"
                        >
                          View live project

                          <ExternalLink
                            size={17}
                            className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                          />
                        </Link>
                      </div>
                    ) : (
                      <div className="mt-9">
                        <span className="inline-flex items-center gap-3 text-base text-[#92988D]">
                          <span className="h-2 w-2 rounded-full bg-[#A45D42]" />
                          Project in development
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* PROJECT APPROACH */}

        <section className="border-y border-[#DFE2D9] bg-white">
          <div className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              {/* Section introduction */}

              <div>
                <div className="mb-8 flex items-center gap-3">
                  <span className="h-px w-10 bg-[#A45D42]" />

                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A45D42]">
                    Beyond the code
                  </span>
                </div>

                <h2 className="max-w-[450px] text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-[#293C30] sm:text-5xl">
                  How I approach a project.
                </h2>

                <p className="mt-7 max-w-[450px] text-base leading-8 text-[#73796F] sm:text-lg sm:leading-9">
                  Good software starts with understanding the problem.
                  I follow a structured approach to turn requirements
                  into practical, maintainable digital solutions.
                </p>
              </div>

              {/* Development steps */}

              <div className="grid gap-0 sm:grid-cols-2">
                {developmentSteps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.number}
                      className={`border-[#DFE2D9] py-7 ${
                        index < 2 ? "border-b" : ""
                      } ${
                        index % 2 === 0 ? "sm:border-r sm:pr-8" : "sm:pl-8"
                      } ${
                        index === 2 || index === 3
                          ? "sm:border-t-0"
                          : ""
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs tracking-[0.16em] text-[#A45D42]">
                          {step.number}
                        </span>

                        <Icon
                          size={22}
                          strokeWidth={1.5}
                          className="text-[#405442]"
                        />
                      </div>

                      <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#293C30]">
                        {step.title}
                      </h3>

                      <p className="mt-4 text-base leading-8 text-[#73796F]">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}

        <section className="border-t border-[#DFE2D9] bg-[#F0F1EC]">
          <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 px-6 py-20 sm:px-10 md:flex-row md:items-end lg:px-12 lg:py-24">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A45D42]">
                What&apos;s next?
              </p>

              <h2 className="mt-5 max-w-[600px] text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#293C30] sm:text-5xl">
                Have an interesting idea?
              </h2>

              <p className="mt-5 max-w-[520px] text-base leading-8 text-[#73796F] sm:text-lg">
                I&apos;m open to software development opportunities,
                collaborating with development teams, and building
                meaningful digital solutions.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex min-h-14 items-center justify-center gap-3 bg-[#293C30] px-8 py-4 text-base font-semibold !text-white transition-colors duration-300 hover:bg-[#A45D42] hover:!text-white"
            >
              Let&apos;s talk

              <ArrowUpRight
                size={18}
                className="!text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}