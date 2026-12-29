import { site } from "@/config/site";

const { street, postalCode, city } = site.address;

/** Sample wording. Every client must replace it with text checked for their own business. */
export const legal = {
  metaTitle: "Privacy and legal notice",
  metaDescription: `How ${site.name} handles personal data, and who runs this website.`,
  title: "Privacy and legal notice",
  notice: "Sample text for this demo. Replace the parts in [brackets] and have the page checked before going live.",
  sections: [
    {
      title: "Who runs this website",
      paragraphs: [
        `${site.legal.operator}, ${street}, ${postalCode} ${city}`,
        `Email: ${site.email}. Phone: ${site.phone.replace(/ /g, "\u00a0")}.`,
        `Company register: ${site.legal.register}. VAT number: ${site.legal.vatId}.`,
      ],
    },
    {
      title: "When you reserve a table",
      paragraphs: [
        "We receive your name, email address, and the date, time and number of guests. We use them only to handle your booking, which is needed to provide the service you asked for.",
        "We delete booking details after [number] days. [Name of the booking or email service] processes them for us.",
      ],
    },
    {
      title: "When you visit the website",
      paragraphs: [
        "This website sets no cookies and uses no analytics or advertising tools. Fonts are loaded from our own website.",
        "Our hosting provider, [name of hosting provider], may record technical data such as your IP address and the time of access for a short time, to keep the website secure.",
        "Links to Instagram and Google Maps only connect to those services when you open them.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        `You can ask us for a copy of your data, or ask us to correct, delete or restrict it. Write to ${site.email}.`,
        "You can also complain to the Austrian Data Protection Authority (dsb.gv.at).",
      ],
    },
  ],
};
