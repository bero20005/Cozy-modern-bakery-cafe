import localFont from "next/font/local";

/** Latin letters only. Languages with other alphabets need their own font here. */
export const manrope = localFont({
  src: "../assets/fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});
