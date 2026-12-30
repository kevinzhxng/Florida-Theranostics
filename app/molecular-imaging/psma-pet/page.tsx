import ImagingServicePage from "@/components/imaging/ImagingServicePage";
import { getImagingPage, imagingMetadata } from "@/lib/sanity/imaging";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return imagingMetadata((await getImagingPage("psma-pet")).content);
}

export default async function PsmaPetPage() {
  return <ImagingServicePage {...await getImagingPage("psma-pet")} />;
}
