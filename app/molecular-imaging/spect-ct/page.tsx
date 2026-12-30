import ImagingServicePage from "@/components/imaging/ImagingServicePage";
import { getImagingPage, imagingMetadata } from "@/lib/sanity/imaging";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return imagingMetadata((await getImagingPage("spect-ct")).content);
}

export default async function SpectCtPage() {
  return <ImagingServicePage {...await getImagingPage("spect-ct")} />;
}
