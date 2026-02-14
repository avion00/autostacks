import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronRight,
  Building2,
  Stethoscope,
  ShieldCheck,
  Building,
  Home,
  Bot,
  Sparkles,
  MessageSquare,
  Briefcase,
  Wrench,
  Box,
  PhoneCall,
  Layers2,
  NotebookPen,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate, useLocation } from "react-router-dom";

/**
 * Data
 */
const NAV = {
  industries: {
    label: "Industries",
    items: [
      { key: "manufacturing", label: "Manufacturing", icon: Building2 },
      { key: "healthcare", label: "Healthcare", icon: Stethoscope },
      { key: "insurance", label: "Insurance", icon: ShieldCheck },
      { key: "real-estate", label: "Real Estate", icon: Home },
    ],
    // Right-side panel for the selected industry (sample content)
    panels: {
      manufacturing: {
        title: "Manufacturing AI Solutions",
        links: [
          "CAD to BOM Extraction",
          "Visual Inspection",
          "Inventory Management",
          "AI Quoting & Estimation",
          "P&ID Digitization",
          "AI Customer Support",
          "Document Search",
          "Quality Control",
        ],
      },
      healthcare: {
        title: "Healthcare AI Solutions",
        links: [
          "Medical Coding Assistant",
          "Claims Triage",
          "Patient FAQ Agent",
          "Care Navigation",
          "Document Search",
          "RPA for Intake",
        ],
      },
      insurance: {
        title: "Insurance AI Solutions",
        links: [
          "FNOL Intake",
          "Claims Summaries",
          "Policy QA",
          "Agent Assist",
          "Document AI",
        ],
      },
     
      "real-estate": {
        title: "Real Estate AI Solutions",
        links: [
          "Lead Qualification",
          "Property Doc Search",
          "Comps Extractor",
          "Scheduling Agent",
        ],
      },
    } as Record<
      string,
      {
        title: string;
        links: string[];
      }
    >,
  },
  buildAI: {
    label: "Build AI",
    items: [
      { label: "Agentic AI", icon: Bot, path: "/build/agentic-ai" },
      { label: "Generative AI", icon: Sparkles, path: "/build/generative-ai" },
      { label: "AI Chatbot", icon: MessageSquare, path: "/build/ai-chatbot" },
      { label: "AI Consulting", icon: Briefcase, path: "/build/ai-consulting" },
      { label: "ML Development", icon: Wrench, path: "/build/ml-development" },
    ],
  },
  
  services: {
    label: "Services",
    items: [
      { key: "ui-ux", label: "UI/UX Design", icon: Sparkles },
      { key: "app-development", label: "App Development", icon: Bot },
      { key: "web-development", label: "Web Development", icon: Layers2 },
      { key: "branding", label: "Branding & Identity", icon: Briefcase },
    ],
    panels: {
      "ui-ux": {
        title: "UI/UX Design Workflow",
        links: [
          "User Research & Personas",
          "Wireframing & Low-Fidelity Mockups",
          "High-Fidelity Prototypes (Figma)",
          "Usability Testing",
          "Design System & Handoff",
        ],
      },
      "app-development": {
        title: "App Development Process",
        links: [
          "Requirement Analysis",
          "Architecture & UI Integration",
          "API Development",
          "Testing & Debugging",
          "Play Store / App Store Deployment",
        ],
      },
      "web-development": {
        title: "Web Development Lifecycle",
        links: [
          "UI Integration & Responsiveness",
          "Backend & Database Setup",
          "CMS / Admin Panel Creation",
          "SEO & Performance Optimization",
          "Deployment & Maintenance",
        ],
      },
      branding: {
        title: "Branding & Creative Services",
        links: [
          "Logo Design",
          "Typography & Color Guidelines",
          "Brand Voice Development",
          "Marketing Collateral Design",
          "Social Media Identity",
        ],
      },
    } as Record<
      string,
      {
        title: string;
        links: string[];
      }
    >,
  },
};

const Header = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Load dark mode preference from localStorage, default to dark
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    // If no saved theme, default to dark mode
    if (savedTheme === null) {
      return true; // Default to dark mode
    }
    return savedTheme === 'dark';
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  // desktop hover state
  const [openMenu, setOpenMenu] = useState<
    null | "industries" | "buildAI" | "services"
  >(null);

  // ⬇️ Add this helper
  const handleLogoClick = () => {
    // close mobile menu if open
    if (mobileOpen) setMobileOpen(false);

    if (location.pathname === "/") {
      // already on home → scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // go to home, then ensure top
      navigate("/");
      // wait a tick for route change, then scroll
      setTimeout(() => window.scrollTo({ top: 0, behavior: "auto" }), 0);
    }
  };

  const [industryTab, setIndustryTab] = useState("manufacturing");
  const [serviceTab, setServiceTab] = useState("ui-ux");

  // small “hover intent” to prevent flicker
  const hoverTimer = useRef<number | null>(null);
  const openWithIntent = (key: typeof openMenu) => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    setOpenMenu(key);
  };
  const closeWithIntent = () => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenMenu(null), 100);
  };

  // Apply dark mode and persist to localStorage
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark-mode");
      document.documentElement.classList.remove("light-mode");
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.add("light-mode");
      document.documentElement.classList.remove("dark-mode");
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const ThemeToggle = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div
      className={cn(
        "flex items-center gap-2",
        isMobile ? "py-2" : "px-3 py-2 rounded-full"
      )}
    >
      {isMobile && <span className="text-sm text-muted-foreground">Theme</span>}
      <Moon
        className={cn(isDarkMode ? "text-primary" : "text-muted-foreground")}
        size={18}
      />
      <Switch
        checked={!isDarkMode}
        onCheckedChange={() => setIsDarkMode((v) => !v)}
      />
      <Sun
        className={cn(!isDarkMode ? "text-primary" : "text-muted-foreground")}
        size={18}
      />
    </div>
  );

  const NavLinkBase = ({
    children,
    onMouseEnter,
    onMouseLeave,
    onClick,
    active,
  }: React.PropsWithChildren<{
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    onClick?: () => void;
    active?: boolean;
  }>) => (
    <button
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={cn(
        "px-4 py-3 text-sm flex items-center rounded-full transition-all duration-200 ease-out",
        active
          ? "bg-accent text-accent-foreground shadow-md"
          : "text-muted-foreground hover:text-accent-foreground hover:bg-accent hover:shadow-md"
      )}
    >
      {children}
    </button>
  );

  return (
    <div className="sticky top-0 z-50 py-8 px-4">
      <header className="w-full max-w-7xl mx-auto py-3 px-6 md:px-8 flex items-center justify-between">
        <div
          className="cursor-pointer"
          onClick={handleLogoClick}
          role="link"
          aria-label="Go to homepage"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleLogoClick();
          }}
          title="Go to homepage"
        >
          <Logo />
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-3 rounded-2xl text-muted-foreground hover:text-foreground"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2">
          <div className="rounded-full px-1 py-1 backdrop-blur-md bg-background/80 border border-border shadow-lg flex items-center gap-1 relative">
            {/* Industries (mega menu) */}
            <div
              onMouseEnter={() => openWithIntent("industries")}
              onMouseLeave={closeWithIntent}
              className="relative"
            >
              <NavLinkBase active={openMenu === "industries" || location.pathname.startsWith("/industries")}>
                <Building2 size={16} className="inline-block mt-[2px] mr-1.5" />
                Industries
              </NavLinkBase>

              {/* Panel */}
              <div
                className={cn(
                  "pointer-events-none absolute left-0 top-14 w-[720px] rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-xl transition-all duration-200",
                  openMenu === "industries"
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2"
                )}
              >
                <div className="grid grid-cols-12 gap-0">
                  {/* Left list */}
                  <div className="col-span-4 p-3 border-r border-border">
                    {NAV.industries.items.map((it) => {
                      const Icon = it.icon;
                      const isCurrentPage = location.pathname.includes(`/industries/${it.key}`);
                      const active = industryTab === it.key || isCurrentPage;
                      return (
                        <button
                          key={it.key}
                          onMouseEnter={() => setIndustryTab(it.key)}
                          onClick={() => navigate(`/industries/${it.key}`)}
                          className={cn(
                            "w-full flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors",
                            active
                              ? "bg-accent text-accent-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                          )}
                        >
                          <Icon size={16} />
                          {it.label}
                          <ChevronRight className="ml-auto" size={16} />
                        </button>
                      );
                    })}
                  </div>

                  {/* Right grid */}
                  <div className="col-span-8 p-4">
                    <div className="mb-2 text-xs uppercase text-muted-foreground">
                      {NAV.industries.panels[industryTab].title}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {NAV.industries.panels[industryTab].links.map((l) => {
                        const linkPath = `/industries/${industryTab}/${l.toLowerCase().replace(/\s+/g, "-")}`;
                        const isActive = location.pathname === linkPath;
                        return (
                          <button
                            key={l}
                            onClick={() => navigate(linkPath)}
                            className={cn(
                              "flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition",
                              isActive
                                ? "bg-accent text-accent-foreground font-medium"
                                : "text-foreground/90 hover:bg-muted"
                            )}
                          >
                            <span className="i-dot h-1.5 w-1.5 rounded-full bg-primary" />
                            {l}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Build AI */}
            <div
              onMouseEnter={() => openWithIntent("buildAI")}
              onMouseLeave={closeWithIntent}
              className="relative"
            >
              <NavLinkBase active={openMenu === "buildAI" || location.pathname.startsWith("/build")}>
                <Bot size={16} className="inline-block  mt-[2px] mr-1.5" />
                Build AI
              </NavLinkBase>

              <div
                className={cn(
                  "pointer-events-none absolute left-0 top-14 w-64 rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-xl transition-all duration-200",
                  openMenu === "buildAI"
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2"
                )}
              >
                <ul className="p-2">
                  {NAV.buildAI.items.map((it) => {
                    const Icon = it.icon;
                    const isActive = location.pathname === it.path;
                    return (
                      <li key={it.label}>
                        <button
                          onClick={() => navigate(it.path)}
                          className={cn(
                            "w-full flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition",
                            isActive
                              ? "bg-accent text-accent-foreground font-medium"
                              : "text-foreground/90 hover:bg-muted"
                          )}
                        >
                          <Icon size={16} />
                          {it.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Services */}
            <div
              onMouseEnter={() => openWithIntent("services")}
              onMouseLeave={closeWithIntent}
              className="relative"
            >
              <NavLinkBase active={openMenu === "services" || location.pathname.startsWith("/services")}>
                <Wrench size={16} className="inline-block mt-[2px] mr-1.5 " />
                Services
              </NavLinkBase>

              <div
                className={cn(
                  "pointer-events-none absolute left-0 top-14 w-[668px] rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-xl transition-all duration-200",
                  openMenu === "services"
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2"
                )}
              >
                <div className="grid grid-cols-9 gap-0">
                  {/* Left list */}
                  <div className="col-span-4 p-3 border-r border-border">
                    {NAV.services.items.map((it) => {
                      const Icon = it.icon;
                      const isCurrentPage = location.pathname.includes(`/services/${it.key}`);
                      const active = serviceTab === it.key || isCurrentPage;
                      return (
                        <button
                          key={it.key}
                          onMouseEnter={() => setServiceTab(it.key)}
                          onClick={() => navigate(`/services/${it.key}`)}
                          className={cn(
                            "w-full flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors",
                            active
                              ? "bg-accent text-accent-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                          )}
                        >
                          <Icon size={16} />
                          {it.label}
                          <ChevronRight className="ml-auto" size={16} />
                        </button>
                      );
                    })}
                  </div>

                  {/* Right grid */}
                  <div className="col-span-8 p-4">
                    <div className="mb-2 text-xs uppercase text-muted-foreground">
                      {NAV.services.panels[serviceTab].title}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {NAV.services.panels[serviceTab].links.map((l) => {
                        const linkPath = `/services/${serviceTab}/${l.toLowerCase().replace(/\s+/g, "-")}`;
                        const isActive = location.pathname === linkPath;
                        return (
                          <button
                            key={l}
                            onClick={() => navigate(linkPath)}
                            className={cn(
                              "flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition",
                              isActive
                                ? "bg-accent text-accent-foreground font-medium"
                                : "text-foreground/90 hover:bg-muted"
                            )}
                          >
                            <span className="i-dot h-1.5 w-1.5 rounded-full bg-primary" />
                            {l}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simple links */}
            {/* <NavLinkBase
              onClick={() => navigate("/work")}
              active={location.pathname.startsWith("/work")}
            >
              <Layers2 size={16} className="inline-block mt-[2px] mr-1.5" />
              Work
            </NavLinkBase> */}
            <NavLinkBase
              onClick={() => navigate("/company")}
              active={location.pathname.startsWith("/company")}
            >
              <Building2 size={16} className="inline-block mt-[2px] mr-1.5" />
              Company
            </NavLinkBase>
            <NavLinkBase
              onClick={() => navigate("/blog")}
              active={location.pathname.startsWith("/blog")}
            >
              <NotebookPen size={16} className="inline-block mt-[2px] mr-1.5" />
              Blog
            </NavLinkBase>
          </div>
        </nav>

        {/* Right cluster */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          {/* {user ? (
            <>
              <span className="text-sm text-muted-foreground">
                {user.email}
              </span>
              <Button
                variant="ghost"
                onClick={signOut}
                className="text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                Sign Out
              </Button>
            </>
          ) : (
            <Button
              variant="ghost"
              onClick={() => navigate("/auth")}
              className="text-muted-foreground hover:text-foreground hover:bg-muted"
            >
              Log in
            </Button>
          )} */}
          <Button onClick={() => navigate("/contact")} className="rounded-full border">
            Contact us
          </Button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="md:hidden absolute top-32 left-4 right-4 bg-background/95 backdrop-blur-md py-4 px-6 border border-border rounded-2xl shadow-lg z-50">
            <div className="space-y-2">
              {/* Industries accordion */}
              <details className="group rounded-xl border border-border">
                <summary className={cn(
                  "flex items-center justify-between px-4 py-3 cursor-pointer",
                  location.pathname.startsWith("/industries") && "bg-accent text-accent-foreground"
                )}>
                  <span>Industries</span>
                  <ChevronRight
                    className="transition group-open:rotate-90"
                    size={18}
                  />
                </summary>
                <div className="px-2 pb-3 space-y-1">
                  {NAV.industries.items.map((it) => {
                    const isCurrentCategory = location.pathname.includes(`/industries/${it.key}`);
                    return (
                      <details key={it.key} className="rounded-lg">
                        <summary className={cn(
                          "flex items-center gap-2 px-3 py-2 cursor-pointer text-sm rounded-lg",
                          isCurrentCategory
                            ? "bg-accent text-accent-foreground"
                            : "hover:bg-muted"
                        )}>
                          <it.icon size={16} />
                          {it.label}
                          <ChevronRight className="ml-auto" size={16} />
                        </summary>
                        <div className="pl-8 pr-3 pb-2 space-y-1">
                          <div className="text-xs text-muted-foreground py-1">
                            {NAV.industries.panels[it.key].title}
                          </div>
                          {NAV.industries.panels[it.key].links.map((l) => {
                            const linkPath = `/industries/${it.key}/${l.toLowerCase().replace(/\s+/g, "-")}`;
                            const isActive = location.pathname === linkPath;
                            return (
                              <button
                                key={l}
                                onClick={() => {
                                  setMobileOpen(false);
                                  navigate(linkPath);
                                }}
                                className={cn(
                                  "block w-full text-left px-2 py-1.5 text-sm rounded-md",
                                  isActive
                                    ? "bg-accent text-accent-foreground font-medium"
                                    : "hover:bg-muted"
                                )}
                              >
                                {l}
                              </button>
                            );
                          })}
                        </div>
                      </details>
                    );
                  })}
                </div>
              </details>

              {/* Build AI */}
              <details className="group rounded-xl border border-border">
                <summary className={cn(
                  "flex items-center justify-between px-4 py-3 cursor-pointer",
                  location.pathname.startsWith("/build") && "bg-accent text-accent-foreground"
                )}>
                  <span>Build AI</span>
                  <ChevronRight
                    className="transition group-open:rotate-90"
                    size={18}
                  />
                </summary>
                <div className="px-2 pb-3 space-y-1">
                  {NAV.buildAI.items.map((it) => {
                    const isActive = location.pathname === it.path;
                    return (
                      <button
                        key={it.label}
                        onClick={() => {
                          setMobileOpen(false);
                          navigate(it.path);
                        }}
                        className={cn(
                          "w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm",
                          isActive
                            ? "bg-accent text-accent-foreground font-medium"
                            : "hover:bg-muted"
                        )}
                      >
                        <it.icon size={16} />
                        {it.label}
                      </button>
                    );
                  })}
                </div>
              </details>

              {/* Simple links */}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/work");
                }}
                className={cn(
                  "w-full text-left px-4 py-3 rounded-lg hover:bg-muted",
                  location.pathname.startsWith("/work") && "bg-accent text-accent-foreground"
                )}
              >
                Work
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/company");
                }}
                className={cn(
                  "w-full text-left px-4 py-3 rounded-lg hover:bg-muted",
                  location.pathname.startsWith("/company") && "bg-accent text-accent-foreground"
                )}
              >
                Company
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/blog");
                }}
                className={cn(
                  "w-full text-left px-4 py-3 rounded-lg hover:bg-muted",
                  location.pathname.startsWith("/blog") && "bg-accent text-accent-foreground"
                )}
              >
                Blog
              </button>

              <ThemeToggle isMobile />
              <Button
                onClick={() => navigate("/contact")}
                className="w-full rounded-full mt-2"
              >
                Contact us
              </Button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};

export default Header;
