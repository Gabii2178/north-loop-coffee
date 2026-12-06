export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "North Loop Coffee",
  tagline: process.env.NEXT_PUBLIC_SITE_TAGLINE || "Coffee worth slowing down for.",
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    "Small-batch specialty coffee, fresh pastries, and online ordering for pickup.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "hello@northloop.coffee",
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "(612) 555-0148",
  addressLine1: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS1 || "112 N 3rd Street",
  addressLine2: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS2 || "Minneapolis, MN 55401",
  city: process.env.NEXT_PUBLIC_BUSINESS_CITY || "Minneapolis",
  hoursWeekdays: process.env.NEXT_PUBLIC_HOURS_WEEKDAYS || "Mon - Fri: 7:00 AM - 6:00 PM",
  hoursWeekends: process.env.NEXT_PUBLIC_HOURS_WEEKENDS || "Sat - Sun: 8:00 AM - 5:00 PM",
  hoursNote: process.env.NEXT_PUBLIC_HOURS_NOTE || "Kitchen closes 30 minutes before close.",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/northloopcoffee",
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com/northloopcoffee",
  heroImage: process.env.NEXT_PUBLIC_HERO_IMAGE || "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1200",
  taxRate: Number(process.env.NEXT_PUBLIC_TAX_RATE || 0.08),
  pickupMinutes: Number(process.env.NEXT_PUBLIC_PICKUP_MINUTES || 12),
  currency: "USD",
};

export type SiteConfig = typeof siteConfig;
