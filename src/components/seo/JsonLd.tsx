import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: SITE.name,
    description:
      "Family dentistry in Smithfield, Utah. Comprehensive dental care including implants, wisdom teeth removal, and membership plans.",
    url: "https://www.birchcreek-dental.com",
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    priceRange: "$$",
    image: `https://www.birchcreek-dental.com${IMAGES.hero}`,
    areaServed: {
      "@type": "Place",
      name: "Cache Valley, Utah",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
