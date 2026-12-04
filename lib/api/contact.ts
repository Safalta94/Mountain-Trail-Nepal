import { API_ENDPOINTS } from "./endpoints";

export type ContactDetail = {
  type: "email" | "phone" | "location";
  label: string;
  value: string;
  href?: string;
};

export type ContactFormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "select" | "textarea";
  placeholder?: string;
  required?: boolean;
  half?: boolean; // sits side by side with the next half field
  options?: { label: string; value: string }[];
};

export type ContactHero = {
  eyebrow: string;
  title: string | string[];
  details: ContactDetail[];
  form: {
    title: string;
    fields: ContactFormField[];
    submit_label: string;
    note: string;
    success_message: string;
  };
};

export type ContactMap = {
  eyebrow: string;
  title: string;
  description: string;
  embed_url: string;
  map_title: string;
};

export type ContactPage = {
  hero: ContactHero;
  map: ContactMap;
};

// Set to false once the contact API is ready
const USE_MOCK_DATA = true;

const MOCK_CONTACT: ContactPage = {
  hero: {
    eyebrow: "Let's connect",
    title: ["Your journey starts", "with a conversation"],
    details: [
      {
        type: "email",
        label: "Email Us",
        value: "supportmountaintrail@gmail.com",
        href: "mailto:supportmountaintrail@gmail.com",
      },
      {
        type: "phone",
        label: "Call Us",
        value: "+977-1234567890",
        href: "tel:+9771234567890",
      },
      {
        type: "location",
        label: "Our Location",
        value: "Buddhanagar, Kathmandu",
      },
    ],
    form: {
      title: "Tell Us What You're Planning",
      fields: [
        {
          name: "name",
          label: "Full Name (required)",
          type: "text",
          placeholder: "Enter full name",
          required: true,
        },
        {
          name: "email",
          label: "Email Address (required)",
          type: "email",
          placeholder: "Enter your email",
          required: true,
          half: true,
        },
        {
          name: "phone",
          label: "Phone Number (optional)",
          type: "tel",
          placeholder: "Enter your phone number",
          half: true,
        },
        {
          name: "interest",
          label: "What Are You Interested In? (required)",
          type: "select",
          required: true,
          options: [
            { label: "Wellness Retreats", value: "wellness-retreats" },
            { label: "Yoga Retreats", value: "yoga-retreats" },
            { label: "Day Hikes", value: "day-hikes" },
            { label: "Weekend Retreats", value: "weekend-retreats" },
          ],
        },
        {
          name: "date",
          label: "Preferred Travel Date (optional)",
          type: "date",
        },
        {
          name: "message",
          label: "Your Message (required)",
          type: "textarea",
          placeholder: "Tell us about your plans, questions, or preferences…",
          required: true,
        },
      ],
      submit_label: "Prepare My Enquiry",
      note: "We typically respond within 1-2 business days.",
      success_message: "Thank you! We'll be in touch within 1-2 business days.",
    },
  },
  map: {
    eyebrow: "Our Location",
    title: "Find us in Nepal",
    description:
      "Visit our location or get in touch with our team to start planning your next experience.",
    embed_url: "",
    map_title: "Mountain Trail Nepal office location",
  },
};

export async function getContactPage(): Promise<ContactPage | null> {
  if (USE_MOCK_DATA) return MOCK_CONTACT;

  try {
    const response = await fetch(API_ENDPOINTS.contact, { cache: "no-store" });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: ContactPage;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}