import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://prakashjangid.in",
      lastModified: new Date(),
    },
  ];
}