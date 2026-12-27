// The bare domain has no DNS record, so absolute URLs must use www.
export const siteUrl = "https://www.thealphalabs.io";

// Pages that set their own openGraph or twitter metadata replace the root
// layout's, so they need to include this image themselves.
export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "The Alpha Labs — Custom software. Built to scale.",
};
