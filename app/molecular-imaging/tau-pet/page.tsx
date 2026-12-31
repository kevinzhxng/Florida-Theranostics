import ImagingServicePage from "@/components/imaging/ImagingServicePage";
import { getImagingPage, imagingMetadata } from "@/lib/sanity/imaging";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return imagingMetadata((await getImagingPage("tau-pet")).content);
}

export default async function TauPetPage() {
  return <ImagingServicePage {...await getImagingPage("tau-pet")} />;
}
