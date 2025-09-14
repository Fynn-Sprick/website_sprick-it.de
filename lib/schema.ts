import type { Organization, WithContext, WebSite, JobPosting, FAQPage } from "schema-dts"

// Basis-Organisation-Schema
export const organizationSchema: WithContext<Organization> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Nexora IT Solutions",
  url: "https://nexora-it.eu",
  logo: "https://nexora-it.eu/logo.png",
  description:
    "Nexora IT Solutions bietet maßgeschneiderte IT-Lösungen für Unternehmen jeder Größe. Entdecken Sie unsere innovativen Dienstleistungen für Ihre digitale Transformation.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Musterstraße 123",
    addressLocality: "Musterstadt",
    postalCode: "12345",
    addressCountry: "DE",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+49-123-4567890",
    email: "info@sprick-it.eu",
    contactType: "customer service",
  },
  sameAs: [
    "https://www.facebook.com/nexorait",
    "https://www.twitter.com/nexorait",
    "https://www.linkedin.com/company/nexorait",
    "https://www.instagram.com/nexorait",
  ],
}

// Website-Schema
export const websiteSchema: WithContext<WebSite> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Nexora IT Solutions",
  url: "https://nexora-it.eu",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://nexora-it.eu/search?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
}

// Breadcrumb-Schema-Generator
export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

// Service-Schema-Generator
export function generateServiceSchema(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: name,
    description: description,
    url: url,
  }
}

// Job-Schema-Generator
export function generateJobSchema(
  title: string,
  description: string,
  datePosted: string,
  validThrough: string,
  employmentType: string,
  location: string,
): WithContext<JobPosting> {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title,
    description,
    datePosted,
    validThrough,
    employmentType,
    hiringOrganization: {
      "@type": "Organization",
      name: "Nexora IT Solutions",
      sameAs: "https://nexora-it.eu",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: location,
        addressCountry: "DE",
      },
    },
  }
}

// FAQ-Schema-Generator
export function generateFAQSchema(faqs: { question: string; answer: string }[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}
