import { defineConfig } from "sanity";
import { defineDocuments, presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemas";

const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID ||
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
  "";
const dataset =
  process.env.SANITY_STUDIO_DATASET ||
  process.env.NEXT_PUBLIC_SANITY_DATASET ||
  "production";

const previewOrigin =
  process.env.SANITY_STUDIO_PREVIEW_ORIGIN || "http://localhost:3000";
const isProduction = previewOrigin.startsWith("https://");

export default defineConfig({
  name: "florida-theranostics",
  title: "Florida Theranostics",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // —— Global ——
            S.listItem()
              .title("🌐 Global")
              .id("global")
              .child(
                S.list()
                  .title("Global")
                  .items([
                    S.listItem()
                      .title("Site Settings")
                      .id("siteSettings")
                      .child(
                        S.document()
                          .schemaType("siteSettings")
                          .documentId("siteSettings")
                      ),
                  ])
              ),
            S.divider(),
            // —— Pages ——
            S.listItem()
              .title("📄 Pages")
              .id("pages")
              .child(
                S.list()
                  .title("Pages")
                  .items([
                    S.listItem()
                      .title("Home")
                      .id("homePage")
                      .child(
                        S.document()
                          .schemaType("homePage")
                          .documentId("homePage")
                      ),
                    S.listItem()
                      .title("About Us")
                      .id("aboutPage")
                      .child(
                        S.document()
                          .schemaType("aboutPage")
                          .documentId("aboutPage")
                      ),
                    S.listItem()
                      .title("Therapies")
                      .id("therapiesPage")
                      .child(
                        S.document()
                          .schemaType("therapiesPage")
                          .documentId("therapiesPage")
                      ),
                    S.listItem()
                      .title("Molecular Imaging")
                      .id("molecularImagingPage")
                      .child(
                        S.document()
                          .schemaType("molecularImagingPage")
                          .documentId("molecularImagingPage")
                      ),
                    S.listItem()
                      .title("FET PET — Glioma Imaging")
                      .id("fetPetPage")
                      .child(S.document().schemaType("fetPetPage").documentId("fetPetPage")),
                    S.listItem()
                      .title("Cardiac Imaging")
                      .id("cardiacImagingPage")
                      .child(S.document().schemaType("cardiacImagingPage").documentId("cardiacImagingPage")),
                    S.listItem()
                      .title("MRI")
                      .id("mriPage")
                      .child(S.document().schemaType("mriPage").documentId("mriPage")),
                    S.listItem()
                      .title("CT")
                      .id("digitalCtPage")
                      .child(S.document().schemaType("digitalCtPage").documentId("digitalCtPage")),
                    S.listItem()
                      .title("PET/CT")
                      .id("petCtPage")
                      .child(S.document().schemaType("petCtPage").documentId("petCtPage")),
                    S.listItem()
                      .title("PET/CT exam pages")
                      .id("petExamPages")
                      .child(
                        S.list()
                          .title("PET/CT exam pages")
                          .items([
                            S.listItem().title("PSMA PET/CT").id("psmaPetPage").child(S.document().schemaType("psmaPetPage").documentId("psmaPetPage")),
                            S.listItem().title("Amyloid PET").id("amyloidPetPage").child(S.document().schemaType("amyloidPetPage").documentId("amyloidPetPage")),
                            S.listItem().title("Tau PET").id("tauPetPage").child(S.document().schemaType("tauPetPage").documentId("tauPetPage")),
                            S.listItem().title("Cerianna PET/CT").id("ceriannaPetPage").child(S.document().schemaType("ceriannaPetPage").documentId("ceriannaPetPage")),
                            S.listItem().title("FDG PET/CT").id("fdgPetPage").child(S.document().schemaType("fdgPetPage").documentId("fdgPetPage")),
                          ])
                      ),
                    S.listItem()
                      .title("SPECT/CT")
                      .id("spectCtPage")
                      .child(S.document().schemaType("spectCtPage").documentId("spectCtPage")),
                    S.listItem()
                      .title("Technology")
                      .id("technologyPage")
                      .child(
                        S.document()
                          .schemaType("technologyPage")
                          .documentId("technologyPage")
                      ),
                    S.listItem()
                      .title("Referral")
                      .id("referralPage")
                      .child(
                        S.document()
                          .schemaType("referralPage")
                          .documentId("referralPage")
                      ),
                    S.listItem()
                      .title("Contact")
                      .id("contactPage")
                      .child(
                        S.document()
                          .schemaType("contactPage")
                          .documentId("contactPage")
                      ),
                  ])
              ),
            S.divider(),
            // —— Content (shared) ——
            S.listItem()
              .title("👥 Team Members")
              .id("teamMembers")
              .child(
                S.documentTypeList("teamMember")
                  .title("Team Members")
                  .defaultOrdering([{ field: "name", direction: "asc" }])
              ),
          ]),
    }),
    presentationTool({
      title: "Preview website",
      previewUrl: {
        initial: `${previewOrigin}/`,
      },
      allowOrigins: isProduction
        ? [previewOrigin, "https://*.vercel.app"]
        : ["http://localhost:*"],
      resolve: {
        mainDocuments: defineDocuments([
          { route: "/", type: "homePage" },
          { route: "/about-us", type: "aboutPage" },
          { route: "/therapies", type: "therapiesPage" },
          { route: "/molecular-imaging", type: "molecularImagingPage" },
          { route: "/molecular-imaging/fet-pet", type: "fetPetPage" },
          { route: "/molecular-imaging/cardiac-imaging", type: "cardiacImagingPage" },
          { route: "/molecular-imaging/mri", type: "mriPage" },
          { route: "/molecular-imaging/digital-ct", type: "digitalCtPage" },
          { route: "/molecular-imaging/pet-ct", type: "petCtPage" },
          { route: "/molecular-imaging/spect-ct", type: "spectCtPage" },
          { route: "/molecular-imaging/psma-pet", type: "psmaPetPage" },
          { route: "/molecular-imaging/amyloid-pet", type: "amyloidPetPage" },
          { route: "/molecular-imaging/tau-pet", type: "tauPetPage" },
          { route: "/molecular-imaging/cerianna-pet", type: "ceriannaPetPage" },
          { route: "/molecular-imaging/fdg-pet", type: "fdgPetPage" },
          { route: "/technology", type: "technologyPage" },
          { route: "/referral", type: "referralPage" },
          { route: "/contact", type: "contactPage" },
        ]),
      },
    }),
  ],
  schema: { types: schemaTypes },
});
