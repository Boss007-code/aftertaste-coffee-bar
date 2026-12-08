/**
 * ============================================================================
 * AFTERTASTE COFFEE BAR — CENTRAL BUSINESS & CONTACT CONFIGURATION
 * ============================================================================
 * Edit this file to update the café address, opening hours, contact number,
 * social links, District listing, or contact form endpoint.
 * All sections (Hero, Visit, Footer) read directly from this single source.
 */

window.AFTERTASTE_DATA = window.AFTERTASTE_DATA || {};

window.AFTERTASTE_DATA.business = {
  name: "Aftertaste Coffee Bar",
  tagline: "Micro Organic Specialty Coffee House",
  city: "Bengaluru, Karnataka, India",

  address: {
    line1: "2nd Stage, Bengaluru, Next Mantri Elegance,",
    line2: "Bannerghatta Main Road, BTM Layout,",
    line3: "Bangalore - 560076, Karnataka, India.",
    fullText:
      "2nd Stage, Bengaluru, Next Mantri Elegance, Bannerghatta Main Road, BTM Layout, Bangalore - 560076, Karnataka, India.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Aftertaste+Coffee+Bar+Next+Mantri+Elegance+Bannerghatta+Main+Road+BTM+Layout+Bengaluru+560076"
  },

  phone: {
    display: "+91 96869 32266",
    href: "tel:+919686932266"
  },

  /**
   * Exact supplied opening hours.
   * Keep `grouped` and `daily` accurate when editing timings.
   */
  hours: {
    grouped: [
      { label: "Monday – Friday", time: "9:30 AM – 10:30 PM" },
      { label: "Saturday", time: "10:00 AM – 11:00 PM" },
      { label: "Sunday", time: "10:00 AM – 10:00 PM" }
    ],
    daily: [
      { day: "Monday", open: "9:30 AM", close: "10:30 PM" },
      { day: "Tuesday", open: "9:30 AM", close: "10:30 PM" },
      { day: "Wednesday", open: "9:30 AM", close: "10:30 PM" },
      { day: "Thursday", open: "9:30 AM", close: "10:30 PM" },
      { day: "Friday", open: "9:30 AM", close: "10:30 PM" },
      { day: "Saturday", open: "10:00 AM", close: "11:00 PM" },
      { day: "Sunday", open: "10:00 AM", close: "10:00 PM" }
    ]
  },

  links: {
    instagram: {
      label: "Instagram",
      handle: "@aftertastecoffeebar",
      url: "https://www.instagram.com/aftertastecoffeebar/"
    },
    linkedin: {
      label: "LinkedIn",
      handle: "Aftertaste Coffee Bar",
      url: "https://www.linkedin.com/company/aftertaste-coffee-bar/home/"
    },
    district: {
      label: "Discover Us on District",
      shortLabel: "District by Zomato",
      url: "https://share.google/Hmqsd31O56oK5oSB7"
    }
  },

  /**
   * Contact Form Integration Settings:
   * To receive real enquiries by email, paste your Formspree, Web3Forms,
   * or custom backend POST endpoint URL below (e.g., "https://formspree.io/f/your-id").
   * Leave as "" (empty string) to run in validated preview mode without faking delivery.
   */
  contactForm: {
    endpoint: "",
    method: "POST",
    subjects: [
      "General Enquiry",
      "Micro Lots & Coffee Beans",
      "Spending Time / Group Visit",
      "Collaborations & Events",
      "Feedback"
    ]
  },

  copyrightYear: "2026"
};
