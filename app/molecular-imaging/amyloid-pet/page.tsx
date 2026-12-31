import ImagingServicePage from "@/components/imaging/ImagingServicePage";
import { getImagingPage, imagingMetadata } from "@/lib/sanity/imaging";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return imagingMetadata((await getImagingPage("amyloid-pet")).content);
}

export default async function AmyloidPetPage() {
  return <ImagingServicePage {...await getImagingPage("amyloid-pet")} />;
}
