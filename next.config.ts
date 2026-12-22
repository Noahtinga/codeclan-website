import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "Cases" heet nu "Clan Stories": oude links blijven werken
  async redirects() {
    return [
      { source: "/cases/:slug", destination: "/clan-stories/:slug", permanent: true },
      // adressen van de oude WordPress-site (codeclan.nl, december 2026)
      { source: "/about", destination: "/werkwijze", permanent: true },
      { source: "/vacancies", destination: "/vacatures", permanent: true },
      { source: "/jobs/java-software-engineer", destination: "/vacatures/software-engineer", permanent: true },
      { source: "/jobs/net-software-engineer", destination: "/vacatures/software-engineer", permanent: true },
      { source: "/jobs/front-end-software-engineer", destination: "/vacatures/software-engineer", permanent: true },
      { source: "/jobs/test-engineer", destination: "/vacatures/test-automation-engineer", permanent: true },
      {
        source: "/jobs/stagiair-recruitment-marketing",
        destination: "/vacatures/stage-brand-manager",
        permanent: true,
      },
      { source: "/jobs/:slug(.*stagevacature.*)", destination: "/vacatures/stage-talent-acquisition", permanent: true },
      { source: "/jobs/:path*", destination: "/vacatures", permanent: true },
      { source: "/author/:path*", destination: "/team", permanent: true },
      { source: "/metform-form/:path*", destination: "/contact", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/wp-admin/:path*", destination: "/", permanent: true },
      { source: "/wp-login.php", destination: "/", permanent: true },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/wp-sitemap-:rest.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/job-type/:path*", destination: "/vacatures", permanent: true },
      { source: "/job-location/:path*", destination: "/vacatures", permanent: true },
    ];
  },
};

export default nextConfig;
