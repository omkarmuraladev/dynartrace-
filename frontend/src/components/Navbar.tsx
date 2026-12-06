"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Search,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

import "../styles/Navbar.css";

const navigationMenus = {
  Platform: [
    { label: "Platform Overview", href: "/platform" },
    { label: "Application Observability", href: "/platform/application-observability" },
    { label: "Infrastructure Observability", href: "/platform/infrastructure" },
    { label: "AI Observability", href: "/platform/ai-observability" },
    { label: "Digital Experience", href: "/platform/digital-experience" },
  ],

  Solutions: [
    { label: "Cloud Solutions", href: "/solutions/cloud" },
    { label: "Application Security", href: "/solutions/security" },
    { label: "Business Analytics", href: "/solutions/analytics" },
    { label: "DevOps", href: "/solutions/devops" },
  ],

  Resources: [
    { label: "Resource Center", href: "/resources" },
    { label: "Blog", href: "/resources/blog" },
    { label: "Documentation", href: "/resources/documentation" },
    { label: "Customer Stories", href: "/resources/customers" },
    { label: "Webinars", href: "/resources/webinars" },
  ],

  Company: [
    { label: "About Us", href: "/company" },
    { label: "Leadership", href: "/company/leadership" },
    { label: "Careers", href: "/company/careers" },
    { label: "Contact Us", href: "/company/contact" },
  ],

  Support: [
    { label: "Support Center", href: "/support" },
    { label: "Documentation", href: "/support/documentation" },
    { label: "Community", href: "/support/community" },
    { label: "Contact Support", href: "/support/contact" },
  ],
};

type MenuName = keyof typeof navigationMenus;

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<MenuName | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pathname, setPathname] = useState(
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  const navbarRef = useRef<HTMLElement>(null);

  // Detect current page
  useEffect(() => {
    const updatePath = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener("popstate", updatePath);

    return () => {
      window.removeEventListener("popstate", updatePath);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Navbar background according to current page
  const getNavbarTheme = () => {
    if (pathname.startsWith("/solutions")) return "navbar-light";
    if (pathname.startsWith("/pricing")) return "navbar-light";
    if (pathname.startsWith("/platform")) return "navbar-blue";
    if (pathname.startsWith("/resources")) return "navbar-purple";
    if (pathname.startsWith("/company")) return "navbar-gray";

    return "navbar-dark";
  };

  const toggleMenu = (menu: MenuName) => {
    setActiveMenu((current) => current === menu ? null : menu);
    setSearchOpen(false);
  };

  return (
    <header
      ref={navbarRef}
      className={`navbar ${getNavbarTheme()}`}
    >
      <nav className="navbar-container">

        {/* COMPANY LOGO */}
        <a href="/" className="navbar-logo">
          <span className="logo-symbol">
            <span className="logo-piece logo-green"></span>
            <span className="logo-piece logo-purple"></span>
            <span className="logo-piece logo-blue"></span>
            <span className="logo-piece logo-black"></span>
          </span>

          <span className="logo-text">dynatrace</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="navbar-links">

          {(
            ["Platform", "Solutions", "Resources", "Company"] as MenuName[]
          ).map((menu) => (
            <div className="nav-dropdown" key={menu}>

              <button
                className={`nav-link dropdown-trigger ${
                  activeMenu === menu ? "active" : ""
                }`}
                onClick={() => toggleMenu(menu)}
                aria-expanded={activeMenu === menu}
              >
                {menu}
                <ChevronDown
                  size={17}
                  className={`dropdown-icon ${
                    activeMenu === menu ? "rotate" : ""
                  }`}
                />
              </button>

              {activeMenu === menu && (
                <div className="dropdown-menu">
                  <div className="dropdown-heading">
                    {menu}
                  </div>

                  {navigationMenus[menu].map((item) => (
                    <a
                      href={item.href}
                      key={item.label}
                      className="dropdown-item"
                    >
                      {item.label}
                      <ArrowRight size={15} />
                    </a>
                  ))}
                </div>
              )}

            </div>
          ))}

          {/* PRICING */}
          <a href="/pricing" className="nav-link">
            Pricing
          </a>

        </div>

        {/* RIGHT SIDE NAVIGATION */}
        <div className="navbar-actions">

          {/* SUPPORT DROPDOWN */}
          <div className="nav-dropdown">

            <button
              className="nav-link dropdown-trigger"
              onClick={() => toggleMenu("Support")}
              aria-expanded={activeMenu === "Support"}
            >
              Support
              <ChevronDown
                size={17}
                className={`dropdown-icon ${
                  activeMenu === "Support" ? "rotate" : ""
                }`}
              />
            </button>

            {activeMenu === "Support" && (
              <div className="dropdown-menu support-menu">
                <div className="dropdown-heading">
                  Support
                </div>

                {navigationMenus.Support.map((item) => (
                  <a
                    href={item.href}
                    key={item.label}
                    className="dropdown-item"
                  >
                    {item.label}
                    <ArrowRight size={15} />
                  </a>
                ))}
              </div>
            )}

          </div>

          {/* LOGIN */}
          <a href="/login" className="nav-link login-link">
            Login
          </a>

          {/* SEARCH */}
          <div className="search-container">

            <button
              className="search-button"
              aria-label="Search"
              onClick={() => {
                setSearchOpen(!searchOpen);
                setActiveMenu(null);
              }}
            >
              {searchOpen ? <X size={21} /> : <Search size={21} />}
            </button>

            {searchOpen && (
              <form
                className="search-panel"
                onSubmit={(e) => {
                  e.preventDefault();
                  const input = e.currentTarget.elements.namedItem(
                    "search"
                  ) as HTMLInputElement;
                  if (input.value.trim()) {
                    window.location.href =
                      `/search?q=${encodeURIComponent(input.value)}`;
                  }
                }}
              >
                <input
                  name="search"
                  type="search"
                  placeholder="Search Dynatrace..."
                  autoFocus
                />
                <button type="submit">
                  <Search size={19} />
                </button>
              </form>
            )}

          </div>

          {/* START FREE TRIAL */}
          <a href="/free-trial" className="trial-button">
            Start free trial
          </a>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu-button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </nav>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="mobile-navigation">

          {(
            ["Platform", "Solutions", "Resources", "Company"] as MenuName[]
          ).map((menu) => (
            <div className="mobile-menu-group" key={menu}>

              <button
                className="mobile-nav-link"
                onClick={() => toggleMenu(menu)}
              >
                {menu}
                <ChevronDown
                  size={18}
                  className={activeMenu === menu ? "rotate" : ""}
                />
              </button>

              {activeMenu === menu && (
                <div className="mobile-submenu">
                  {navigationMenus[menu].map((item) => (
                    <a href={item.href} key={item.label}>
                      {item.label}
                    </a>
                  ))}
                </div>
              )}

            </div>
          ))}

          <a href="/pricing" className="mobile-nav-link">
            Pricing
          </a>

          <div className="mobile-menu-group">
            <button
              className="mobile-nav-link"
              onClick={() => toggleMenu("Support")}
            >
              Support
              <ChevronDown
                size={18}
                className={activeMenu === "Support" ? "rotate" : ""}
              />
            </button>

            {activeMenu === "Support" && (
              <div className="mobile-submenu">
                {navigationMenus.Support.map((item) => (
                  <a href={item.href} key={item.label}>
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="/login" className="mobile-nav-link">
            Login
          </a>

          <a href="/free-trial" className="mobile-trial-button">
            Start free trial
          </a>

        </div>
      )}

    </header>
  );
}
