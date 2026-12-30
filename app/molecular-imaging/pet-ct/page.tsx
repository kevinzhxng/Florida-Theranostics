import ImagingServicePage from "@/components/imaging/ImagingServicePage";
import { getImagingPage, imagingMetadata } from "@/lib/sanity/imaging";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return imagingMetadata((await getImagingPage("pet-ct")).content);
}

export default async function PetCtPage() {
  return <ImagingServicePage {...await getImagingPage("pet-ct")} />;
}
