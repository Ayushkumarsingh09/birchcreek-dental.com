export const SITE = {
  name: "Birch Creek Dental",
  tagline: "Your Family's Dental Home In Cache Valley",
  phone: "435-563-6213",
  phoneHref: "tel:4355636213",
  email: "info@birchcreek-dental.com",
  address: {
    street: "291 South Main Street, Suite A",
    city: "Smithfield",
    state: "UT",
    zip: "84335",
    full: "291 South Main Street, Suite A, Smithfield, UT 84335",
  },
  hours: [
    { days: "Monday – Thursday", time: "8:00 AM – 5:00 PM" },
    { days: "Lunch Break", time: "12:00 PM – 1:00 PM" },
    { days: "Friday", time: "By Appointment Only" },
  ],
  mapUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.0!2d-111.832!3d41.838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s291+S+Main+St+Suite+A+Smithfield+UT+84335!5e0!3m2!1sen!2sus!4v1",
  scheduleUrl: "#contact",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Meet Dr. Rounds", href: "/meet-dr-rounds" },
  { label: "Services", href: "/#services" },
  { label: "Membership", href: "/membership" },
  { label: "Insurance", href: "/insurance" },
  { label: "Contact", href: "/contact" },
] as const;

export const HERO_QUICK_LINKS = [
  { label: "Family Dentistry", href: "/#services" },
  { label: "Dental Implants", href: "/#services" },
  { label: "Wisdom Teeth", href: "/#services" },
  { label: "Membership Plan", href: "/membership" },
  { label: "Emergency Care", href: "/contact" },
] as const;
