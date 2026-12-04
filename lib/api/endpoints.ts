import { API_BASE_URL } from "@/lib/config";

const apiBaseUrl = API_BASE_URL;

export const API_ENDPOINTS = {
  header: `${apiBaseUrl}/header`,
  footer: `${apiBaseUrl}/footer`,
  homepage: `${apiBaseUrl}/homepage`,
  itinerary: `${apiBaseUrl}/itinerary`,
  itinerarySlug: ({ slug }: { slug: string }) =>
    `${apiBaseUrl}/itinerary/${encodeURIComponent(slug)}`,
  services: `${apiBaseUrl}/services`,
  blog: `${apiBaseUrl}/blog`,
  blogSlug: ({ slug }: { slug: string }) =>
  `${apiBaseUrl}/blog/${encodeURIComponent(slug)}`,
  faq: `${apiBaseUrl}/faq`,
  contact: `${apiBaseUrl}/contact`,
  
} as const; 