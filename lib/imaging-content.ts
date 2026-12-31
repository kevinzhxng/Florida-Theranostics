import { petExamPages } from "./pet-exam-content";

export type PetExamKey = "psma-pet" | "amyloid-pet" | "tau-pet" | "cerianna-pet" | "fdg-pet";
export type ImagingPageKey = "fet-pet" | "cardiac-imaging" | "mri" | "digital-ct" | "pet-ct" | "spect-ct" | PetExamKey;

export interface ImagingDetail {
  title: string;
  body: string;
}

/** A clinical use card, with an optional link to a related page. */
export interface ImagingUse extends ImagingDetail {
  linkLabel?: string;
  href?: string;
}

/** Preparation for one exam on a page that covers several: a short instruction, cards, or both. */
export interface ImagingPrepGroup {
  title: string;
  body?: string;
  items?: ImagingDetail[];
}

export interface ImagingGlanceItem {
  label: string;
  value: string;
}

export interface ImagingExam {
  name: string;
  note?: string;
  /** Small marker beside the name, such as "SPECT/CT". */
  tag?: string;
  /** The exam's own page, if it has one. */
  href?: string;
}

export interface ImagingExamGroup {
  title: string;
  /** Applies to every exam in the group. */
  note?: string;
  exams: ImagingExam[];
}

export interface ImagingHighlight {
  label: string;
  title: string;
  body: string;
  explainer: string;
}

export interface ImagingVideo {
  title: string;
  src: string;
  posterSrc?: string;
  description: string;
}

export interface ImagingPageContent {
  key: ImagingPageKey;
  pageType: "fetPetPage" | "cardiacImagingPage" | "mriPage" | "digitalCtPage" | "petCtPage" | "spectCtPage" | "psmaPetPage" | "amyloidPetPage" | "tauPetPage" | "ceriannaPetPage" | "fdgPetPage";
  /** Breadcrumb label. */
  shortTitle: string;
  relatedKey: ImagingPageKey;
  /** The overview page this exam belongs to, if any. */
  parentKey?: ImagingPageKey;
  referralHref: string;
  /** False while a service is still being set up: shows openingNote and availabilityNote, and asks visitors to call instead of ordering. */
  schedulingOpen: boolean;
  /** Shown directly under the page heading while schedulingOpen is false. */
  openingNote?: string;
  availabilityNote?: string;
  showCallToSchedule?: boolean;
  highlight?: ImagingHighlight;
  video?: ImagingVideo;
  eyebrow: string;
  title: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  leadTitle: string;
  leadBody: string;
  leadLabel: string;
  mriComparison?: string;
  petComparison?: string;
  examsTitle?: string;
  examsIntro?: string;
  examGroups?: ImagingExamGroup[];
  glanceTitle?: string;
  /** Short facts panel beside the introduction. */
  glance?: ImagingGlanceItem[];
  usesTitle?: string;
  usesIntro?: string;
  uses?: ImagingUse[];
  detailsTitle: string;
  detailsIntro: string;
  /** Shown before the detail cards, each with its own #prep-N address. */
  prepGroups?: ImagingPrepGroup[];
  /** Heading for the detail cards when prepGroups come first. */
  detailsGroupTitle?: string;
  details: ImagingDetail[];
  /** Each adds a link to the first detail card whose heading contains `match`, so it survives CMS edits to the cards. */
  detailLinks?: { match: string; label: string; href: string }[];
  referralIntro: string;
  referralLabel: string;
  referralTitle: string;
  clinicalNote: string;
  /** Pages without a flyer or photo show the exam overview panel instead. */
  posterKind: "flyer" | "newsletter" | "photo";
  posterSrc?: string;
  posterFullSrc?: string;
  posterWidth?: number;
  posterHeight?: number;
  posterAlt?: string;
  posterCaption?: string;
  showFeature: boolean;
  featureLabel?: string;
  featureTitle?: string;
  featureDescription?: string;
  featureLinkLabel?: string;
  petListingTitle?: string;
  petListingSubtitle?: string;
  petListingDescription?: string;
}

export const IMAGING_PATH = "/molecular-imaging";
export const SITE_ORIGIN = "https://www.floridatheranostics.com";
export const IMAGING_REFERRAL_EMAIL = "MD@FLTMIT.ORG";
export const IMAGING_REFERRAL_FAX = "(561) 600-4476";

export const imagingReferralStudies = [
  { field: "fetPetStudyLabel", value: "pet-fet", label: "PET-CT Specialty – FET PET (Glioma Imaging)" },
  { field: "calciumScoreStudyLabel", value: "ct-calcium-score", label: "Cardiac Imaging – Coronary Calcium Score" },
  { field: "cctaStudyLabel", value: "ct-coronary-angiography", label: "Cardiac Imaging – Coronary CT Angiography (CCTA)" },
  { field: "cleerlyStudyLabel", value: "ct-coronary-cleerly", label: "Cardiac Imaging – CCTA with Cleerly Analysis" },
] as const;

export type ImagingReferralLabels = Partial<Record<(typeof imagingReferralStudies)[number]["field"], string>>;

export const imagingPages: Record<ImagingPageKey, ImagingPageContent> = {
  ...petExamPages,
  "fet-pet": {
    key: "fet-pet",
    pageType: "fetPetPage",
    shortTitle: "FET PET",
    relatedKey: "cardiac-imaging",
    referralHref: "/referral?study=pet-fet",
    schedulingOpen: true,
    posterKind: "flyer",
    eyebrow: "Now available in Jupiter, Florida",
    title: "FET PET — Glioma Imaging",
    intro:
      "When an MRI leaves questions after glioma treatment, another perspective can help. Florida Theranostics offers FET PET, an amino acid PET scan that provides complementary information to support your care team’s clinical decisions.",
    seoTitle: "FET PET Glioma Imaging in Florida | Florida Theranostics",
    seoDescription:
      "FET PET glioma imaging in Jupiter, Florida. Explore amino acid PET brain tumor imaging, MRI comparison, clinical indications and physician referrals.",
    leadTitle: "When MRI is equivocal, look beyond anatomy.",
    leadLabel: "Anatomy meets metabolism",
    mriComparison: "Anatomical detail. Post-treatment findings may be equivocal.",
    petComparison: "Amino acid uptake. Complementary biological information about metabolically active tumor.",
    leadBody:
      "MRI provides detailed anatomical information. FET PET evaluates amino acid transport and tumor metabolism, adding biological information that can help distinguish recurrent or progressive glioma from treatment-related change. The findings are interpreted alongside MRI and other clinical evaluations.",
    detailsTitle: "Clinical indications & considerations",
    detailsIntro:
      "For referring physicians evaluating suspected recurrent or progressive glioma, particularly when post-treatment MRI findings are uncertain.",
    details: [
      {
        title: "Suspected recurrence or progression",
        body: "Additional metabolic information for patients with suspected recurrent or progressive glioma after treatment.",
      },
      {
        title: "Equivocal post-treatment MRI",
        body: "Complementary imaging when MRI findings are indeterminate and the care team needs more information to guide the next step.",
      },
      {
        title: "Recurrence or treatment effect?",
        body: "Support for distinguishing recurrent tumor from treatment-related change, in conjunction with other diagnostic evaluations.",
      },
      {
        title: "Collaborative treatment planning",
        body: "Discuss assessment of metabolically active tumor and questions about preoperative or radiation therapy planning with our physician team.",
      },
    ],
    referralLabel: "Collaborative care. Clear next steps.",
    referralTitle: "Refer a patient or discuss a case.",
    referralIntro:
      "Refer a patient for FET PET or speak with our team about an equivocal MRI. Please include the diagnosis, treatment history and recent MRI reports with the referral.",
    clinicalNote:
      "FET PET complements MRI and clinical assessment. The referring physician and imaging team determine whether the study is appropriate for the individual patient.",
    posterSrc: "/images/imaging-features/fet-pet-glioma-imaging.jpg",
    posterWidth: 1320,
    posterHeight: 1693,
    posterAlt:
      "Florida Theranostics FET PET flyer with a side-by-side post-treatment MRI and FET PET comparison, clinical indications and referral information.",
    posterCaption:
      "The supplied MRI / FET PET comparison illustrates the complementary anatomical and metabolic information discussed in this physician flyer.",
    showFeature: true,
    featureLabel: "Now available",
    featureTitle: "FET PET — Glioma Imaging",
    featureDescription: "Amino acid PET imaging for suspected recurrent or progressive glioma. Another perspective when post-treatment MRI is equivocal.",
    featureLinkLabel: "Explore FET PET",
    petListingTitle: "FET PET — Glioma Imaging",
    petListingSubtitle: "Amino acid PET • Brain tumor imaging",
    petListingDescription: "Complementary metabolic information for suspected recurrent or progressive glioma, particularly when post-treatment MRI findings are equivocal.",
  },
  "cardiac-imaging": {
    key: "cardiac-imaging",
    pageType: "cardiacImagingPage",
    shortTitle: "Cardiac Imaging",
    relatedKey: "fet-pet",
    referralHref: "/referral",
    schedulingOpen: true,
    posterKind: "newsletter",
    eyebrow: "Advanced imaging. Personalized care.",
    title: "Advanced Cardiac Imaging",
    intro:
      "Earlier answers. Deeper insights. More time for what matters. Our cardiac imaging program in Jupiter, Florida brings together coronary calcium scoring, coronary CT angiography, Cleerly analysis and Flyrcado PET to help guide personalized cardiovascular care.",
    seoTitle: "Cardiac Imaging in Jupiter, FL | Calcium Score, CCTA & PET",
    seoDescription:
      "Explore coronary calcium scoring, CCTA with Cleerly plaque analysis and Flyrcado cardiac PET at Florida Theranostics in Jupiter. Physician referrals welcome.",
    leadTitle: "A fuller picture of heart health.",
    leadLabel: "Clarity for the care ahead",
    leadBody:
      "Different studies answer different questions. Calcium scoring assesses calcified plaque, CCTA shows coronary anatomy, Cleerly adds quantitative plaque analysis, and PET myocardial perfusion imaging evaluates blood flow. Our team works with referring physicians to select the appropriate study and support informed clinical decisions.",
    detailsTitle: "A comprehensive cardiac imaging program",
    detailsIntro:
      "Five complementary capabilities, with a shared focus on clearer answers and care tailored to the patient.",
    details: [
      {
        title: "Coronary calcium score",
        body: "A quick, noninvasive CT study that measures calcified plaque in the coronary arteries. The results can help the physician refine cardiovascular risk and guide discussions about prevention and further testing.",
      },
      {
        title: "Coronary CT angiography (CCTA)",
        body: "High-resolution, noninvasive evaluation of the coronary arteries. CCTA provides information about coronary anatomy and can show both calcified and non-calcified plaque.",
      },
      {
        title: "Cleerly plaque analysis",
        body: "AI-assisted analysis of CCTA images to quantify plaque burden and composition and identify plaque features. It adds detailed information to help the referring physician make personalized care decisions.",
      },
      {
        title: "Flyrcado™ PET myocardial perfusion",
        body: "Rest and stress PET imaging with flurpiridaz F 18 evaluates myocardial perfusion in adults with known or suspected coronary artery disease. It helps the physician assess blood flow and evaluate myocardial ischemia and infarction.",
      },
      {
        title: "Cardiac FDG PET for myocardial viability",
        body: "Shows whether areas of weakened heart muscle are still using glucose, a sign that the muscle may still be viable. It answers a different question from a perfusion exam and has its own preparation.",
      },
    ],
    detailLinks: [
      { match: "flyrcado", label: "See cardiac PET on our PET/CT page", href: `${IMAGING_PATH}/pet-ct#exams-3` },
      { match: "viability", label: "About cardiac FDG PET and how to prepare", href: `${IMAGING_PATH}/fdg-pet#prep-3` },
    ],
    referralLabel: "Collaborative care. Clear next steps.",
    referralTitle: "Refer a patient or discuss a case.",
    referralIntro:
      "Refer a patient for cardiac imaging or discuss which study may best answer your clinical question. Our team can help coordinate calcium scoring, CCTA with Cleerly analysis, and cardiac PET referrals.",
    clinicalNote:
      "The appropriate examination depends on symptoms, history and the clinical question. Your physician will guide study selection and discuss the results with you.",
    posterSrc: "/images/imaging-features/advanced-cardiac-imaging.png",
    posterWidth: 1024,
    posterHeight: 1536,
    posterAlt:
      "Florida Theranostics physician newsletter highlighting coronary calcium score, coronary CT angiography with Cleerly analysis and Flyrcado PET myocardial perfusion imaging.",
    posterCaption:
      "Our physician newsletter introduces the cardiac imaging program, with coronary CT and PET examples and referral details.",
    showFeature: true,
    featureLabel: "Cardiac imaging",
    featureTitle: "A clearer picture of heart health.",
    featureDescription: "Calcium scoring, CCTA, Cleerly plaque analysis and Flyrcado PET. Explore our comprehensive cardiac imaging program.",
    featureLinkLabel: "Explore Cardiac Imaging",
  },
  mri: {
    key: "mri",
    pageType: "mriPage",
    shortTitle: "MRI",
    relatedKey: "digital-ct",
    referralHref: "/referral?study=mri",
    schedulingOpen: false,
    openingNote: "Planned opening February 1, 2027",
    availabilityNote: "Please call to confirm availability for your specific exam.",
    posterKind: "photo",
    eyebrow: "MRI at Florida Theranostics",
    title: "3T MRI with LIVE MRI in Jupiter",
    intro:
      "Florida Theranostics is bringing the United Imaging uMR Ultra 3T to its imaging program, with exams planned for the brain and spine, joints, abdomen and pelvis, prostate, breast and heart.",
    highlight: {
      label: "LIVE MRI",
      title: "A first in North and South America",
      body: "United Imaging has confirmed that Florida Theranostics is the first site in North and South America to install the uMR Ultra 3T with LIVE MRI.",
      explainer:
        "For select exams, LIVE MRI captures images as parts of the body move, giving your doctor a view of how they work in motion.",
    },
    video: {
      title: "Take a look inside our immersive MRI suite",
      src: "/videos/mri-suite.mp4",
      posterSrc: "/images/imaging-features/mri-suite-poster.jpg",
      description: "MRI scanner in a room where the walls and ceiling change between ocean, beach, forest and space scenes.",
    },
    seoTitle: "3T MRI with LIVE MRI in Jupiter, FL | Florida Theranostics",
    seoDescription:
      "3T MRI with LIVE MRI at Florida Theranostics in Jupiter, Florida. Planned opening February 1, 2027. See the planned exams and how to prepare.",
    leadLabel: "About MRI",
    leadTitle: "Detailed images, without ionizing radiation.",
    leadBody:
      "MRI uses a magnetic field and radio waves to create detailed images of the brain, spine, joints, organs and blood vessels. Our program is built around a 3T scanner, which has twice the magnetic field strength of a 1.5T system. Your physician and our imaging team will determine which exam fits your clinical question.",
    examsTitle: "MRI exams",
    examsIntro: "Exams planned for the program, grouped by area of the body. Your order will specify whether contrast is needed.",
    examGroups: [
      {
        title: "Brain, spine & neurologic",
        exams: [
          { name: "Brain MRI", note: "Without contrast, or with and without contrast" },
          { name: "Brain MRI with volumetrics", note: "Once validated; also with and without contrast plus volumetrics" },
          { name: "Internal auditory canals MRI", note: "With and without contrast" },
          { name: "Pituitary MRI", note: "With and without contrast" },
          { name: "Orbits MRI", note: "With and without contrast" },
          { name: "Cervical, thoracic or lumbar spine MRI", note: "Without contrast" },
          { name: "Single spine region MRI", note: "With and without contrast" },
          { name: "Two-region or three-region spine MRI", note: "Without contrast" },
          { name: "MRA brain", note: "Without contrast" },
          { name: "MRA neck", note: "Without and with contrast" },
          { name: "MRV brain", note: "Without contrast or with contrast" },
        ],
      },
      {
        title: "Musculoskeletal & sports",
        exams: [
          { name: "Knee, shoulder, hip, ankle, foot, wrist, elbow or hand MRI", note: "Without contrast" },
          { name: "Pelvis / sacroiliac joints MRI", note: "Without contrast" },
          { name: "Thigh, calf or upper-arm soft-tissue MRI", note: "Without contrast" },
          { name: "Joint MRI", note: "With and without IV contrast" },
        ],
      },
      {
        title: "Abdominal & pelvic",
        exams: [
          { name: "Abdominal MRI", note: "Without contrast, or with and without contrast" },
          { name: "Liver MRI", note: "With and without contrast" },
          { name: "Pancreas MRI", note: "With and without contrast" },
          { name: "MRCP", note: "Without contrast, or with contrast-enhanced abdominal MRI" },
          { name: "Renal mass MRI protocol" },
          { name: "Pelvic MRI", note: "Without contrast, or with and without contrast" },
          { name: "Female pelvis / endometriosis MRI protocol" },
          { name: "Rectal cancer staging MRI" },
          { name: "Combined abdomen and pelvis MRI", note: "With and without contrast" },
        ],
      },
      {
        title: "Prostate, breast & specialty",
        exams: [
          { name: "Multiparametric prostate MRI", note: "With and without contrast" },
          { name: "Biparametric prostate MRI", note: "Without contrast" },
          { name: "Bilateral breast MRI", note: "With and without contrast" },
          { name: "Breast implant integrity MRI", note: "Without contrast" },
          { name: "Cardiac MRI", note: "Without contrast, or with and without contrast" },
          { name: "Cardiac MRI stress perfusion" },
          { name: "Cardiac MRI iron quantification" },
          { name: "Whole-body MRI screening" },
        ],
      },
    ],
    detailsTitle: "Preparing for an MRI",
    detailsIntro: "Please follow the preparation instructions our team provides for your specific exam. The information below is general.",
    details: [
      {
        title: "During the scan",
        body: "You lie on a padded table that moves into the scanner. The machine makes loud tapping and knocking sounds, so hearing protection is used. Holding still helps keep the images clear. Many MRI exams take 30 to 60 minutes, depending on the study.",
      },
      {
        title: "Implants and metal",
        body: "If you have a pacemaker, defibrillator, aneurysm clip, cochlear implant, nerve stimulator or any other implant, please call us before your appointment and have your implant card or device details available. Tell us about metal fragments too, especially near the eyes. Some devices need extra review, and some may mean MRI is not suitable.",
      },
      {
        title: "Exams with contrast",
        body: "Some exams use a gadolinium-based contrast agent given through a vein. Let us know about kidney disease or any previous reaction to contrast. You may need a kidney function blood test first.",
      },
      {
        title: "Pregnancy",
        body: "Tell us before your exam if you are or might be pregnant. Your physician and our team can then discuss the timing of the exam and whether contrast should be avoided.",
      },
      {
        title: "If enclosed spaces worry you",
        body: "Talk with your physician before the appointment. If they prescribe a sedative, arrange for someone to drive you home.",
      },
      {
        title: "Your results",
        body: "A physician interprets the images and a report goes to your referring clinician, who will discuss the findings and next steps with you.",
      },
    ],
    referralLabel: "For referring physicians",
    referralTitle: "Ask about MRI for your patient.",
    referralIntro:
      "Call our team to confirm exam availability or discuss a case. Please have the clinical question, relevant history, prior imaging reports and any implant details ready.",
    clinicalNote:
      "This page provides general information and does not replace medical advice. The referring physician and imaging team determine whether MRI is appropriate for the individual patient.",
    showFeature: true,
    featureLabel: "Planned opening February 1, 2027",
    featureTitle: "3T MRI with LIVE MRI",
    featureDescription: "Brain, spine, joint, abdominal, prostate, breast and cardiac MRI. See the planned exams and how to prepare.",
    featureLinkLabel: "Explore MRI",
  },
  "digital-ct": {
    key: "digital-ct",
    pageType: "digitalCtPage",
    shortTitle: "CT",
    relatedKey: "cardiac-imaging",
    referralHref: "/referral?study=ct",
    schedulingOpen: true,
    showCallToSchedule: true,
    posterKind: "photo",
    eyebrow: "160-slice CT in Jupiter, Florida",
    title: "CT Imaging",
    intro:
      "Our 160-slice digital CT scanner captures detailed images in a short exam, from head and neck studies to coronary CT angiography. Florida Theranostics works with your physician to provide the study you need close to home.",
    seoTitle: "CT Scans in Jupiter, FL | Florida Theranostics",
    seoDescription:
      "160-slice digital CT in Jupiter, Florida: head, neck, chest, abdomen, pelvis and spine CT, CT angiography, calcium scoring and coronary CTA.",
    leadLabel: "About CT",
    leadTitle: "Detailed images from a quick exam.",
    leadBody:
      "CT combines X-ray measurements taken around the body into detailed cross-sectional images. It can show bone, soft tissue, organs and blood vessels in a single study. Some exams use contrast to make blood vessels and certain tissues easier to see.",
    examsTitle: "CT exams",
    examsIntro: "Studies offered at our Jupiter clinic. Your physician’s order will specify the exam and whether contrast is needed.",
    examGroups: [
      {
        title: "Head & neck",
        exams: [
          { name: "CT head / brain", note: "With or without contrast" },
          { name: "CT neck", note: "With or without contrast" },
        ],
      },
      {
        title: "Chest, abdomen & pelvis",
        exams: [
          { name: "CT chest", note: "With or without contrast" },
          { name: "CT abdomen / pelvis", note: "With or without contrast" },
          { name: "CT lung cancer screening", note: "Low-dose chest CT" },
        ],
      },
      {
        title: "Spine, bone & extremities",
        exams: [
          { name: "CT spine" },
          { name: "Musculoskeletal (bone) CT" },
          { name: "CT extremities" },
        ],
      },
      {
        title: "Heart & blood vessels",
        exams: [
          { name: "Coronary artery calcium scoring" },
          { name: "Coronary CT angiography (CCTA)" },
          { name: "Cleerly™ coronary plaque analysis" },
          { name: "CT angiography", note: "Neck, chest or abdomen" },
        ],
      },
    ],
    detailsTitle: "Preparing for a CT scan",
    detailsIntro: "Please follow the preparation instructions our team provides for your specific exam. The information below is general.",
    details: [
      {
        title: "During the scan",
        body: "You lie on a table that moves through a ring-shaped scanner. The technologist may ask you to hold your breath for a few seconds. The scan itself is usually brief, though preparation can add time.",
      },
      {
        title: "Clothing and metal",
        body: "Wear comfortable clothing. You may be asked to remove jewelry, eyeglasses or other metal items that could affect the images.",
      },
      {
        title: "Exams with contrast",
        body: "Tell us about any previous contrast reaction, allergies, kidney disease, diabetes, heart disease or thyroid problems, and the medicines you take. You may receive instructions about eating and drinking beforehand.",
      },
      {
        title: "Radiation and pregnancy",
        body: "CT uses X-rays. Your physician weighs the benefit of the exam against the radiation involved. Tell us before your exam if you are or might be pregnant.",
      },
    ],
    referralLabel: "Collaborative care. Clear next steps.",
    referralTitle: "Refer a patient or discuss a case.",
    referralIntro:
      "Refer a patient for CT or talk with our team about which study fits the clinical question. On the referral form, choose CT and enter the requested exam or body region.",
    clinicalNote:
      "This page provides general information and does not replace medical advice. The referring physician and imaging team determine whether CT is appropriate for the individual patient.",
    showFeature: true,
    featureLabel: "160-slice digital CT",
    featureTitle: "CT Imaging",
    featureDescription: "Head, neck, chest, abdominal, spine and cardiac CT. See the full exam list and how to prepare.",
    featureLinkLabel: "Explore CT",
  },
  "pet-ct": {
    key: "pet-ct",
    pageType: "petCtPage",
    shortTitle: "PET/CT",
    relatedKey: "spect-ct",
    referralHref: "/referral",
    schedulingOpen: true,
    showCallToSchedule: true,
    posterKind: "photo",
    eyebrow: "PET/CT in Jupiter, Florida",
    title: "PET/CT Imaging",
    intro:
      "PET/CT shows how tissues are working as well as where they are. Florida Theranostics offers PET/CT for cancer, brain and memory, and heart imaging on our uMI Panorama scanner, and works with your physician to provide the exam you need.",
    seoTitle: "PET/CT Scans in Jupiter, FL | Florida Theranostics",
    seoDescription:
      "PET/CT in Jupiter, Florida: FDG, PSMA, Cerianna, DOTATATE and Pixclara FET PET, amyloid and tau brain PET, and FLYRCADO cardiac PET.",
    leadLabel: "About PET/CT",
    leadTitle: "Function and anatomy in one visit.",
    leadBody:
      "Before a PET scan, you receive a small amount of a radioactive tracer. Each tracer is chosen for a specific purpose, such as following how cells use sugar or attaching to a target found on certain cancer cells. The PET images show where the tracer collects, and the CT images show the anatomy around it.",
    examsTitle: "PET/CT exams",
    examsIntro: "Exams are grouped by clinical use. Your physician’s order will specify the exam.",
    examGroups: [
      {
        title: "Cancer imaging",
        exams: [
          { name: "Oncology FDG PET/CT", note: "Cancer staging and treatment response", href: `${IMAGING_PATH}/fdg-pet` },
          { name: "PSMA PET/CT", note: "Prostate cancer", href: `${IMAGING_PATH}/psma-pet` },
          { name: "Cerianna™ PET/CT", note: "Estrogen receptor (ER)-positive breast cancer", href: `${IMAGING_PATH}/cerianna-pet` },
          { name: "Pixclara™ FET PET", note: "Glioma", href: `${IMAGING_PATH}/fet-pet` },
          { name: "DOTATATE PET/CT", note: "Neuroendocrine tumors" },
        ],
      },
      {
        title: "Brain & memory imaging",
        exams: [
          { name: "Amyloid PET", note: "Shows amyloid plaques, for Alzheimer’s disease evaluation", href: `${IMAGING_PATH}/amyloid-pet` },
          { name: "Tau PET", note: "Shows tau tangles, for Alzheimer’s disease evaluation", href: `${IMAGING_PATH}/tau-pet` },
          { name: "Brain FDG PET", note: "Shows how different areas of the brain use glucose", href: `${IMAGING_PATH}/fdg-pet#prep-2` },
        ],
      },
      {
        title: "Cardiac imaging",
        exams: [
          { name: "FLYRCADO™ (flurpiridaz F 18) cardiac PET", note: "Myocardial perfusion imaging, which evaluates blood flow to the heart muscle", href: `${IMAGING_PATH}/cardiac-imaging` },
          { name: "Cardiac FDG PET", note: "Myocardial viability", href: `${IMAGING_PATH}/fdg-pet#prep-3` },
        ],
      },
    ],
    detailsTitle: "Preparing for a PET/CT scan",
    detailsIntro: "Please follow the preparation instructions our team provides for your specific exam. The information below is general.",
    details: [
      {
        title: "During your visit",
        body: "The tracer is usually given through a vein. Most exams then include a waiting period while it travels through the body. For the scan, you lie still on a table that moves through a ring-shaped scanner. Our team will tell you how long to plan for.",
      },
      {
        title: "Oncology FDG PET/CT",
        body: "You will usually need to go several hours without food, though plain water is allowed. You may also be asked to avoid strenuous exercise the day before. Blood sugar can affect the images, so our team may check it before the scan. Brain FDG, cardiac FDG and other PET exams have their own instructions.",
      },
      {
        title: "Cardiac PET",
        body: "Please follow our team’s instructions on caffeine, food and medications before your exam. Cardiac PET perfusion compares blood flow at rest and under stress, using medicine or exercise.",
      },
      {
        title: "Diabetes",
        body: "If you have diabetes, tell us when scheduling so we can give you instructions for your exam. Please check with our team before changing any medications.",
      },
      {
        title: "Clothing and jewelry",
        body: "Wear warm, comfortable clothing and leave jewelry at home. You may be asked to remove metal items that could affect the images.",
      },
      {
        title: "Pregnancy and breastfeeding",
        body: "Let us know when scheduling if you are pregnant, might be pregnant or are breastfeeding, so we can provide instructions for your specific study.",
      },
    ],
    referralLabel: "Collaborative care. Clear next steps.",
    referralTitle: "Refer a patient or discuss a case.",
    referralIntro:
      "Refer a patient for PET/CT or talk with our team about which exam fits the clinical question. Please include the diagnosis, relevant history and recent imaging reports with the referral.",
    clinicalNote:
      "This page provides general information and does not replace medical advice. The referring physician and imaging team determine whether PET/CT is appropriate for the individual patient.",
    posterSrc: "/images/imaging-features/pet-ct-scanner.jpg",
    posterWidth: 860,
    posterHeight: 573,
    posterAlt: "The uMI Panorama PET/CT scanner at Florida Theranostics.",
    posterCaption: "Our uMI Panorama PET/CT scanner in Jupiter.",
    showFeature: true,
    featureLabel: "PET/CT",
    featureTitle: "PET/CT Imaging",
    featureDescription: "Cancer, brain and memory, and cardiac PET. Find the right exam by clinical use and see how to prepare.",
    featureLinkLabel: "Explore PET/CT",
  },
  "spect-ct": {
    key: "spect-ct",
    pageType: "spectCtPage",
    shortTitle: "SPECT/CT",
    relatedKey: "pet-ct",
    referralHref: "/referral",
    schedulingOpen: true,
    showCallToSchedule: true,
    posterKind: "photo",
    eyebrow: "SPECT/CT in Jupiter, Florida",
    title: "SPECT/CT Imaging",
    intro:
      "Our VERITON-CT scanner combines nuclear medicine images with CT. Florida Theranostics uses it for diagnostic studies and for imaging after radiopharmaceutical treatment.",
    highlight: {
      label: "Our scanner",
      title: "VERITON-CT",
      body: "The VERITON-CT is a digital SPECT/CT scanner with detectors positioned all the way around the patient. It can image the whole body in 3D in under 30 minutes.",
      explainer:
        "An 80 cm opening gives you more room during the scan. Your visit may take longer than the scan itself, because some studies include a wait after the tracer is given.",
    },
    seoTitle: "SPECT/CT & Nuclear Medicine in Jupiter, FL | Florida Theranostics",
    seoDescription:
      "SPECT/CT on the VERITON-CT scanner in Jupiter, Florida. Nuclear medicine studies of the brain, heart, bones and thyroid, and post-treatment imaging.",
    leadLabel: "About SPECT/CT",
    leadTitle: "See where a tracer goes, and exactly where that is.",
    leadBody:
      "Nuclear medicine studies use a small amount of a radioactive tracer that collects in a particular organ or tissue. SPECT builds a 3D picture of the tracer, and CT adds the anatomy around it. Together they help your physician see how an area is working and pinpoint its location.",
    examsTitle: "SPECT/CT and nuclear medicine studies",
    examsIntro: "Every study on our VERITON-CT uses SPECT/CT, which combines the nuclear medicine scan with CT. Your physician’s order will specify the study.",
    examGroups: [
      {
        title: "Diagnostic nuclear medicine studies",
        exams: [
          { name: "DaTscan™", note: "Parkinsonian syndrome evaluation", tag: "SPECT/CT" },
          { name: "Cardiac amyloid scan (Tc-99m PYP)", note: "Cardiac amyloidosis evaluation", tag: "SPECT/CT" },
          { name: "Whole-body bone scan", tag: "SPECT/CT" },
          { name: "Targeted bone scan", note: "Lumbar spine", tag: "SPECT/CT" },
          { name: "Thyroid uptake and scan", note: "Thyroid function, nodules and goiter", tag: "SPECT/CT" },
          { name: "Thyroid whole-body scan", tag: "SPECT/CT" },
          { name: "Parathyroid sestamibi", note: "Locates an overactive parathyroid gland", tag: "SPECT/CT" },
        ],
      },
      {
        title: "Post-treatment imaging",
        note: "Dosimetry when performed",
        exams: [
          { name: "After Pluvicto® (Lu-177 PSMA)", tag: "SPECT/CT" },
          { name: "After Lutathera® (Lu-177 DOTATATE)", tag: "SPECT/CT" },
          { name: "After Xofigo® (Ra-223)", tag: "SPECT/CT" },
          { name: "After radioiodine (I-131)", tag: "SPECT/CT" },
        ],
      },
    ],
    detailsTitle: "Preparing for your study",
    detailsIntro: "Please follow the preparation instructions our team provides for your specific exam. The information below is general.",
    details: [
      {
        title: "During your visit",
        body: "Depending on the study, the tracer is given through a vein or by mouth. The wait before imaging can be minutes or hours, and some studies need a return visit. Wear comfortable clothing and leave jewelry at home. For the scan, you lie still on a table inside the scanner.",
      },
      {
        title: "Medications and supplements",
        body: "Tell us about all medications, vitamins and supplements you take. Please check with our team before changing or stopping any of them.",
      },
      {
        title: "DaTscan",
        body: "Some medications and supplements can affect DaTscan results. Tell us what you take when scheduling, and our team will give you instructions for your scan.",
      },
      {
        title: "Thyroid studies",
        body: "Tell us when scheduling about any thyroid medications, iodine supplements and recent CT scans with iodinated contrast. These can affect the results. Please check with our team before changing any medications.",
      },
      {
        title: "Imaging after treatment",
        body: "These scans show where the treatment has collected in your body. When dosimetry is performed, the images are used to estimate the radiation dose received. Your care team will tell you when to return for imaging.",
      },
      {
        title: "Pregnancy and breastfeeding",
        body: "Let us know when scheduling if you are pregnant, might be pregnant or are breastfeeding, so we can provide instructions for your specific study.",
      },
    ],
    referralLabel: "Collaborative care. Clear next steps.",
    referralTitle: "Refer a patient or discuss a case.",
    referralIntro:
      "Refer a patient for SPECT/CT or talk with our team about which study fits the clinical question. If a study is not listed on the referral form, choose Other and enter its name.",
    clinicalNote:
      "This page provides general information and does not replace medical advice. The referring physician and imaging team determine which study is appropriate for the individual patient.",
    posterSrc: "/images/imaging-features/spect-ct-scanner.jpg",
    posterWidth: 882,
    posterHeight: 588,
    posterAlt: "The VERITON-CT SPECT/CT scanner at Florida Theranostics.",
    posterCaption: "Our VERITON-CT scanner in Jupiter.",
    showFeature: true,
    featureLabel: "VERITON-CT scanner",
    featureTitle: "SPECT/CT Imaging",
    featureDescription: "Diagnostic nuclear medicine studies and post-treatment imaging. See the study list and how to prepare.",
    featureLinkLabel: "Explore SPECT/CT",
  },
};
