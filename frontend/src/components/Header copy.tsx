import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import {
  Menu,
  X,
  CircleDot,
  Cog,
  DollarSign,
  Sun,
  Moon,
  PhoneCall,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [activePage, setActivePage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const isHomePage = location.pathname === "/";

  // Theme effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark-mode");
      document.documentElement.classList.remove("light-mode");
    } else {
      document.documentElement.classList.add("light-mode");
      document.documentElement.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  // Reset active page when not on home page
  useEffect(() => {
    if (!isHomePage) {
      setActivePage("home");
    }
  }, [isHomePage, location.pathname]);

  const handleNavClick = (page: string) => (e: React.MouseEvent) => {
    e.preventDefault();

    if (!isHomePage) {
      navigate("/");
      setTimeout(() => {
        scrollToSection(page);
      }, 100);
    } else {
      setActivePage(page);
      scrollToSection(page);
    }
    setMobileMenuOpen(false);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePageNavigation = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const handleHomeClick = () => {
    if (!isHomePage) {
      navigate("/");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Navigation items configuration
  const homeNavItems = [
    { id: "home", label: "Home", icon: CircleDot },
    { id: "services", label: "Services", icon: Cog },
    { id: "pricing", label: "Pricing", icon: DollarSign },
    { id: "contact", label: "Contact", icon: PhoneCall },
  ];

  const otherPageNavItems = [
    { path: "/services", label: "Services", icon: CircleDot },
    { path: "/about", label: "About", icon: CircleDot },
    { path: "/contact", label: "Contact", icon: PhoneCall },
    { path: "/check-py", label: "CheckPy" },
  ];

  const renderNavItem = (
    item: (typeof homeNavItems)[0] | (typeof otherPageNavItems)[0],
    isHome: boolean
  ) => {
    if (isHome) {
      const homeItem = item as (typeof homeNavItems)[0];
      const Icon = homeItem.icon;
      return (
        <ToggleGroupItem
          value={homeItem.id}
          className={cn(
            "px-4 py-2 rounded-full transition-colors",
            activePage === homeItem.id
              ? "text-accent-foreground bg-accent"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
          onClick={
            homeItem.id === "home"
              ? handleHomeClick
              : handleNavClick(homeItem.id)
          }
        >
          <Icon size={16} className="inline-block mr-1.5" /> {homeItem.label}
        </ToggleGroupItem>
      );
    } else {
      const pageItem = item as (typeof otherPageNavItems)[0];
      const Icon = pageItem.icon;
      return (
        <button
          onClick={() => handlePageNavigation(pageItem.path)}
          className={cn(
            "px-4 py-2 rounded-full transition-colors",
            location.pathname === pageItem.path
              ? "text-accent-foreground bg-accent"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
        >
          {Icon && <Icon size={16} className="inline-block mr-1.5" />}
          {pageItem.label}
        </button>
      );
    }
  };

  const ThemeToggle = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div
      className={`flex items-center ${
        isMobile ? "justify-between px-3 py-2" : "gap-2 rounded-full px-3 py-2"
      }`}
    >
      {isMobile && <span className="text-sm text-muted-foreground">Theme</span>}
      <div className="flex items-center gap-2">
        <Moon
          size={isMobile ? 16 : 18}
          className={cn(isDarkMode ? "text-primary" : "text-muted-foreground")}
        />
        <Switch
          checked={!isDarkMode}
          onCheckedChange={toggleTheme}
          className="data-[state=checked]:bg-primary"
        />
        <Sun
          size={isMobile ? 16 : 18}
          className={cn(!isDarkMode ? "text-primary" : "text-muted-foreground")}
        />
      </div>
    </div>
  );

  return (
    <div className="sticky top-0 z-50 pt-8 px-4">
      <header className="w-full max-w-7xl mx-auto py-3 px-6 md:px-8 flex items-center justify-between">
        <div className="p-3">
          <Logo />
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-3 rounded-2xl text-muted-foreground hover:text-foreground"
          onClick={toggleMobileMenu}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center absolute left-1/2 transform -translate-x-1/2">
          <div className="rounded-full px-1 py-1 backdrop-blur-md bg-background/80 border border-border shadow-lg flex items-center gap-1">
            {isHomePage ? (
              <ToggleGroup
                type="single"
                value={activePage}
                onValueChange={(value) => value && setActivePage(value)}
              >
                {homeNavItems.map((item) => renderNavItem(item, true))}
              </ToggleGroup>
            ) : (
              <>
                <button
                  onClick={handleHomeClick}
                  className="px-3 py-2 text-sm rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  Home
                </button>
                {otherPageNavItems.map((item) => renderNavItem(item, false))}
              </>
            )}
          </div>
        </nav>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-4 right-4 bg-background/95 backdrop-blur-md py-4 px-6 border border-border rounded-2xl shadow-lg z-50">
            <div className="flex flex-col gap-4">
              {isHomePage ? (
                homeNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={cn(
                        "px-3 py-2 text-sm rounded-md transition-colors flex items-center",
                        activePage === item.id
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      )}
                      onClick={
                        item.id === "home"
                          ? handleHomeClick
                          : handleNavClick(item.id)
                      }
                    >
                      <Icon size={16} className="mr-1.5" /> {item.label}
                    </a>
                  );
                })
              ) : (
                <>
                  <button
                    onClick={handleHomeClick}
                    className="px-3 py-2 text-sm rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-left"
                  >
                    Home
                  </button>
                  {otherPageNavItems.map((item) => (
                    <button
                      key={item.path}
                      onClick={() => handlePageNavigation(item.path)}
                      className={cn(
                        "px-3 py-2 text-sm rounded-md transition-colors text-left flex items-center",
                        location.pathname === item.path
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      )}
                    >
                      {item.icon && <item.icon size={16} className="mr-1.5" />}
                      {item.label}
                    </button>
                  ))}
                </>
              )}

              <ThemeToggle isMobile />
            </div>
          </div>
        )}

        {/* <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <div className="rounded-2xl">
            {user ? (
              <>
                <span className="text-sm text-muted-foreground mr-2">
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
            )}
          </div>
        </div> */}
      </header>
    </div>
  );
};

export default Header;
