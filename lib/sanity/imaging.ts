import { cache } from "react";
import type { Metadata } from "next";
import { client } from "@/lib/sanity";
import { fetchOptions, siteSettingsQuery } from "./queries";
import { IMAGING_PATH, SITE_ORIGIN, imagingPages, type ImagingHighlight, type ImagingPageContent, type ImagingPageKey } from "@/lib/imaging-content";
import type { SiteSettings } from "@/lib/types";

const textFields = [
  "eyebrow", "title", "intro", "seoTitle", "seoDescription", "leadLabel", "leadTitle", "leadBody",
  "mriComparison", "petComparison", "openingNote", "availabilityNote", "examsTitle", "examsIntro", "glanceTitle", "usesTitle", "usesIntro", "detailsTitle", "detailsIntro", "detailsGroupTitle", "referralLabel", "referralTitle",
  "referralIntro", "clinicalNote", "posterAlt", "posterCaption", "featureLabel", "featureTitle",
  "featureDescription", "featureLinkLabel", "petListingTitle", "petListingSubtitle", "petListingDescription",
] as const satisfies readonly (keyof ImagingPageContent)[];

type CmsImagingPage = Partial<Record<(typeof textFields)[number], string | null>> & {
  details?: ImagingPageContent["details"] | null;
  examGroups?: { title?: string | null; note?: string | null; exams?: { name?: string | null; note?: string | null; tag?: string | null; href?: string | null }[] | null }[] | null;
  glance?: { label?: string | null; value?: string | null }[] | null;
  uses?: { title?: string | null; body?: string | null; linkLabel?: string | null; href?: string | null }[] | null;
  prepGroups?: { title?: string | null; body?: string | null; items?: ImagingPageContent["details"] | null }[] | null;
  schedulingOpen?: boolean | null;
  highlight?: Partial<Record<keyof ImagingHighlight, string | null>> | null;
  video?: { title?: string | null; description?: string | null; src?: string | null; posterSrc?: string | null } | null;
  showFeature?: boolean | null;
  posterAsset?: { url?: string; width?: number; height?: number } | null;
};

const imagingPageQuery = `*[_id == $pageType && _type == $pageType][0] {
  ${textFields.join(", ")}, showFeature, schedulingOpen, details[] { title, body },
  glance[] { label, value }, uses[] { title, body, linkLabel, href },
  prepGroups[] { title, body, items[] { title, body } },
  examGroups[] { title, note, exams[] { name, note, tag, href } },
  highlight { label, title, body, explainer },
  video { title, description, "src": file.asset->url, "posterSrc": thumbnail.asset->url },
  "posterAsset": poster.asset->{url, "width": metadata.dimensions.width, "height": metadata.dimensions.height}
}`;

export const getImagingPage = cache(async (key: ImagingPageKey) => {
  const defaults = imagingPages[key];
  let content: ImagingPageContent = { ...defaults };
  let siteSettings: SiteSettings | null = null;
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    const [pageResult, settingsResult] = await Promise.allSettled([
      client.fetch<CmsImagingPage | null>(imagingPageQuery, { pageType: defaults.pageType }, fetchOptions),
      client.fetch<SiteSettings | null>(siteSettingsQuery, {}, fetchOptions),
    ]);
    if (settingsResult.status === "fulfilled") siteSettings = settingsResult.value;
    if (pageResult.status === "fulfilled" && pageResult.value) {
      const data = pageResult.value;
      for (const field of textFields) {
        const value = data[field]?.trim();
        if (value) content[field] = value;
      }
      if (typeof data.showFeature === "boolean") content.showFeature = data.showFeature;
      if (typeof data.schedulingOpen === "boolean") content.schedulingOpen = data.schedulingOpen;
      if (content.highlight && data.highlight) {
        const highlight = { ...content.highlight };
        for (const field of ["label", "title", "body", "explainer"] as const) {
          highlight[field] = data.highlight[field]?.trim() || highlight[field];
        }
        content.highlight = highlight;
      }
      if (content.video && data.video) {
        const { title, description, src, posterSrc } = data.video;
        content.video = {
          title: title?.trim() || content.video.title,
          description: description?.trim() || content.video.description,
          src: src || content.video.src,
          // The bundled still belongs to the bundled video, so a replacement video needs its own.
          posterSrc: posterSrc ? `${posterSrc}?w=1600&fit=max` : src ? undefined : content.video.posterSrc,
        };
      }
      if (data.examGroups?.length) {
        const groups = data.examGroups.flatMap((group) => {
          const title = group.title?.trim();
          const exams = (group.exams ?? []).flatMap((exam) => {
            const name = exam.name?.trim();
            return name ? [{ name, note: exam.note?.trim() || undefined, tag: exam.tag?.trim() || undefined, href: exam.href?.trim() || undefined }] : [];
          });
          return title && exams.length ? [{ title, note: group.note?.trim() || undefined, exams }] : [];
        });
        if (groups.length) content.examGroups = groups;
      }
      if (data.glance?.length) {
        const glance = data.glance.flatMap(({ label, value }) => label?.trim() && value?.trim() ? [{ label: label.trim(), value: value.trim() }] : []);
        if (glance.length) content.glance = glance;
      }
      if (data.uses?.length) {
        const uses = data.uses.flatMap((use) => {
          const title = use.title?.trim();
          const body = use.body?.trim();
          return title && body ? [{ title, body, linkLabel: use.linkLabel?.trim() || undefined, href: use.href?.trim() || undefined }] : [];
        });
        if (uses.length) content.uses = uses;
      }
      if (data.prepGroups?.length) {
        const prepGroups = data.prepGroups.flatMap((group) => {
          const title = group.title?.trim();
          const body = group.body?.trim() || undefined;
          const items = (group.items ?? []).filter((item) => item.title?.trim() && item.body?.trim());
          return title && (body || items.length) ? [{ title, body, items }] : [];
        });
        if (prepGroups.length) content.prepGroups = prepGroups;
      }
      if (data.details?.length) {
        const details = data.details.filter((item) => item.title?.trim() && item.body?.trim());
        if (details.length) content.details = details;
      }
      const poster = data.posterAsset;
      if (poster?.url && poster.width && poster.height) {
        content.posterSrc = `${poster.url}?w=1600&fit=max`;
        content.posterFullSrc = poster.url;
        content.posterWidth = poster.width;
        content.posterHeight = poster.height;
      }
    }
  }
  return { content, siteSettings };
});

export function imagingMetadata(content: ImagingPageContent): Metadata {
  const url = `${SITE_ORIGIN}${IMAGING_PATH}/${content.key}`;
  const image = content.posterSrc ? new URL(content.posterSrc, SITE_ORIGIN).toString() : undefined;
  return {
    title: content.seoTitle,
    description: content.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website", url, siteName: "Florida Theranostics",
      title: content.seoTitle, description: content.seoDescription,
      ...(image ? { images: [{ url: image, alt: content.posterAlt ?? content.title }] } : {}),
    },
    twitter: { card: image ? "summary_large_image" : "summary", title: content.seoTitle, description: content.seoDescription, ...(image ? { images: [image] } : {}) },
  };
}
