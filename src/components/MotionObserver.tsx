"use client";

import { useEffect } from "react";

export default function MotionObserver() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      [
        ".site-header",
        "main > section",
        ".project-row",
        ".skill-group",
        ".experience-row",
        ".site-footer",
      ].join(",")
    );

    document.body.classList.add("motion-ready");

    const delayCounters: Record<string, number> = {};

    targets.forEach((element) => {
      element.setAttribute("data-motion", "");

      const motionGroup = [
        "project-row",
        "skill-group",
        "experience-row",
      ].find((className) => element.classList.contains(className));

      if (motionGroup) {
        const position = delayCounters[motionGroup] ?? 0;

        element.style.setProperty(
          "--motion-delay",
          `${(position % 4) * 90}ms`
        );

        delayCounters[motionGroup] = position + 1;
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("motion-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    targets.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.body.classList.remove("motion-ready");
    };
  }, []);

  return null;
}