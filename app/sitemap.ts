import type { MetadataRoute } from "next";
import { SITE_ORIGIN, IMAGING_PATH } from "@/lib/imaging-content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "/about-us", "/therapies", IMAGING_PATH,
    `${IMAGING_PATH}/fet-pet`, `${IMAGING_PATH}/cardiac-imaging`,
    `${IMAGING_PATH}/mri`, `${IMAGING_PATH}/digital-ct`,
    `${IMAGING_PATH}/pet-ct`, `${IMAGING_PATH}/spect-ct`,
    `${IMAGING_PATH}/psma-pet`, `${IMAGING_PATH}/amyloid-pet`, `${IMAGING_PATH}/tau-pet`,
    `${IMAGING_PATH}/cerianna-pet`, `${IMAGING_PATH}/fdg-pet`,
    "/technology", "/referral", "/contact",
  ].map((pathname) => ({ url: `${SITE_ORIGIN}${pathname}` }));
}
