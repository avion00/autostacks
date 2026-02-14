import React from "react";





// Put your logos inside /public/logos/
const companies = [
  { name: "Benelli", logo: "/logos/benelli.png" },
  { name: "Beskid", logo: "/logos/beskid.png" },
  { name: "Deepl", logo: "/logos/deepl.png" },
  { name: "Goodyear", logo: "/logos/goodyear.png" },
  { name: "Idis", logo: "/logos/idis.png" },
  { name: "Kehe", logo: "/logos/kehe.png" },
  { name: "Maroc", logo: "/logos/maroc.png" },
  { name: "Marutesu", logo: "/logos/marutesu.png" },
  { name: "Milb", logo: "/logos/milb.png" },
  { name: "MyProtein", logo: "/logos/myprotein.png" },
  { name: "Redgate", logo: "/logos/redgate.png" },
];

const TrustedBy = () => {
  return (
    <section className="relative w-full pb-32 pt-24 px-6  overflow-hidden ">
      {/* Inline keyframes for smooth infinite scroll */}
      <style>{`
        @keyframes logo-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* Header text */}
      <div className="max-w-6xl mx-auto mb-10 text-center">
        <p className="text-xs md:text-sm text-muted-foreground tracking-[0.18em] uppercase">
          Trusted by data-driven companies
        </p>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Left & right fade gradients */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-background via-background/70 to-transparent" />

        {/* Marquee container */}
        <div className="overflow-hidden">
          <div
            className="flex items-center gap-16 whitespace-nowrap"
            style={{
              animation: "logo-marquee 32s linear infinite",
            }}
          >
            {/* Duplicate logos to create seamless loop */}
            {[...companies, ...companies].map((company, index) => (
              <div
                key={index}
                className="flex items-center justify-center h-12 min-w-[160px]"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-8 md:h-10 object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
                  onError={(e) =>
                    ((e.currentTarget as HTMLImageElement).style.display =
                      "none")
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
