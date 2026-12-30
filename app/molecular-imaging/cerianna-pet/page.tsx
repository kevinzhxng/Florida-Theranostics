import ImagingServicePage from "@/components/imaging/ImagingServicePage";
import { getImagingPage, imagingMetadata } from "@/lib/sanity/imaging";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return imagingMetadata((await getImagingPage("cerianna-pet")).content);
}

export default async function CeriannaPetPage() {
  return <ImagingServicePage {...await getImagingPage("cerianna-pet")} />;
}
