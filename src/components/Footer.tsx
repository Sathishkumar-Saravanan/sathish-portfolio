import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <p className="footer-copy">
            © {new Date().getFullYear()} Sathish Kumar S. Built with care.
          </p>

          <div className="footer-links">
            <Link
              href="https://github.com/Sathishkumar-Saravanan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={15} />
              GitHub
              <ArrowUpRight size={11} />
            </Link>

            <Link
              href="https://linkedin.com/in/sathishkumar-saravanan-664538299"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={15} />
              LinkedIn
              <ArrowUpRight size={11} />
            </Link>

            <Link
              href="mailto:sathishkumarsaravanan31@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope size={15} />
              Email
              <ArrowUpRight size={11} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}