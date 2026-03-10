export const cx = (...args: (string | boolean | undefined | null)[]): string =>
  args.filter(Boolean).join(" ");

export const fmt = (n: number): string =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

export const initials = (name: string): string =>
  name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();

export const pct = (a: number, b: number): number =>
  b === 0 ? 0 : Math.round((a / b) * 100);
