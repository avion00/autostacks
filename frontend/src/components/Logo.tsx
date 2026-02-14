import React, { useEffect, useState } from "react";

const Logo = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains("dark-mode");
  });

  useEffect(() => {
    // Watch for theme changes
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.documentElement.classList.contains("dark-mode"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex items-center gap-2">
      <div className="w-64 flex items-center justify-center">
        <img 
          src={isDarkMode ? "/autostacks-light-txt1.png" : "/autostacks-dark-txt1.png"} 
          alt="AutoTech Logo" 
          className="object-contain transition-opacity duration-300" 
        />
      </div>
    </div>
  );
};

export default Logo;
