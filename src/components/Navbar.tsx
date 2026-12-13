"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Download } from "lucide-react";
import MotionObserver from "@/components/MotionObserver";

const navigation = [
  { label: "Home", href: "/", key: "home" },
  { label: "About", href: "/about", key: "about" },
  { label: "Projects", href: "/projects", key: "projects" },
  { label: "Experience", href: "/experience", key: "experience" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <MotionObserver />

      <header className="site-header">
        <nav className="navbar">
          {/* Logo */}
          <Link href="/" className="nav-logo" scroll={true}>
            <strong>Sathish Kumar.S</strong>
            <span>Full Stack Developer</span>
          </Link>

          {/* Navigation */}
          <ul className="nav-links">
            {navigation.map((item) => {
              const isActive = pathname === item.href;

              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    scroll={true}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Navbar Actions */}
          <div className="flex items-center gap-3">
            {/* Download Resume */}
            <a
              href="/resume/SATHISH_KUMAR_S_DEVELOPER_RESUME.pdf"
              download="Sathish_Kumar_Resume.pdf"
              className="nav-contact"
              aria-label="Download Sathish Kumar's resume"
            >
              Resume
              <Download size={14} />
            </a>

            {/* Contact Button */}
            <Link
              href="/contact"
              className="nav-contact"
              scroll={true}
            >
              Let's talk
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}