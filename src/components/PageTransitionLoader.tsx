"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";

export default function PageTransitionLoader() {
  const pathname = usePathname();

  const [isLoading, setIsLoading] = useState(false);

  const previousPath = useRef(pathname);
  const loadingStartedAt = useRef(0);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }

    if (fallbackTimer.current) {
      clearTimeout(fallbackTimer.current);
      fallbackTimer.current = null;
    }
  }, []);

  // Start the loader when an internal page link is clicked.
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) return;

      const link = target.closest("a");

      if (!link) return;

      const href = link.getAttribute("href");

      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        link.target === "_blank" ||
        link.hasAttribute("download")
      ) {
        return;
      }

      const destination = new URL(href, window.location.href);

      if (destination.origin !== window.location.origin) return;

      const currentPath =
        window.location.pathname + window.location.search;

      const nextPath = destination.pathname + destination.search;

      if (currentPath === nextPath) return;

      clearTimers();

      loadingStartedAt.current = Date.now();

      setIsLoading(true);

      fallbackTimer.current = setTimeout(() => {
        setIsLoading(false);
        clearTimers();
      }, 10000);
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimers();
    };
  }, [clearTimers]);

  // Scroll to the top whenever the destination page changes.
  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;

    previousPath.current = pathname;

    window.scrollTo(0, 0);

    // Run again after the browser has completed the route update.
    const firstFrame = requestAnimationFrame(() => {
      window.scrollTo(0, 0);

      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
    };
  }, [pathname]);

  // Hide the loader after the destination page has changed.
  useEffect(() => {
    if (!isLoading) return;

    if (previousPath.current !== pathname) return;

    const elapsed = Date.now() - loadingStartedAt.current;
    const remaining = Math.max(600 - elapsed, 0);

    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
    }

    hideTimer.current = setTimeout(() => {
      setIsLoading(false);
      clearTimers();
    }, remaining);

    return () => {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
        hideTimer.current = null;
      }
    };
  }, [pathname, isLoading, clearTimers]);

  return (
    <div
      className={`page-transition-loader ${
        isLoading ? "page-transition-loader-active" : ""
      }`}
      aria-hidden="true"
    >
      <div className="page-transition-progress" />

      <div className="page-transition-spinner">
        <span />
      </div>
    </div>
  );
}