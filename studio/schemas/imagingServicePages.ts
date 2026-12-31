import { defineField, defineType } from "sanity";
import { imagingPages, type ImagingPageKey } from "../../lib/imaging-content";

function imagingServiceSchema(key: ImagingPageKey) {
  const page = imagingPages[key];
  const hasExams = Boolean(page.examGroups);
  const isExamPage = Boolean(page.uses);
  const isFlyer = page.posterKind !== "photo";
  return defineType({
    name: page.pageType,
    title: page.title,
    type: "document",
    groups: [
      { name: "hero", title: "Introduction", default: true },
      { name: "details", title: hasExams || isExamPage ? "Overview & preparation" : key === "fet-pet" ? "Clinical indications" : "Cardiac services" },
      ...(hasExams ? [{ name: "exams", title: "Exam list" }] : []),
      ...(isExamPage ? [{ name: "uses", title: "Clinical uses" }] : [{ name: "landing", title: "Imaging landing page" }]),
      { name: "referral", title: "Physician referral" },
      { name: "seo", title: "Search & sharing" },
    ],
    initialValue: {
      eyebrow: page.eyebrow,
      title: page.title,
      intro: page.intro,
      leadTitle: page.leadTitle,
      leadBody: page.leadBody,
      leadLabel: page.leadLabel,
      ...(key === "fet-pet" ? {
        mriComparison: page.mriComparison,
        petComparison: page.petComparison,
        petListingTitle: page.petListingTitle,
        petListingSubtitle: page.petListingSubtitle,
        petListingDescription: page.petListingDescription,
      } : {}),
      ...(hasExams ? {
        schedulingOpen: page.schedulingOpen,
        openingNote: page.openingNote,
        availabilityNote: page.availabilityNote,
        ...(page.highlight ? { highlight: page.highlight } : {}),
        ...(page.video ? { video: { title: page.video.title, description: page.video.description } } : {}),
        examsTitle: page.examsTitle,
        examsIntro: page.examsIntro,
        examGroups: page.examGroups?.map((group, index) => ({
          _key: `group-${index}`,
          title: group.title,
          note: group.note,
          exams: group.exams.map((exam, examIndex) => ({ _key: `exam-${examIndex}`, ...exam })),
        })),
      } : {}),
      ...(isExamPage ? {
        glanceTitle: page.glanceTitle,
        glance: page.glance?.map((item, index) => ({ _key: `glance-${index}`, ...item })),
        usesTitle: page.usesTitle,
        usesIntro: page.usesIntro,
        uses: page.uses?.map((use, index) => ({ _key: `use-${index}`, ...use })),
      } : {}),
      detailsTitle: page.detailsTitle,
      detailsIntro: page.detailsIntro,
      ...(page.prepGroups ? {
        detailsGroupTitle: page.detailsGroupTitle,
        prepGroups: page.prepGroups.map((group, index) => ({
          _key: `prep-${index}`,
          title: group.title,
          body: group.body,
          items: group.items?.map((item, itemIndex) => ({ _key: `item-${itemIndex}`, ...item })),
        })),
      } : {}),
      details: page.details.map((detail, index) => ({ _key: `detail-${index}`, ...detail })),
      referralIntro: page.referralIntro,
      referralLabel: page.referralLabel,
      referralTitle: page.referralTitle,
      clinicalNote: page.clinicalNote,
      posterAlt: page.posterAlt,
      posterCaption: page.posterCaption,
      seoTitle: page.seoTitle,
      seoDescription: page.seoDescription,
      ...(isExamPage ? {} : {
        showFeature: page.showFeature,
        featureLabel: page.featureLabel,
        featureTitle: page.featureTitle,
        featureDescription: page.featureDescription,
        featureLinkLabel: page.featureLinkLabel,
      }),
    },
    fields: [
      defineField({ name: "eyebrow", title: "Small introduction label", type: "string", group: "hero" }),
      defineField({ name: "title", title: "Page heading", type: "string", group: "hero", validation: (R) => R.required() }),
      defineField({ name: "intro", title: "Introduction", type: "text", group: "hero", validation: (R) => R.required() }),
      ...(hasExams ? [
        defineField({ name: "schedulingOpen", title: "Open for scheduling", type: "boolean", group: "hero", description: "When off, the page shows the opening and availability notes and asks visitors to call. When on, both notes are hidden and the referral form buttons appear. When you turn this on, also update the page text, feature badge and search description that mention planned exams or the opening date." }),
        defineField({ name: "openingNote", title: "Opening note", type: "string", group: "hero", description: "Shown directly under the page heading, and on the referral form when MRI is chosen, only while “Open for scheduling” is off." }),
        defineField({ name: "availabilityNote", title: "Availability note", type: "text", group: "hero", rows: 3, description: "Shown above the exam list only while “Open for scheduling” is off." }),
      ] : []),
      ...(page.highlight ? [defineField({ name: "highlight", title: "Scanner highlight", type: "object", group: "hero", fields: [
        defineField({ name: "label", title: "Small label", type: "string" }),
        defineField({ name: "title", title: "Heading", type: "string" }),
        defineField({ name: "body", title: "Announcement", type: "text", rows: 3 }),
        defineField({ name: "explainer", title: "Explanation for patients", type: "text", rows: 3 }),
      ] })] : []),
      ...(page.video ? [defineField({ name: "video", title: "Suite video", type: "object", group: "hero", fields: [
        defineField({ name: "title", title: "Heading", type: "string" }),
        defineField({ name: "file", title: "Replacement video", type: "file", options: { accept: "video/mp4" }, description: "Optional MP4 (H.264). Leave empty to use the video supplied with the site." }),
        defineField({ name: "thumbnail", title: "Replacement still", type: "image", description: "Shown until a visitor presses play. Add one whenever you replace the video." }),
        defineField({ name: "description", title: "Video description (accessibility)", type: "text", rows: 2 }),
      ] })] : []),
      defineField({ name: "poster", title: isFlyer ? "Physician flyer / newsletter" : "Page photo", type: "image", group: "hero", description: isFlyer
        ? "Replaces the supplied flyer on the page and its thumbnails on the imaging landing page. The original upload is linked for full-size viewing."
        : isExamPage ? "Shown at the top of the page. Leave empty to use the PET/CT scanner photo." : "Shown at the top of the page and on its imaging landing card. On the page, the list of exam areas appears below it unless the page has a scanner highlight." }),
      defineField({ name: "posterAlt", title: `${isFlyer ? "Flyer image" : "Photo"} description (accessibility)`, type: "text", group: "hero" }),
      defineField({ name: "posterCaption", title: `${isFlyer ? "Flyer" : "Photo"} caption`, type: "text", group: "hero" }),
      defineField({ name: "leadTitle", title: "Overview heading", type: "string", group: "details" }),
      defineField({ name: "leadLabel", title: "Small overview label", type: "string", group: "details" }),
      defineField({ name: "leadBody", title: "Overview text", type: "text", group: "details" }),
      ...(key === "fet-pet" ? [
        defineField({ name: "mriComparison", title: "MRI comparison text", type: "text", group: "details" }),
        defineField({ name: "petComparison", title: "FET PET comparison text", type: "text", group: "details" }),
      ] : []),
      ...(hasExams ? [
        defineField({ name: "examsTitle", title: "Exam list heading", type: "string", group: "exams" }),
        defineField({ name: "examsIntro", title: "Exam list introduction", type: "text", group: "exams", rows: 3 }),
        defineField({
          name: "examGroups", title: "Exam groups", type: "array", group: "exams",
          of: [{ type: "object", name: "imagingExamGroup", fields: [
            defineField({ name: "title", title: "Group heading", type: "string", validation: (R) => R.required() }),
            defineField({ name: "note", title: "Group note (optional)", type: "string", description: "Shown once under the heading. Applies to every exam in the group." }),
            defineField({ name: "exams", title: "Exams", type: "array", of: [{ type: "object", name: "imagingExam", fields: [
              defineField({ name: "name", title: "Exam", type: "string", validation: (R) => R.required() }),
              defineField({ name: "note", title: "Contrast or detail (optional)", type: "string" }),
              defineField({ name: "tag", title: "Tag (optional)", type: "string", description: "Short marker shown beside the exam, such as SPECT/CT." }),
              defineField({ name: "href", title: "Link to its own page (optional)", type: "string", description: "Only for an exam that has its own page, for example /molecular-imaging/fet-pet.", validation: (R) => R.regex(/^(\/|https:\/\/)/, { name: "address starting with / or https://" }) }),
            ], preview: { select: { title: "name", subtitle: "note" } } }] }),
          ], preview: { select: { title: "title" } } }],
        }),
      ] : []),
      ...(isExamPage ? [
        defineField({ name: "glanceTitle", title: "Quick facts heading", type: "string", group: "hero" }),
        defineField({
          name: "glance", title: "Quick facts", type: "array", group: "hero",
          of: [{ type: "object", name: "imagingGlanceItem", fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (R) => R.required() }),
            defineField({ name: "value", title: "Fact", type: "string", validation: (R) => R.required() }),
          ], preview: { select: { title: "label", subtitle: "value" } } }],
        }),
        defineField({ name: "usesTitle", title: "Clinical uses heading", type: "string", group: "uses" }),
        defineField({ name: "usesIntro", title: "Clinical uses introduction", type: "text", group: "uses", rows: 3 }),
        defineField({
          name: "uses", title: "Clinical uses", type: "array", group: "uses",
          of: [{ type: "object", name: "imagingUse", fields: [
            defineField({ name: "title", title: "Heading", type: "string", validation: (R) => R.required() }),
            defineField({ name: "body", title: "Text", type: "text", validation: (R) => R.required() }),
            defineField({ name: "linkLabel", title: "Link text (optional)", type: "string" }),
            defineField({ name: "href", title: "Link address (optional)", type: "string", description: "For example /therapies, or #prep-1 for a section on this page. Needs link text to appear.", validation: (R) => R.regex(/^(\/|#|https:\/\/)/, { name: "address starting with /, # or https://" }) }),
          ], preview: { select: { title: "title" } } }],
        }),
      ] : []),
      defineField({ name: "detailsTitle", title: "Cards section heading", type: "string", group: "details" }),
      defineField({ name: "detailsIntro", title: "Cards section introduction", type: "text", group: "details" }),
      ...(page.prepGroups ? [
        defineField({
          name: "prepGroups", title: "Preparation by exam", type: "array", group: "details",
          description: "Links on this and other pages point to these sections by position (#prep-1, #prep-2, #prep-3), so keep their order.",
          of: [{ type: "object", name: "imagingPrepGroup", fields: [
            defineField({ name: "title", title: "Exam", type: "string", validation: (R) => R.required() }),
            defineField({ name: "body", title: "Instructions (optional)", type: "text", rows: 3 }),
            defineField({ name: "items", title: "Preparation cards (optional)", type: "array", of: [{ type: "object", name: "imagingPrepItem", fields: [
              defineField({ name: "title", title: "Heading", type: "string", validation: (R) => R.required() }),
              defineField({ name: "body", title: "Text", type: "text", validation: (R) => R.required() }),
            ], preview: { select: { title: "title" } } }] }),
          ], preview: { select: { title: "title" } } }],
        }),
        defineField({ name: "detailsGroupTitle", title: "Heading above the shared preparation cards", type: "string", group: "details" }),
      ] : []),
      defineField({
        name: "details", title: hasExams || isExamPage ? "Preparation cards" : key === "fet-pet" ? "Clinical indication cards" : "Cardiac service cards", type: "array", group: "details",
        of: [{ type: "object", name: "imagingDetail", fields: [
          defineField({ name: "title", title: "Heading", type: "string", validation: (R) => R.required() }),
          defineField({ name: "body", title: "Text", type: "text", validation: (R) => R.required() }),
        ], preview: { select: { title: "title" } } }],
      }),
      ...(isExamPage ? [] : [
        defineField({ name: "showFeature", title: "Show feature card", type: "boolean", group: "landing", description: "Turning this off hides the feature card only; the service page stays online." }),
        defineField({ name: "featureLabel", title: "Feature badge", type: "string", group: "landing" }),
        defineField({ name: "featureTitle", title: "Feature card heading", type: "string", group: "landing" }),
        defineField({ name: "featureDescription", title: "Feature card text", type: "text", group: "landing", rows: 3 }),
        defineField({ name: "featureLinkLabel", title: "Feature link label", type: "string", group: "landing" }),
      ]),
      ...(key === "fet-pet" ? [
        defineField({ name: "petListingTitle", title: "PET-CT listing title", type: "string", group: "landing", description: "Used when FET PET is not already listed as a separate item in the Molecular Imaging document." }),
        defineField({ name: "petListingSubtitle", title: "PET-CT listing subtitle", type: "string", group: "landing" }),
        defineField({ name: "petListingDescription", title: "PET-CT listing description", type: "text", group: "landing", rows: 3 }),
      ] : []),
      defineField({ name: "referralLabel", title: "Small referral label", type: "string", group: "referral" }),
      defineField({ name: "referralTitle", title: "Referral heading", type: "string", group: "referral" }),
      defineField({ name: "referralIntro", title: "Referral instructions", type: "text", group: "referral", description: "Set the shared public email and fax under Global → Site Settings → Contact Info." }),
      defineField({ name: "clinicalNote", title: "Clinical context note", type: "text", group: "referral" }),
      defineField({ name: "seoTitle", title: "Search engine title", type: "string", group: "seo", validation: (R) => R.max(70).warning("Aim for a concise search result title.") }),
      defineField({ name: "seoDescription", title: "Search engine description", type: "text", group: "seo", rows: 3, validation: (R) => R.max(170).warning("Aim for a concise search result description.") }),
    ],
    preview: { select: { title: "title" }, prepare({ title }) { return { title: title || page.title }; } },
  });
}

export const fetPetPage = imagingServiceSchema("fet-pet");
export const cardiacImagingPage = imagingServiceSchema("cardiac-imaging");
export const mriPage = imagingServiceSchema("mri");
export const digitalCtPage = imagingServiceSchema("digital-ct");
export const petCtPage = imagingServiceSchema("pet-ct");
export const spectCtPage = imagingServiceSchema("spect-ct");
export const psmaPetPage = imagingServiceSchema("psma-pet");
export const amyloidPetPage = imagingServiceSchema("amyloid-pet");
export const tauPetPage = imagingServiceSchema("tau-pet");
export const ceriannaPetPage = imagingServiceSchema("cerianna-pet");
export const fdgPetPage = imagingServiceSchema("fdg-pet");
