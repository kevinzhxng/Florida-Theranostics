import ImagingServicePage from "@/components/imaging/ImagingServicePage";
import { getImagingPage, imagingMetadata } from "@/lib/sanity/imaging";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return imagingMetadata((await getImagingPage("digital-ct")).content);
}

export default async function DigitalCtPage() {
  return <ImagingServicePage {...await getImagingPage("digital-ct")} />;
}
