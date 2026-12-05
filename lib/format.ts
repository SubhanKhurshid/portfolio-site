// "short" = Dec 5, 2026 · "long" = December 5, 2026 · "long-month" = December 2026
export const formatDate = (iso: string, style: "short" | "long" | "long-month" = "short") =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: style === "short" ? "short" : "long",
    ...(style !== "long-month" && { day: "numeric" }),
    timeZone: "UTC",
  });
