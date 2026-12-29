const base =
  "inline-flex min-h-12 items-center justify-center rounded-control px-6 text-[0.9375rem] font-semibold transition-colors duration-150";

export const buttonStyles = {
  primary: `${base} bg-ink text-white hover:bg-muted`,
  secondary: `${base} border-[1.5px] border-ink text-ink hover:bg-ink hover:text-white`,
  accent: `${base} bg-terracotta text-white hover:bg-terracotta-deep`,
};
