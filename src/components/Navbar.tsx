"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faTimes,
  faChevronDown,
  faChevronUp,
} from "@fortawesome/free-solid-svg-icons";

interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

function DesktopNavItem({
  link,
  isActive,
}: {
  link: NavLink;
  isActive: boolean;
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setDropdownOpen(false), 150);
  };

  if (link.children) {
    return (
      <li
        className="relative group"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          className={`flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 hover:text-[#22C55E] ${isActive ? "text-[#22C55E]" : "text-white/90"
            }`}
          aria-expanded={dropdownOpen}
          onClick={() => setDropdownOpen((prev) => !prev)}
        >
          {link.label}
          <FontAwesomeIcon
            icon={dropdownOpen ? faChevronUp : faChevronDown}
            className="text-[10px] transition-transform duration-200"
          />
        </button>
      </li>
    );
  }

  return (
    <li>
      <Link
        href={link.href}
        className={`relative text-sm font-medium transition-colors duration-200 hover:text-[#22C55E] ${isActive ? "text-[#22C55E]" : "text-white/90"
          }`}
      >
        {link.label}
        <span
          className={`absolute -bottom-1 left-0 h-0.5 bg-[#22C55E] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
            }`}
        />
      </Link>
    </li>
  );
}

function SidebarNavItem({
  link,
  isActive,
  onClose,
}: {
  link: NavLink;
  isActive: boolean;
  onClose: () => void;
}) {
  const [subOpen, setSubOpen] = useState(false);

  if (link.children) {
    return (
      <li>
        <button
          onClick={() => setSubOpen((prev) => !prev)}
          className={`w-full flex items-center justify-between py-3 px-4 rounded-lg text-sm font-medium transition-colors duration-200 hover:bg-white/5 ${isActive ? "text-[#22C55E]" : "text-white/80"
            }`}
          aria-expanded={subOpen}
        >
          {link.label}
          <FontAwesomeIcon
            icon={subOpen ? faChevronUp : faChevronDown}
            className="text-[10px]"
          />
        </button>

        <div
          className={`overflow-hidden transition-all duration-300 ${subOpen ? "max-h-60" : "max-h-0"
            }`}
        >
          <ul className="pl-4 pb-1">
            {link.children.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={onClose}
                  className="block py-2 px-4 text-sm text-white/60 hover:text-[#22C55E] transition-colors duration-150 rounded-lg hover:bg-white/5"
                >
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </li>
    );
  }

  return (
    <li>
      <Link
        href={link.href}
        onClick={onClose}
        className={`block py-3 px-4 rounded-lg text-sm font-medium transition-colors duration-200 hover:bg-white/5 ${isActive ? "text-[#22C55E]" : "text-white/80"
          }`}
      >
        {link.label}
      </Link>
    </li>
  );
}

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    if (sidebarOpen) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [sidebarOpen]);

  useEffect(() => {
    if (!sidebarOpen || !sidebarRef.current) return;
    const sidebar = sidebarRef.current;
    const focusable = sidebar.querySelectorAll<HTMLElement>(
      'a, button, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    const trapFocus = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    sidebar.addEventListener("keydown", trapFocus);
    first?.focus();
    return () => sidebar.removeEventListener("keydown", trapFocus);
  }, [sidebarOpen]);

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const toggleSidebar = useCallback(
    () => setSidebarOpen((prev) => !prev),
    []
  );

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
          ? "bg-black/85 backdrop-blur-md shadow-lg shadow-black/10"
          : "bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 py-4">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-white tracking-tight">
            Dev <span className="text-gray-500">/</span> Abdullah
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <DesktopNavItem
                key={link.label}
                link={link}
                isActive={
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href)
                }
              />
            ))}
          </ul>

          <button
            className="lg:hidden relative w-10 h-10 flex items-center justify-center text-white text-xl rounded-lg hover:bg-white/10 transition-colors duration-200"
            onClick={toggleSidebar}
            aria-expanded={sidebarOpen}
            aria-controls="mobile-sidebar"
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          >
            <FontAwesomeIcon
              icon={sidebarOpen ? faTimes : faBars}
              className="transition-transform duration-300"
            />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-60 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${sidebarOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      <aside
        ref={sidebarRef}
        id="mobile-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed top-0 left-0 z-70 h-full w-3/4 max-w-[320px] bg-neutral-900 shadow-2xl shadow-black/50 flex flex-col transition-transform duration-300 ease-in-out lg:hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="relative px-6 pt-8 pb-6 border-b border-white/10">
          <button
            onClick={closeSidebar}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-white/60 hover:text-white rounded-lg hover:bg-white/10 transition-colors duration-200"
            aria-label="Close sidebar"
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>

          <div className="w-20 h-20 mx-auto rounded-full overflow-hidden ring-2 ring-gray-700/50 ring-offset-2 ring-offset-neutral-900 mb-4">
            <Image
              src="/thatisme.jpg"
              alt="Abdullah — Developer"
              width={80}
              height={80}
              className="object-cover w-full h-full"
            />
          </div>
          <p className="text-center text-white font-semibold text-base">
            Abdullah
          </p>
          <p className="text-center text-white/40 text-xs mt-0.5">
            Front-End Developer
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <SidebarNavItem
                key={link.label}
                link={link}
                isActive={
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href)
                }
                onClose={closeSidebar}
              />
            ))}
          </ul>
        </nav>

        <div className="px-6 py-5 border-t border-white/10">
          <p className="text-[11px] text-white/30 text-center leading-relaxed">
            Copyright ©2026 All rights reserved |<br />
            This template is made with{" "}
            <span className="text-red-400">❤</span> by{" "}
            <a
              href="https://www.linkedin.com/in/abdullah-ashraf-abdullah-8ba90b398"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-gray-700 transition-colors duration-200 underline underline-offset-2"
            >
              Abdullah Ashraf
            </a>
          </p>
        </div>
      </aside>
    </>
  );
}
