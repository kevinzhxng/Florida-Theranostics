import ImagingServicePage from "@/components/imaging/ImagingServicePage";
import { getImagingPage, imagingMetadata } from "@/lib/sanity/imaging";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return imagingMetadata((await getImagingPage("fdg-pet")).content);
}

export default async function FdgPetPage() {
  return <ImagingServicePage {...await getImagingPage("fdg-pet")} />;
}
