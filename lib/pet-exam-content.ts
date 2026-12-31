import type { ImagingDetail, ImagingPageContent, PetExamKey } from "./imaging-content";

// Clinical statements follow the FDA labels for each tracer and the clinic's own service list. Keep them within those limits when editing.

const TIMING_LABEL = "Time from injection to imaging";

/** The client's wording for exams that can use more than one tracer. Use it in both the summary box and the preparation section. */
const TIMING_BY_TRACER =
  "The time between your injection and the start of imaging depends on the tracer used. Our team will confirm the timing and any preparation instructions when you schedule.";

const visit = (wait: string): ImagingDetail => ({
  title: "During your visit",
  body: `The tracer is given through a vein. ${wait} For the scan, you lie still on a table that moves through a ring-shaped scanner.`,
});

const pregnancy: ImagingDetail = {
  title: "Pregnancy and breastfeeding",
  body: "Let us know when scheduling if you are pregnant, might be pregnant or are breastfeeding, so we can provide instructions for your specific study.",
};

const clothing: ImagingDetail = {
  title: "Clothing and jewelry",
  body: "Wear warm, comfortable clothing and leave jewelry at home. You may be asked to remove metal items that could affect the images.",
};

const memoryVisit: ImagingDetail = {
  title: "Help on the day",
  body: "If a family member or caregiver helps with your appointments, let us know when scheduling. Tell us too if lying still may be difficult, so we can plan ahead.",
};

const shared = {
  parentKey: "pet-ct",
  schedulingOpen: true,
  showCallToSchedule: true,
  posterKind: "photo",
  glanceTitle: "At a glance",
  detailsIntro: "Please follow the preparation instructions our team provides for your specific exam. The information below is general.",
  referralLabel: "Collaborative care. Clear next steps.",
  referralTitle: "Refer a patient or discuss a case.",
  posterSrc: "/images/imaging-features/pet-ct-scanner.jpg",
  posterWidth: 860,
  posterHeight: 573,
  posterAlt: "The uMI Panorama PET/CT scanner at Florida Theranostics.",
  posterCaption: "Our uMI Panorama PET/CT scanner in Jupiter.",
  showFeature: false,
} satisfies Partial<ImagingPageContent>;

const clinicalNote = (exam: string) =>
  `This page provides general information and does not replace medical advice. The referring physician and imaging team determine whether ${exam} is appropriate for the individual patient.`;

export const petExamPages: Record<PetExamKey, ImagingPageContent> = {
  "psma-pet": {
    ...shared,
    key: "psma-pet",
    pageType: "psmaPetPage",
    shortTitle: "PSMA PET/CT",
    relatedKey: "fdg-pet",
    referralHref: "/referral?study=pet-psma",
    eyebrow: "PET/CT for prostate cancer",
    title: "PSMA PET/CT",
    intro:
      "PSMA PET/CT looks for prostate cancer throughout the body in a single exam. Florida Theranostics offers it in Jupiter to help your care team see where disease may be and plan what comes next.",
    seoTitle: "PSMA PET/CT for Prostate Cancer in Jupiter, FL",
    seoDescription:
      "PSMA PET/CT for prostate cancer at Florida Theranostics in Jupiter, Florida. See when it is used, how to prepare and how to refer a patient.",
    glance: [
      { label: "Looks for", value: "PSMA, a protein found at high levels on most prostate cancer cells" },
      { label: "Used for", value: "Prostate cancer" },
      { label: "Tracer", value: "Illuccix, Pylarify or Posluma. We use the tracer requested by your referring physician." },
      { label: TIMING_LABEL, value: TIMING_BY_TRACER },
    ],
    leadLabel: "About PSMA PET/CT",
    leadTitle: "A scan that targets prostate cancer cells.",
    leadBody:
      "Prostate cancer cells often carry large amounts of a protein called PSMA, short for prostate-specific membrane antigen. The tracer attaches to that protein. PET images show where the tracer collects, and CT images show the anatomy around it, which helps locate disease in the prostate, lymph nodes, bones and other tissues.",
    usesTitle: "When PSMA PET/CT is used",
    usesIntro: "Your physician may order this exam at different points in prostate cancer care.",
    uses: [
      { title: "Before initial treatment", body: "For patients being considered for surgery or radiation when there is concern that the cancer may have spread." },
      { title: "When PSA rises after treatment", body: "For suspected recurrence based on an elevated PSA level. The scan can help show where the cancer may have returned." },
      { title: "Considering radioligand therapy", body: "PSMA PET helps identify patients who may be candidates for PSMA-targeted treatment such as Pluvicto®, which is also available at Florida Theranostics.", linkLabel: "See our therapies", href: "/therapies" },
      { title: "Understanding the results", body: "PSMA can also appear in other conditions and in some healthy tissue, and a negative scan does not rule out prostate cancer. Your physician considers the images alongside your PSA, pathology and history." },
    ],
    detailsTitle: "Preparing for a PSMA PET/CT",
    details: [
      visit(`${TIMING_BY_TRACER} You will be asked to empty your bladder just before imaging starts.`),
      { title: "Drinking water", body: "Drink plenty of water before your appointment unless you have been told to limit fluids. Keep drinking and use the restroom often for the first few hours afterward. This helps clear the tracer from your body." },
      { title: "Your treatments and medications", body: "Tell us about past and current prostate cancer treatment, including hormone therapy, surgery and radiation. Please check with our team before changing any medications." },
      clothing,
    ],
    referralIntro:
      "Refer a patient for PSMA PET/CT or discuss a case with our team. Please include the tracer you prefer, the diagnosis, recent PSA values, treatment history and prior imaging reports with the referral.",
    clinicalNote: clinicalNote("PSMA PET/CT"),
  },
  "amyloid-pet": {
    ...shared,
    key: "amyloid-pet",
    pageType: "amyloidPetPage",
    shortTitle: "Amyloid PET",
    relatedKey: "tau-pet",
    referralHref: "/referral?study=pet-amyloid",
    eyebrow: "Brain & memory imaging",
    title: "Amyloid PET",
    intro:
      "Amyloid PET shows whether amyloid plaques, one of the hallmarks of Alzheimer’s disease, are present in the brain. Florida Theranostics offers the exam in Jupiter for adults being evaluated for memory or thinking changes.",
    seoTitle: "Amyloid PET Brain Scan in Jupiter, FL | Florida Theranostics",
    seoDescription:
      "Amyloid PET brain imaging in Jupiter, Florida for adults being evaluated for Alzheimer’s disease. What it shows, how to prepare and how to refer.",
    glance: [
      { label: "Looks for", value: "Beta-amyloid plaques in the brain" },
      { label: "Used for", value: "Adults with cognitive impairment" },
      { label: "Tracer", value: "Amyvid, Neuraceq or Vizamyl. We select the tracer based on the referring neurologist’s preference." },
      { label: TIMING_LABEL, value: TIMING_BY_TRACER },
    ],
    leadLabel: "About amyloid PET",
    leadTitle: "Seeing one of the changes behind Alzheimer’s disease.",
    leadBody:
      "Beta-amyloid is a protein that can build up into plaques between nerve cells. Those plaques can’t be seen on a routine CT or MRI. The amyloid tracer attaches to them, so a PET scan can help estimate how much plaque is present. The result adds one important piece of information to a full evaluation by your physician.",
    usesTitle: "What amyloid PET can help answer",
    usesIntro: "The scan is one part of an evaluation that also includes your history, examination and cognitive testing.",
    uses: [
      { title: "Evaluating memory and thinking changes", body: "Helps physicians evaluate Alzheimer’s disease and other causes of cognitive decline in adults with cognitive impairment." },
      { title: "Considering amyloid-targeting treatment", body: "Helps identify patients who may be candidates for a treatment that targets amyloid. The treating physician decides whether treatment is appropriate." },
      { title: "If the scan is positive", body: "A positive scan means moderate to frequent plaques are present. It does not establish an Alzheimer’s diagnosis by itself. Plaques can also occur with other neurologic conditions and in some older adults with normal cognition." },
      { title: "If the scan is negative", body: "A negative scan shows little or no detectable amyloid plaque. Your physician will explain what that means in the context of your symptoms and treatment history." },
    ],
    detailsTitle: "Preparing for an amyloid PET scan",
    details: [
      visit(TIMING_BY_TRACER),
      { title: "Drinking water", body: "Drink water before and after your exam unless you have been told to limit fluids, and use the restroom often afterward. This helps clear the tracer from your body." },
      { title: "Medications and records", body: "Bring a list of current medications and any recent brain MRI or CT reports. Tell us if you have received an amyloid-targeting treatment. Please check with our team before changing any medications." },
      memoryVisit,
      clothing,
      pregnancy,
    ],
    referralIntro:
      "Refer a patient for amyloid PET or discuss a case with our team. Please include the tracer you prefer, the clinical question, cognitive evaluation, recent MRI or CT reports and any amyloid-targeting treatment with the referral.",
    clinicalNote: clinicalNote("amyloid PET"),
  },
  "tau-pet": {
    ...shared,
    key: "tau-pet",
    pageType: "tauPetPage",
    shortTitle: "Tau PET",
    relatedKey: "amyloid-pet",
    referralHref: "/referral?study=pet-tau",
    eyebrow: "Brain & memory imaging",
    title: "Tau PET",
    intro:
      "Tau PET shows the amount and location of tau tangles, a protein change linked to Alzheimer’s disease. Florida Theranostics offers the exam in Jupiter for adults with cognitive impairment who are being evaluated for Alzheimer’s disease.",
    seoTitle: "Tau PET Brain Scan (Tauvid) in Jupiter, FL",
    seoDescription:
      "Tau PET brain imaging with Tauvid in Jupiter, Florida for adults being evaluated for Alzheimer’s disease. What it shows and how it differs from amyloid PET.",
    glance: [
      { label: "Looks for", value: "Tau tangles in the brain" },
      { label: "Used for", value: "Adults with cognitive impairment being evaluated for Alzheimer’s disease" },
      { label: "Tracer", value: "Tauvid™ (flortaucipir F 18)" },
      { label: TIMING_LABEL, value: "About 80 minutes after injection" },
    ],
    leadLabel: "About tau PET",
    leadTitle: "Where tau is, and how far it has spread.",
    leadBody:
      "Tau is a protein that normally supports nerve cells. In Alzheimer’s disease it can clump into tangles inside those cells. The tracer collects where tangles are present, so the PET images help your physician estimate their density and see which areas of the brain are involved.",
    usesTitle: "What tau PET can help answer",
    usesIntro: "The scan is one part of an evaluation that also includes your history, examination and cognitive testing.",
    uses: [
      { title: "Evaluating Alzheimer’s disease", body: "Adds information about the density and distribution of tau tangles for adults with cognitive impairment who are being evaluated for Alzheimer’s disease." },
      { title: "Tau PET and amyloid PET", body: "These are separate exams that look for two different proteins. Tau PET does not show amyloid. Your physician will decide whether one or both would help answer the clinical question.", linkLabel: "About amyloid PET", href: "/molecular-imaging/amyloid-pet" },
      { title: "If the scan is positive", body: "A positive scan supports the presence of widely distributed tau tangles. Your physician considers the result together with your symptoms and other tests before making a diagnosis." },
      { title: "If the scan is negative", body: "A negative scan does not rule out Alzheimer’s disease, especially when tau changes are limited. Your physician may recommend further evaluation. This exam is not used to evaluate chronic traumatic encephalopathy (CTE)." },
    ],
    detailsTitle: "Preparing for a tau PET scan",
    details: [
      visit("Imaging usually begins about 80 minutes later."),
      { title: "Medications and records", body: "Bring a list of current medications and any recent brain MRI, CT or amyloid PET reports. Please check with our team before changing any medications." },
      memoryVisit,
      clothing,
      pregnancy,
    ],
    referralIntro:
      "Refer a patient for tau PET or discuss a case with our team. Please include the clinical question, cognitive evaluation, and recent MRI, CT or amyloid PET reports with the referral.",
    clinicalNote: clinicalNote("tau PET"),
  },
  "cerianna-pet": {
    ...shared,
    key: "cerianna-pet",
    pageType: "ceriannaPetPage",
    shortTitle: "Cerianna PET/CT",
    relatedKey: "fdg-pet",
    referralHref: "/referral?study=pet-cerianna",
    eyebrow: "PET/CT for ER-positive breast cancer",
    title: "Cerianna™ PET/CT",
    intro:
      "Cerianna PET/CT helps identify areas of recurrent or metastatic breast cancer that express estrogen receptors.",
    seoTitle: "Cerianna (FES) PET/CT for Breast Cancer in Jupiter, FL",
    seoDescription:
      "Cerianna FES PET/CT in Jupiter, Florida for ER-positive recurrent or metastatic breast cancer. See when it is used, how to prepare and how to refer.",
    glance: [
      { label: "Looks for", value: "Estrogen receptors on breast cancer cells" },
      { label: "Used for", value: "Recurrent or metastatic breast cancer, together with biopsy" },
      { label: "Tracer", value: "Cerianna™ (fluoroestradiol F 18)" },
      { label: TIMING_LABEL, value: "About 80 minutes after injection" },
    ],
    leadLabel: "About Cerianna PET/CT",
    leadTitle: "Estrogen receptors, seen across the body.",
    leadBody:
      "Some breast cancers grow in response to estrogen. A biopsy checks for estrogen receptors in the one area that was sampled. The Cerianna tracer attaches to estrogen receptors, so a PET/CT scan, also called FES PET, can show estrogen receptor (ER)-positive disease in several areas at once and add to what your care team has learned from biopsy.",
    usesTitle: "When Cerianna PET/CT is used",
    usesIntro: "Your oncologist may order this exam to learn more about breast cancer that has returned or spread.",
    uses: [
      { title: "Recurrent or metastatic breast cancer", body: "Detects ER-positive areas of disease in patients whose breast cancer has come back or spread." },
      { title: "Alongside a biopsy", body: "The scan adds to biopsy and does not replace it. Biopsy is still used to confirm that cancer has returned and to verify ER status." },
      { title: "What the scan does not show", body: "Cerianna is specific to estrogen receptors. It does not provide information about other receptors, such as HER2 or progesterone receptors." },
      { title: "Understanding the results", body: "A negative scan does not rule out ER-positive breast cancer. Your oncologist considers the images together with your pathology, history and other imaging." },
    ],
    detailsTitle: "Preparing for a Cerianna PET/CT",
    details: [
      visit("Imaging usually begins about 80 minutes later."),
      { title: "Hormone therapy", body: "Tell us when scheduling about any current or recent breast cancer hormone therapy and when you took your last dose. Some of these medications, including tamoxifen, fulvestrant and elacestrant, can affect the scan for weeks or months. Please speak with your oncologist before changing treatment." },
      { title: "Drinking water", body: "Drink water before your appointment unless you have been told to limit fluids. Keep drinking and use the restroom often for the first few hours afterward. This helps clear the tracer from your body." },
      clothing,
      pregnancy,
    ],
    referralIntro:
      "Refer a patient for Cerianna PET/CT or discuss a case with our team. Please include pathology and ER status, prior imaging reports, and current and recent ER-targeted therapies with the date of the last dose.",
    clinicalNote: clinicalNote("Cerianna PET/CT"),
  },
  "fdg-pet": {
    ...shared,
    key: "fdg-pet",
    pageType: "fdgPetPage",
    shortTitle: "FDG PET/CT",
    relatedKey: "psma-pet",
    referralHref: "/referral",
    eyebrow: "PET/CT for cancer, brain & heart",
    title: "FDG PET/CT",
    intro:
      "FDG PET/CT shows how tissues use sugar for energy. Florida Theranostics offers oncology FDG PET/CT, brain FDG PET, and cardiac FDG PET for myocardial viability in Jupiter.",
    seoTitle: "FDG PET/CT in Jupiter, FL: Cancer, Brain & Heart",
    seoDescription:
      "Oncology FDG PET/CT, brain FDG PET and cardiac FDG PET for myocardial viability in Jupiter, Florida. How each exam is used and how to prepare.",
    glance: [
      { label: "Looks for", value: "How much sugar different tissues are using" },
      { label: "Exams available", value: "Oncology FDG PET/CT, brain FDG PET, and cardiac FDG PET for myocardial viability" },
      { label: "Tracer", value: "FDG (fludeoxyglucose F 18), a form of glucose" },
      { label: TIMING_LABEL, value: "About one hour after injection for oncology FDG PET/CT. Our team will give you instructions for brain and cardiac exams." },
    ],
    leadLabel: "About FDG PET/CT",
    leadTitle: "A look at how cells use energy.",
    leadBody:
      "All cells use glucose, a type of sugar, for energy. FDG is a glucose-like tracer, so areas using more sugar stand out on the PET images, and CT images show exactly where those areas are. Many cancers use more sugar than the tissue around them. The same tracer can also show how the brain and heart muscle are using energy.",
    usesTitle: "FDG PET exams we offer",
    usesIntro: "Each exam has its own preparation. Choose yours to go straight to the instructions.",
    uses: [
      { title: "Oncology FDG PET/CT", body: "Helps show where cancer is active and whether it has spread, so your care team can plan treatment. Comparing scans over time can help your physician see how a cancer is responding.", linkLabel: "Prepare for an oncology exam", href: "#prep-1" },
      { title: "Brain FDG PET", body: "Shows how different areas of the brain use glucose. Your physician considers the images together with your symptoms, examination and other tests.", linkLabel: "Prepare for a brain exam", href: "#prep-2" },
      { title: "Cardiac FDG PET for myocardial viability", body: "Shows whether areas of weakened heart muscle are still using glucose, a sign that the muscle may still be viable. This exam is separate from FLYRCADO™ cardiac PET perfusion, which evaluates blood flow.", linkLabel: "Prepare for a cardiac viability exam", href: "#prep-3" },
      { title: "Understanding the results", body: "In cancer imaging, infection, inflammation and healing tissue can also use more sugar, and some cancers use very little. Your physician considers the images together with your history, pathology and other tests." },
    ],
    detailsTitle: "Preparing for your FDG exam",
    prepGroups: [
      {
        title: "Oncology FDG PET/CT",
        items: [
          visit("You then rest quietly while it travels through the body. Imaging starts about one hour after injection."),
          { title: "Food and water", body: "You will usually need to go several hours without food, though plain water is allowed. Our team will tell you when to stop eating." },
          { title: "Exercise", body: "You may be asked to avoid strenuous exercise the day before. Active muscles use more sugar, which can affect the images." },
          { title: "Diabetes and blood sugar", body: "Blood sugar can affect the images, so our team may check it before the scan. If you have diabetes, tell us when scheduling so we can give you instructions for your exam. Please check with our team before changing any medications." },
        ],
      },
      { title: "Brain FDG PET", body: "Our scheduling team will give you preparation and timing instructions specific to your brain PET exam." },
      { title: "Cardiac FDG PET for myocardial viability", body: "Our cardiac imaging team will give you specific instructions about food, blood sugar, and medications before your appointment. If you have diabetes, please tell us when you schedule." },
    ],
    detailsGroupTitle: "For every FDG exam",
    details: [clothing, pregnancy],
    referralIntro:
      "Refer a patient for FDG PET/CT or discuss a case with our team. On the referral form, choose the oncology, brain or myocardial viability study you need. Please include the diagnosis, treatment history and prior imaging reports.",
    clinicalNote: clinicalNote("FDG PET/CT"),
  },
};
