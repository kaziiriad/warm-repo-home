import { profile, site, social } from "@/content/site";

const StructuredData = () => {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.tagline,
    url: site.url,
    sameAs: social.map((s) => s.href),
    knowsAbout: profile.knowsAbout,
    email: social.find((s) => s.kind === "email")?.href.replace("mailto:", "") ?? undefined,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
};

export default StructuredData;